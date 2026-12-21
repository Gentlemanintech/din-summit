import Link from "next/link";
import { count, desc, eq, gte } from "drizzle-orm";
import { formatDate, lagosToday, summitCycle } from "@din/content";
import { db, participantRequest, approval, activity, notifySignup } from "@din/db";
import { requirePage } from "@/lib/session";
import { can } from "@/lib/permissions";
import { attentionCounts } from "@/lib/counts";
import { adminContent } from "@/lib/content-admin";
import { RequestsSwitch } from "./requests-switch";

export const metadata = { title: "Home" };

export default async function Home({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  const me = await requirePage();
  const { denied } = await searchParams;
  const counts = await attentionCounts();
  const { live } = await adminContent();
  const cycle = summitCycle(live.summits, lagosToday());
  const next = cycle.next;
  const programme = can(me.role, "participants.view");
  const week = weekAgo();
  const [[{ n: thisWeek }], [{ n: total }], [{ n: notify }], recent, mine] = await Promise.all([
    db.select({ n: count() }).from(participantRequest).where(gte(participantRequest.createdAt, week)),
    next ? db.select({ n: count() }).from(participantRequest).where(eq(participantRequest.summit, next.slug)) : Promise.resolve([{ n: 0 }]),
    db.select({ n: count() }).from(notifySignup),
    db.select().from(activity).orderBy(desc(activity.at)).limit(6),
    db.select().from(approval).where(eq(approval.submittedBy, me.id)).orderBy(desc(approval.createdAt)).limit(3),
  ]);
  const first = me.name.split(" ")[0];
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Good {greeting()}, {first}</h1>
          <p>{summary(counts, programme, can(me.role, "content.publish"))}</p>
        </div>
      </div>
      {denied && <p className="note warn" role="alert">Your role doesn&apos;t include that page. Ask an admin if you need it.</p>}

      <section className="card pad" style={{ marginBottom: 14, borderLeft: `4px solid ${next ? "var(--gold)" : "var(--line-strong)"}` }}>
        {next ? (
          <div className="spread" style={{ alignItems: "flex-start", flexWrap: "nowrap" }}>
            <div>
              <p className="tiny" style={{ margin: 0, fontWeight: 800, letterSpacing: ".12em", color: "var(--leaf-text)" }}>NEXT SUMMIT · {cycle.daysToGo} DAYS TO GO</p>
              <h2 style={{ margin: "4px 0", fontSize: 22, color: "var(--teal-deep)" }}>{next.title}</h2>
              <p className="muted" style={{ margin: 0 }}>{[formatDate(next.date), next.venue, next.requestsClose && `requests close ${formatDate(next.requestsClose)}`].filter(Boolean).join(" · ")}</p>
              <p className="small" style={{ margin: "10px 0 0" }}>
                The homepage shows the gold announcement bar, the countdown and “{cycle.requestsOpen ? "Request to participate" : "Get notified"}”.{" "}
                <Link href={`/content/summits/${next.slug}`}>Edit the summit</Link>
              </p>
            </div>
            <RequestsSwitch slug={next.slug} open={next.requestsOpen} closedByDate={next.requestsOpen && !cycle.requestsOpen} canChange={can(me.role, "content.publish")} />
          </div>
        ) : (
          <div className="spread">
            <div>
              <p className="tiny" style={{ margin: 0, fontWeight: 800, letterSpacing: ".12em", color: "var(--muted)" }}>BETWEEN SUMMITS</p>
              <h2 style={{ margin: "4px 0", fontSize: 20, color: "var(--teal-deep)" }}>No summit is announced yet</h2>
              <p className="muted small" style={{ margin: 0 }}>The website leads with {cycle.latest?.title ?? "the latest summit"} and invites people to get notified. {notify} {notify === 1 ? "person is" : "people are"} waiting to hear.</p>
            </div>
            {can(me.role, "content.edit") && <Link className="btn" href="/content/summits">Announce the next summit</Link>}
          </div>
        )}
      </section>

      <div className="grid-cards">
        {programme && (
          <Link href="/participants?status=waiting" className={`card stat-card ${counts.waiting ? "attention" : ""}`} style={{ textDecoration: "none", color: "inherit" }}>
            <span className="n">{counts.waiting}</span>
            <strong>Requests to review</strong>
            <span className="small muted">{thisWeek} new this week · {total} for {next?.title ?? "the next summit"}</span>
          </Link>
        )}
        {(can(me.role, "content.edit") || can(me.role, "content.publish")) && (
          <Link href="/approvals" className={`card stat-card ${counts.approvals ? "attention" : ""}`} style={{ textDecoration: "none", color: "inherit" }}>
            <span className="n">{counts.approvals}</span>
            <strong>{can(me.role, "content.publish") ? "Changes waiting for approval" : "Changes waiting on a Publisher"}</strong>
            <span className="small muted">Review &amp; publish</span>
          </Link>
        )}
        {programme && (
          <Link href="/project-checks" className={`card stat-card ${counts.checks ? "attention" : ""}`} style={{ textDecoration: "none", color: "inherit" }}>
            <span className="n">{counts.checks}</span>
            <strong>New project checks</strong>
            <span className="small muted">Readiness results people shared</span>
          </Link>
        )}
        {programme && (
          <Link href="/inbox" className={`card stat-card ${counts.messages ? "attention" : ""}`} style={{ textDecoration: "none", color: "inherit" }}>
            <span className="n">{counts.messages}</span>
            <strong>Messages to answer</strong>
            <span className="small muted">From the contact form</span>
          </Link>
        )}
        {!programme && !can(me.role, "content.edit") && (
          <div className="card stat-card"><span className="n">{total}</span><strong>Requests for {next?.title ?? "the next summit"}</strong><span className="small muted">{thisWeek} this week</span></div>
        )}
      </div>

      {mine.length > 0 && (
        <>
          <h2 className="h2">Your recent changes</h2>
          <div className="card table-wrap">
            <table className="t cards"><tbody>
              {mine.map((a) => (
                <tr key={a.id}><td><Link href={`/approvals/${a.id}`} style={{ fontWeight: 700 }}>{a.title}</Link></td><td><span className={`chip ${a.status}`}>{a.status === "pending" ? "Waiting" : a.status === "returned" ? "Sent back" : a.status[0].toUpperCase() + a.status.slice(1)}</span></td></tr>
              ))}
            </tbody></table>
          </div>
        </>
      )}

      {can(me.role, "activity.all") && (
        <>
          <h2 className="h2">Recent activity</h2>
          <div className="card table-wrap">
            <table className="t cards"><tbody>
              {recent.map((r) => (
                <tr key={r.id}><td><strong>{r.actorName}</strong> {r.action}</td><td className="small muted" style={{ whiteSpace: "nowrap" }}>{r.at.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</td></tr>
              ))}
              {recent.length === 0 && <tr><td className="muted">Nothing yet.</td></tr>}
            </tbody></table>
          </div>
          <p className="small"><Link href="/activity">The full activity log →</Link></p>
        </>
      )}
    </>
  );
}

function greeting() {
  const h = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: "Africa/Lagos" }));
  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
}

function summary(c: { waiting: number; approvals: number; checks: number; messages: number }, programme: boolean, publisher: boolean) {
  const parts: string[] = [];
  if (programme && c.waiting) parts.push(`${c.waiting} ${c.waiting === 1 ? "request" : "requests"} to review`);
  if (publisher && c.approvals) parts.push(`${c.approvals} ${c.approvals === 1 ? "change" : "changes"} to approve`);
  if (programme && c.messages) parts.push(`${c.messages} ${c.messages === 1 ? "message" : "messages"} to answer`);
  return parts.length ? `Today: ${parts.join(", ")}.` : "Nothing needs you right now.";
}

function weekAgo() {
  return new Date(Date.now() - 7 * 864e5);
}
