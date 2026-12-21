"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useMemo, useState } from "react";
import type { SiteContent } from "@din/content";
import { PageHead } from "./page-head";

const TAGS = ["All sessions", "Arrivals", "Opening", "Plenary", "Panels", "Networking", "Group photos"];

export function GalleryView({ c, initialEdition = "all" }: { c: SiteContent; initialEdition?: string }) {
  const [edition, setEdition] = useState(initialEdition);
  const [tag, setTag] = useState("All sessions");
  const [open, setOpen] = useState<number | null>(null);
  const photos = useMemo(
    () =>
      c.albums
        .filter((a) => edition === "all" || a.summit === edition)
        .flatMap((a) => a.photos.filter((p) => p.src).map((p) => ({ ...p, credit: a.credit, summit: c.summits.find((s) => s.slug === a.summit) })))
        .filter((p) => tag === "All sessions" || p.tag === tag),
    [c, edition, tag],
  );
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % photos.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, photos.length]);
  const current = open !== null ? photos[open] : null;
  const editionName = c.summits.find((s) => s.slug === edition)?.title;
  return (
    <>
      <PageHead eyebrow="Gallery" title="Moments from every edition." lead="Photos and short films from the summits. Albums are added by the DIN team as each edition closes." />
      <section className="section-sm">
        <div className="wrap">
          <div className="chips" role="group" aria-label="Edition" style={{ marginBottom: 12 }}>
            <button className="chip" aria-pressed={edition === "all"} onClick={() => setEdition("all")}>All editions</button>
            {c.summits.map((s) => (
              <button key={s.slug} className="chip" aria-pressed={edition === s.slug} onClick={() => setEdition(s.slug)}>{s.title.replace("DIN ", "")} · {s.date.slice(0, 4)}</button>
            ))}
          </div>
          <div className="chips" role="group" aria-label="Session" style={{ marginBottom: 28 }}>
            {TAGS.map((t) => (
              <button key={t} className="chip" style={{ padding: "7px 12px", fontSize: 14 }} aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>
            ))}
          </div>
          {photos.length ? (
            <div className="masonry">
              {photos.map((p, i) => (
                <button key={p.src + i} onClick={() => setOpen(i)} aria-label={`Open photo: ${p.alt}`}>
                  <img src={p.src} alt={p.alt} loading="lazy" />
                </button>
              ))}
            </div>
          ) : (
            <p className="card" style={{ padding: 32, textAlign: "center", color: "var(--muted)" }}>
              {editionName ? `The ${editionName} album hasn't been added yet.` : "No photos match that filter yet."}
            </p>
          )}
        </div>
      </section>
      {current && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo">
          <button className="lightbox-close" onClick={() => setOpen(null)} aria-label="Close" autoFocus>×</button>
          <img src={current.src} alt={current.alt} />
          <p>{current.caption || current.alt}{current.summit ? ` · ${current.summit.title}, ${current.summit.venue}` : ""}{current.credit ? ` · Photo: ${current.credit}` : ""}</p>
          {photos.length > 1 && (
            <div className="lightbox-nav">
              <button className="btn btn-ghost" onClick={() => setOpen((open! - 1 + photos.length) % photos.length)}>← Previous</button>
              <button className="btn btn-ghost" onClick={() => setOpen((open! + 1) % photos.length)}>Next →</button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
