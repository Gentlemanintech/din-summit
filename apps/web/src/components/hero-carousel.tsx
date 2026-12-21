"use client";
import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";

/** Seconds each slide stays before the next one, when playing on its own. */
const INTERVAL = 7000;

/**
 * Hero slides side by side. Moves on by itself every 7 seconds, and also by arrows,
 * dots, swipe or keyboard. It pauses while someone hovers, focuses or touches it,
 * stops for good once they choose a slide themselves, has a visible pause button,
 * and doesn't move at all for people who ask their device to reduce motion.
 */
export function HeroCarousel({ labels, children }: { labels: string[]; children: ReactNode }) {
  const slides = Children.toArray(children);
  const track = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  // "playing": moving on its own. "paused": the visitor pressed pause or took control.
  const [mode, setMode] = useState<"playing" | "paused">("playing");
  const [held, setHeld] = useState(false); // hover, focus or touch: wait, but don't stop for good
  const [reduce, setReduce] = useState(false);

  const go = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    const n = Math.max(0, Math.min(slides.length - 1, i));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: n * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  }, [slides.length]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const playing = mode === "playing" && !reduce && slides.length > 1;
  useEffect(() => {
    if (!playing || held) return;
    const t = setTimeout(() => {
      if (document.visibilityState !== "visible") return;
      go(at === slides.length - 1 ? 0 : at + 1);
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [playing, held, at, go, slides.length]);

  // Choosing a slide yourself stops the automatic movement.
  const choose = (i: number) => {
    setMode("paused");
    go(i);
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setAt(Math.round(el.scrollLeft / Math.max(1, el.clientWidth))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      el.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (slides.length < 2) return <>{slides}</>;
  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") choose(at + 1);
        if (e.key === "ArrowLeft") choose(at - 1);
      }}
      onMouseEnter={() => setHeld(true)}
      // The pointer may already be over the slides when the page opens, with no "enter" event.
      onMouseMove={() => {
        if (!held) setHeld(true);
      }}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setHeld(false);
      }}
      onTouchStart={() => setMode("paused")}
    >
      <div className="hero-track" ref={track}>
        {slides.map((s, i) => (
          <div key={i} className="hero-slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}: ${labels[i] ?? ""}`} inert={i !== at}>
            {s}
          </div>
        ))}
      </div>
      <div className="hero-controls">
        <button type="button" className="hero-arrow" onClick={() => choose(at === 0 ? slides.length - 1 : at - 1)} aria-label="Previous slide">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4 6.5 10l6 6" /></svg>
        </button>
        <div className="hero-dots">
          {slides.map((_, i) => (
            <button key={i} type="button" className="hero-dot" aria-label={`Slide ${i + 1}: ${labels[i] ?? ""}`} aria-current={i === at ? "true" : undefined} onClick={() => choose(i)} />
          ))}
        </div>
        <button type="button" className="hero-arrow" onClick={() => choose(at === slides.length - 1 ? 0 : at + 1)} aria-label="Next slide">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4l6 6-6 6" /></svg>
        </button>
        {!reduce && (
          <button type="button" className="hero-arrow hero-pause" onClick={() => setMode(playing ? "paused" : "playing")} aria-label={playing ? "Pause slides" : "Play slides"}>
            {playing ? (
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" /></svg>
            ) : (
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" className="fill" /></svg>
            )}
          </button>
        )}
        {/* Announce slide changes only when the visitor made them; automatic changes would interrupt screen readers. */}
        <span className="sr-only" aria-live={playing ? "off" : "polite"}>Slide {at + 1} of {slides.length}</span>
      </div>
    </section>
  );
}
