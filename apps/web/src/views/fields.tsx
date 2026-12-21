"use client";
import type { ReactNode } from "react";

export function Field({ name, label, hint, error, type = "text", full, autoComplete, required = true, children, rows, defaultValue }: {
  name: string; label: string; hint?: string; error?: string; type?: string; full?: boolean; autoComplete?: string; required?: boolean; children?: ReactNode; rows?: number; defaultValue?: string;
}) {
  const id = `f-${name}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  const common = { id, name, required, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy };
  return (
    <div className={`field${full ? " full" : ""}`}>
      <label htmlFor={id}>{label}{!required && <span className="hint"> (optional)</span>}</label>
      {hint && <span className="hint" id={`${id}-hint`}>{hint}</span>}
      {children ? (
        <select {...common} defaultValue={defaultValue ?? ""}>{children}</select>
      ) : rows ? (
        <textarea {...common} rows={rows} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} />
      )}
      {error && <span className="field-error" id={`${id}-err`}>{error}</span>}
    </div>
  );
}

/** Hidden from people, tempting to bots. */
export function Honeypot() {
  return (
    <div className="hp" aria-hidden="true">
      <label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
    </div>
  );
}

export function FormMessage({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="alert" className="notice full" style={{ margin: 0, background: "#f8e3e3", color: "#8f2424" }}>{message}</p>;
}
