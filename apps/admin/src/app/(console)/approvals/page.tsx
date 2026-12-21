import Link from "next/link";
import { desc, eq, inArray } from "drizzle-orm";
import { db, approval } from "@din/db";
import { requirePage } from "@/lib/session";
import { can } from "@/lib/permissions";

export const metadata = { title: "Approvals" };

const LABEL = { pending: "Waiting", publishing: "Publishing", published: "Published", returned: "Sent back", withdrawn: "Withdrawn" } as const;

export default async function Approvals({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  const me = await requirePage();
  const { show = "waiting" } = await searchParams;
  const publisher = can(me.role, "content.publish");
  const rows = await db
    .select()
    .from(approval)
    .where(show === "waiting" ? inArray(approval.status, ["pending", "publishing"]) : show === "mine" ? eq(approval.submittedBy, me.id) : undefined)
    .orderBy(desc(approval.createdAt))
    .limit(100);
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Approvals</h1>
          <p>{publisher ? "Changes waiting for you to review and publish. Anything you publish yourself also appears here, for the record." : "Changes you and others have sent for approval. A Publisher reviews each one before it goes live."}</p>
        </div>
      </div>
      <nav className="filters" aria-label="Show">
        {[["waiting", "Waiting"], ["mine", "Sent by me"], ["all", "Everything"]].map(([k, l]) => (
          <Link key={k} href={`/approvals?show=${k}`} className="filter" aria-current={show === k ? "page" : undefined}>{l}</Link>
        ))}
      </nav>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>Change</th><th>From</th><th className="hide-phone">Sent</th><th>Status</th></tr></thead>
          <tbody>
            {rows.map((a) => (
              <tr key={a.id}>
                <td>
                  <Link href={`/approvals/${a.id}`} style={{ fontWeight: 800 }}>{a.title}</Link>
                  {a.sensitive && <span className="tiny muted"> · needs a second approver</span>}
                  {a.note && <div className="small muted">{a.note}</div>}
                </td>
                <td>{a.submittedByName}</td>
                <td className="hide-phone small muted">{a.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td>
                <td><span className={`chip ${a.status}`}>{LABEL[a.status]}</span>{a.decidedByName && a.status !== "pending" && <div className="tiny muted">{a.decidedByName}</div>}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={4} className="muted">{show === "waiting" ? "Nothing is waiting. You're all caught up." : "Nothing here yet."}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
