import "server-only";
import { count, eq } from "drizzle-orm";
import { db, participantRequest, approval, readinessShare, contactMessage } from "@din/db";

export async function attentionCounts() {
  const [[w], [a], [r], [m]] = await Promise.all([
    db.select({ n: count() }).from(participantRequest).where(eq(participantRequest.status, "waiting")),
    db.select({ n: count() }).from(approval).where(eq(approval.status, "pending")),
    db.select({ n: count() }).from(readinessShare).where(eq(readinessShare.status, "new")),
    db.select({ n: count() }).from(contactMessage).where(eq(contactMessage.handled, false)),
  ]);
  return { waiting: w.n, approvals: a.n, checks: r.n, messages: m.n };
}
