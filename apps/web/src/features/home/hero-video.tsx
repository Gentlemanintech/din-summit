"use client";

import Image, { getImageProps } from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Play, X } from "lucide-react";

const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotionPreference(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

type HeroVideoProps = {
  previewSrc?: string;
  fullSrc?: string;
  fullEmbedSrc?: string;
  captionsSrc?: string;
  poster: string;
  backgroundStyle?: "forest" | "sage" | "ivory" | "teal";
  mobilePoster?: string;
  alt?: string;
  onOpenChange?: (open: boolean) => void;
};

export function HeroVideo({
  previewSrc,
  fullSrc,
  fullEmbedSrc,
  captionsSrc,
  poster,
  mobilePoster,
  backgroundStyle,
  alt = "",
  onOpenChange,
}: HeroVideoProps) {
  const container = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const inView = useRef(true);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [playerFailed, setPlayerFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeToMotionPreference,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );

  // Autoplay is best-effort: browser/device policy can still require a manual play.
  useEffect(() => {
    const element = preview.current;
    if (!element || !previewSrc) return;
    const updatePlayback = () => {
      if (
        reducedMotion ||
        dialog.current?.open ||
        document.hidden ||
        !inView.current
      ) {
        element.pause();
      } else {
        void element.play().catch(() => {
          /* Keep the poster visible if automatic playback is blocked. */
        });
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        inView.current = entry?.isIntersecting ?? false;
        updatePlayback();
      },
      { threshold: 0.1 },
    );
    if (container.current) observer.observe(container.current);
    document.addEventListener("visibilitychange", updatePlayback);
    updatePlayback();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      element.pause();
    };
  }, [previewSrc, reducedMotion]);

  useEffect(() => {
    if (open && player.current) {
      void player.current.play().catch(() => {
        /* Native controls remain available if playback is blocked. */
      });
    }
  }, [open]);

  useEffect(
    () => () => {
      onOpenChange?.(false);
    },
    [onOpenChange],
  );

  function openPlayer() {
    preview.current?.pause();
    setPlayerFailed(false);
    setOpen(true);
    onOpenChange?.(true);
    dialog.current?.showModal();
  }

  function closePlayer() {
    player.current?.pause();
    setOpen(false);
    onOpenChange?.(false);
    if (!reducedMotion && inView.current && !document.hidden) {
      void preview.current?.play().catch(() => {});
    }
  }

  return (
    <>
      <div ref={container} className="hero__media">
        {backgroundStyle ? (
          <div
            className={`hero__color-background hero__color-background--${backgroundStyle}`}
            aria-hidden="true"
          >
            <span />
            <span />
            <span />
          </div>
        ) : (
          <picture className="hero__picture">
            {mobilePoster && (
              <source
                media="(max-width: 760px)"
                srcSet={
                  getImageProps({
                    src: mobilePoster,
                    alt: "",
                    width: 900,
                    height: 1200,
                    sizes: "100vw",
                  }).props.srcSet
                }
              />
            )}
            <Image src={poster} alt={alt} fill sizes="100vw" priority />
          </picture>
        )}
        {previewSrc && !previewFailed && (
          <video
            ref={preview}
            crossOrigin="anonymous"
            className="hero__video"
            src={previewSrc}
            poster={poster}
            autoPlay={!reducedMotion}
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setPreviewFailed(true)}
          />
        )}
        {(fullSrc || fullEmbedSrc) && (
          <div className="hero__media-controls">
            <button
              className="hero__watch-button"
              onClick={openPlayer}
              aria-haspopup="dialog"
              aria-controls="hero-video-panel"
            >
              <span className="hero__play-icon">
                <Play size={19} aria-hidden="true" />
              </span>
              Watch full video
            </button>
          </div>
        )}
      </div>
      <dialog
        ref={dialog}
        id="hero-video-panel"
        className="video-panel"
        aria-labelledby="hero-video-title"
        onClose={closePlayer}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="video-panel__heading">
          <h2 id="hero-video-title">DIN Summit — the full film</h2>
          <button
            className="video-panel__close"
            aria-label="Close video"
            onClick={() => dialog.current?.close()}
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>
        <div className="video-panel__body">
          {open && fullEmbedSrc ? (
            <iframe
              src={fullEmbedSrc}
              title="DIN Summit full video"
              allow="autoplay; fullscreen"
              allowFullScreen
            />
          ) : open && fullSrc && !playerFailed ? (
            <video
              ref={player}
              crossOrigin="anonymous"
              src={fullSrc}
              poster={poster}
              controls
              playsInline
              preload="metadata"
              aria-label="DIN Summit full film"
              onError={() => setPlayerFailed(true)}
            >
              {captionsSrc && (
                <track
                  src={captionsSrc}
                  kind="captions"
                  srcLang="en"
                  label="English"
                  default
                />
              )}
            </video>
          ) : (
            <div className="video-panel__message">
              <Play size={36} strokeWidth={1.25} aria-hidden="true" />
              <h3>
                {playerFailed
                  ? "This video couldn’t be loaded."
                  : "The summit film is coming soon."}
              </h3>
              <p>
                {playerFailed
                  ? "Please try again in a moment."
                  : "Watch the full film here once it’s available."}
              </p>
              {playerFailed && (
                <button
                  className="button"
                  onClick={() => setPlayerFailed(false)}
                >
                  Try again
                </button>
              )}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
