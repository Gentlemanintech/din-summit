import { SUMMIT_REGISTRATION_DEFAULTS } from "./model.ts";
import type {
  CollectionKey,
  Outcome,
  Partner,
  PartnerRole,
  Person,
  Pillar,
  Readiness,
  SingletonKey,
  SiteContent,
  Summit,
} from "./model.ts";
import { COLLECTIONS, SINGLETONS } from "./model.ts";

/** A stored document: `id` is "home" for singletons, "pillars/<slug>" for collection items. */
export type StoredDoc = { id: string; data: Record<string, unknown>; deleted?: boolean };

export function docId(kind: SingletonKey | CollectionKey, slug?: string) {
  return slug ? `${kind}/${slug}` : kind;
}

export function parseDocId(id: string): { kind: SingletonKey | CollectionKey; slug?: string } | null {
  const [kind, slug] = id.split("/");
  if ((SINGLETONS as readonly string[]).includes(kind) && !slug) return { kind: kind as SingletonKey };
  if ((COLLECTIONS as readonly string[]).includes(kind) && slug) return { kind: kind as CollectionKey, slug };
  return null;
}

const SORT: Partial<Record<CollectionKey, (a: { [k: string]: unknown }, b: { [k: string]: unknown }) => number>> = {
  summits: (a, b) => String(b.date).localeCompare(String(a.date)),
  resources: (a, b) => Number(b.featured) - Number(a.featured) || String(b.date).localeCompare(String(a.date)),
  pillars: (a, b) => String(a.n).localeCompare(String(b.n)),
};

/** Lay saved documents over the defaults. Untouched fields keep the approved default copy. */
export function mergeContent(base: SiteContent, docs: StoredDoc[]): SiteContent {
  const out = structuredClone(base) as unknown as Record<string, unknown>;
  for (const doc of docs) {
    const ref = parseDocId(doc.id);
    if (!ref) continue;
    if (!ref.slug) {
      out[ref.kind] = { ...(out[ref.kind] as object), ...doc.data };
      continue;
    }
    const list = out[ref.kind] as { slug: string }[];
    const i = list.findIndex((x) => x.slug === ref.slug);
    if (doc.deleted) {
      if (i >= 0) list.splice(i, 1);
    } else if (i >= 0) list[i] = { ...list[i], ...doc.data, slug: ref.slug };
    else list.push({ ...blank(ref.kind as CollectionKey), ...doc.data, slug: ref.slug } as { slug: string });
  }
  // Summits saved before registration settings existed get the defaults.
  out.summits = (out.summits as Record<string, unknown>[]).map((s) => ({ ...SUMMIT_REGISTRATION_DEFAULTS, ...s }));
  for (const k of COLLECTIONS) {
    const sort = SORT[k];
    if (sort) (out[k] as Record<string, unknown>[]).sort(sort);
  }
  return out as unknown as SiteContent;
}

/** An empty item of a collection, so a newly added summit or resource renders without gaps. */
export function blank(kind: CollectionKey): Record<string, unknown> {
  switch (kind) {
    case "summits":
      return { edition: "", ordinal: "", title: "", theme: "", subtitle: "", date: "", venue: "", venueLong: "", format: "", participants: "", headline: "", summary: "", summaryNote: "", focus: "", image: { src: "", alt: "" }, requestsOpen: false, requestsClose: "", ...SUMMIT_REGISTRATION_DEFAULTS, figures: [], outcomes: [], speakers: [] };
    case "resources":
      return { kind: "report", title: "", date: "", publisher: "", meta: "", summary: "", url: "", fileUrl: "", pages: "", summit: "", sectors: [], featured: false, cover: "", body: [], highlights: [], targets: [], contents: [], citation: "" };
    case "albums":
      return { summit: "", title: "", credit: "", photos: [] };
    case "partners":
      return { name: "", role: "strategic", logo: "", logoOnDark: "", about: "", url: "", summits: [] };
    case "people":
      return { name: "", title: "", organisation: "", photo: "" };
    case "pillars":
      return { n: "", icon: "policy", title: "", promise: "", proof: "", intro: "", who: "", image: { src: "", alt: "" }, figures: [], does: [], objectives: [], cta: { label: "", href: "" } };
    case "sectors":
      return { name: "", teaser: "", headline: "", intro: "", stats: [], barriers: [], opportunities: [] };
  }
}

