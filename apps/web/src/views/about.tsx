/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { formatDate, PARTNER_ROLE_LABEL, type Cycle, type SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { PageHead } from "./page-head";

export function AboutView({ c, cycle }: { c: SiteContent; cycle: Cycle }) {
  const a = c.about;
  const convening = c.partners.filter((p) => ["convening", "co-convener", "lead-technical", "engagement-technical"].includes(p.role));
  const story = [...c.summits].sort((x, y) => x.date.localeCompare(y.date));
  return (
    <>
      <PageHead eyebrow={a.eyebrow} title={a.heading} lead={a.lead} />
      <section className="section-sm">
        <div className="wrap grid-2">
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">VISION</p>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, fontWeight: 600, color: "var(--teal-deep)" }}>{a.vision}</p>
          </div>
          <div className="card" style={{ padding: 28 }}>
            <p className="eyebrow">MISSION</p>
            <p style={{ margin: 0, fontSize: 19, lineHeight: 1.55, fontWeight: 600, color: "var(--teal-deep)" }}>{a.mission}</p>
          </div>
        </div>
      </section>
      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">Who convenes it</p>
          <h2 className="h2">{a.conveneHeading}</h2>
          <p className="lead" style={{ marginBottom: 32 }}>{a.conveneBody}</p>
          <div className="grid-4">
            {convening.map((p) => (
              <div key={p.slug} className="card" style={{ padding: 24, display: "flex", flexDirection: "column", gap: 12 }}>
                {p.logo && <img src={p.logo} alt="" style={{ height: 48, width: "auto", alignSelf: "flex-start" }} />}
                <p className="badge-label" style={{ margin: 0 }}>{PARTNER_ROLE_LABEL[p.role].toUpperCase()}</p>
                <h3 className="h3" style={{ margin: 0 }}>{p.name}</h3>
                <p className="small" style={{ margin: 0, color: "var(--body)", lineHeight: 1.55 }}>{p.about}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h2 className="h2" style={{ marginBottom: 28 }}>{a.cycleHeading}</h2>
          <ol className="steps">
            {a.cycle.map((s, i) => (
              <li key={s.a}>
                <span className="num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.a}</h3>
                <p>{s.b}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section bg-pale">
        <div className="wrap">
          <p className="eyebrow">The story so far</p>
          <ol className="item-list" style={{ maxWidth: 860 }}>
            {story.map((s) => (
              <li key={s.slug}>
                <p className="eyebrow" style={{ marginBottom: 6 }}>{formatDate(s.date).toUpperCase()} · {s.venueLong.toUpperCase()}</p>
                <h3><Link href={PATHS.summit(s.slug)}>{s.title}: {s.theme}</Link></h3>
                <p>{s.summary}</p>
              </li>
            ))}
            {cycle.phase === "between" && (
              <li>
                <p className="eyebrow" style={{ marginBottom: 6 }}>NEXT</p>
                <p>The next edition will be announced here.</p>
              </li>
            )}
          </ol>
        </div>
      </section>
      <section className="section-sm bg-green cta-band">
        <div className="wrap">
          <h2>Want your institution at the table?</h2>
          <div className="btn-row">
            <Link className="btn btn-gold" href={PATHS.request}>Request to participate</Link>
            <Link className="btn btn-ghost" href={PATHS.partners}>Become a partner</Link>
          </div>
        </div>
      </section>
    </>
  );
}
