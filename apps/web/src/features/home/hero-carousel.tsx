"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
} from "lucide-react";
import { heroSlides, type HeroSlide } from "@/content/hero-slides";
import { HeroVideo } from "./hero-video";

type Props = {
  slides?: readonly HeroSlide[];
  previewSrc?: string;
  fullSrc?: string;
  fullEmbedSrc?: string;
  captionsSrc?: string;
  poster: string;
  selectedId?: string;
  autoAdvance?: boolean;
};

export function HeroCarousel({
  slides = heroSlides,
  selectedId,
  autoAdvance = true,
  ...props
}: Props) {
  const [selected, setSelected] = useState(0);
  const activeIndex = selectedId
    ? Math.max(
        0,
        slides.findIndex((slide) => slide.id === selectedId),
      )
    : selected % slides.length;
  const slide = slides[activeIndex]!;
  const [videoOpen, setVideoOpen] = useState(false);
  const [interacting, setInteracting] = useState(false);
  useEffect(() => {
    if (
      !autoAdvance ||
      selectedId ||
      interacting ||
      videoOpen ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const timer = window.setInterval(() => {
      if (!document.hidden)
        setSelected((current) => (current + 1) % slides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [
    autoAdvance,
    selectedId,
    interacting,
    videoOpen,
    selected,
    slides.length,
  ]);
  function move(direction: number) {
    setSelected(
      (current) => (current + direction + slides.length) % slides.length,
    );
  }
  return (
    <section
      className={`hero hero--carousel hero--${slide.theme} hero-layout--${slide.layout || "signature"} ${slide.media?.type === "color" ? `hero-color-slide hero-palette--${slide.media.backgroundStyle || "forest"}` : ""}`}
      id="about"
      aria-label="DIN highlights"
      aria-roledescription="carousel"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={() => setInteracting(false)}
      onFocusCapture={() => setInteracting(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setInteracting(false);
      }}
    >
      <HeroVideo
        key={slide.id}
        {...(slide.media
          ? {
              poster: slide.media.image,
              backgroundStyle:
                slide.media.type === "color"
                  ? slide.media.backgroundStyle || "forest"
                  : undefined,
              mobilePoster: slide.media.mobileImage,
              alt: slide.media.alt || "",
              previewSrc:
                slide.media.type === "video"
                  ? slide.media.previewSrc
                  : undefined,
              fullSrc: slide.media.fullSrc,
              fullEmbedSrc: slide.media.fullEmbedSrc,
            }
          : {
              ...props,
              previewSrc: slide.theme === "film" ? props.previewSrc : undefined,
            })}
        onOpenChange={setVideoOpen}
      />
      {!slide.media &&
        slide.theme === "knowledge" &&
        (!slide.layout || slide.layout === "signature") && (
          <div className="hero-carousel__architecture" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
        )}
      <div className="hero-carousel__shade" aria-hidden="true" />
      <div className="section-shell hero-carousel__inner">
        <div
          key={slide.id}
          className="hero-carousel__copy"
          role="group"
          aria-roledescription="slide"
          aria-label={`${activeIndex + 1} of ${slides.length}: ${slide.label}`}
        >
          <p className="hero-carousel__eyebrow">
            <span />
            {slide.eyebrow}
          </p>
          {slide.layout === "announcement" && (
            <>
              <p className="hero-event-status">
                {slide.eventStatus || "The DIN Summit"}
              </p>
              <div className="hero-event-details">
                <span>
                  <CalendarDays size={15} aria-hidden="true" />
                  {slide.eventDate || "Date to be announced"}
                </span>
                <span>
                  <MapPin size={15} aria-hidden="true" />
                  {slide.eventLocation || "Venue to be announced"}
                </span>
              </div>
            </>
          )}
          <h1 id="hero-heading">{slide.title}</h1>
          <p className="hero-carousel__description">{slide.description}</p>
          {slide.layout === "announcement" && (
            <Link
              className="hero-carousel__action hero-event-action"
              href={slide.href}
            >
              {slide.action}
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          )}
        </div>
        <div className="hero-carousel__footer">
          <div
            className="hero-carousel__navigation"
            aria-label="Choose a highlight"
          >
            {slides.map((item, index) => (
              <button
                key={item.id}
                aria-label={`Show ${item.label}`}
                aria-pressed={activeIndex === index}
                onClick={() => setSelected(index)}
              >
                <span className="hero-carousel__track" />
                <span className="hero-carousel__slide-label">{item.label}</span>
              </button>
            ))}
          </div>
          {slide.layout !== "announcement" && (
            <Link className="hero-carousel__action" href={slide.href}>
              {slide.action}
              <ArrowUpRight size={19} aria-hidden="true" />
            </Link>
          )}

          <div className="hero-carousel__arrows">
            <span aria-live="polite" aria-atomic="true">
              0{activeIndex + 1}
              <span> / 0{slides.length}</span>
            </span>
            <button aria-label="Previous highlight" onClick={() => move(-1)}>
              <ArrowLeft size={18} />
            </button>
            <button aria-label="Next highlight" onClick={() => move(1)}>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
