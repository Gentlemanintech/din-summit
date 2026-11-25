"use client";
import { useId, useState } from "react";
import { useClient, useDocument, useEditDocument } from "@sanity/sdk-react";
import { PalettePicker } from "./palette-picker";
import { DraftField, PosterField } from "./hero-fields";
import { fieldPath, homeHandle, type Slide } from "./types";
export function SlideMediaFields({ slide }: { slide: Slide }) {
  const path = (name: string) => fieldPath(slide._key, name);
  return (
    <div className="slide-media-fields">
      <p className="editor-eyebrow">This slide’s media</p>
      <DraftField
        path={path("mediaType")}
        label="Background"
        options={[
          ...(!slide.mediaType
            ? [["", "Existing fallback (older slide)"]]
            : []),
          ["image", "Image"],
          ["video", "Video"],
          ["color", "Colour · no image or video"],
        ]}
        required={false}
      />
      {!slide.mediaType ? (
        <p className="editor-help">
          This older slide uses the legacy defaults. Choose Image or Video to
          give it independent media.
        </p>
      ) : (
        <>
          {slide.mediaType === "color" ? (
            <PalettePicker slideKey={slide._key} />
          ) : (
            <>
              <PosterField
                path={path("image")}
                label={
                  slide.mediaType === "video" ? "Video poster" : "Slide image"
                }
                focal
              />
              <PosterField
                path={path("mobileImage")}
                label="Phone image (optional)"
                focal
              />
              <DraftField
                path={path("imageAlt")}
                label="Image description (optional)"
                required={false}
                max={300}
                hint="Describe meaningful visual information; leave blank for a decorative background."
              />
            </>
          )}
          {slide.mediaType === "video" && (
            <>
              <PreviewUpload path={path("previewVideo")} />
              <DraftField
                path={path("previewSrc")}
                label="Or use a hosted short preview"
                required={false}
                kind="media"
                hint="Direct MP4/WebM link. An uploaded preview takes priority."
              />
            </>
          )}
          <details className="slide-full-video">
            <summary>Watch full video · optional</summary>
            <p className="editor-help">
              Available on image and video slides. Use a hosted full film;
              streaming uploads will be connected separately.
            </p>
            <DraftField
              path={path("fullSrc")}
              label="Full video · direct HTTPS URL"
              required={false}
              kind="https"
            />
            <DraftField
              path={path("fullEmbedSrc")}
              label="Or a full video embed"
              required={false}
              kind="embed"
              hint="Drive /preview, YouTube /embed or Vimeo player URL. A direct URL takes priority."
            />
          </details>
        </>
      )}
    </div>
  );
}
type Clip = { _type: "file"; asset: { _type: "reference"; _ref: string } };
async function duration(file: File): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file),
      video = document.createElement("video");
    let settled = false;
    const timeout = window.setTimeout(
      () => done(new Error("Could not read the clip.")),
      10000,
    );
    function done(result: number | Error) {
      if (settled) return;
      settled = true;
      video.onloadedmetadata = null;
      video.onerror = null;
      window.clearTimeout(timeout);
      video.removeAttribute("src");
      video.load();
      URL.revokeObjectURL(url);
      if (result instanceof Error) reject(result);
      else resolve(result);
    }
    video.preload = "metadata";
    video.onloadedmetadata = () => done(video.duration);
    video.onerror = () => done(new Error("Unsupported video format."));
    video.src = url;
  });
}
function PreviewUpload({ path }: { path: string }) {
  const { data } = useDocument<Clip>({ ...homeHandle, path });
  const edit = useEditDocument<Clip | null>({ ...homeHandle, path });
  const client = useClient({
    projectId: homeHandle.projectId,
    dataset: homeHandle.dataset,
    apiVersion: "2026-02-01",
  });
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const id = useId();
  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget,
      file = input.files?.[0];
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      if (
        !["video/mp4", "video/webm"].includes(file.type) ||
        file.size > 20 * 1024 * 1024
      )
        throw new Error("Choose an MP4 or WebM under 20 MB.");
      const seconds = await duration(file);
      if (!Number.isFinite(seconds) || seconds > 30)
        throw new Error(
          "Use a preview up to 30 seconds long. Link to the full film below.",
        );
      const asset = await client.assets.upload("file", file, {
        filename: file.name,
      });
      await edit({
        _type: "file",
        asset: { _type: "reference", _ref: asset._id },
      });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "The clip could not be uploaded.",
      );
    } finally {
      setBusy(false);
      input.value = "";
    }
  }
  return (
    <div className="draft-field">
      <label htmlFor={id}>Upload short preview</label>
      <input
        id={id}
        type="file"
        accept="video/mp4,video/webm"
        disabled={busy}
        onChange={upload}
      />
      <p className="field-help">
        {busy
          ? "Checking and uploading clip…"
          : data?.asset?._ref
            ? "Short preview attached · replaces the hosted preview URL."
            : "MP4/WebM · up to 30 seconds / 20 MB · plays muted."}
      </p>
      {data?.asset?._ref && (
        <button
          className="editor-remove"
          disabled={busy}
          onClick={() => {
            void edit(null).catch(() =>
              setError("Could not remove the preview."),
            );
          }}
        >
          Remove short preview
        </button>
      )}
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}
