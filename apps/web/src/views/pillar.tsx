/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { pillarOutcomes, READINESS_PILLAR, type SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { PillarIcon } from "@/components/pillar-icon";

export function PillarView({ c, slug }: { c: SiteContent; slug: string }) {
  const p = c.pillars.find((x) => x.slug === slug) ?? c.pillars[0];
  const outs = pillarOutcomes(c.summits, p.slug);
  return (
    <>
      <section className="page-head" style={{ paddingBottom: 0 }}>
        <div className="wrap">
          <p className="eyebrow">Our pillars</p>
          <h2 className="h2" style={{ fontSize: 22, color: "var(--muted)", fontWeight: 700 }}>Four pillars. One path from policy to bankable projects.</h2>
          <nav aria-label="The four pillars" className="chips" style={{ margin: "20px 0 0", paddingBottom: 24, overflowX: "auto", flexWrap: "nowrap" }}>
            {c.pillars.map((x) => (
              <Link key={x.slug} href={PATHS.pillar(x.slug)} className="chip" aria-current={x.slug === p.slug ? "page" : undefined}>
                {x.n} {x.title}
              </Link>
            ))}
          </nav>
        </div>
      </section>
      <section className="section-sm">
        <div className="wrap split">
          <div>
            <div style={{ display: "flex", gap: 18, alignItems: "center", marginBottom: 18 }}>
              <span className="pillar-icon"><PillarIcon icon={p.icon} size={68} /></span>
              <span className="eyebrow" style={{ margin: 0 }}>Pillar {p.n}</span>
            </div>
            <h1 className="h1">{p.title}</h1>
            <p style={{ margin: "0 0 16px", fontSize: 22, lineHeight: 1.35, fontWeight: 700, color: "var(--green)" }}>{p.promise}</p>
            <p className="lead" style={{ marginBottom: 14 }}>{p.intro}</p>
            <p className="small muted"><strong style={{ color: "var(--ink)" }}>For:</strong> {p.who}</p>
          </div>
          {p.image.src && <img src={p.image.src} alt={p.image.alt} style={{ borderRadius: 10, aspectRatio: "4 / 3", objectFit: "cover", width: "100%" }} />}
        </div>
      </section>
      {p.slug === READINESS_PILLAR && (
        <section className="section-sm" aria-labelledby="readiness-h" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="readiness-band">
              <div>
                <p className="eyebrow" style={{ color: "var(--gold)" }}>Project readiness check</p>
                <h2 id="readiness-h">{c.readiness.teaserHeading}</h2>
                <p>{c.readiness.teaser}</p>
              </div>
              <div className="readiness-band-cta">
                <Link className="btn btn-gold" href={PATHS.readiness}>Start the readiness check</Link>
                <span>{c.readiness.questions.length} questions · about 5 minutes · private</span>
              </div>
            </div>
            {c.readiness.path.length > 0 && (
              <>
                <h2 className="h3" style={{ margin: "40px 0 16px" }}>{c.readiness.pathHeading}</h2>
                <ol className="project-path">
                  {c.readiness.path.map((step, i) => (
                    <li key={i}>
                      <span className="step-n" aria-hidden="true">{i + 1}</span>
                      <strong>{i === 0 ? <Link href={PATHS.readiness}>{step.a}</Link> : step.a}</strong>
                      {step.b && <p>{step.b}</p>}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </section>
      )}
      {p.figures.length > 0 && (
        <section className="section-sm bg-teal">
          <div className="wrap">
            <p className="eyebrow">Why it matters</p>
            <div className="grid-3">
              {p.figures.map((f) => (
                <div className="stat" key={f.a}>
                  <span className="n">{f.a}</span>
                  <span className="t">{f.b}</span>
                </div>
              ))}
            </div>
            <p className="small" style={{ marginTop: 24, color: "var(--on-dark-muted)" }}>Sources: DIN Summit 2025 report; DIN Summit strategic objectives, August 2026.</p>
          </div>
        </section>
      )}
      <section className="section">
        <div className="wrap split">
          <div>
            <h2 className="h2">What DIN does</h2>
            <ul className="item-list">
              {p.does.map((d) => (
                <li key={d.a}><h3>{d.a}</h3><p>{d.b}</p></li>
              ))}
            </ul>
          </div>
          <div>
            {outs.length > 0 && (
              <div className="card" style={{ padding: 24, background: "var(--pale)", border: 0 }}>
                <h2 className="h3">From the summits so far</h2>
                {outs.map((o, i) => (
                  <div key={i} className="card" style={{ padding: 16, marginTop: 10 }}>
                    <p className="eyebrow" style={{ margin: "0 0 4px", fontSize: 12 }}>{o.from}</p>
                    <p style={{ margin: 0, lineHeight: 1.5 }}>{o.figure && <strong>{o.figure} </strong>}{o.text}</p>
                  </div>
                ))}
              </div>
            )}
            {p.objectives.length > 0 && (
              <div style={{ marginTop: 24 }}>
                <p className="eyebrow">Serves these objectives</p>
                <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "grid", gap: 8 }}>
                  {p.objectives.map((o) => (
                    <li key={o.a}><strong style={{ color: "var(--leaf-text)" }}>{o.a}</strong> {o.b}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>
      <section className="section-sm bg-green cta-band">
        <div className="wrap">
          <div>
            <p className="eyebrow">Take part</p>
            <h2>Applied across energy, transport, urban development and agriculture.</h2>
          </div>
          <div className="btn-row">
            {p.cta.href && <Link className="btn btn-gold" href={p.cta.href}>{p.cta.label}</Link>}
            <Link className="btn btn-ghost" href={PATHS.sector(c.sectors[0]?.slug ?? "energy")}>See the four sectors →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
