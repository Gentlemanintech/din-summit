"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import {
  Landmark,
  Handshake,
  Construction,
  Coins,
  BookOpen,
  CalendarDays,
  Plus,
  Minus,
  ArrowUpRight,
} from "lucide-react";
import { pillars } from "@/content/pillars";

const icons = [
  Landmark,
  Handshake,
  Construction,
  Coins,
  BookOpen,
  CalendarDays,
];

export function PillarsSection() {
  const [selected, setSelected] = useState<number | null>(null);
  const cards = useRef<HTMLDivElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);

  useLayoutEffect(() => {
    const element = cards.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    element.classList.add("is-awaiting-entry");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.classList.remove("is-awaiting-entry");
          element.classList.add("has-entered");
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function closePillar() {
    setSelected(null);
    lastTrigger.current?.focus({ preventScroll: true });
  }
  return (
    <section
      className="pillars-section section-shell"
      id="pillars"
      aria-labelledby="pillars-heading"
    >
      <svg
        className="pillars-section__edge"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M0 40V38C260 38 420 38 610 21C810 3 944 0 1090 14C1218 26 1320 38 1440 38V40Z"
          fill="#E4EBE3"
        />
        <path
          d="M0 40V39C294 39 466 39 652 26C842 12 956 7 1105 20C1234 31 1336 39 1440 39V40Z"
          fill="white"
        />
      </svg>
      <svg
        className="pillars-section__architecture"
        viewBox="0 0 520 280"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M520 0H370C271 0 191 80 191 179v101h329V0Z" fill="#EAF0E9" />
        <g stroke="#175344" strokeWidth="1.2">
          <path d="M520 42H381c-80 0-145 65-145 145v93" />
          <path d="M520 65H381c-67 0-122 55-122 122v93" />
          <path d="M520 88H381c-55 0-99 44-99 99v93" />
          <path d="M520 111H381c-42 0-76 34-76 76v93" />
          <path d="M45 280v-38h64v-38h64v-38h64M109 280v-38h64v-38h64M173 280v-38h64" />
        </g>
        <circle cx="381" cy="187" r="5" fill="#175344" />
        <path d="M381 187h139" stroke="#175344" strokeWidth="1.2" />
      </svg>
      <div className="pillars-section__intro">
        <p className="eyebrow">The foundations of progress</p>
        <h2 id="pillars-heading">Six pillars. One shared ambition.</h2>
        <p className="section-introduction">
          Connecting policy, partnerships, projects and capital to advance
          Nigeria’s infrastructure transition.
        </p>
      </div>
      <div className="pillar-gallery__toolbar">
        <span>
          {selected === null
            ? "Six perspectives. Explore yours."
            : `Pillar ${pillars[selected]!.id} / 06`}
        </span>
        {selected !== null && (
          <button onClick={closePillar}>← All six pillars</button>
        )}
      </div>
      <div
        ref={cards}
        onAnimationEnd={(event) => {
          if (
            event.animationName === "pillar-panel-enter" &&
            event.target === event.currentTarget.lastElementChild
          )
            event.currentTarget.classList.remove("has-entered");
        }}
        className={`pillar-cards pillar-gallery${selected !== null ? " has-selection" : ""}`}
      >
        {pillars.map((pillar, index) => {
          const active = selected === index;
          const Icon = icons[index]!;
          return (
            <article
              className={`pillar-card${active ? " is-active" : ""}`}
              style={{ "--pillar-index": index } as CSSProperties}
              aria-hidden={selected !== null && !active}
              inert={selected !== null && !active}
              key={pillar.id}
            >
              <button
                className="pillar-card__trigger"
                aria-expanded={active}
                aria-controls={`pillar-content-${pillar.id}`}
                onClick={(event) => {
                  lastTrigger.current = event.currentTarget;
                  setSelected(active ? null : index);
                }}
              >
                <span className="pillar-card__number">{pillar.id}</span>
                <span className="pillar-card__toggle" aria-hidden="true">
                  {active ? <Minus size={18} /> : <Plus size={18} />}
                </span>
                <span className="pillar-card__illustration">
                  <Icon aria-hidden="true" strokeWidth={1} />
                </span>
                <span className="pillar-card__title">
                  <span>{pillar.title}</span>
                </span>
              </button>
              <div
                id={`pillar-content-${pillar.id}`}
                className="pillar-card__content"
                aria-hidden={!active}
                inert={!active}
              >
                <div className="pillar-card__content-inner">
                  <p>{pillar.description}</p>
                  <Link href={`/${pillar.slug}`}>
                    {pillar.action}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="interaction-hint">
        Select a pillar to open the full story. Return to all six to explore
        another.
      </p>
    </section>
  );
}