/* ---------- The summit calendar ---------- */

/** Today's date in Lagos as YYYY-MM-DD. */
export function lagosToday(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" }).format(now);
}

export type Cycle = {
  /** "upcoming": the next edition is announced. "between": nothing announced yet. */
  phase: "upcoming" | "between";
  next?: Summit;
  latest?: Summit;
  daysToGo?: number;
  requestsOpen: boolean;
};

export function summitCycle(summits: Summit[], today = lagosToday()): Cycle {
  const dated = summits.filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s.date));
  const future = dated.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = dated.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date));
  const next = future[0];
  const closed = next?.requestsClose && /^\d{4}-\d{2}-\d{2}$/.test(next.requestsClose) && next.requestsClose < today;
  const notYet = next?.requestsOpenFrom && /^\d{4}-\d{2}-\d{2}$/.test(next.requestsOpenFrom) && next.requestsOpenFrom > today;
  const requestsOpen = !!next && next.requestsOpen && !closed && !notYet;
  const daysToGo = next ? Math.round((Date.parse(next.date) - Date.parse(today)) / 86_400_000) : undefined;
  return { phase: next ? "upcoming" : "between", next, latest: past[0], daysToGo, requestsOpen };
}

/* ---------- Reading facts from the one place they live ---------- */

export function pillarOutcomes(summits: Summit[], pillar: string): (Outcome & { from: string })[] {
  return [...summits]
    .sort((a, b) => a.date.localeCompare(b.date))
    .flatMap((s) =>
      s.outcomes
        .filter((o) => o.pillar === pillar)
        .map((o) => ({ ...o, from: o.label || `${s.title.replace("DIN ", "")}, ${s.date.slice(0, 4)}` })),
    );
}

export function homepageFigures(summits: Summit[]) {
  return summits.flatMap((s) => s.figures.filter((f) => f.homepage));
}

export function partnersByRole(partners: Partner[], role: PartnerRole) {
  return partners.filter((p) => p.role === role);
}

export function personBySlug(people: Person[], slug: string): Person | undefined {
  return people.find((p) => p.slug === slug);
}

export function pillarBySlug(pillars: Pillar[], slug: string) {
  return pillars.find((p) => p.slug === slug);
}

export function formatDate(iso: string, style: "long" | "short" = "long") {
  if (!/^\d{4}-\d{2}(-\d{2})?$/.test(iso)) return iso;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d || 1));
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    day: d ? "numeric" : undefined,
    month: style === "long" ? "long" : "short",
    year: "numeric",
  }).format(date);
}

/* ---------- Readiness scoring ---------- */

export type Answer = 0 | 1 | 2;
export type ReadinessResult = {
  score: number;
  band: "Early stage" | "Developing" | "Advanced preparation";
  bandText: string;
  sections: { id: string; title: string; pct: number }[];
  gaps: { section: string; answer: "Partly" | "No"; guide: string }[];
};

const BAND_TEXT = {
  "Advanced preparation":
    "Most of the groundwork financiers look for is in place. Close the remaining gaps and the project is a strong candidate for introductions.",
  Developing: "The project is taking shape. A few important pieces are missing before financiers will engage seriously.",
  "Early stage": "The idea is there, but the basics still need documenting. Start with the definition and delivery questions.",
} as const;

