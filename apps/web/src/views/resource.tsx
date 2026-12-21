/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { formatDate, type SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { KIND } from "./home";

export function ResourceView({ c, slug }: { c: SiteContent; slug: string }) {
  const r = c.resources.find((x) => x.slug === slug) ?? c.resources[0];
  const summit = c.summits.find((s) => s.slug === r.summit);
  const file = r.fileUrl || (r.url && !r.url.startsWith("/") ? r.url : "");
  const sector = c.sectors.find((s) => r.sectors.includes(s.slug));
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="crumbs"><Link href={PATHS.resources}>Resources</Link> / {KIND[r.kind]?.toLowerCase()}</p>
          <p className="eyebrow">{KIND[r.kind]}{summit ? ` · ${summit.title.toUpperCase()}` : ""}</p>
          <h1 className="h1" style={{ maxWidth: 960 }}>{r.title}</h1>
          <p className="lead">{r.publisher}{r.date ? ` · ${formatDate(r.date)}` : ""}</p>
        </div>
      </section>
      <section className="section-sm">
        <div className="wrap split">
          <div className="prose">
            {r.body.length ? r.body.map((p, i) => <p key={i}>{p}</p>) : <p>{r.summary || "The DIN team will add this document shortly."}</p>}
            {r.highlights.length > 0 && (
              <>
                <h2>Decisions and proposals at a glance</h2>
                <ul style={{ paddingLeft: 20, lineHeight: 1.7 }}>{r.highlights.map((h) => <li key={h} style={{ marginBottom: 8 }}>{h}</li>)}</ul>
              </>
            )}
            {r.targets.length > 0 && (
              <>
                <h2>Targets the report sets</h2>
                <div className="grid-3">{r.targets.map((t) => <div key={t.n} className="stat light"><span className="n" style={{ color: "var(--green)" }}>{t.n}</span><span className="t">{t.t}</span></div>)}</div>
              </>
            )}
            {r.contents.length > 0 && (
              <>
                <h2>What&apos;s inside</h2>
                <ol style={{ paddingLeft: 20, lineHeight: 1.8 }}>{r.contents.map((t) => <li key={t}>{t}</li>)}</ol>
              </>
            )}
          </div>
          <aside>
            <div className="card side-card">
              {r.cover && <img src={r.cover} alt={`Cover of ${r.title}`} style={{ width: 160, borderRadius: 4, marginBottom: 18, boxShadow: "0 10px 24px rgba(0,0,0,.15)" }} />}
              {file ? (
                <a className="btn" href={file} style={{ width: "100%" }} target="_blank" rel="noopener">Download{r.kind === "report" ? " the report" : ""} (PDF)</a>
              ) : (
                <p className="notice" style={{ margin: 0 }}>The file will be added by the DIN team.</p>
              )}
              <dl>
                {r.pages && (<><dt>Format</dt><dd>PDF, {r.pages} pages</dd></>)}
                {summit && (<><dt>Edition</dt><dd>{summit.title}</dd></>)}
                {r.date && (<><dt>Published</dt><dd>{formatDate(r.date)}</dd></>)}
                {r.sectors.length > 0 && (<><dt>Sectors</dt><dd>{r.sectors.length === 4 ? "All four" : r.sectors.map((s) => c.sectors.find((x) => x.slug === s)?.name).join(", ")}</dd></>)}
              </dl>
              {r.citation && (
                <div style={{ marginTop: 18, padding: 14, background: "var(--pale)", borderRadius: 8 }}>
                  <p className="badge-label">CITE THIS {r.kind === "report" ? "REPORT" : "DOCUMENT"}</p>
                  <p className="small" style={{ margin: 0, lineHeight: 1.55 }}>{r.citation}</p>
                </div>
              )}
              <p className="badge-label" style={{ marginTop: 18 }}>RELATED</p>
              <p className="small" style={{ margin: 0, display: "grid", gap: 6 }}>
                {sector && <Link href={PATHS.sector(sector.slug)}>{sector.name} sector →</Link>}
                {summit && <Link href={PATHS.summit(summit.slug)}>{summit.title} →</Link>}
                <Link href={PATHS.resources}>All resources →</Link>
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
