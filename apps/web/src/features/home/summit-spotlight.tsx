"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SummitSpeakers } from "@/features/summit/summit-speakers";
import { summitPreview } from "@/content/summit-preview";

export function SummitSpotlight({
  content = summitPreview,
  variant = "home",
}: {
  content?: typeof summitPreview;
  variant?: "home" | "page";
}) {
  const section = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState(0);
  const ids = useId();
  const active = Math.min(selected, Math.max(0, content.priorities.length - 1));
  const priority = content.priorities[active];
  useEffect(() => {
    const element = section.current;
    if (
      !element ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    element.classList.add("is-motion-ready");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { threshold: 0.08 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  function moveTab(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = (index + 1) % content.priorities.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next =
        (index - 1 + content.priorities.length) % content.priorities.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = content.priorities.length - 1;
    else return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${ids}-tab-${next}`)?.focus();
  }
  return (
    <section
      ref={section}
      id="summit-spotlight"
      className={`summit-feature summit-feature--${variant}`}
      aria-labelledby={`${ids}-heading`}
    >
      <div className="section-shell summit-feature__inner">
        <header className="summit-feature__heading">
          <div>
            <p className="eyebrow">
              <span aria-hidden="true" />
              {variant === "home" ? content.eyebrow : "Inside the conversation"}
            </p>
            <h2 id={`${ids}-heading`}>
              {variant === "home"
                ? content.heading
                : "A meeting of perspectives. A platform for progress."}
            </h2>
          </div>
          <div className="summit-feature__intro">
            <p className="summit-feature__theme">{content.theme}</p>
            <p>{content.introduction}</p>
          </div>
        </header>
        {variant === "home" && (
          <div className="summit-feature__stage">
            <figure className="summit-feature__image">
              <Image
                src="/images/din-video-poster.jpg"
                alt="A participant listening during the DIN Summit film"
                fill
                sizes="(max-width: 760px) 100vw, 65vw"
              />
              <div className="summit-feature__image-shade" />
              <figcaption>
                <span>
                  People at the heart
                  <br />
                  of the transition.
                </span>
                <small>From the DIN Summit film</small>
              </figcaption>
            </figure>
            <div className="summit-feature__invitation">
              <span className="summit-feature__edition">
                A national platform. A shared ambition.
              </span>
              <p>{content.description}</p>
              <div className="summit-feature__next">
                <span className="summit-feature__live-dot" aria-hidden="true" />
                <div>
                  <h3>{content.note}</h3>
                  <p>{content.status}</p>
                </div>
              </div>
              <Link className="summit-feature__primary" href="/summit">
                Discover the summit
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
              <Link
                className="summit-feature__secondary"
                href="/summit/register"
              >
                Registration information
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
        <div className="summit-agenda" id="summit-agenda">
          <div className="summit-agenda__heading">
            <h3>The conversations that matter.</h3>
            <p>Three priorities. One shared direction.</p>
          </div>
          <div className="summit-agenda__body">
            <div
              className="summit-agenda__choices"
              role="tablist"
              aria-label="Summit priorities"
              aria-orientation="horizontal"
            >
              {content.priorities.map((item, index) => (
                <button
                  key={item.title}
                  role="tab"
                  id={`${ids}-tab-${index}`}
                  aria-controls={`${ids}-panel`}
                  aria-selected={active === index}
                  tabIndex={active === index ? 0 : -1}
                  onClick={() => setSelected(index)}
                  onKeyDown={(event) => moveTab(event, index)}
                >
                  <span className="summit-agenda__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <strong>{item.title}</strong>
                  <span className="summit-agenda__arrow">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
            {priority && (
              <div
                id={`${ids}-panel`}
                role="tabpanel"
                aria-labelledby={`${ids}-tab-${active}`}
                tabIndex={0}
                className="summit-agenda__detail"
              >
                <svg
                  className="summit-agenda__drawing"
                  viewBox="0 0 280 280"
                  aria-hidden="true"
                >
                  <path d="M60 280V140a110 110 0 0 1 220 0M82 280V140a88 88 0 0 1 176 0M104 280V140a66 66 0 0 1 132 0" />
                  <path d="M0 204h280M0 226h280M0 248h280" />
                  <circle cx="82" cy="204" r="6" />
                  <circle cx="236" cy="140" r="5" />
                </svg>
                <div
                  key={`${active}-${priority.title}`}
                  className="summit-agenda__story"
                >
                  <p className="summit-agenda__eyebrow">
                    <span>Priority {String(active + 1).padStart(2, "0")}</span>
                  </p>
                  <h4>{priority.title}</h4>
                  <p className="summit-agenda__description">
                    {priority.description}
                  </p>
                  <Link href={variant === "home" ? "/summit" : "/contact"}>
                    {variant === "home"
                      ? "Explore the conversation"
                      : "Discuss a partnership"}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
        <SummitSpeakers />
      </div>
    </section>
  );
}