/** Yes 2, Partly 1, No 0. Each section is weighted equally. Bands: 0–39, 40–69, 70–100. */
export function scoreReadiness(readiness: Readiness, answers: Answer[]): ReadinessResult {
  const ids = [...new Set(readiness.questions.map((q) => q.sec))];
  const sections = ids.map((id) => {
    const idx = readiness.questions.map((_, i) => i).filter((i) => readiness.questions[i].sec === id);
    const got = idx.reduce((s, i) => s + (answers[i] ?? 0), 0);
    return { id, title: readiness.questions[idx[0]].secTitle, pct: Math.round((got / (idx.length * 2)) * 100) };
  });
  const score = sections.length ? Math.round(sections.reduce((s, x) => s + x.pct, 0) / sections.length) : 0;
  const band = score >= 70 ? "Advanced preparation" : score >= 40 ? "Developing" : "Early stage";
  const gaps = readiness.questions.flatMap((q, i) =>
    answers[i] === 2 ? [] : [{ section: q.secTitle, answer: answers[i] === 1 ? ("Partly" as const) : ("No" as const), guide: q.guide }],
  );
  return { score, band, bandText: BAND_TEXT[band], sections, gaps };
}

export const PARTNER_ROLE_LABEL: Record<PartnerRole, string> = {
  convening: "Convening authority",
  "co-convener": "Co-convener",
  "lead-technical": "Lead technical partner",
  "engagement-technical": "Engagement technical partner",
  strategic: "Strategic partner",
  sponsor: "Sponsor or exhibitor",
};

/* ---------- Registration ---------- */

/** A short reference people can quote, e.g. DIN3-0142. */
export function participantReference(summit: Pick<Summit, "edition" | "slug">, id: number) {
  const n = (summit.edition || summit.slug.replace(/\D+/g, "")).split(".")[0] || "X";
  return `DIN${n}-${String(id).padStart(4, "0")}`;
}

/** Fills {placeholders} in an email. Unknown placeholders are left as they are, so mistakes are visible. */
export function renderTemplate(text: string, vars: Record<string, string>) {
  return text.replace(/\{([a-zA-Z]+)\}/g, (m, k: string) => (k in vars ? vars[k] : m));
}

export const EMAIL_PLACEHOLDERS: Record<string, string> = {
  name: "The person's first name",
  fullName: "The person's full name",
  summit: "Summit name",
  date: "Summit date",
  time: "Start time",
  venue: "Venue",
  reference: "Their reference, e.g. DIN3-0142",
  link: "Their personal link to confirm or manage their place",
  deadline: "Date they must confirm by",
  arrival: "Arrival notes from the summit settings",
  contact: "The secretariat's email address",
};

/** Whether something with show-from/show-until dates is showing today. Empty dates mean no limit. */
export function isShowing(from: string | undefined, until: string | undefined, today: string) {
  if (from && /^\d{4}-\d{2}-\d{2}$/.test(from) && today < from) return false;
  if (until && /^\d{4}-\d{2}-\d{2}$/.test(until) && today > until) return false;
  return true;
}

/** A number setting, kept within its limits; falls back when empty or not a number. */
export function clampCount(value: string | undefined, min: number, max: number, fallback: number) {
  const n = Number(String(value ?? "").trim());
  if (!Number.isInteger(n) || String(value ?? "").trim() === "") return fallback;
  return Math.min(max, Math.max(min, n));
}

/** A YouTube or Vimeo address as a privacy-friendly embed, or null if it isn't one. */
export type VideoProvider = "youtube" | "vimeo" | "drive";

export function videoEmbed(url: string): { provider: VideoProvider; src: string } | null {
  let u: URL;
  try {
    u = new URL(url.trim());
  } catch {
    return null;
  }
  const host = u.hostname.replace(/^www\.|^m\./, "");
  let id = "";
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "youtube-nocookie.com") id = u.searchParams.get("v") ?? u.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ?? "";
  if (id && /^[\w-]{6,20}$/.test(id)) return { provider: "youtube", src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0` };
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const v = u.pathname.match(/(\d{6,12})/)?.[1];
    if (v) return { provider: "vimeo", src: `https://player.vimeo.com/video/${v}?autoplay=1&dnt=1` };
  }
  // A Google Drive file shared with "anyone with the link".
  if (host === "drive.google.com") {
    const d = u.pathname.match(/^\/file\/d\/([\w-]{10,80})/)?.[1] ?? u.searchParams.get("id") ?? "";
    if (/^[\w-]{10,80}$/.test(d)) return { provider: "drive", src: `https://drive.google.com/file/d/${d}/preview` };
  }
  return null;
}

