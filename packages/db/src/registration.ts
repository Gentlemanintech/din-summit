import { createHash, createHmac, randomBytes } from "node:crypto";
import QRCode from "qrcode";
import { and, asc, count, eq, gt, inArray, isNull, lt, or, sql } from "drizzle-orm";
import { formatDate, lagosToday, participantReference, renderTemplate, type EmailKind, type SiteContent, type Summit } from "@din/content";
import { db } from "./index.ts";
import { activity, contactMessage, notifySignup, participantRequest, readinessShare, type RequestStatus } from "./schema.ts";
import { sendMail } from "./mail.ts";

/**
 * Everything that happens to a participant after they press "Send": the
 * reference, the personal link, invitations, the entry pass, the waiting list,
 * reminders, and deleting their details after the summit. Shared by the public
 * site and the DIN Console so both follow exactly the same rules.
 */

export type Ctx = { content: SiteContent; siteUrl: string; actor: string };
type Row = typeof participantRequest.$inferSelect;

/** Personal details are deleted this many months after a summit. */
export const RETENTION_MONTHS = 12;

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const b64 = (s: string) => createHash("sha256").update(s).digest("base64url");

function secret() {
  const s = process.env.REGISTRATION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV === "production") throw new Error("REGISTRATION_SECRET must be set (32+ characters), the same in the site and the console.");
  return "din-development-only-registration-secret";
}

/**
 * The personal link token: built from the server secret and a random value kept
 * per person. Only its hash is used for lookups.
 */
export function linkToken(row: { id: number; linkNonce: string | null }) {
  if (!row.linkNonce) return null;
  return createHmac("sha256", secret()).update(`${row.id}.${row.linkNonce}`).digest("base64url");
}

/** A new personal link for this person (replaces any earlier one). */
function newLink(id: number) {
  const linkNonce = randomBytes(16).toString("base64url");
  const token = linkToken({ id, linkNonce })!;
  return { token, cols: { linkNonce, linkHash: sha(token) } };
}

/**
 * The entry pass is derived from the personal link, so the attendance page can
 * show the pass again without storing it. Its hash is what check-in looks up.
 */
export function passFor(linkToken: string) {
  return b64(`pass:${linkToken}`).slice(0, 32);
}

export const PASS_PREFIX = "DINPASS:";

export function passQr(linkToken: string, format: "png"): Promise<Buffer>;
export function passQr(linkToken: string, format: "svg"): Promise<string>;
export function passQr(linkToken: string, format: "png" | "svg") {
  const text = PASS_PREFIX + passFor(linkToken);
  return format === "png" ? QRCode.toBuffer(text, { width: 360, margin: 2 }) : QRCode.toString(text, { type: "svg", margin: 1 });
}

export function summitOf(content: SiteContent, slug: string) {
  return content.summits.find((s) => s.slug === slug);
}

export function capacityOf(summit: Summit) {
  const n = Number(String(summit.capacity ?? "").trim());
  return Number.isInteger(n) && n > 0 ? n : null;
}

/** Places held: confirmed, plus invitations still inside their deadline. */
export async function placesTaken(summitSlug: string, tx: Pick<typeof db, "select"> = db) {
  const [{ n }] = await tx
    .select({ n: count() })
    .from(participantRequest)
    .where(and(eq(participantRequest.summit, summitSlug), or(eq(participantRequest.status, "confirmed"), and(eq(participantRequest.status, "invited"), gt(participantRequest.confirmBy, new Date())))));
  return n;
}

function attendLink(ctx: Ctx, token: string) {
  return `${ctx.siteUrl.replace(/\/$/, "")}/attend/${token}`;
}

