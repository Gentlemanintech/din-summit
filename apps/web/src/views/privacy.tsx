import type { SiteContent } from "@din/content";
import { PageHead } from "./page-head";

export function PrivacyView({ c }: { c: SiteContent }) {
  const p = c.privacy;
  return (
    <>
      <PageHead eyebrow="Privacy notice" title="How we handle your information." lead={`Last updated ${p.updated}`} />
      <section className="section-sm">
        <div className="wrap prose" style={{ maxWidth: 820, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
          {p.draftNote && <p className="notice">{p.draftNote}</p>}
          {p.sections.map((s) => (
            <div key={s.a}>
              <h2>{s.a}</h2>
              <p>{s.b}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
