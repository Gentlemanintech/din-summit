"use server";
import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { and, count, eq, isNull, ne } from "drizzle-orm";
import { db, invitation, user, session, ROLES, type Role } from "@din/db";
import { sendMail } from "@din/db/mail";
import { requireAction } from "@/lib/session";
import { ROLE_LABEL } from "@/lib/permissions";
import { log } from "@/lib/activity";

const base = () => process.env.BETTER_AUTH_URL ?? "http://127.0.0.1:3334";
export type Result = { ok: boolean; message: string; link?: string };

export async function invite(_: Result | null, form: FormData): Promise<Result> {
  const me = await requireAction("team.manage");
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const name = String(form.get("name") ?? "").trim().slice(0, 120);
  const role = String(form.get("role")) as Role;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Enter a valid email address." };
  if (!ROLES.includes(role)) return { ok: false, message: "Choose a role." };
  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, email));
  if (existing) return { ok: false, message: "That person already has an account. Change their role in the list instead." };
  await db.update(invitation).set({ revokedAt: new Date() }).where(and(eq(invitation.email, email), isNull(invitation.acceptedAt), isNull(invitation.revokedAt)));
  const token = randomBytes(24).toString("base64url");
  await db.insert(invitation).values({ email, name, role, token, invitedBy: me.id, expiresAt: new Date(Date.now() + 7 * 864e5) });
  const link = `${base()}/invite/${token}`;
  await sendMail(
    email,
    "You're invited to the DIN Console",
    `Hello${name ? ` ${name.split(" ")[0]}` : ""},\n\n${me.name} has invited you to the DIN Console, where the DIN Summit website and participation requests are managed. Your role: ${ROLE_LABEL[role]}.\n\nSet your password here:\n${link}\n\nThis link works once and expires in 7 days.`,
  );
  await log(me, "team", `invited ${email} as ${ROLE_LABEL[role]}`);
  revalidatePath("/team");
  return { ok: true, message: `Invitation sent to ${email}.`, link };
}

async function adminsLeft(excluding: string) {
  const [{ n }] = await db.select({ n: count() }).from(user).where(and(eq(user.role, "admin"), eq(user.disabled, false), ne(user.id, excluding)));
  return n;
}

export async function changeRole(id: string, role: Role): Promise<Result> {
  const me = await requireAction("team.manage");
  if (!ROLES.includes(role)) return { ok: false, message: "Unknown role." };
  const [u] = await db.select().from(user).where(eq(user.id, id));
  if (!u) return { ok: false, message: "That person no longer exists." };
  if (u.role === "admin" && role !== "admin" && (await adminsLeft(id)) === 0) return { ok: false, message: "There must always be at least one Admin." };
  await db.update(user).set({ role }).where(eq(user.id, id));
  await log(me, "team", `changed ${u.name}'s role from ${ROLE_LABEL[u.role]} to ${ROLE_LABEL[role]}`);
  revalidatePath("/team");
  return { ok: true, message: "Role changed. It applies from their next click." };
}

export async function setDisabled(id: string, disabled: boolean): Promise<Result> {
  const me = await requireAction("team.manage");
  if (id === me.id) return { ok: false, message: "You can't remove your own access." };
  const [u] = await db.select().from(user).where(eq(user.id, id));
  if (!u) return { ok: false, message: "That person no longer exists." };
  if (disabled && u.role === "admin" && (await adminsLeft(id)) === 0) return { ok: false, message: "There must always be at least one Admin." };
  await db.update(user).set({ disabled }).where(eq(user.id, id));
  if (disabled) await db.delete(session).where(eq(session.userId, id)); // signed out everywhere, now
  await log(me, "team", `${disabled ? "removed" : "restored"} access for ${u.name}`);
  revalidatePath("/team");
  return { ok: true, message: disabled ? `${u.name} has been signed out and can no longer sign in.` : `${u.name} can sign in again.` };
}

export async function revokeInvite(id: number) {
  const me = await requireAction("team.manage");
  const [i] = await db.update(invitation).set({ revokedAt: new Date() }).where(eq(invitation.id, id)).returning();
  if (i) await log(me, "team", `cancelled the invitation for ${i.email}`);
  revalidatePath("/team");
}
