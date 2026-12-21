"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useTransition } from "react";
import { EDITORS, validateDoc, type Field, type Kind } from "./editor-types";
import { discardDraft, saveDraft, sendForApproval, uploadFile } from "@/app/(console)/content/actions";
import { DeleteButton } from "./delete-button";
import { PreviewFrame } from "./preview-frame";
import { EmailPreview } from "./email-preview";

export type RefOptions = Record<string, { value: string; label: string }[]>;
type Data = Record<string, unknown>;

export function Editor(props: {
  id: string;
  kind: Kind;
  initial: Data;
  hasDraft: boolean;
  isNew: boolean;
  canPublish: boolean;
  refs: RefOptions;
  siteUrl: string;
  path: string;
  lastSaved: string | null;
  openApproval: number | null;
}) {
  const def = EDITORS[props.kind];
  const [data, setData] = useState<Data>(props.initial);
  const [status, setStatus] = useState<"saved" | "saving" | "unsaved" | "error">(props.hasDraft ? "saved" : "saved");
  const [hasDraft, setHasDraft] = useState(props.hasDraft);
  const [savedAt, setSavedAt] = useState(props.lastSaved);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const latest = useRef(data);
  const dirty = useRef(false);

  const save = useCallback(async () => {
    if (!dirty.current) return;
    dirty.current = false;
    setStatus("saving");
    try {
      const r = await saveDraft(props.id, latest.current);
      setSavedAt(r.savedAt);
      setHasDraft(true);
      setStatus(dirty.current ? "unsaved" : "saved");
    } catch {
      dirty.current = true;
      setStatus("error");
    }
  }, [props.id]);

  const update = (next: Data) => {
    setData(next);
    latest.current = next;
    dirty.current = true;
    setStatus("unsaved");
    clearTimeout(timer.current);
    timer.current = setTimeout(save, 900);
  };
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const problems = validateDoc(def, data);
  const statusText = {
    saved: hasDraft ? `Draft saved${savedAt ? ` ${new Date(savedAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}` : ""}. Not live yet.` : "No changes. This is what's live.",
    saving: "Saving…",
    unsaved: "Unsaved changes…",
    error: "Couldn't save. Check your connection; we'll retry when you type again.",
  }[status];

  const submit = () =>
    start(async () => {
      setError("");
      await save();
      try {
        await sendForApproval([props.id], note);
      } catch (e) {
        if (e && typeof e === "object" && "digest" in e && String((e as { digest: string }).digest).startsWith("NEXT_REDIRECT")) throw e;
        setError(e instanceof Error ? e.message : "Couldn't send it.");
      }
    });

  return (
    <>
      <div className="editor-bar">
        <div className="row" style={{ gap: 12 }}>
          <span className={`chip ${hasDraft ? "draft" : "live"}`}>{hasDraft ? "DRAFT" : "LIVE"}</span>
          <span className="small muted" role="status" aria-live="polite">{statusText}</span>
        </div>
        <div className="row">
          {props.openApproval && <Link className="btn secondary small" href={`/approvals/${props.openApproval}`}>Waiting for approval →</Link>}
          {hasDraft && !props.isNew && (
            <button className="btn secondary small" disabled={pending} onClick={() => confirm("Throw away the draft and go back to what's live?") && start(async () => { await discardDraft(props.id); location.reload(); })}>
              Discard draft
            </button>
          )}
          <button className="btn gold" disabled={pending || !hasDraft || status === "saving"} onClick={submit} title={hasDraft ? undefined : "Make a change first"}>
            {props.canPublish ? "Review & publish ↗" : "Send for approval ↗"}
          </button>
        </div>
      </div>
      {error && <p className="note error" role="alert">{error}</p>}
      <div className="editor">
        <div className="editor-form">
          {problems.length > 0 && (
            <div className="note warn" role="status">
              <strong>Before this can go live:</strong>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{problems.slice(0, 5).map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          )}
          {def.groups.map((g) => (
            <section key={g.title} className="card group">
              <h2>{g.title}</h2>
              <div className="grid">
                {g.fields.map((f) => (
                  <FieldInput key={f.key} field={f} value={data[f.key]} onChange={(v) => update({ ...data, [f.key]: v })} refs={props.refs} />
                ))}
              </div>
            </section>
          ))}
          <section className="card group">
            <h2>{props.canPublish ? "Publishing" : "Sending for approval"}</h2>
            <label className="field">
              Note for the {props.canPublish ? "record" : "publisher"} (optional)
              <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="What changed and why" />
            </label>
            {def.sensitive && <p className="note" style={{ marginTop: 12 }}>Changes here need a second person to approve them, even from a Publisher.</p>}
            {def.itemName && (
              <div style={{ margin: "18px 0 0", paddingTop: 16, borderTop: "1px solid var(--line)" }}>
                <DeleteButton id={props.id} itemName={def.itemName} title={String(data[def.titleField ?? "title"] || props.id)} live={!props.isNew} variant="full" />
              </div>
            )}
            <p className="tiny muted" style={{ margin: "12px 0 0" }}>
              <Link href={`/content/history?id=${encodeURIComponent(props.id)}`}>Version history and restore</Link>
            </p>
          </section>
        </div>
        {props.path ? <PreviewFrame siteUrl={props.siteUrl} path={props.path} docs={[{ id: props.id, data }]} /> : <EmailPreview data={data} />}
      </div>
    </>
  );
}

function FieldInput({ field: f, value, onChange, refs }: { field: Field; value: unknown; onChange: (v: unknown) => void; refs: RefOptions }) {
  const help = "help" in f && f.help ? <span className="help">{f.help}</span> : null;
  switch (f.kind) {
    case "note":
      return (
        <div className="note">
          <strong>{f.label}.</strong> {f.help} {f.href && <Link href={f.href}>{f.linkLabel ?? "Open"} →</Link>}
        </div>
      );
    case "text":
    case "url":
    case "date":
    case "number": {
      const v = String(value ?? "");
      return (
        <label className="field">
          {f.label}
          {help}
          <input type={f.kind === "url" ? "text" : f.kind} inputMode={f.kind === "url" ? "url" : undefined} value={v} onChange={(e) => onChange(e.target.value)} />
          {"max" in f && f.max ? <span className={`counter${v.length > f.max ? " over" : ""}`}>{v.length} / {f.max}</span> : null}
        </label>
      );
    }
    case "textarea": {
      const v = String(value ?? "");
      return (
        <label className="field">
          {f.label}
          {help}
          <textarea rows={Math.min(8, Math.max(3, Math.ceil(v.length / 70)))} value={v} onChange={(e) => onChange(e.target.value)} />
          {f.max ? <span className={`counter${v.length > f.max ? " over" : ""}`}>{v.length} / {f.max}</span> : null}
        </label>
      );
    }
    case "bool":
      return (
        <div className="spread" style={{ alignItems: "flex-start" }}>
          <span className="field" style={{ flex: 1 }}>{f.label}{help}</span>
          <button type="button" role="switch" aria-checked={!!value} aria-label={f.label} className="switch" onClick={() => onChange(!value)} />
        </div>
      );
    case "select":
      return (
        <label className="field">
          {f.label}
          {help}
          <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
            <option value="">Choose…</option>
            {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      );
    case "ref": {
      const options = refs[f.to] ?? [];
      if (f.multiple) {
        const list = Array.isArray(value) ? (value as string[]) : [];
        return (
          <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
            <legend style={{ fontWeight: 700, marginBottom: 6 }}>{f.label}</legend>
            {help}
            <div className="grid" style={{ gap: 6, marginTop: 6 }}>
              {options.map((o) => (
                <label key={o.value} className="row" style={{ fontWeight: 400 }}>
                  <input type="checkbox" checked={list.includes(o.value)} onChange={(e) => onChange(e.target.checked ? [...list, o.value] : list.filter((x) => x !== o.value))} />
                  {o.label}
                </label>
              ))}
            </div>
          </fieldset>
        );
      }
      return (
        <label className="field">
          {f.label}
          {help}
          <select value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
            <option value="">None</option>
            {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </label>
      );
    }
    case "link": {
      const v = (value as { label?: string; href?: string }) ?? {};
      return (
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 6 }}>{f.label}</legend>
          <div className="row" style={{ alignItems: "stretch" }}>
            <input className="input" style={{ flex: "1 1 160px" }} aria-label={`${f.label}: words on the button`} placeholder="Words on the button" value={v.label ?? ""} onChange={(e) => onChange({ ...v, label: e.target.value })} />
            <input className="input" style={{ flex: "1 1 160px" }} aria-label={`${f.label}: where it goes`} placeholder="/page or https://…" value={v.href ?? ""} onChange={(e) => onChange({ ...v, href: e.target.value })} />
          </div>
        </fieldset>
      );
    }
    case "pair": {
      const v = (value as { a?: string; b?: string }) ?? {};
      return (
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 6 }}>{f.label}</legend>
          <input className="input" aria-label={`${f.label}: ${f.a}`} placeholder={f.a} value={v.a ?? ""} onChange={(e) => onChange({ ...v, a: e.target.value })} />
          <textarea className="input" rows={2} aria-label={`${f.label}: ${f.b}`} placeholder={f.b} value={v.b ?? ""} onChange={(e) => onChange({ ...v, b: e.target.value })} style={{ marginTop: 8 }} />
        </fieldset>
      );
    }
    case "email": {
      const v = (value as { subject?: string; body?: string }) ?? {};
      return (
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="sr-only">{f.label}</legend>
          <label className="field">Subject<input value={v.subject ?? ""} onChange={(e) => onChange({ ...v, subject: e.target.value })} /></label>
          <label className="field" style={{ marginTop: 10 }}>Message<textarea rows={Math.min(16, Math.max(6, (v.body ?? "").split("\n").length + 1))} value={v.body ?? ""} onChange={(e) => onChange({ ...v, body: e.target.value })} /></label>
        </fieldset>
      );
    }
    case "image":
    case "file":
      return <UploadField field={f} value={value} onChange={onChange} />;
    case "strings": {
      const list = Array.isArray(value) ? (value as string[]) : [];
      return (
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 6 }}>{f.label}</legend>
          {help}
          <div className="grid" style={{ gap: 8, marginTop: 6 }}>
            {list.map((s, i) => (
              <div key={i} className="row" style={{ flexWrap: "nowrap", alignItems: "flex-start" }}>
                <textarea className="input" rows={s.length > 80 ? 3 : 1} aria-label={`${f.item} ${i + 1}`} value={s} onChange={(e) => onChange(list.map((x, k) => (k === i ? e.target.value : x)))} />
                <Move list={list} i={i} onChange={onChange} />
              </div>
            ))}
            <button type="button" className="btn secondary small" style={{ justifySelf: "start" }} onClick={() => onChange([...list, ""])}>+ Add {f.item}</button>
          </div>
        </fieldset>
      );
    }
    case "list": {
      const list = Array.isArray(value) ? (value as Data[]) : [];
      return (
        <fieldset className="field" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, marginBottom: 6 }}>{f.label}</legend>
          {help}
          <div className="grid" style={{ gap: 10, marginTop: 6 }}>
            {list.map((item, i) => (
              <div key={i} className="list-item">
                <div className="list-item-head">
                  <span>{f.item[0].toUpperCase() + f.item.slice(1)} {i + 1}</span>
                  <Move list={list} i={i} onChange={onChange} />
                </div>
                {f.of.map((sub) => (
                  <FieldInput key={sub.key} field={sub} value={item[sub.key]} refs={refs} onChange={(v) => onChange(list.map((x, k) => (k === i ? { ...x, [sub.key]: v } : x)))} />
                ))}
              </div>
            ))}
            {f.max && list.length >= f.max ? (
              <p className="tiny muted" style={{ margin: 0 }}>That&apos;s the most: {f.max} {f.item}s. Remove one to add another.</p>
            ) : (
              <button type="button" className="btn secondary small" style={{ justifySelf: "start" }} onClick={() => onChange([...list, Object.fromEntries(f.of.map((s) => [s.key, emptyValue(s)]))])}>
                + Add {f.item}{f.max ? ` (${list.length} of ${f.max})` : ""}
              </button>
            )}
          </div>
        </fieldset>
      );
    }
  }
}

