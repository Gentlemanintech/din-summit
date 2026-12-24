/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import type { Partner, SiteContent } from "@din/content";
import { PATHS } from "@/lib/paths";
import { PageHead } from "./page-head";

function Logos({ list }: { list: Partner[] }) {
  return (
    <div className="grid-4">
      {list.map((p) => (
        <div key={p.slug} className="card" style={{ padding: 22, display: "flex", flexDirection: "column", gap: 12, minHeight: 150, justifyContent: "center" }}>
          {p.logo ? <img src={p.logo} alt={p.name} style={{ height: 52, width: "auto", maxWidth: "100%", objectFit: "contain", alignSelf: "flex-start" }} /> : <strong style={{ fontSize: 17, color: "var(--teal-deep)" }}>{p.name}</strong>}
          {p.logo && p.about && <strong style={{ fontSize: 16, color: "var(--teal-deep)" }}>{p.name}</strong>}
          {p.about && <p className="small" style={{ margin: 0, color: "var(--body)" }}>{p.about}</p>}
        </div>
      ))}
    </div>
  );
}

export function PartnersView({ c }: { c: SiteContent }) {
  const by = (...roles: Partner["role"][]) => c.partners.filter((p) => roles.includes(p.role));
  const latest = [...c.summits].filter((s) => s.date <= new Date().toISOString().slice(0, 10)).sort((a, b) => b.date.localeCompare(a.date))[0];
  const strategic = by("strategic");
  const sponsors = by("sponsor");
  return (
    <>
      <PageHead eyebrow="Partners" title="The institutions behind the platform." lead="DIN Summit is convened by government and delivered with technical, strategic and private-sector partners who share one aim: more infrastructure, built faster and cleaner." />
      {[
        ["Convening", "Set the mandate and bring government to the table.", by("convening", "co-convener")],
        ["Technical", "Bring the evidence, the method and the coordination.", by("lead-technical", "engagement-technical")],
        [`Strategic partners${latest ? `, ${latest.title.replace("DIN ", "")}` : ""}`, "Back the edition and its focus on de-risking investment.", strategic],
      ].map(([title, sub, list], i) =>
        (list as Partner[]).length ? (
          <section key={i} className={`section-sm${i % 2 ? " bg-pale" : ""}`}>
            <div className="wrap">
              <h2 className="h2">{title as string}</h2>
              <p className="lead" style={{ marginBottom: 24 }}>{sub as string}</p>
              <Logos list={list as Partner[]} />
            </div>
          </section>
        ) : null,
      )}
      {sponsors.length > 0 && (
        <section className="section-sm bg-pale">
          <div className="wrap">
            <h2 className="h2">Sponsors and exhibitors, Summit 1.0</h2>
            <p className="lead" style={{ marginBottom: 24 }}>With thanks to the organisations that made the inaugural edition possible.</p>
            <div className="chips">{sponsors.map((p) => <span key={p.slug} className="name-chip">{p.name}</span>)}</div>
          </div>
        </section>
      )}
      <section className="section bg-teal">
        <div className="wrap split">
          <div>
            <p className="eyebrow">Partner with DIN</p>
            <h2 className="h2">Put your institution where the pipeline is shaped.</h2>
            <Link className="btn btn-gold" href={PATHS.contact} style={{ marginTop: 12 }}>Talk to the secretariat</Link>
          </div>
          <ul className="item-list" style={{ color: "#fff" }}>
            {[
              ["The right room", "Ministers, regulators, financiers and developers, curated for each edition's theme."],
              ["A say in the agenda", "Partners take part in the sector workshops that decide what the summit works on."],
              ["Commitments on the record", "What you pledge is published and tracked edition to edition, as APM Terminals' US$60M was."],
            ].map(([h, t]) => (
              <li key={h} style={{ borderColor: "rgba(255,255,255,.14)" }}><h3 style={{ color: "#fff" }}>{h}</h3><p style={{ color: "var(--on-dark)" }}>{t}</p></li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
