"use client";
import { useEffect, useRef, useState } from "react";

type Doc = { id: string; data: Record<string, unknown>; deleted?: boolean };

/**
 * The public site, rendered with the unsaved draft. The site page listens for
 * messages from this console only and never shows the draft to anyone else.
 */
export function PreviewFrame({ siteUrl, path, docs, label = "Live preview" }: { siteUrl: string; path: string; docs: Doc[]; label?: string }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [nav, setNav] = useState({ base: path, at: path });
  const current = nav.base === path ? nav.at : path;
  const setCurrent = (at: string) => setNav({ base: path, at });
  const [scale, setScale] = useState(0.5);
  const origin = new URL(siteUrl).origin;
  const width = device === "desktop" ? 1280 : 390;

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== origin) return;
      if (e.data?.type === "din-preview-ready") setReady(true);
      if (e.data?.type === "din-preview-path" && typeof e.data.path === "string") setNav((n) => ({ base: n.base, at: e.data.path }));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [origin]);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => frame.current?.contentWindow?.postMessage({ type: "din-preview", docs, path: current }, origin), 150);
    return () => clearTimeout(t);
  }, [ready, docs, current, origin]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / width));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <aside className="card preview-panel" aria-label={label}>
      <div className="preview-bar">
        <span>{label} <span className="muted tiny">· {current}</span></span>
        <span className="row" style={{ gap: 8 }}>
          {current !== path && <button className="icon-btn" onClick={() => setCurrent(path)}>Back to this page</button>}
          <span className="seg" role="group" aria-label="Screen size">
            <button aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>Desktop</button>
            <button aria-pressed={device === "phone"} onClick={() => setDevice("phone")}>Phone</button>
          </span>
        </span>
      </div>
      <div className="frame-box" ref={box}>
        <iframe
          ref={frame}
          title={label}
          src={`${siteUrl}/preview?path=${encodeURIComponent(path)}`}
          style={{ width, height: `${100 / scale}%`, transform: `scale(${scale})`, left: device === "phone" ? `calc(50% - ${(width * scale) / 2}px)` : 0 }}
        />
        {!ready && <p className="note" style={{ position: "absolute", top: 16, left: 16, right: 16 }}>Loading the preview… If it doesn&apos;t appear, check that the public site is running at {siteUrl}.</p>}
      </div>
    </aside>
  );
}
