/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  clampCount,
  formatDate,
  HOME_LIMITS,
  isShowing,
  videoEmbed,
  homepageFigures,
  partnersByRole,
  personBySlug,
  type Cycle,
  type SiteContent,
} from "@din/content";
import { PATHS } from "@/lib/paths";
import { PillarIcon } from "@/components/pillar-icon";
import { HeroCarousel } from "@/components/hero-carousel";
import { VideoFacade } from "@/components/video-facade";

export function HomeView({ c, cycle, today }: { c: SiteContent; cycle: Cycle; today: string }) {
  const h = c.home;
  const next = cycle.phase === "upcoming" ? cycle.next : undefined;
  const latest = cycle.latest;
  const figures = homepageFigures(c.summits).slice(0, 4);
  const convener = personBySlug(c.people, h.convenerPerson);
  const second = personBySlug(c.people, h.secondPerson);
  const coConvener = partnersByRole(c.partners, "co-convener")[0];
  const lead = partnersByRole(c.partners, "lead-technical")[0];
  const technical = partnersByRole(c.partners, "engagement-technical")[0];
  const strategic = partnersByRole(c.partners, "strategic");
  const album = c.albums.find((a) => a.slug === h.galleryAlbum);
  const photoCount = clampCount(h.galleryCount, HOME_LIMITS.gallery.min, HOME_LIMITS.gallery.max, 5);
  const photos = h.galleryShow ? (album ? album.photos : c.albums.flatMap((a) => a.photos)).filter((p) => p.src).slice(0, photoCount) : [];
  const featured = h.resourcesShow ? c.resources.find((r) => r.featured) : undefined;
  const latestRes = c.resources.filter((r) => !r.featured).slice(0, clampCount(h.resourcesCount, HOME_LIMITS.resources.min, HOME_LIMITS.resources.max, 3));
  // Optional pieces: shown only when switched on, filled in, and inside their dates.
  const slides = (h.slides ?? []).filter((s) => s.headline && s.image?.src && isShowing(s.showFrom, s.showUntil, today)).slice(0, HOME_LIMITS.slides);
  const highlights = h.highlightsShow && isShowing(h.highlightsFrom, h.highlightsUntil, today) ? (h.highlights ?? []).filter((x) => x.title).slice(0, HOME_LIMITS.highlights) : [];
  const video = h.videoShow && isShowing(h.videoFrom, h.videoUntil, today) ? videoEmbed(h.videoUrl) : null;

  return (
    <>
      <HeroCarousel labels={[next ? next.title : h.heroHeadline, ...slides.map((x) => x.headline)]}>
        {next ? (
        <section className="hero" style={{ backgroundImage: `url(${next.image.src || h.heroImage.src})` }}>
          <div className="wrap">
            <div className="hero-text">
              <p className="hero-pill">
                NEXT SUMMIT{cycle.daysToGo !== undefined ? ` · IN ${cycle.daysToGo} ${cycle.daysToGo === 1 ? "DAY" : "DAYS"}` : ""}
              </p>
              <h1>
                {next.title}
                {next.theme ? `: ${next.theme}` : ""}
              </h1>
              <p className="hero-lead">
                {formatDate(next.date)}
                {next.venue ? ` · ${next.venue}` : ""} · A closed-door dialogue, by invitation
              </p>
              {(next.focus || next.requestsClose) && (
                <dl className="hero-facts">
                  {next.focus && (
                    <div>
                      <dt>FOCUS</dt>
                      <dd>{next.focus}</dd>
                    </div>
                  )}
                  {next.requestsClose && cycle.requestsOpen && (
                    <div>
                      <dt>REQUESTS CLOSE</dt>
                      <dd>{formatDate(next.requestsClose)}</dd>
                    </div>
                  )}
                </dl>
              )}
              <div className="btn-row">
                <Link className="btn btn-gold" href={cycle.requestsOpen ? PATHS.request : PATHS.summit(next.slug)}>
                  {cycle.requestsOpen ? "Request to participate" : "About this edition"}
                </Link>
                <Link className="btn btn-ghost" href={cycle.requestsOpen ? PATHS.summit(next.slug) : PATHS.request}>
                  {cycle.requestsOpen ? "About this edition" : "Get notified when requests open"}
                </Link>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <section className="hero" style={{ backgroundImage: `url(${h.heroImage.src})` }}>
          <div className="wrap">
            <div className="hero-text">
              {latest && (
                <p className="hero-eyebrow">
                  {latest.title} · held {formatDate(latest.date)} · {latest.venue}
                </p>
              )}
              <h1>{h.heroHeadline}</h1>
              <p className="hero-lead">{h.heroLead}</p>
              <div className="btn-row">
                <Link className="btn btn-gold" href={h.heroPrimary.href}>
                  {h.heroPrimary.label}
                </Link>
                <Link className="btn btn-ghost" href={h.heroSecondary.href}>
                  {h.heroSecondary.label}
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}
        {slides.map((x, i) => (
          <section key={i} className="hero" style={{ backgroundImage: `url(${x.image.src})` }}>
            <div className="wrap">
              <div className="hero-text">
                <h2 className="hero-title">{x.headline}</h2>
                {x.lead && <p className="hero-lead">{x.lead}</p>}
                {x.button?.href && x.button.label && (
                  <div className="btn-row">
                    <Link className="btn btn-gold" href={x.button.href}>{x.button.label}</Link>
                  </div>
                )}
              </div>
            </div>
          </section>
        ))}
      </HeroCarousel>

      <section aria-label="Convening authority" className="badge-wrap">
        <div className="wrap">
          <div className="badge">
            <div className="badge-main">
              <img src="/img/logos/ovp.png" alt="Seal of the Vice President of the Federal Republic of Nigeria" />
              <div>
                <p className="badge-label">CONVENED BY</p>
                <p className="badge-title">The Office of the Vice President</p>
                <p className="small muted" style={{ margin: 0 }}>Federal Republic of Nigeria</p>
              </div>
            </div>
            {coConvener && (
              <div className="badge-part">
                <p className="badge-label">CO-CONVENER</p>
                <img src={coConvener.logo} alt={coConvener.name} />
              </div>
            )}
            {lead && (
              <div className="badge-part">
                <p className="badge-label">LEAD TECHNICAL PARTNER</p>
                <img src={lead.logo} alt={lead.name} style={{ height: 32 }} />
              </div>
            )}
          </div>
        </div>
      </section>

      {highlights.length > 0 && (
        <section className="highlights-wrap" aria-label="Highlights">
          <div className="wrap">
            <ul className={`highlights n${highlights.length}`}>
              {highlights.map((x, i) => (
                <li key={i}>
                  <strong>{x.title}</strong>
                  {x.text && <p>{x.text}</p>}
                  {x.link?.href && x.link.label && <Link className="more" href={x.link.href}>{x.link.label} →</Link>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {figures.length > 0 && (
        <section className="section">
          <div className="wrap">
            <p className="eyebrow">{h.outcomesEyebrow}</p>
            <h2 className="h2" style={{ marginBottom: 32 }}>{h.outcomesHeading}</h2>
            <div className="figures">
              {figures.map((f) => (
                <div className="figure" key={f.value + f.label}>
                  <div className="figure-value">{f.value}</div>
                  <p>{f.label}</p>
                </div>
              ))}
            </div>
            <p className="source">Source: DIN Summit 2025 Report.</p>
          </div>
        </section>
      )}

      <section className="section bg-pale">
        <div className="wrap convener">
          {convener?.photo ? (
            <img className="portrait" src={convener.photo} alt={`Official portrait of ${convener.name}`} />
          ) : (
            <div className="portrait placeholder">Official portrait of H.E. the Vice President (to be supplied by the OVP)</div>
          )}
          <div>
            <p className="eyebrow">From the Convener</p>
            <p className="quote">“{h.convenerQuote}”</p>
            {convener && (
              <>
                <p className="person-name">{convener.name}</p>
                <p className="person-title">{convener.title}</p>
              </>
            )}
            {h.convenerLink.href && (
              <p style={{ marginTop: 18 }}>
                <Link className="more" href={h.convenerLink.href}>{h.convenerLink.label} →</Link>
              </p>
            )}
            {second && h.secondQuote && (
              <div className="second-voice">
                {second.photo ? <img className="avatar" src={second.photo} alt="" /> : <div className="avatar placeholder">Photo</div>}
                <div>
                  <p style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: "var(--teal-deep)" }}>“{h.secondQuote}”</p>
                  <p className="small" style={{ margin: 0 }}>
                    <strong>{second.name}</strong> · {second.title}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {video && (
        <section className="section" aria-labelledby="video-h">
          <div className="wrap video-band">
            <div>
              {h.videoEyebrow && <p className="eyebrow">{h.videoEyebrow}</p>}
              <h2 className="h2" id="video-h">{h.videoHeading}</h2>
              {h.videoBody && <p className="lead">{h.videoBody}</p>}
            </div>
            <VideoFacade src={video.src} provider={video.provider} title={h.videoHeading} poster={h.videoPoster?.src || h.heroImage.src} />
          </div>
        </section>
      )}

      <section className="section bg-teal">
        <div className="wrap speeds">
          <div>
            <p className="eyebrow">{h.speedsEyebrow}</p>
            <h2 className="h2">{h.speedsHeading}</h2>
            <p className="lead">{h.speedsBody}</p>
            <p style={{ marginTop: 20 }}>
              <Link href={PATHS.about} style={{ color: "var(--gold)", fontWeight: 800 }}>About the platform →</Link>
            </p>
          </div>
          <div className="grid-2">
            {[h.speedOne, h.speedTwo].map((s, i) => (
              <div className="speed" key={i}>
                <p className="label">SPEED {i ? "TWO" : "ONE"}</p>
                <h3>{s.a}</h3>
                <p>{s.b}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-pale" aria-labelledby="pillars-h">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our pillars</p>
              <h2 className="h2" id="pillars-h">{h.pillarsHeading}</h2>
              <p className="lead">{h.pillarsBody}</p>
            </div>
            <Link className="more" href={PATHS.pillar(c.pillars[0]?.slug ?? "")}>How the pillars work →</Link>
          </div>
          <ol className="flow" aria-label="How the pillars connect">
            {["Policy sets the rules", "Partners commit", "Projects get prepared", "Capital flows"].map((t, i) => (
              <li key={t}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {t}
              </li>
            ))}
          </ol>
          <div className="grid-4">
            {c.pillars.map((p) => (
              <Link key={p.slug} href={PATHS.pillar(p.slug)} className="card pillar-card">
                <div className="top">
                  <span className="pillar-icon">
                    <PillarIcon icon={p.icon} size={68} />
                  </span>
                  <span className="pillar-n" aria-hidden="true">{p.n}</span>
                </div>
                <h3>{p.title}</h3>
                <p>{p.promise}</p>
                {p.proof && (
                  <p className="proof">
                    <strong>So far:</strong> {p.proof}
                  </p>
                )}
                <span className="go">Explore the pillar →</span>
              </Link>
            ))}
          </div>
          <p className="pillars-tool">
            Bringing a project? <Link href={PATHS.readiness}>Check how ready it is for finance</Link>, part of the project origination pillar.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">Where the pillars apply</p>
              <h2 className="h2">{h.sectorsHeading}</h2>
              <p className="lead">{h.sectorsBody}</p>
            </div>
          </div>
          <div className="grid-4 sector-scroll">
            {c.sectors.map((s) => (
              <Link key={s.slug} href={PATHS.sector(s.slug)} className="card sector-card">
                <h3 className="h3">{s.name}</h3>
                <p>{s.teaser}</p>
                <span className="more">Read more →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-pale">
        <div className="wrap">
          <div className="section-head">
            <div>
              <p className="eyebrow">The summits</p>
              <h2 className="h2">{h.summitsHeading}</h2>
            </div>
            <Link className="more" href={PATHS.summits}>All summits →</Link>
          </div>
          <div className="grid-3">
            {next && (
              <Link href={PATHS.summit(next.slug)} className="card summit-card upcoming">
                <div>
                  <p className="kicker">UPCOMING{cycle.daysToGo !== undefined ? ` · IN ${cycle.daysToGo} DAYS` : ""}</p>
                  <h3 className="h3">{next.title}</h3>
                  <p style={{ margin: "0 0 6px", color: "#d9e5df" }}>{next.theme}</p>
                  <p style={{ margin: 0, color: "var(--on-dark-muted)" }}>
                    {formatDate(next.date)} · {next.venue}
                  </p>
                </div>
                {cycle.requestsOpen && <span className="btn btn-gold" style={{ alignSelf: "flex-start" }}>Request to participate</span>}
              </Link>
            )}
            {c.summits
              .filter((s) => s.slug !== next?.slug && s.date < (next?.date ?? "9999"))
              .slice(0, next ? 2 : 2)
              .map((s) => (
                <Link key={s.slug} href={PATHS.summit(s.slug)} className="card summit-card">
                  {s.image.src ? <img className="photo" src={s.image.src} alt={s.image.alt} /> : <div className="photo edition-panel" aria-hidden="true"><img src="/img/logos/din-emblem.png" alt="" /><span>{s.title}</span></div>}
                  <div className="body">
                    <p className="kicker">
                      {s.date.slice(0, 4)} · {s.venue}
                      {s.slug === latest?.slug ? (next ? " · Latest held" : " · Latest") : ""}
                    </p>
                    <h3 className="h3">{s.title}</h3>
                    <p className="small muted" style={{ margin: 0 }}>
                      {s.theme}
                      {s.subtitle ? `: ${s.subtitle}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
            {!next && (
              <div className="card summit-card tba">
                <p className="kicker">Next edition</p>
                <h3 className="h3">To be announced</h3>
                <p className="small muted" style={{ margin: 0 }}>
                  <Link href={PATHS.request}>Get notified when requests open →</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {photos.length > 0 && (
        <section className="section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <p className="eyebrow">Gallery</p>
                <h2 className="h2">{h.galleryHeading}</h2>
              </div>
              <Link className="more" href={PATHS.gallery}>Open the gallery →</Link>
            </div>
            <div className={`photo-grid n${photos.length}`}>
              {photos.map((p) => (
                <img key={p.src} src={p.src} alt={p.alt} loading="lazy" />
              ))}
            </div>
          </div>
        </section>
      )}

      {featured && (
        <section className="section bg-teal" aria-labelledby="res-h">
          <div className="wrap res-band on-dark">
            <div>
              <p className="eyebrow" id="res-h">Resources · Featured</p>
              <Link href={PATHS.resource(featured.slug)} className="res-feature">
                {featured.cover && <img src={featured.cover} alt="" />}
                <span>
                  <strong style={{ display: "block", fontSize: 22, lineHeight: 1.25, marginBottom: 8 }}>{featured.title}</strong>
                  <span style={{ display: "block", color: "var(--on-dark)", marginBottom: 12, lineHeight: 1.55 }}>{featured.summary}</span>
                  <span style={{ color: "var(--gold)", fontWeight: 800 }}>Read the report →</span>
                </span>
              </Link>
            </div>
            <div>
              <p className="eyebrow">Latest</p>
              <ul className="res-list">
                {latestRes.map((r) => (
                  <li key={r.slug}>
                    <Link href={r.url && /^https?:/.test(r.url) ? r.url : PATHS.resource(r.slug)}>
                      <span className="res-kind">{KIND[r.kind]}</span>
                      <strong>{r.title}</strong>
                      <span className="meta">{r.meta}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 16 }}>
                <Link href={PATHS.resources} style={{ color: "var(--gold)", fontWeight: 800 }}>All resources →</Link>
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2 className="h2">Convening and partners</h2>
            <Link className="more" href={PATHS.partners}>All partners →</Link>
          </div>
          <div className="grid-3" style={{ marginBottom: 36 }}>
            {[
              ["CONVENED BY", partnersByRole(c.partners, "convening")[0]],
              ["LEAD TECHNICAL PARTNER", lead],
              ["TECHNICAL PARTNER", technical],
            ].map(([label, p]) =>
              p && typeof p !== "string" ? (
                <div key={label as string}>
                  <p className="logo-label">{label as string}</p>
                  {p.role === "convening" ? (
                    <div className="logo-named">
                      <img src={p.logo} alt="" style={{ height: 52, width: "auto" }} />
                      <span>{p.name}<small>Federal Republic of Nigeria</small></span>
                    </div>
                  ) : (
                    <img src={p.logo} alt={p.name} style={{ height: 52, width: "auto" }} />
                  )}
                </div>
              ) : null,
            )}
          </div>
          {strategic.length > 0 && (
            <>
              <p className="logo-label">STRATEGIC PARTNERS{latest ? ` · ${latest.title.replace("DIN ", "").toUpperCase()}` : ""}</p>
              <div className="logo-row">
                {strategic.map((p) => (p.logo ? <img key={p.slug} src={p.logo} alt={p.name} /> : <span key={p.slug} className="name-chip">{p.name}</span>))}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="section-sm bg-green cta-band">
        <div className="wrap">
          <div>
            <h2>{h.ctaHeading}</h2>
            <p>{cycle.requestsOpen ? h.ctaOpen : h.ctaClosed}</p>
          </div>
          <div className="btn-row">
            <Link className="btn btn-gold" href={PATHS.request}>
              {cycle.requestsOpen ? "Request to participate" : "Get notified"}
            </Link>
            <a className="btn btn-ghost" href={c.settings.socialLinks[0]?.href ?? "#"} target="_blank" rel="noopener">
              Follow {c.settings.socialHandle}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export const KIND: Record<string, string> = {
  report: "REPORT",
  communique: "COMMUNIQUÉ",
  speech: "SPEECH",
  video: "VIDEO",
  news: "IN THE NEWS",
};
