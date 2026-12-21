import "server-only";
import { db, activity } from "@din/db";
import type { Me } from "./session";

export async function log(me: Pick<Me, "id" | "name">, area: "content" | "participants" | "team" | "readiness" | "account", action: string, detail?: Record<string, unknown>) {
  await db.insert(activity).values({ actorId: me.id, actorName: me.name, area, action, detail });
}
