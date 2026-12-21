import "server-only";
import {
  COLLECTIONS,
  DEFAULT_CONTENT,
  EDITORS,
  mergeContent,
  parseDocId,
  type CollectionKey,
  type SiteContent,
  type SingletonKey,
} from "@din/content";
import { contentStore, type DocState } from "@din/db/store";

export type Kind = SingletonKey | CollectionKey;
export const isCollection = (k: string): k is CollectionKey => (COLLECTIONS as readonly string[]).includes(k);

export async function adminContent() {
  const store = contentStore();
  const states = await store.listStates();
  const published = states.filter((s) => s.published || s.publishedDeleted).map((s) => ({ id: s.id, data: s.published ?? {}, deleted: s.publishedDeleted }));
  const live = mergeContent(DEFAULT_CONTENT, published);
  const drafts = states.filter((s) => s.draftRev !== null && (s.draft || s.draftDeleted)).map((s) => ({ id: s.id, data: s.draft ?? {}, deleted: s.draftDeleted }));
  const working = mergeContent(live, drafts);
  return { store, states, live, working };
}

/** The document as it is live, and as it is in draft (if there is a draft). */
export function docData(content: SiteContent, id: string): Record<string, unknown> | undefined {
  const ref = parseDocId(id);
  if (!ref) return undefined;
  const value = (content as unknown as Record<string, unknown>)[ref.kind];
  if (!ref.slug) return value as Record<string, unknown>;
  return (value as { slug: string }[]).find((x) => x.slug === ref.slug) as Record<string, unknown> | undefined;
}

export function docTitle(content: SiteContent, id: string) {
  const ref = parseDocId(id);
  if (!ref) return id;
  const def = EDITORS[ref.kind];
  if (!ref.slug) return def.title;
  const data = docData(content, id);
  const name = data ? String(data[def.titleField ?? "title"] ?? ref.slug) : ref.slug;
  return `${def.itemName ? def.itemName[0].toUpperCase() + def.itemName.slice(1) : def.title}: ${name || ref.slug}`;
}

export function previewPath(id: string, content: SiteContent) {
  const ref = parseDocId(id);
  if (!ref) return "/";
  let path = EDITORS[ref.kind].preview.replace("{slug}", ref.slug ?? "");
  if (ref.kind === "people") path = "/";
  if (ref.kind === "albums") {
    const album = docData(content, id) as { summit?: string } | undefined;
    path = album?.summit ? `/gallery?edition=${album.summit}` : "/gallery";
  }
  return path;
}

export type ChangedField = { label: string; before: string; after: string };

/** A plain-language list of what differs between live and draft. */
export function changes(kind: Kind, live: Record<string, unknown> | undefined, draft: Record<string, unknown> | undefined, deleted: boolean): ChangedField[] {
  if (deleted) return [{ label: "Whole item", before: "On the website", after: "Removed" }];
  if (!live) return [{ label: "Whole item", before: "Not on the website yet", after: "New" }];
  const out: ChangedField[] = [];
  for (const group of EDITORS[kind].groups)
    for (const f of group.fields) {
      if (f.kind === "note") continue;
      const a = stable(live[f.key] ?? "");
      const b = stable(draft?.[f.key] ?? "");
      if (a !== b) out.push({ label: f.label, before: summarise(live[f.key]), after: summarise(draft?.[f.key]) });
    }
  return out;
}

/** JSON with sorted keys: Postgres jsonb does not keep key order. */
function stable(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object") return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable((v as Record<string, unknown>)[k])}`).join(",")}}`;
  return JSON.stringify(v);
}

function summarise(v: unknown): string {
  if (v === undefined || v === null || v === "") return "(empty)";
  if (typeof v === "boolean") return v ? "Yes" : "No";
  if (typeof v === "string") return v.length > 180 ? v.slice(0, 177) + "…" : v;
  if (Array.isArray(v)) return `${v.length} ${v.length === 1 ? "item" : "items"}`;
  if (typeof v === "object") {
    const o = v as Record<string, unknown>;
    if ("subject" in o) return `Subject: ${String(o.subject)} · ${String(o.body ?? "").length} characters`;
    if ("src" in o) return `${o.src ? "Photo" : "No photo"}${o.alt ? `: ${o.alt}` : ""}`;
    if ("label" in o) return `${o.label} → ${o.href}`;
    if ("a" in o) return `${o.a}: ${o.b}`;
  }
  return JSON.stringify(v).slice(0, 180);
}

export function stateFor(states: DocState[], id: string): DocState | undefined {
  return states.find((s) => s.id === id);
}
