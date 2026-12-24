/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { formatDate, partnersByRole, personBySlug, type Cycle, type SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { KIND } from "./home";

export function SummitView({ c, slug, cycle }: { c: SiteContent; slug: string; cycle: Cycle }) {
  const s = c.summits.find((x) => x.slug === slug) ?? c.summits[0];
  const upcoming = cycle.next?.slug === s.slug;
  const speakers = s.speakers.map((k) => personBySlug(c.people, k)).filter((p) => !!p);
  const photos = c.albums.filter((a) => a.summit === s.slug).flatMap((a) => a.photos).filter((p) => p.src);
  const docs = c.resources.filter((r) => r.summit === s.slug && r.kind !== "news");
  const partners = c.partners.filter((p) => p.summits.includes(s.slug) && p.role !== "convening");
  const sections = [
    ["overview", "Overview", true],
    ["outcomes", "Outcomes", s.outcomes.length > 0 || s.figures.length > 0],
    ["speakers", "Speakers", speakers.length > 0],
    ["photos", "Photos", photos.length > 0],
    ["downloads", "Downloads", docs.length > 0],
    ["partners", "Partners", partners.length > 0],
  ] as const;
  void partnersByRole;
  return (
    <>
      <section className="section bg-teal on-dark" style={{ position: "relative", overflow: "hidden" }}>
        {s.image.src && <img src={s.image.src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.18 }} />}
        <div className="wrap" style={{ position: "relative" }}>
          <p className="crumbs" style={{ color: "var(--on-dark-muted)" }}>
            <Link href={PATHS.summits} style={{ color: "var(--on-dark)" }}>Summits</Link> / {s.title}
          </p>
          <nav aria-label="Editions" className="chips" style={{ marginBottom: 28 }}>
            {c.summits.map((x) => (
              <Link key={x.slug} href={PATHS.summit(x.slug)} className="chip" aria-current={x.slug === s.slug ? "page" : undefined}>
                {x.edition} · {x.date.slice(0, 4)}
              </Link>
            ))}
          </nav>
          <p className="eyebrow">{s.title}{upcoming ? " · UPCOMING" : ""}</p>
          <h1 className="h1" style={{ color: "#fff", maxWidth: 900 }}>{s.theme}</h1>
          {s.subtitle && <p className="lead" style={{ fontSize: 21 }}>{s.subtitle}</p>}
          <dl className="facts">
            <div><dt>DATE</dt><dd>{formatDate(s.date)}</dd></div>
            <div><dt>VENUE</dt><dd>{s.venueLong || s.venue}</dd></div>
            {s.format && <div><dt>FORMAT</dt><dd>{s.format}</dd></div>}
            {s.participants && <div><dt>PARTICIPANTS</dt><dd>{s.participants}</dd></div>}
          </dl>
          {upcoming && cycle.requestsOpen && (
            <div className="btn-row" style={{ marginTop: 28 }}>
              <Link className="btn btn-gold" href={PATHS.request}>Request to participate</Link>
              {s.requestsClose && <span style={{ alignSelf: "center", color: "var(--on-dark)" }}>Requests close {formatDate(s.requestsClose)}</span>}
            </div>
          )}
        </div>
      </section>
      <nav className="tab-nav" aria-label="On this page">
        <div className="wrap">
          {sections.filter(([, , show]) => show).map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        </div>
      </nav>
      <section className="section" id="overview">
        <div className="wrap" style={{ maxWidth: 900, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
          {s.headline && <h2 className="h2">{s.headline}</h2>}
          <div className="prose">
            <p>{s.summary}</p>
            {s.summaryNote && <p>{s.summaryNote}</p>}
          </div>
        </div>
      </section>
      {(s.figures.length > 0 || s.outcomes.length > 0) && (
        <section className="section bg-pale" id="outcomes">
          <div className="wrap">
            <h2 className="h2">Outcomes and commitments</h2>
            {s.figures.length > 0 && (
              <div className="figures" style={{ margin: "24px 0 32px" }}>
                {s.figures.map((f) => (
                  <div className="figure" key={f.value}><div className="figure-value">{f.value}</div><p>{f.label}</p></div>
                ))}
              </div>
            )}
            <div className={s.outcomes.length % 4 === 0 ? "grid-4" : "grid-3"}>
              {s.outcomes.map((o, i) => {
                const pillar = c.pillars.find((p) => p.slug === o.pillar);
                return (
                  <div key={i} className="card" style={{ padding: 22 }}>
                    {o.figure && <p style={{ margin: "0 0 6px", fontSize: 28, fontWeight: 800, color: "var(--green)" }}>{o.figure}</p>}
                    <p style={{ margin: "0 0 10px", lineHeight: 1.55 }}>{o.text}</p>
                    {pillar && <Link className="small" href={PATHS.pillar(pillar.slug)} style={{ fontWeight: 800 }}>{pillar.title} →</Link>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
      {speakers.length > 0 && (
        <section className="section" id="speakers">
          <div className="wrap">
            <h2 className="h2">Speakers</h2>
            <div className="grid-4" style={{ marginTop: 24 }}>
              {speakers.map((p) => (
                <div key={p!.slug}>
                  {p!.photo ? <img src={p!.photo} alt="" style={{ width: "100%", aspectRatio: "1", objectFit: "cover", borderRadius: 10 }} /> : <div className="avatar-square initials" aria-hidden="true">{p!.name.split(" ").filter((w) => /^[A-Z]/.test(w) && !w.endsWith(".")).map((w) => w[0]).slice(0, 2).join("")}</div>}
                  <p className="person-name" style={{ marginTop: 12 }}>{p!.name}</p>
                  <p className="person-title">{p!.title}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {photos.length > 0 && (
        <section className="section bg-pale" id="photos">
          <div className="wrap">
            <div className="section-head"><h2 className="h2">From {s.title.replace("DIN ", "")}</h2><Link className="more" href={`${PATHS.gallery}?edition=${s.slug}`}>See all photos →</Link></div>
            <div className="photo-grid">{photos.slice(0, 5).map((p) => <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />)}</div>
          </div>
        </section>
      )}
      {docs.length > 0 && (
        <section className="section" id="downloads">
          <div className="wrap" style={{ maxWidth: 900, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
            <h2 className="h2">Downloads</h2>
            {docs.map((r) => {
              const href = r.fileUrl || r.url;
              return (
                <div key={r.slug} className="card download" style={{ marginTop: 12 }}>
                  <div>
                    <p className="res-kind" style={{ color: "var(--leaf-text)" }}>{KIND[r.kind]}</p>
                    <strong>{r.title}</strong>
                    <p className="small muted" style={{ margin: "4px 0 0" }}>{r.meta}</p>
                  </div>
                  {href ? <Link className="btn btn-outline" href={r.kind === "report" ? PATHS.resource(r.slug) : href}>{r.kind === "video" ? "Watch" : "Open"}</Link> : <span className="small muted" style={{ whiteSpace: "nowrap" }}>Coming soon</span>}
                </div>
              );
            })}
          </div>
        </section>
      )}
      {partners.length > 0 && (
        <section className="section bg-pale" id="partners">
          <div className="wrap">
            <h2 className="h2" style={{ marginBottom: 24 }}>Partners of this edition</h2>
            <div className="logo-row">
              {partners.map((p) => (p.logo ? <img key={p.slug} src={p.logo} alt={p.name} /> : <span key={p.slug} className="name-chip">{p.name}</span>))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
