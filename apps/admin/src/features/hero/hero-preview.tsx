"use client";
import { useRef } from "react";
import { useDocument } from "@sanity/sdk-react";
import { homeHandle } from "./types";
import { useDraftFrame, publicOrigin } from "./use-draft-frame";
const emptyHome: Record<string, unknown> = {};
/** The same carousel as the public page, fed SDK-local draft edits. */
export function HeroDraftPreview({ selectedKey }: { selectedKey?: string }) {
  const { data } = useDocument<Record<string, unknown>>(homeHandle);
  const frame = useRef<HTMLIFrameElement>(null);
  const { ready, rendered, snapshot } = useDraftFrame(
    data || emptyHome,
    frame,
    selectedKey,
  );
  return (
    <>
      <iframe
        ref={frame}
        className="inline-hero-preview"
        src={`${publicOrigin}/review/homepage?mode=hero`}
        title="Live draft hero preview"
        allow="autoplay; fullscreen"
      />
      <p className="inline-preview-status" role="status">
        {!ready
          ? "Connecting to the public preview…"
          : rendered === snapshot
            ? "Showing your current draft edits"
            : "Updating preview…"}
      </p>
    </>
  );
}
