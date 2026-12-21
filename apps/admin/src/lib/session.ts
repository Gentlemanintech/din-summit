import "server-only";
import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, user as userTable, account, type Role } from "@din/db";
import { auth } from "./auth";
import { can, type Permission } from "./permissions";

export type Me = { id: string; name: string; email: string; role: Role; twoFactorEnabled: boolean; hasPassword: boolean };

export const currentUser = cache(async (): Promise<Me | null> => {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;
  const [u] = await db.select().from(userTable).where(eq(userTable.id, session.user.id));
  if (!u || u.disabled) return null;
  const accounts = await db.select({ providerId: account.providerId }).from(account).where(eq(account.userId, u.id));
  const hasPassword = accounts.some((a) => a.providerId === "credential");
  // Every password account signs in with an emailed code. Older accounts are switched on here.
  if (hasPassword && !u.twoFactorEnabled) await db.update(userTable).set({ twoFactorEnabled: true }).where(eq(userTable.id, u.id));
  void db.update(userTable).set({ lastActiveAt: new Date() }).where(eq(userTable.id, u.id)).catch(() => {});
  return { id: u.id, name: u.name, email: u.email, role: u.role, twoFactorEnabled: hasPassword || !!u.twoFactorEnabled, hasPassword };
});

/** For pages: signed in, two-step set up where required, and allowed. */
export async function requirePage(permission?: Permission): Promise<Me> {
  const me = await currentUser();
  if (!me) redirect("/sign-in");
  if (permission && !can(me.role, permission)) redirect("/?denied=1");
  return me;
}

export class Forbidden extends Error {
  constructor() {
    super("You don't have permission to do that.");
  }
}

/** For server actions and route handlers: the check that actually protects data. */
export async function requireAction(permission?: Permission): Promise<Me> {
  const me = await currentUser();
  if (!me) throw new Forbidden();
  if (permission && !can(me.role, permission)) throw new Forbidden();
  return me;
}
