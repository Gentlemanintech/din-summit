"use server";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db, readinessShare, contactMessage } from "@din/db";
import { requireAction } from "@/lib/session";
import { log } from "@/lib/activity";

export async function markCheck(id: number, status: "new" | "followed-up") {
  const me = await requireAction("readiness.view");
  const [r] = await db.update(readinessShare).set({ status }).where(eq(readinessShare.id, id)).returning();
  if (r) await log(me, "readiness", `marked the project check for “${r.projectName}” as ${status === "new" ? "new" : "followed up"}`);
  revalidatePath("/", "layout");
}

export async function markMessage(id: number, handled: boolean) {
  const me = await requireAction("inbox.view");
  const [m] = await db.update(contactMessage).set({ handled }).where(eq(contactMessage.id, id)).returning();
  if (m) await log(me, "participants", `marked the message from ${m.name} as ${handled ? "answered" : "not answered"}`);
  revalidatePath("/", "layout");
}
