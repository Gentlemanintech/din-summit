/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { formatDate, type Cycle, type SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { PageHead } from "./page-head";

export function SummitsView({ c, cycle }: { c: SiteContent; cycle: Cycle }) {
  return (
    <>
      <PageHead eyebrow="Summits" title="Every edition, in one place." lead="DIN Summit meets once a year. Each edition starts from the commitments the last one made, so the platform builds on itself rather than starting over." />
      <section className="section-sm">
        <div className="wrap" style={{ display: "grid", gap: 24 }}>
          {cycle.phase === "between" && (
            <div className="card summit-card tba" style={{ minHeight: 0 }}>
              <p className="kicker">NEXT EDITION</p>
              <h2 className="h3">Date and theme to be announced.</h2>
              <p style={{ margin: 0 }}><Link className="more" href={PATHS.request}>Get notified when requests open →</Link></p>
            </div>
          )}
          {c.summits.map((s) => {
            const upcoming = cycle.next?.slug === s.slug;
            return (
              <article key={s.slug} className="card" style={{ display: "grid", gridTemplateColumns: "minmax(0,5fr) minmax(0,7fr)", overflow: "hidden", ...(upcoming ? { background: "var(--teal-deep)", color: "#fff", border: 0 } : {}) }}>
                {s.image.src ? (
                  <img src={s.image.src} alt={s.image.alt} style={{ width: "100%", height: "100%", objectFit: "cover", minHeight: 260 }} />
                ) : (
                  <div className="edition-panel" aria-hidden="true" style={{ minHeight: 260 }}><img src="/img/logos/din-emblem.png" alt="" /><span>{s.title}</span></div>
                )}
                <div style={{ padding: 32 }}>
                  <p className="eyebrow" style={upcoming ? { color: "var(--gold)" } : undefined}>
                    {s.date.slice(0, 4)} · {s.ordinal.toUpperCase()}
                    {upcoming && " · UPCOMING"}
                    {!upcoming && cycle.latest?.slug === s.slug && <span className="tag">LATEST</span>}
                  </p>
                  <h2 className="h2" style={upcoming ? { color: "#fff" } : undefined}>{s.title}</h2>
                  <p style={{ margin: "0 0 12px", fontWeight: 700 }}>{formatDate(s.date)} · {s.venueLong} · {s.format || s.participants}</p>
                  <p style={{ margin: "0 0 12px", fontSize: 18, fontStyle: "italic" }}>“{s.theme}{s.subtitle ? `: ${s.subtitle}` : ""}”</p>
                  <p style={{ margin: "0 0 20px", lineHeight: 1.6, color: upcoming ? "var(--on-dark)" : "var(--body)" }}>{s.focus || s.summary}</p>
                  <div className="btn-row">
                    <Link className={upcoming ? "btn btn-gold" : "btn btn-outline"} href={PATHS.summit(s.slug)}>Explore {s.title} →</Link>
                    {upcoming && cycle.requestsOpen && <Link className="btn btn-ghost" href={PATHS.request}>Request to participate</Link>}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
