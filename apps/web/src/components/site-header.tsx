"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { formatDate, READINESS_PILLAR, type Cycle, type Pillar, type Sector, type Summit } from "@din/content";
import { PATHS } from "@/lib/paths";
import { PillarIcon } from "./pillar-icon";

type Props = { pillars: Pillar[]; sectors: Sector[]; summits: Summit[]; cycle: Cycle };
type Menu = "pillars" | "sectors" | "summits" | null;

export function SiteHeader({ pillars, sectors, summits, cycle }: Props) {
  const pathname = usePathname();
  // Menus remember the page they were opened on, so navigating closes them.
  const [open, setOpen] = useState<{ at: string; menu: Menu; mobile: boolean }>({ at: pathname, menu: null, mobile: false });
  const here = open.at === pathname;
  const menu = here ? open.menu : null;
  const mobile = here && open.mobile;
  const setMenu = (m: Menu | ((x: Menu) => Menu)) => setOpen((o) => ({ at: pathname, mobile: false, menu: typeof m === "function" ? m(o.at === pathname ? o.menu : null) : m }));
  const setMobile = (v: boolean) => setOpen({ at: pathname, menu: null, mobile: v });
  const ref = useRef<HTMLElement>(null);

  // Close menus when clicking elsewhere or pressing Escape.
  useEffect(() => {
    const close = () => setOpen((o) => ({ ...o, menu: null, mobile: false }));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen((o) => ({ ...o, menu: null }));
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);
  const cta = cycle.requestsOpen ? "Request to participate" : "Get notified";
  const toggle = (m: Menu) => setMenu((x) => (x === m ? null : m));

  return (
    <header className="site-header" ref={ref}>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="DIN Summit home">
          <img src="/img/logos/din-emblem.png" alt="" />
          <span>
            <strong>DIN Summit</strong>
            <span>Decarbonizing Infrastructure in Nigeria</span>
          </span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Link href={PATHS.about} aria-current={current(PATHS.about)}>
            About
          </Link>
          <div className="nav-item">
            <button className={`nav-trigger${pathname.startsWith("/pillars") ? " is-current" : ""}`} aria-expanded={menu === "pillars"} aria-controls="menu-pillars" onClick={() => toggle("pillars")}>
              Our pillars <Chevron />
            </button>
            {menu === "pillars" && (
              <div className="dropdown" id="menu-pillars">
                {pillars.map((p) => (
                  <Fragment key={p.slug}>
                    <Link href={PATHS.pillar(p.slug)} className="item">
                      <span className="icon-tile">
                        <PillarIcon icon={p.icon} size={32} />
                      </span>
                      <span>
                        <span className="item-title">
                          <span style={{ color: "var(--leaf-text)", marginRight: 6 }}>{p.n}</span>
                          {p.title}
                        </span>
                        <span className="item-sub">{p.promise}</span>
                      </span>
                    </Link>
                    {p.slug === READINESS_PILLAR && (
                      <Link href={PATHS.readiness} className="item-tool">
                        Project readiness check →
                      </Link>
                    )}
                  </Fragment>
                ))}
              </div>
            )}
          </div>
          <div className="nav-item">
            <button className={`nav-trigger${pathname.startsWith("/sectors") ? " is-current" : ""}`} aria-expanded={menu === "sectors"} aria-controls="menu-sectors" onClick={() => toggle("sectors")}>
              Sectors <Chevron />
            </button>
            {menu === "sectors" && (
              <div className="dropdown" id="menu-sectors" style={{ width: 360 }}>
                {sectors.map((x) => (
                  <Link key={x.slug} href={PATHS.sector(x.slug)} className="item item-plain" aria-current={current(PATHS.sector(x.slug))}>
                    <span>
                      <span className="item-title">{x.name}</span>
                      <span className="item-sub">{x.headline}</span>
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
          <div className="nav-item">
            <button className={`nav-trigger${pathname.startsWith("/summits") ? " is-current" : ""}`} aria-expanded={menu === "summits"} aria-controls="menu-summits" onClick={() => toggle("summits")}>
              Summits <Chevron />
            </button>
            {menu === "summits" && (
              <div className="dropdown" id="menu-summits" style={{ width: 380 }}>
                <SummitLinks summits={summits} cycle={cycle} />
                <div className="dropdown-foot">
                  <Link href={PATHS.summits}>All summits →</Link>
                </div>
              </div>
            )}
          </div>
          {(
            [
              ["Resources", PATHS.resources],
              ["Contact", PATHS.contact],
            ] as const
          ).map(([label, href]) => (
            <Link key={href} href={href} aria-current={current(href)}>
              {label}
            </Link>
          ))}
          <Link href={PATHS.request} className="btn header-cta">
            {cta}
          </Link>
        </nav>
        <button className="menu-button" aria-expanded={mobile} aria-controls="mobile-menu" onClick={() => setMobile(true)}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M2 4.5h14M2 9h14M2 13.5h14" />
          </svg>
          Menu
        </button>
      </div>
      {mobile && <MobileMenu {...{ pillars, sectors, summits, cycle, cta }} onClose={() => setMobile(false)} />}
    </header>
  );
}

function SummitLinks({ summits, cycle }: { summits: Summit[]; cycle: Cycle }) {
  return (
    <>
      {summits.map((s) => {
        const upcoming = cycle.next?.slug === s.slug;
        const latest = cycle.latest?.slug === s.slug;
        return (
          <Link key={s.slug} href={PATHS.summit(s.slug)} className={`item${upcoming ? " dark" : ""}`}>
            {s.image.src && !upcoming ? (
              <img className="thumb" src={s.image.src} alt="" />
            ) : (
              <span className="thumb" style={upcoming ? { background: "var(--gold)", color: "var(--teal-deep)" } : undefined}>
                {s.edition}
              </span>
            )}
            <span>
              <span className="item-title">
                {s.title}
                {upcoming && <span className="tag">UPCOMING</span>}
                {latest && !cycle.next && <span className="tag">LATEST</span>}
              </span>
              <span className="item-sub">
                {formatDate(s.date, "short")} · {s.venue}
                {upcoming && cycle.requestsOpen ? " · Requests open" : ""}
              </span>
            </span>
          </Link>
        );
      })}
    </>
  );
}

function MobileMenu({ pillars, sectors, summits, cycle, cta, onClose }: Props & { cta: string; onClose: () => void }) {
  const [open, setOpen] = useState<Menu>("pillars");
  const first = useRef<HTMLButtonElement>(null);
  useEffect(() => first.current?.focus(), []);
  return (
    <div className="mobile-menu" id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="mobile-menu-top">
        <Link href="/" className="brand" onClick={onClose}>
          <img src="/img/logos/din-emblem.png" alt="" style={{ width: 36, height: 36 }} />
          <strong>DIN Summit</strong>
        </Link>
        <button ref={first} className="menu-button" style={{ display: "inline-flex" }} onClick={onClose}>
          ✕ Close
        </button>
      </div>
      <nav aria-label="Main">
        <Link className="mm-row" href={PATHS.about} onClick={onClose}>
          About
        </Link>
        <button className="mm-row" aria-expanded={open === "pillars"} onClick={() => setOpen(open === "pillars" ? null : "pillars")}>
          Our pillars <span aria-hidden="true">{open === "pillars" ? "−" : "+"}</span>
        </button>
        {open === "pillars" && (
          <div className="mm-sub">
            {pillars.map((p) => (
              <Fragment key={p.slug}>
                <Link href={PATHS.pillar(p.slug)} onClick={onClose}>
                  <span className="icon-tile">
                    <PillarIcon icon={p.icon} size={28} />
                  </span>
                  <span>
                    <span style={{ color: "var(--leaf-text)", marginRight: 6 }}>{p.n}</span>
                    {p.title}
                  </span>
                </Link>
                {p.slug === READINESS_PILLAR && (
                  <Link href={PATHS.readiness} onClick={onClose} className="mm-tool">
                    Project readiness check →
                  </Link>
                )}
              </Fragment>
            ))}
          </div>
        )}
        <button className="mm-row" aria-expanded={open === "sectors"} onClick={() => setOpen(open === "sectors" ? null : "sectors")}>
          Sectors <span aria-hidden="true">{open === "sectors" ? "−" : "+"}</span>
        </button>
        {open === "sectors" && (
          <div className="mm-sub">
            {sectors.map((x) => (
              <Link key={x.slug} href={PATHS.sector(x.slug)} onClick={onClose}>
                {x.name}
              </Link>
            ))}
          </div>
        )}
        <button className="mm-row" aria-expanded={open === "summits"} onClick={() => setOpen(open === "summits" ? null : "summits")}>
          Summits <span aria-hidden="true">{open === "summits" ? "−" : "+"}</span>
        </button>
        {open === "summits" && (
          <div className="mm-sub dropdown-static">
            {summits.map((s) => (
              <Link key={s.slug} href={PATHS.summit(s.slug)} onClick={onClose}>
                <span className="thumb">{s.edition}</span>
                <span>
                  <span style={{ display: "block" }}>
                    {s.title}
                    {cycle.next?.slug === s.slug && <span className="tag">UPCOMING</span>}
                  </span>
                  <span style={{ fontSize: 14, fontWeight: 400, color: "var(--muted)" }}>
                    {formatDate(s.date, "short")} · {s.venue}
                  </span>
                </span>
              </Link>
            ))}
            <Link href={PATHS.summits} onClick={onClose} style={{ fontWeight: 800, color: "var(--green)" }}>
              All summits →
            </Link>
          </div>
        )}
        {(
          [
            ["Resources", PATHS.resources],
            ["Contact", PATHS.contact],
          ] as const
        ).map(([label, href]) => (
          <Link key={href} className="mm-row" href={href} onClick={onClose}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="mobile-menu-foot">
        <Link href={PATHS.request} className="btn" style={{ width: "100%" }} onClick={onClose}>
          {cta}
        </Link>
        <p style={{ margin: "14px 0 0", display: "flex", gap: 10, alignItems: "center", fontSize: 13, color: "var(--body)" }}>
          <img src="/img/logos/ovp.png" alt="" width={30} height={30} />
          Convened by the Office of the Vice President
        </p>
      </div>
    </div>
  );
}

function Chevron() {
  return (
    <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M2.5 4.5 6 8l3.5-3.5" />
    </svg>
  );
}