async function email(kind: EmailKind, row: Row, summit: Summit, ctx: Ctx, extra: { link?: string; attachments?: { filename: string; content: Buffer; contentType: string }[] } = {}) {
  if (!row.email) return;
  const t = ctx.content.emails[kind];
  const vars: Record<string, string> = {
    name: row.fullName.split(/\s+/)[0] ?? row.fullName,
    fullName: row.fullName,
    summit: summit.title,
    date: summit.date ? formatDate(summit.date) : "",
    time: summit.startTime || "To be confirmed",
    venue: summit.venueLong || summit.venue,
    reference: row.reference ?? "",
    link: extra.link ?? "",
    deadline: row.confirmBy ? `${row.confirmBy.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Africa/Lagos" })}, ${row.confirmBy.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" })} (Nigeria time)` : "",
    arrival: summit.arrivalNote ?? "",
    contact: ctx.content.settings.email,
  };
  const body = renderTemplate(t.body, vars).replace(/\n{3,}/g, "\n\n");
  await sendMail(row.email, renderTemplate(t.subject, vars), body, { bcc: ctx.content.emails.copyTo, attachments: extra.attachments });
}

async function log(actor: string, action: string, detail?: Record<string, unknown>) {
  await db.insert(activity).values({ actorName: actor, area: "participants", action, detail });
}

