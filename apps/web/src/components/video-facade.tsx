"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";

/**
 * Shows a cover photo and a play button. The YouTube or Vimeo player only loads
 * when someone presses play, so visitors aren't tracked just by opening the page.
 */
export function VideoFacade({ src, poster, title, provider }: { src: string; poster: string; title: string; provider: "youtube" | "vimeo" }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video-frame">
      {playing ? (
        <iframe src={src} title={title} allow="autoplay; fullscreen; picture-in-picture; encrypted-media" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <button type="button" className="video-cover" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
          {poster && <img src={poster} alt="" loading="lazy" />}
          <span className="video-play" aria-hidden="true">
            <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>
          </span>
          <span className="video-note">Plays from {provider === "youtube" ? "YouTube" : "Vimeo"}</span>
        </button>
      )}
    </div>
  );
}
