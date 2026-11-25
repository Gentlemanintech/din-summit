"use client";
import { Suspense, useId, useState } from "react";
import { useClient, useDocument, useEditDocument } from "@sanity/sdk-react";
import { AssetLibrary } from "./media-library";
import { homeHandle, posterUrl, type Poster } from "./types";
type Props = {
  path: string;
  label: string;
  hint?: string;
  max?: number;
  multiline?: boolean;
  required?: boolean;
  kind?: "link" | "https" | "embed" | "media";
  options?: string[][];
};
function validUrl(value: string, kind: Props["kind"]) {
  if (!value || !kind) return true;
  if (
    (kind === "link" && (value.startsWith("#") || /^\/(?!\/)/.test(value))) ||
    (kind === "media" && /^\/(?!\/)/.test(value))
  )
    return true;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:") return false;
    return (
      kind !== "embed" ||
      [
        "drive.google.com",
        "www.youtube.com",
        "www.youtube-nocookie.com",
        "player.vimeo.com",
      ].includes(url.hostname)
    );
  } catch {
    return false;
  }
}
export function DraftField({
  path,
  label,
  hint,
  max,
  multiline,
  required = true,
  kind,
  options,
}: Props) {
  const id = useId();
  const { data } = useDocument<string>({ ...homeHandle, path });
  const edit = useEditDocument<string>({ ...homeHandle, path });
  const [error, setError] = useState("");
  const value = data || "";
  const issue =
    !value.trim() && required
      ? "This field is required before publication."
      : !validUrl(value, kind)
        ? "Enter a supported HTTPS URL or local destination."
        : "";
  const props = {
    id,
    value,
    "aria-describedby": `${id}-help`,
    "aria-invalid": !!issue,
    maxLength: max,
    onChange: (
      event: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setError("");
      void edit(event.target.value).catch(() =>
        setError(
          "Could not save this field. Check your connection and try again.",
        ),
      );
    },
  };
  return (
    <div className="draft-field">
      <label htmlFor={id}>{label}</label>
      {options ? (
        <select {...props}>
          {options.map(([key, name]) => (
            <option value={key} key={key}>
              {name}
            </option>
          ))}
        </select>
      ) : multiline ? (
        <textarea {...props} rows={4} />
      ) : (
        <input {...props} type="text" />
      )}
      <div id={`${id}-help`} className="field-help">
        {error || issue ? (
          <span className="field-error" role={error ? "alert" : undefined}>
            {error || issue}
          </span>
        ) : (
          hint && <span>{hint}</span>
        )}
        {max && (
          <span className="field-count">
            {value.length}/{max}
          </span>
        )}
      </div>
    </div>
  );
}
export function PosterField({
  path = "heroMedia.poster",
  label = "Video poster",
  focal = false,
}: {
  path?: string;
  label?: string;
  focal?: boolean;
}) {
  const { data } = useDocument<Poster>({
    ...homeHandle,
    path,
  });
  const edit = useEditDocument<Poster | null>({
    ...homeHandle,
    path,
  });
  const client = useClient({
    apiVersion: "2026-02-01",
    projectId: homeHandle.projectId,
    dataset: homeHandle.dataset,
  });
  const [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  const [library, setLibrary] = useState(false);
  const src = posterUrl(data);
  function setFocal(axis: "x" | "y", value: number) {
    setError("");
    void edit((current) =>
      current
        ? {
            ...current,
            hotspot: {
              _type: "sanity.imageHotspot",
              x: current.hotspot?.x ?? 0.5,
              y: current.hotspot?.y ?? 0.5,
              width: 0.01,
              height: 0.01,
              [axis]: Math.max(0.005, Math.min(0.995, value)),
            },
          }
        : current,
    ).catch(() => setError("The focal point could not be saved."));
  }
  const id = useId();
  async function upload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    setError("");
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
      file.size > 10 * 1024 * 1024
    ) {
      setError("Choose a JPG, PNG or WebP image under 10 MB.");
      return;
    }
    setBusy(true);
    try {
      const asset = await client.assets.upload("image", file, {
        filename: file.name,
      });
      await edit({
        _type: "image",
        asset: { _type: "reference", _ref: asset._id },
      });
    } catch {
      setError("The poster could not be uploaded. Please try again.");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }
  return (
    <div className="draft-field">
      <label htmlFor={id}>{label}</label>
      {src && (
        <div
          className="poster-thumbnail"
          style={{
            backgroundImage: `url("${src}?w=600&fit=max")`,
            backgroundPosition: `${(data?.hotspot?.x ?? 0.5) * 100}% ${(data?.hotspot?.y ?? 0.5) * 100}%`,
          }}
          role="img"
          aria-label="Current hero poster"
        />
      )}
      <input
        id={id}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        disabled={busy}
        onChange={upload}
      />
      <p className="field-help">
        {busy
          ? "Uploading poster…"
          : "JPG, PNG or WebP, up to 10 MB. Used while the video loads."}
      </p>
      <button
        className="editor-library-button"
        onClick={() => setLibrary(!library)}
      >
        {library ? "Close image library" : "Choose an existing image"}
      </button>
      {library && (
        <Suspense fallback={<p>Loading images…</p>}>
          <AssetLibrary
            onSelect={async (ref) => {
              try {
                await edit({
                  _type: "image",
                  asset: { _type: "reference", _ref: ref },
                });
                setLibrary(false);
              } catch {
                setError("The image could not be selected.");
              }
            }}
          />
        </Suspense>
      )}
      {src && focal && (
        <div className="image-focal">
          <p>Focal point · keep the important part in frame</p>
          {(["x", "y"] as const).map((axis) => (
            <label key={axis}>
              {axis === "x" ? "Horizontal" : "Vertical"}
              <input
                type="range"
                min="0"
                max="100"
                value={Math.round((data?.hotspot?.[axis] ?? 0.5) * 100)}
                onChange={(event) =>
                  setFocal(axis, Number(event.target.value) / 100)
                }
              />
              <span>{Math.round((data?.hotspot?.[axis] ?? 0.5) * 100)}%</span>
            </label>
          ))}
        </div>
      )}
      {src && (
        <button
          className="editor-remove"
          disabled={busy}
          onClick={() => {
            setError("");
            void edit(null).catch(() =>
              setError("The poster could not be removed."),
            );
          }}
        >
          Remove image
        </button>
      )}
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
