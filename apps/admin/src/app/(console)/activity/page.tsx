import { and, desc, eq, inArray, type SQL } from "drizzle-orm";
import { db, activity } from "@din/db";
import { requirePage } from "@/lib/session";
import { activityScope } from "@/lib/permissions";

export const metadata = { title: "Activity log" };

export default async function Activity() {
  const me = await requirePage();
  const scope = activityScope(me.role);
  const where: SQL | undefined =
    scope === "all" ? undefined : scope === "content" ? eq(activity.area, "content") : scope === "participants" ? inArray(activity.area, ["participants", "readiness"]) : scope === "own" ? eq(activity.actorId, me.id) : and(eq(activity.id, -1));
  const rows = await db.select().from(activity).where(where).orderBy(desc(activity.at)).limit(300);
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Activity log</h1>
          <p>{scope === "all" ? "Everything everyone has done in the console. It can't be edited or deleted." : scope === "content" ? "Every website change: who sent it, who published it, and when." : scope === "participants" ? "Every decision on requests, project checks and messages." : scope === "own" ? "Your own changes." : "The activity log isn't part of your role."}</p>
        </div>
      </div>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>When</th><th>Who</th><th>What</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td className="small muted" style={{ whiteSpace: "nowrap" }}>{r.at.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                <td><strong>{r.actorName}</strong></td>
                <td>{r.action}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={3} className="muted">Nothing yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
