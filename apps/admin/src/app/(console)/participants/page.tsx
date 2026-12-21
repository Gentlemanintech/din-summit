import Link from "next/link";
import { and, count, desc, eq, ilike, isNotNull, or, type SQL } from "drizzle-orm";
import { lagosToday, SECTOR_OPTIONS, summitCycle } from "@din/content";
import { db, participantRequest, type RequestStatus } from "@din/db";
import { requirePage } from "@/lib/session";
import { adminContent } from "@/lib/content-admin";
import { Decision } from "./decision";
import { capacityOf, placesTaken } from "@din/db/registration";

export const metadata = { title: "Participants" };

const STATUSES: { key: RequestStatus | "all"; label: string }[] = [
  { key: "waiting", label: "Waiting" },
  { key: "invited", label: "Invited" },
  { key: "confirmed", label: "Confirmed" },
  { key: "waitlist", label: "Waitlist" },
  { key: "declined", label: "Declined" },
  { key: "released", label: "Lapsed" },
  { key: "cancelled", label: "Cancelled" },
  { key: "all", label: "All" },
];

export default async function Participants({ searchParams }: { searchParams: Promise<{ status?: string; summit?: string; q?: string }> }) {
  await requirePage("participants.view");
  const sp = await searchParams;
  const { live } = await adminContent();
  const cycle = summitCycle(live.summits, lagosToday());
  const summit = sp.summit ?? cycle.next?.slug ?? live.summits[0]?.slug ?? "";
  const status = (STATUSES.find((s) => s.key === sp.status)?.key ?? "waiting") as RequestStatus | "all";
  const q = (sp.q ?? "").trim().slice(0, 80);
  const where: SQL[] = [eq(participantRequest.summit, summit)];
  if (status !== "all") where.push(eq(participantRequest.status, status));
  if (q) where.push(or(ilike(participantRequest.fullName, `%${q}%`), ilike(participantRequest.organisation, `%${q}%`), ilike(participantRequest.email, `%${q}%`))!);
  const [rows, tallies] = await Promise.all([
    db.select().from(participantRequest).where(and(...where)).orderBy(desc(participantRequest.createdAt)).limit(300),
    db.select({ status: participantRequest.status, n: count() }).from(participantRequest).where(eq(participantRequest.summit, summit)).groupBy(participantRequest.status),
  ]);
  const current = live.summits.find((x) => x.slug === summit);
  const cap = current ? capacityOf(current) : null;
  const taken = await placesTaken(summit);
  const arrived = await db.select({ n: count() }).from(participantRequest).where(and(eq(participantRequest.summit, summit), isNotNull(participantRequest.checkedInAt)));
  const tally = (k: string) => (k === "all" ? tallies.reduce((a, t) => a + t.n, 0) : tallies.find((t) => t.status === k)?.n ?? 0);
  const href = (patch: Record<string, string>) => `/participants?${new URLSearchParams({ summit, status, ...(q ? { q } : {}), ...patch })}`;
  const sector = (s: string) => SECTOR_OPTIONS.find((o) => o.value === s)?.label ?? s;
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Participants</h1>
          <p>Invite, waitlist or decline; each person gets an email. Invited people confirm from their own link and get an entry pass.</p>
        </div>
        <div className="row">
          <form className="row">
            <input type="hidden" name="status" value={status} />
            <label className="sr-only" htmlFor="summit">Summit</label>
            <select id="summit" name="summit" className="input" defaultValue={summit} style={{ width: "auto" }}>
              {live.summits.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            </select>
            <label className="sr-only" htmlFor="q">Search</label>
            <input id="q" name="q" className="input" placeholder="Name, organisation or email" defaultValue={q} style={{ width: 220 }} />
            <button className="btn secondary">Show</button>
          </form>
        </div>
      </div>
      <div className="grid-cards" style={{ marginBottom: 16 }}>
        <div className="card stat-card">
          <span className="n">{taken}{cap !== null ? <span style={{ fontSize: 18, color: "var(--muted)" }}> / {cap}</span> : null}</span>
          <strong>Places taken</strong>
          <span className="small muted">{cap === null ? "No limit set on this summit" : taken >= cap ? "Full: new requests join the waiting list" : `${cap - taken} left`} · {current?.registrationMode === "register" ? "Register mode" : "Request mode"}</span>
        </div>
        <div className="card stat-card">
          <span className="n">{tally("confirmed")}</span>
          <strong>Confirmed</strong>
          <span className="small muted">{tally("invited")} invited and not yet confirmed</span>
        </div>
        <div className="card stat-card">
          <span className="n">{arrived[0].n}</span>
          <strong>Arrived</strong>
          <span className="small muted"><a href="/check-in">Open check-in →</a></span>
        </div>
        <div className="card stat-card">
          <strong>Downloads</strong>
          <span className="small"><a href={`/participants/export?summit=${summit}&status=${status}`}>This list</a></span>
          <span className="small"><a href={`/participants/export?summit=${summit}&kind=attendees`}>Attendee list (confirmed)</a></span>
          <span className="small"><a href={`/participants/export?summit=${summit}&kind=badges`}>Badge list</a></span>
          <span className="small"><a href={`/participants/export?summit=${summit}&kind=arrivals`}>Arrivals</a></span>
        </div>
      </div>
      <nav className="filters" aria-label="Status">
        {STATUSES.map((s) => (
          <Link key={s.key} href={href({ status: s.key })} className="filter" aria-current={status === s.key ? "page" : undefined}>{s.label} ({tally(s.key)})</Link>
        ))}
      </nav>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>Person</th><th className="hide-phone">Sectors</th><th className="hide-phone">Received</th><th>Decision</th></tr></thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>
                  <Link href={`/participants/${r.id}`} style={{ fontWeight: 800 }}>{r.fullName}</Link> <span className="tiny muted">{r.reference}</span>
                  <div className="small">{r.jobTitle}, {r.organisation}</div>
                  <div className="tiny muted">{r.orgType}</div>
                </td>
                <td className="hide-phone small">{r.sectors.map(sector).join(", ")}</td>
                <td className="hide-phone small muted">{r.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}{r.status === "invited" && r.confirmBy && <div>Confirm by {r.confirmBy.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>}{r.checkedInAt && <div>Arrived {r.checkedInAt.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</div>}</td>
                <td><Decision id={r.id} status={r.status} compact /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={4} className="muted">{status === "waiting" ? "No requests are waiting." : "No requests match."}</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}