/** Serialises changes to one summit's places, so two people can't take the last place. */
async function withSummitLock<T>(summitSlug: string, fn: (tx: typeof db) => Promise<T>) {
  return db.transaction(async (tx) => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${"din-places:" + summitSlug}))`);
    return fn(tx as unknown as typeof db);
  });
}

export type NewRequest = {
  fullName: string;
  jobTitle: string;
  organisation: string;
  orgType: string;
  email: string;
  phone: string;
  sectors: string[];
  bring: string;
  answers: Record<string, string>;
  security: { nameOnId: string; idType: string; idNumber: string } | null;
};

/**
 * A new request from the public form. In "request" mode it waits for the team.
 * In "register" mode the place is confirmed straight away while places last,
 * otherwise the person joins the waiting list.
 */
export async function submitRequest(v: NewRequest, summit: Summit, ctx: Ctx) {
  const register = summit.registrationMode === "register";
  const row = await withSummitLock(summit.slug, async (tx) => {
    const cap = capacityOf(summit);
    const room = cap === null || (await placesTaken(summit.slug, tx)) < cap;
    const status: RequestStatus = register ? (room ? "confirmed" : "waitlist") : "waiting";
    const [inserted] = await tx
      .insert(participantRequest)
      .values({
        summit: summit.slug,
        ...v,
        status,
        consentAt: new Date(),
        ...(status === "confirmed" ? { confirmedAt: new Date(), decidedBy: "Registered online", decidedAt: new Date() } : {}),
      })
      .returning();
    const reference = participantReference(summit, inserted.id);
    // Everyone gets a personal link, so they can check or cancel their request.
    const link = newLink(inserted.id);
    const pass = status === "confirmed" ? { passHash: sha(passFor(link.token)) } : {};
    const [withRef] = await tx.update(participantRequest).set({ reference, ...link.cols, ...pass }).where(eq(participantRequest.id, inserted.id)).returning();
    return withRef;
  });
  const token = linkToken(row)!;
  if (row.status === "confirmed") await email("confirmed", row, summit, ctx, { link: attendLink(ctx, token), attachments: [await passAttachment(token)] });
  else if (row.status === "waitlist") await email("waitlist", row, summit, ctx, { link: attendLink(ctx, token) });
  else await email("received", row, summit, ctx, { link: attendLink(ctx, token) });
  return row;
}

async function passAttachment(token: string) {
  return { filename: "din-entry-pass.png", content: await passQr(token, "png"), contentType: "image/png" };
}

function confirmDeadline(summit: Summit) {
  const days = Math.max(1, Number(summit.confirmDays) || 7);
  let by = new Date(Date.now() + days * 864e5);
  // Never later than the day before the summit.
  if (summit.date) {
    const eve = new Date(`${summit.date}T23:59:00+01:00`);
    eve.setDate(eve.getDate() - 1);
    if (eve < by && eve > new Date()) by = eve;
  }
  return by;
}

/** Invite (or re-invite) someone: a new personal link and a deadline. */
export async function invite(id: number, ctx: Ctx) {
  const { token, cols } = newLink(id);
  const [row] = await db.select().from(participantRequest).where(eq(participantRequest.id, id));
  if (!row || row.erasedAt) throw new Error("That request no longer exists.");
  const summit = summitOf(ctx.content, row.summit);
  if (!summit) throw new Error("That summit no longer exists.");
  const [updated] = await db
    .update(participantRequest)
    .set({ status: "invited", ...cols, passHash: null, invitedAt: new Date(), confirmBy: confirmDeadline(summit), confirmedAt: null, decidedBy: ctx.actor, decidedAt: new Date() })
    .where(eq(participantRequest.id, id))
    .returning();
  await email("invited", updated, summit, ctx, { link: attendLink(ctx, token) });
  await log(ctx.actor, `invited ${updated.fullName} (${updated.reference})`, { request: id });
  return updated;
}

/** Waiting list or decline, decided by the team. */
export async function setStatus(id: number, status: "waitlist" | "declined" | "waiting", ctx: Ctx) {
  const [before] = await db.select().from(participantRequest).where(eq(participantRequest.id, id));
  if (!before || before.erasedAt) throw new Error("That request no longer exists.");
  const [row] = await db
    .update(participantRequest)
    .set({ status, decidedBy: ctx.actor, decidedAt: new Date(), ...(status !== "waiting" ? {} : { passHash: null, confirmBy: null }) })
    .where(eq(participantRequest.id, id))
    .returning();
  const summit = summitOf(ctx.content, row.summit);
  const token = linkToken(row);
  if (summit && status !== "waiting") await email(status === "waitlist" ? "waitlist" : "declined", row, summit, ctx, { link: token ? attendLink(ctx, token) : "" });
  await log(ctx.actor, `${status === "waitlist" ? "waitlisted" : status === "declined" ? "declined" : "moved back to waiting"}: ${row.fullName} (${row.reference})`, { request: id });
  // A place held by someone now declined goes to the waiting list.
  if (summit && (before.status === "invited" || before.status === "confirmed")) await promoteWaitlist(summit, ctx);
  return row;
}

/** Find a request by the personal link someone was emailed. */
export async function byLink(token: string) {
  if (!/^[A-Za-z0-9_-]{20,64}$/.test(token)) return undefined;
  const [row] = await db.select().from(participantRequest).where(eq(participantRequest.linkHash, sha(token)));
  return row && !row.erasedAt ? row : undefined;
}

export type AttendResult = { ok: true; row: Row } | { ok: false; message: string };

/** The invited person confirms their place from their personal link. */
export async function confirmAttendance(token: string, security: NewRequest["security"], ctx: Ctx): Promise<AttendResult> {
  const row = await byLink(token);
  if (!row) return { ok: false, message: "This link isn't valid any more. Check the latest email from us." };
  if (row.status === "confirmed") return { ok: true, row };
  if (row.status !== "invited") return { ok: false, message: "This invitation is no longer open." };
  if (row.confirmBy && row.confirmBy < new Date()) return { ok: false, message: "The deadline to confirm has passed." };
  const summit = summitOf(ctx.content, row.summit);
  if (!summit) return { ok: false, message: "This summit is no longer listed." };
  if (summit.askSecurity && !security) return { ok: false, message: "Fill in the security details the venue needs." };
  const [updated] = await db
    .update(participantRequest)
    .set({ status: "confirmed", confirmedAt: new Date(), passHash: sha(passFor(token)), security: summit.askSecurity ? security : null })
    .where(and(eq(participantRequest.id, row.id), eq(participantRequest.status, "invited")))
    .returning();
  if (!updated) return { ok: false, message: "This invitation changed while you were confirming. Reload the page." };
  await email("confirmed", updated, summit, ctx, { link: attendLink(ctx, token), attachments: [await passAttachment(token)] });
  await log(updated.fullName, `confirmed their place (${updated.reference})`, { request: row.id });
  return { ok: true, row: updated };
}

/** The person can't come after all. Their place goes to the waiting list. */
export async function cancelAttendance(token: string, ctx: Ctx): Promise<AttendResult> {
  const row = await byLink(token);
  if (!row) return { ok: false, message: "This link isn't valid any more." };
  if (!["waiting", "invited", "confirmed", "waitlist"].includes(row.status)) return { ok: false, message: "There is no place to cancel." };
  const [updated] = await db.update(participantRequest).set({ status: "cancelled", passHash: null }).where(eq(participantRequest.id, row.id)).returning();
  const summit = summitOf(ctx.content, row.summit);
  if (summit) {
    await email("cancelled", updated, summit, ctx);
    await promoteWaitlist(summit, ctx);
  }
  await log(updated.fullName, `cancelled their place (${updated.reference})`, { request: row.id });
  return { ok: true, row: updated };
}

/** The team cancels someone's place (e.g. they phoned to say they can't come). */
export async function cancelPlace(id: number, ctx: Ctx) {
  const [row] = await db.update(participantRequest).set({ status: "cancelled", passHash: null }).where(eq(participantRequest.id, id)).returning();
  if (!row) throw new Error("That request no longer exists.");
  const summit = summitOf(ctx.content, row.summit);
  if (summit) {
    await email("cancelled", row, summit, ctx);
    await promoteWaitlist(summit, ctx);
  }
  await log(ctx.actor, `cancelled the place of ${row.fullName} (${row.reference})`, { request: id });
}

/** Offer free places to the waiting list, earliest first. */
export async function promoteWaitlist(summit: Summit, ctx: Ctx) {
  const cap = capacityOf(summit);
  if (cap === null) return [];
  const today = lagosToday();
  if (summit.date && summit.date < today) return [];
  const chosen = await withSummitLock(summit.slug, async (tx) => {
    const free = cap - (await placesTaken(summit.slug, tx));
    if (free <= 0) return [];
    return tx
      .select({ id: participantRequest.id })
      .from(participantRequest)
      .where(and(eq(participantRequest.summit, summit.slug), eq(participantRequest.status, "waitlist"), isNull(participantRequest.erasedAt)))
      .orderBy(asc(participantRequest.createdAt))
      .limit(free);
  });
  for (const c of chosen) await invite(c.id, { ...ctx, actor: "Waiting list" });
  return chosen;
}

export type CheckInResult =
  | { ok: true; row: Row; already: boolean }
  | { ok: false; message: string; row?: Row };

/** Check someone in, from their scanned pass or from the list. */
export async function checkIn(by: { pass: string } | { id: number }, actor: string): Promise<CheckInResult> {
  let row: Row | undefined;
  if ("pass" in by) {
    const code = by.pass.trim().replace(PASS_PREFIX, "");
    if (!/^[A-Za-z0-9_-]{16,64}$/.test(code)) return { ok: false, message: "That isn't a DIN entry pass." };
    [row] = await db.select().from(participantRequest).where(eq(participantRequest.passHash, sha(code)));
    if (!row) return { ok: false, message: "No confirmed place matches this pass. It may have been cancelled or replaced." };
  } else {
    [row] = await db.select().from(participantRequest).where(eq(participantRequest.id, by.id));
    if (!row) return { ok: false, message: "That person isn't on the list." };
  }
  if (row.status !== "confirmed") return { ok: false, message: `${row.fullName} doesn't have a confirmed place (status: ${row.status}).`, row };
  if (row.checkedInAt) return { ok: true, row, already: true };
  const [updated] = await db.update(participantRequest).set({ checkedInAt: new Date(), checkedInBy: actor }).where(and(eq(participantRequest.id, row.id), isNull(participantRequest.checkedInAt))).returning();
  return updated ? { ok: true, row: updated, already: false } : { ok: true, row, already: true };
}

