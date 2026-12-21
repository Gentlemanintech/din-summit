import { timingSafeEqual } from "node:crypto";
import { runJobs } from "@din/db/registration";
import { adminContent } from "@/lib/content-admin";
import { siteUrl } from "@/lib/refs";

/**
 * Called every 15 minutes by the server's scheduler (cron or a systemd timer):
 *   curl -fsS -X POST -H "Authorization: Bearer $CRON_SECRET" https://console.dinsummit.org/api/jobs
 * Releases lapsed invitations, sends reminders, deletes old personal details.
 */
export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET ?? "";
  const given = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  const ok = secret.length >= 24 && given.length === secret.length && timingSafeEqual(Buffer.from(given), Buffer.from(secret));
  if (!ok) return new Response("Forbidden", { status: 403 });
  const { live } = await adminContent();
  const done = await runJobs({ content: live, siteUrl: siteUrl(), actor: "System" });
  return Response.json(done);
}
