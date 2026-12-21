import { desc } from "drizzle-orm";
import { SECTOR_OPTIONS } from "@din/content";
import { db, readinessShare } from "@din/db";
import { requirePage } from "@/lib/session";
import { adminContent } from "@/lib/content-admin";
import { MarkCheck } from "./mark";

export const metadata = { title: "Project checks" };

export default async function ProjectChecks() {
  await requirePage("readiness.view");
  const rows = await db.select().from(readinessShare).orderBy(desc(readinessShare.createdAt)).limit(200);
  const { live } = await adminContent();
  const questions = live.readiness.questions;
  const label = (a: number) => (a === 2 ? "Yes" : a === 1 ? "Partly" : "No");
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Project checks</h1>
          <p>Results people chose to share from the Project Readiness Check. Answers are kept against the question version they saw (now version {live.readiness.version}).</p>
        </div>
      </div>
      <div className="grid">
        {rows.map((r) => (
          <details key={r.id} className="card pad">
            <summary className="spread" style={{ cursor: "pointer", listStyle: "none" }}>
              <span>
                <strong>{r.projectName}</strong>
                <span className="small muted"> · {SECTOR_OPTIONS.find((s) => s.value === r.sector)?.label ?? r.sector}{r.state ? ` · ${r.state}` : ""}</span>
                <div className="small">{r.name}, {r.organisation} · <a href={`mailto:${r.email}`}>{r.email}</a></div>
              </span>
              <span className="row">
                <span style={{ fontSize: 26, fontWeight: 800, color: "var(--green)" }}>{r.score}</span>
                <span className="small" style={{ maxWidth: 160 }}>{r.band}</span>
                <span className={`chip ${r.status === "new" ? "pending" : "live"}`}>{r.status === "new" ? "New" : "Followed up"}</span>
              </span>
            </summary>
            {r.description && <p style={{ whiteSpace: "pre-wrap" }}>{r.description}</p>}
            <table className="t" style={{ marginTop: 10 }}>
              <tbody>
                {r.answers.map((a, i) => (
                  <tr key={i}><td className="small">{r.version === live.readiness.version ? questions[i]?.text ?? `Question ${i + 1}` : `Question ${i + 1} (version ${r.version})`}</td><td><strong>{label(a)}</strong></td></tr>
                ))}
              </tbody>
            </table>
            <p className="tiny muted">Shared {r.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
            <MarkCheck id={r.id} status={r.status} />
          </details>
        ))}
        {rows.length === 0 && <p className="card pad muted">No one has shared a result yet. The check is on the website under Our pillars › Project origination.</p>}
      </div>
    </>
  );
}
