"use client";
import { useId, useState } from "react";
import { useDocument, useEditDocument } from "@sanity/sdk-react";
import { homeHandle, fieldPath } from "./types";
export function PalettePicker({ slideKey }: { slideKey: string }) {
  const path = fieldPath(slideKey, "backgroundStyle");
  const { data } = useDocument<string>({ ...homeHandle, path });
  const edit = useEditDocument<string>({ ...homeHandle, path });
  const id = useId();
  const [error, setError] = useState("");
  return (
    <fieldset className="palette-picker">
      <legend>Choose a colour look</legend>
      <div className="palette-picker__grid">
        {["forest", "sage", "ivory", "teal"].map((palette) => (
          <label
            key={palette}
            className={`palette-swatch palette-swatch--${palette} ${(data || "forest") === palette ? "is-selected" : ""}`}
          >
            <input
              type="radio"
              name={id}
              checked={(data || "forest") === palette}
              onChange={() => {
                setError("");
                void edit(palette).catch(() =>
                  setError("The colour could not be saved."),
                );
              }}
            />
            <span className="palette-swatch__art" aria-hidden="true">
              <i />
              <i />
              <b />
            </span>
            <strong>
              {palette[0]?.toUpperCase()}
              {palette.slice(1)}
            </strong>
            <span className="palette-swatch__tick" aria-hidden="true">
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