/** Delete someone's personal details, keeping only what the counts need. */
export async function erase(id: number, actor: string, why: string) {
  const [row] = await db
    .update(participantRequest)
    .set({ fullName: "Details deleted", jobTitle: "", organisation: "", email: "", phone: "", bring: "", teamNote: "", answers: {}, security: null, linkHash: null, linkNonce: null, passHash: null, erasedAt: new Date() })
    .where(and(eq(participantRequest.id, id), isNull(participantRequest.erasedAt)))
    .returning();
  if (row) await log(actor, `deleted the personal details of ${row.reference} (${why})`, { request: id });
  return row;
}

/**
 * The scheduled jobs, run every 15 minutes:
 * - invitations past their deadline are released, and the waiting list moves up;
 * - reminders one week and one day before;
 * - personal details deleted RETENTION_MONTHS after each summit.
 */
export async function runJobs(ctx: Ctx, now = new Date()) {
  const done = { released: 0, reminders: 0, erased: 0 };
  const today = lagosToday(now);

  const expired = await db.select().from(participantRequest).where(and(eq(participantRequest.status, "invited"), lt(participantRequest.confirmBy, now)));
  const touched = new Set<string>();
  for (const r of expired) {
    const [row] = await db.update(participantRequest).set({ status: "released" }).where(and(eq(participantRequest.id, r.id), eq(participantRequest.status, "invited"))).returning();
    if (!row) continue;
    const summit = summitOf(ctx.content, row.summit);
    if (summit) await email("released", row, summit, ctx);
    await log("System", `released the unconfirmed place of ${row.fullName} (${row.reference})`, { request: row.id });
    touched.add(row.summit);
    done.released++;
  }
  for (const slug of touched) {
    const s = summitOf(ctx.content, slug);
    if (s) await promoteWaitlist(s, ctx);
  }

  for (const summit of ctx.content.summits) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(summit.date)) continue;
    const days = Math.round((Date.parse(summit.date) - Date.parse(today)) / 864e5);
    if (days < 0 || days > 7) continue;
    const kind = days <= 1 ? "reminder1" : "reminder7";
    const col = kind === "reminder1" ? participantRequest.reminder1At : participantRequest.reminder7At;
    const due = await db.select().from(participantRequest).where(and(eq(participantRequest.summit, summit.slug), eq(participantRequest.status, "confirmed"), isNull(col), isNull(participantRequest.erasedAt)));
    for (const row of due) {
      const token = linkToken(row);
      await email(kind, row, summit, ctx, { link: token ? attendLink(ctx, token) : "", attachments: token ? [await passAttachment(token)] : [] });
      await db.update(participantRequest).set(kind === "reminder1" ? { reminder1At: now, reminder7At: row.reminder7At ?? now } : { reminder7At: now }).where(eq(participantRequest.id, row.id));
      done.reminders++;
    }
  }

  const cutoff = new Date(now);
  cutoff.setMonth(cutoff.getMonth() - RETENTION_MONTHS);
  const old = ctx.content.summits.filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s.date) && new Date(s.date) < cutoff).map((s) => s.slug);
  if (old.length) {
    const rows = await db.select({ id: participantRequest.id }).from(participantRequest).where(and(inArray(participantRequest.summit, old), isNull(participantRequest.erasedAt)));
    for (const r of rows) if (await erase(r.id, "System", `${RETENTION_MONTHS} months after the summit`)) done.erased++;
  }

  // Messages, shared readiness results and "notify me" sign-ups go 12 months after they arrive.
  for (const table of [contactMessage, readinessShare, notifySignup]) {
    const gone = await db.delete(table).where(lt(table.createdAt, cutoff)).returning({ id: table.id });
    done.erased += gone.length;
  }
  return done;
}
