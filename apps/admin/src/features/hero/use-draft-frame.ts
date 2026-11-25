"use client";
import { useEffect, useState, type RefObject } from "react";
import { posterUrl, type Poster } from "./types";
export const publicOrigin = new URL(
  process.env.NEXT_PUBLIC_PUBLIC_SITE_URL || "http://127.0.0.1:3000",
).origin;
export function useDraftFrame(
  home: Record<string, unknown>,
  frame: RefObject<HTMLIFrameElement | null>,
  selectedKey?: string,
) {
  const [ready, setReady] = useState(false),
    [rendered, setRendered] = useState("");
  const snapshot = JSON.stringify(home);
  useEffect(() => {
    function send() {
      const media = (home.heroMedia || {}) as Record<string, unknown>;
      const slides = Array.isArray(home.heroSlides) ? home.heroSlides : [];
      frame.current?.contentWindow?.postMessage(
        {
          type: "din:review-document",
          revision: snapshot,
          selectedKey,
          home: {
            ...home,
            heroSlides: slides.map((s) => ({ ...s, id: s._key })),
            heroMedia: {
              ...media,
              poster: posterUrl(media.poster as Poster) || undefined,
            },
          },
        },
        publicOrigin,
      );
    }
    function receive(event: MessageEvent) {
      if (
        event.origin !== publicOrigin ||
        event.source !== frame.current?.contentWindow
      )
        return;
      if (event.data?.type === "din:review-ready") {
        setReady(true);
        send();
      }
      if (event.data?.type === "din:review-rendered")
        setRendered(event.data.revision);
    }
    window.addEventListener("message", receive);
    if (ready) send();
    else
      frame.current?.contentWindow?.postMessage(
        { type: "din:preview-ping" },
        publicOrigin,
      );
    return () => window.removeEventListener("message", receive);
  }, [home, snapshot, selectedKey, frame, ready]);
  return { ready, rendered, snapshot };
}
