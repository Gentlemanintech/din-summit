import Link from "next/link";
import { COLLECTIONS, docId, EDITORS, SINGLETONS } from "@din/content";
import { requirePage } from "@/lib/session";
import { adminContent, stateFor } from "@/lib/content-admin";

export const metadata = { title: "Site pages" };

const ORDER = ["home", "about", "settings", "request", "emails", "readiness", "contact", "privacy"] as const;

export default async function SitePages() {
  await requirePage("content.edit");
  const { states, working } = await adminContent();
  void SINGLETONS;
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Site pages</h1>
          <p>Every word on the website is edited here. Facts such as dates, names and figures are entered once, in the list they belong to, and appear wherever they are used.</p>
        </div>
      </div>
      <div className="card table-wrap">
        <table className="t cards">
          <thead><tr><th>Page</th><th>Status</th><th className="hide-phone">Last change</th><th /></tr></thead>
          <tbody>
            {ORDER.map((k) => {
              const s = stateFor(states, docId(k));
              const draft = !!s?.draftRev && !!s.draft;
              return (
                <tr key={k}>
                  <td><Link href={`/content/${k}`} style={{ fontWeight: 800 }}>{EDITORS[k].title}</Link>{EDITORS[k].sensitive && <span className="tiny muted"> · needs a second approver</span>}</td>
                  <td><span className={`chip ${draft ? "draft" : "live"}`}>{draft ? "Draft" : "Live"}</span></td>
                  <td className="hide-phone small muted">{s?.updatedAt ? `${new Date(s.updatedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short" })} · ${s.updatedBy ?? ""}` : "Not changed yet"}</td>
                  <td style={{ textAlign: "right" }}><Link className="btn secondary small" href={`/content/${k}`}>Edit</Link></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <h2 className="h2">Lists</h2>
      <div className="grid-cards">
        {COLLECTIONS.map((k) => (
          <Link key={k} href={`/content/${k}`} className="card stat-card" style={{ textDecoration: "none", color: "inherit" }}>
            <span className="n">{(working[k] as unknown[]).length}</span>
            <strong>{EDITORS[k].title}</strong>
          </Link>
        ))}
      </div>
    </>
  );
}
