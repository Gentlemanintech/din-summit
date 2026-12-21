/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { READINESS_PILLAR, type Pillar, type Settings } from "@din/content";
import { PATHS } from "@/lib/paths";

export function SiteFooter({ settings, pillars }: { settings: Settings; pillars: Pillar[] }) {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-convening">
          <img src="/img/logos/ovp.png" alt="Seal of the Vice President of the Federal Republic of Nigeria" />
          <p>{settings.conveningLine}</p>
        </div>
        <div className="footer-cols">
          <div className="footer-about">
            <img src="/img/logos/din-emblem.png" alt="" />
            <p>{settings.footerBlurb}</p>
          </div>
          <div>
            <h2>PLATFORM</h2>
            <ul>
              <li><Link href={PATHS.about}>About</Link></li>
              <li><Link href={PATHS.summits}>Summits</Link></li>
              <li><Link href={PATHS.resources}>Resources</Link></li>
              <li><Link href={PATHS.gallery}>Gallery</Link></li>
              <li><Link href={PATHS.partners}>Partners</Link></li>
              <li><Link href={PATHS.request}>Request to participate</Link></li>
            </ul>
          </div>
          <div>
            <h2>OUR PILLARS</h2>
            <ul>
              {pillars.map((p) => (
                <li key={p.slug}>
                  <Link href={PATHS.pillar(p.slug)}>{p.title}</Link>
                  {p.slug === READINESS_PILLAR && (
                    <ul className="footer-sub">
                      <li><Link href={PATHS.readiness} style={{ color: "var(--gold)" }}>Project readiness check</Link></li>
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>CONTACT</h2>
            <ul>
              <li><a href={`mailto:${settings.email}`}>{settings.email}</a></li>
              <li><a href={`tel:${settings.phone.replace(/\s/g, "")}`}>{settings.phone}</a></li>
              <li>{settings.address}</li>
              <li>
                {settings.socialLinks.map((l, i) => (
                  <span key={l.href}>
                    {i > 0 && " · "}
                    <a href={l.href} rel="noopener" target="_blank">{l.label}</a>
                  </span>
                ))}
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-base">
          <span>© {new Date().getFullYear()} DIN Summit</span>
          <span>
            <Link href={PATHS.privacy}>Privacy notice</Link> · <Link href={PATHS.contact}>Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
