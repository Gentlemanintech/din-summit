"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useMemo, useState } from "react";
import type { SiteContent } from "@din/content";
import { PATHS, isExternal } from "@/lib/paths";
import { PageHead } from "./page-head";
import { KIND } from "./home";

const TYPES: [string, string][] = [["all", "All"], ["report", "Reports"], ["communique", "Communiqués"], ["speech", "Speeches"], ["video", "Videos"], ["news", "In the news"]];

export function ResourcesView({ c, initialSector = "" }: { c: SiteContent; initialSector?: string }) {
  const [type, setType] = useState("all");
  const [sector, setSector] = useState(initialSector);
  const [q, setQ] = useState("");
  const featured = c.resources.find((r) => r.featured);
  const items = useMemo(
    () =>
      c.resources.filter(
        (r) =>
          (type === "all" || r.kind === type) &&
          (!sector || r.sectors.includes(sector)) &&
          (!q || `${r.title} ${r.meta}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [c.resources, type, sector, q],
  );
  return (
    <>
      <PageHead eyebrow="Resources" title="The record of every edition." lead="Reports, communiqués, speeches, films and press coverage from DIN Summit. Free to read, download and cite." />
      {featured && (
        <section className="section-sm">
          <div className="wrap">
            <Link href={PATHS.resource(featured.slug)} className="card" style={{ display: "flex", gap: 28, padding: 28, alignItems: "center", color: "var(--ink)", flexWrap: "wrap" }}>
              {featured.cover && <img src={featured.cover} alt="" style={{ width: 140, borderRadius: 4, boxShadow: "0 10px 24px rgba(0,0,0,.18)" }} />}
              <span style={{ flex: "1 1 320px" }}>
                <span className="eyebrow" style={{ display: "block" }}>FEATURED REPORT</span>
                <strong style={{ display: "block", fontSize: 24, lineHeight: 1.25, color: "var(--teal-deep)", marginBottom: 8 }}>{featured.title}</strong>
                <span style={{ display: "block", color: "var(--body)", marginBottom: 12 }}>{featured.summary}</span>
                <span className="more">Read the summary →</span>
              </span>
            </Link>
          </div>
        </section>
      )}
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", alignItems: "flex-end", marginBottom: 8 }}>
            <div className="chips" role="group" aria-label="Type">
              {TYPES.map(([k, label]) => (
                <button key={k} className="chip" aria-pressed={type === k} onClick={() => setType(k)}>{label}</button>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <div className="field">
                <label htmlFor="sector">Sector</label>
                <select id="sector" value={sector} onChange={(e) => setSector(e.target.value)}>
                  <option value="">All sectors</option>
                  {c.sectors.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                </select>
              </div>
              <div className="field">
                <label htmlFor="q">Search</label>
                <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Title or publisher" />
              </div>
            </div>
          </div>
          <p className="small muted" aria-live="polite">{items.length} {items.length === 1 ? "item" : "items"}</p>
          <div>
            {items.map((r) => {
              const external = r.url && isExternal(r.url);
              const href = r.kind === "report" || (!r.url && !r.fileUrl) ? PATHS.resource(r.slug) : r.fileUrl || r.url;
              const soon = !r.url && !r.fileUrl && r.kind !== "report";
              return (
                <article key={r.slug} className="resource-row">
                  <span className="kind">{KIND[r.kind]}</span>
                  <div>
                    <h3>{soon ? r.title : <Link href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{r.title}</Link>}</h3>
                    <p className="meta">{r.meta}</p>
                  </div>
                  <span className="action">
                    {soon ? <span className="muted" style={{ whiteSpace: "nowrap" }}>Coming soon</span> : <Link href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})}>{external ? `Read on ${r.publisher} ↗` : r.kind === "video" ? "Watch →" : "Read →"}</Link>}
                  </span>
                </article>
              );
            })}
            {items.length === 0 && <p className="card" style={{ padding: 24, textAlign: "center" }}>Nothing matches those filters yet.</p>}
          </div>
        </div>
      </section>
    </>
  );
}
