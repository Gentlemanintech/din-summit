"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db, participantRequest } from "@din/db";
import { cancelPlace as cancelPlaceFor, checkIn as checkInFor, erase, invite, setStatus, type Ctx } from "@din/db/registration";
import { requireAction } from "@/lib/session";
import { adminContent } from "@/lib/content-admin";
import { siteUrl } from "@/lib/refs";

async function ctx(actor: string): Promise<Ctx> {
  return { content: (await adminContent()).live, siteUrl: siteUrl(), actor };
}

export type Decision = "invite" | "waitlist" | "decline" | "waiting" | "cancel" | "resend";

export async function decide(id: number, decision: Decision) {
  const me = await requireAction("participants.decide");
  const c = await ctx(me.name);
  if (decision === "invite" || decision === "resend") await invite(id, c);
  else if (decision === "waitlist") await setStatus(id, "waitlist", c);
  else if (decision === "decline") await setStatus(id, "declined", c);
  else if (decision === "waiting") await setStatus(id, "waiting", c);
  else if (decision === "cancel") await cancelPlaceFor(id, c);
  else throw new Error("Unknown decision.");
  revalidatePath("/participants", "layout");
}

export async function saveNote(id: number, note: string) {
  await requireAction("participants.decide");
  await db.update(participantRequest).set({ teamNote: note.slice(0, 2000) }).where(eq(participantRequest.id, id));
  revalidatePath(`/participants/${id}`);
}

/** Someone asked for their details to be deleted. */
export async function eraseDetails(id: number) {
  const me = await requireAction("participants.decide");
  await erase(id, me.name, "on request");
  revalidatePath("/participants", "layout");
}

export type CheckInView = { ok: boolean; message: string; already?: boolean; name?: string; organisation?: string; reference?: string; at?: string; by?: string };

export async function checkIn(input: { pass: string } | { id: number }): Promise<CheckInView> {
  const me = await requireAction("checkin");
  const r = await checkInFor(input, me.name);
  revalidatePath("/check-in");
  if (!r.ok) return { ok: false, message: r.message, name: r.row?.fullName };
  return {
    ok: true,
    already: r.already,
    message: r.already ? "Already checked in" : "Checked in",
    name: r.row.fullName,
    organisation: [r.row.jobTitle, r.row.organisation].filter(Boolean).join(", "),
    reference: r.row.reference ?? "",
    at: r.row.checkedInAt?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" }),
    by: r.row.checkedInBy ?? "",
  };
}
