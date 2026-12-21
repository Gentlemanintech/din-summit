"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { cancelAttendance, confirmAttendance } from "@din/db/registration";
import { getContent } from "@/lib/content";

export type AttendState = { ok: boolean; message?: string; errors?: Record<string, string> } | null;

const hits = new Map<string, number[]>();
async function tooMany() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 20;
}

const ctx = async () => ({ content: (await getContent()).c, siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000", actor: "Participant" });

export async function confirmPlace(_: AttendState, form: FormData): Promise<AttendState> {
  if (await tooMany()) return { ok: false, message: "Too many attempts. Wait a few minutes and try again." };
  const token = String(form.get("token") ?? "");
  const c = await ctx();
  let security = null;
  if (form.get("needsSecurity") === "yes") {
    const parsed = z
      .object({
        nameOnId: z.string().trim().min(1, "Enter your name as it appears on your ID.").max(200),
        idType: z.enum(["National ID (NIN)", "International passport", "Driver's licence", "Staff ID"], { message: "Choose the ID you will bring." }),
        idNumber: z.string().trim().min(3, "Enter the ID number.").max(40),
      })
      .safeParse(Object.fromEntries(form));
    if (!parsed.success) {
      const errors: Record<string, string> = {};
      for (const i of parsed.error.issues) errors[String(i.path[0])] ??= i.message;
      return { ok: false, errors, message: "Please check the highlighted fields." };
    }
    security = parsed.data;
  }
  const r = await confirmAttendance(token, security, c);
  return r.ok ? { ok: true } : { ok: false, message: r.message };
}

export async function cancelPlace(_: AttendState, form: FormData): Promise<AttendState> {
  if (await tooMany()) return { ok: false, message: "Too many attempts. Wait a few minutes and try again." };
  const r = await cancelAttendance(String(form.get("token") ?? ""), await ctx());
  return r.ok ? { ok: true } : { ok: false, message: r.message };
}