/** A new list item's starting value, shaped like the field expects. */
function emptyValue(f: Field): unknown {
  if (f.kind === "bool") return false;
  if (f.kind === "image") return { src: "", alt: "" };
  if (f.kind === "link") return { label: "", href: "" };
  if (f.kind === "pair") return { a: "", b: "" };
  if (f.kind === "strings" || f.kind === "list") return [];
  return "";
}

function Move<T>({ list, i, onChange }: { list: T[]; i: number; onChange: (v: T[]) => void }) {
  const swap = (j: number) => {
    const next = [...list];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  };
  return (
    <span className="row" style={{ gap: 4, flexWrap: "nowrap" }}>
      <button type="button" className="icon-btn" aria-label="Move up" disabled={i === 0} onClick={() => swap(i - 1)}>↑</button>
      <button type="button" className="icon-btn" aria-label="Move down" disabled={i === list.length - 1} onClick={() => swap(i + 1)}>↓</button>
      <button type="button" className="icon-btn danger" aria-label="Remove" onClick={() => onChange(list.filter((_, k) => k !== i))}>Remove</button>
    </span>
  );
}

function UploadField({ field: f, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isObject = typeof value === "object" && value !== null;
  const src = isObject ? String((value as { src?: string }).src ?? "") : String(value ?? "");
  const alt = isObject ? String((value as { alt?: string }).alt ?? "") : "";
  const set = (next: string) => onChange(isObject ? { ...(value as object), src: next } : next);
  async function upload(file: File) {
    setBusy(true);
    setError("");
    const fd = new FormData();
    fd.append("file", file);
    try {
      set((await uploadFile(fd)).url);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed.");
    }
    setBusy(false);
  }
  const isImage = f.kind === "image";
  return (
    <div className="field">
      {f.label}
      {"help" in f && f.help && <span className="help">{f.help}</span>}
      <div className="image-field">
        {isImage ? (src ? <img src={src.startsWith("/media/") || src.startsWith("/img/") ? `${process.env.NEXT_PUBLIC_PUBLIC_SITE_URL ?? ""}${src}` : src} alt="" /> : <span className="empty" />) : null}
        <div className="grid" style={{ gap: 8, flex: 1 }}>
          <div className="row">
            <label className="btn secondary small" style={{ cursor: "pointer" }}>
              {busy ? "Uploading…" : src ? `Replace ${isImage ? "photo" : "file"}` : `Upload ${isImage ? "a photo" : "a PDF"}`}
              <input type="file" accept={isImage ? "image/jpeg,image/png,image/webp,image/svg+xml" : "application/pdf"} className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
            </label>
            {src && <button type="button" className="icon-btn danger" onClick={() => set("")}>Remove</button>}
          </div>
          {src && !isImage && <a className="tiny" href={src} target="_blank" rel="noopener">{src.split("/").pop()}</a>}
          {isObject && (
            <input className="input" aria-label={`${f.label}: description`} placeholder="Describe the photo for people who can't see it" value={alt} onChange={(e) => onChange({ ...(value as object), alt: e.target.value })} />
          )}
          {error && <span className="note error" role="alert">{error}</span>}
        </div>
      </div>
    </div>
  );
}
