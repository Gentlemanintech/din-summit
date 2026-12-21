import Link from "next/link";
import type { SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";

export function SectorView({ c, slug }: { c: SiteContent; slug: string }) {
  const i = Math.max(0, c.sectors.findIndex((s) => s.slug === slug));
  const s = c.sectors[i];
  const next = c.sectors[(i + 1) % c.sectors.length];
  const lower = s.name.toLowerCase();
  return (
    <>
      <section className="section bg-teal on-dark">
        <div className="wrap">
          <p className="crumbs" style={{ color: "var(--on-dark-muted)" }}>
            <Link href={PATHS.home} style={{ color: "var(--on-dark)" }}>Home</Link> / Sectors / {s.name}
          </p>
          <nav aria-label="Sectors" className="chips" style={{ marginBottom: 32 }}>
            {c.sectors.map((x) => (
              <Link key={x.slug} href={PATHS.sector(x.slug)} className="chip" aria-current={x.slug === s.slug ? "page" : undefined}>{x.name}</Link>
            ))}
          </nav>
          <p className="eyebrow">{s.name.toUpperCase()}</p>
          <h1 className="h1" style={{ color: "#fff" }}>{s.headline}</h1>
          <p className="lead" style={{ marginBottom: 20 }}>{s.intro}</p>
          <Link href={PATHS.resource("din-summit-report-2025")} style={{ color: "var(--gold)", fontWeight: 800 }}>Read the sector chapter, 2025 Report →</Link>
          <p className="eyebrow" style={{ marginTop: 48 }}>THE PICTURE TODAY</p>
          <div className="stat-list">
            {s.stats.map((x) => (
              <div className="stat" key={x.n}><span className="n">{x.n}</span><span className="t">{x.t}</span></div>
            ))}
          </div>
          <p className="small" style={{ marginTop: 24, color: "var(--on-dark-muted)" }}>Source: DIN Summit 2025 Report, pre-summit sector workshops and summit panels.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid-2">
          <div>
            <h2 className="h2">What is holding investment back</h2>
            <ul className="item-list">{s.barriers.map((b) => <li key={b.h}><h3>{b.h}</h3><p>{b.t}</p></li>)}</ul>
          </div>
          <div>
            <h2 className="h2">Where the opportunity is</h2>
            <ul className="item-list">{s.opportunities.map((b) => <li key={b.h}><h3>{b.h}</h3><p>{b.t}</p></li>)}</ul>
          </div>
        </div>
      </section>
      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">How DIN works on {lower}</p>
          <h2 className="h2" style={{ marginBottom: 28 }}>The same three steps, every edition.</h2>
          <ol className="steps three">
            <li><span className="num">1</span><h3>Consult the experts</h3><p>Months before each summit, practitioners, regulators and financiers in {lower} map what is blocking projects and what would unblock them.</p></li>
            <li><span className="num">2</span><h3>Put it in front of decision-makers</h3><p>The findings set the summit agenda, so ministers, investors and developers debate real projects, not general principles.</p></li>
            <li><span className="num">3</span><h3>Track what was promised</h3><p>Commitments are recorded with a named owner and reported on at the next edition.</p></li>
          </ol>
          <div className="btn-row" style={{ marginTop: 32, justifyContent: "space-between" }}>
            <Link className="more" href={`${PATHS.resources}?sector=${s.slug}`}>All {lower} resources →</Link>
            <Link className="more" href={PATHS.sector(next.slug)}>Next sector: {next.name} →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
