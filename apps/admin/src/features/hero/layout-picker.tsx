"use client";
import { useId, useState } from "react";
import { useDocument, useEditDocument } from "@sanity/sdk-react";
import { homeHandle, fieldPath } from "./types";
const layouts = [
  { id: "signature", name: "Signature", hint: "Immersive · Default" },
  { id: "editorial", name: "Editorial split", hint: "Light panel · Image-led" },
  {
    id: "announcement",
    name: "Summit announcement",
    hint: "Event details · Green panel",
  },
] as const;
export function LayoutIllustration({ layout }: { layout: string }) {
  return (
    <svg
      viewBox="0 0 240 140"
      aria-hidden="true"
      className={`layout-illustration layout-illustration--${layout}`}
    >
      <rect width="240" height="140" fill="#e5ece1" />
      <path d="M0 104L63 40 105 78 154 24 240 103V140H0Z" fill="#b7c8ad" />
      <circle cx="193" cy="29" r="13" fill="#e8d9a8" />
      {layout === "signature" ? (
        <>
          <path d="M0 0H104L84 140H0Z" fill="#174f3e" opacity=".83" />
          <path d="M0 84H240V140H0Z" fill="#123f31" opacity=".62" />
          <g fill="#fff">
            <rect x="17" y="77" width="108" height="8" rx="1" />
            <rect x="17" y="90" width="84" height="8" rx="1" />
            <rect x="17" y="106" width="123" height="3" opacity=".6" />
            <rect x="17" y="118" width="45" height="11" rx="6" />
          </g>
        </>
      ) : layout === "editorial" ? (
        <>
          <path d="M0 0H121L111 140H0Z" fill="#faf9f1" />
          <g fill="#245340">
            <rect x="15" y="27" width="29" height="2" fill="#a99455" />
            <rect x="15" y="42" width="79" height="8" rx="1" />
            <rect x="15" y="55" width="67" height="8" rx="1" />
            <rect x="15" y="76" width="78" height="3" opacity=".5" />
            <rect x="15" y="83" width="67" height="3" opacity=".5" />
            <rect x="15" y="103" width="48" height="12" rx="6" />
          </g>
        </>
      ) : (
        <>
          <rect x="14" y="46" width="139" height="82" rx="2" fill="#174f3e" />
          <rect x="14" y="46" width="139" height="2" fill="#b9a365" />
          <g fill="white">
            <rect x="25" y="57" width="52" height="3" fill="#d4bf81" />
            <rect x="25" y="69" width="96" height="8" rx="1" />
            <rect x="25" y="81" width="76" height="8" rx="1" />
            <rect x="25" y="98" width="37" height="3" opacity=".6" />
            <rect x="70" y="98" width="38" height="3" opacity=".6" />
            <rect x="25" y="111" width="48" height="10" rx="5" />
          </g>
        </>
      )}
      <circle cx="218" cy="125" r="2" fill="#fff" />
      <circle cx="226" cy="125" r="2" fill="#fff" opacity=".5" />
    </svg>
  );
}
export function LayoutPicker({ slideKey }: { slideKey: string }) {
  const path = fieldPath(slideKey, "layout");
  const { data } = useDocument<string>({ ...homeHandle, path });
  const edit = useEditDocument<string>({ ...homeHandle, path });
  const name = useId();
  const [error, setError] = useState("");
  return (
    <fieldset className="layout-picker">
      <legend>Slide layout</legend>
      <p>Choose the composition. Image or video works with every layout.</p>
      <div className="layout-picker__options">
        {layouts.map((layout) => (
          <label
            key={layout.id}
            className={(data || "signature") === layout.id ? "is-selected" : ""}
          >
            <input
              type="radio"
              name={name}
              value={layout.id}
              checked={(data || "signature") === layout.id}
              onChange={() => {
                setError("");
                void edit(layout.id).catch(() =>
                  setError("The layout could not be saved. Please try again."),
                );
              }}
            />
            <LayoutIllustration layout={layout.id} />
            <span className="layout-picker__caption">
              <strong>{layout.name}</strong>
              <small>{layout.hint}</small>
            </span>
            <span className="layout-picker__check" aria-hidden="true">
              ✓
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
