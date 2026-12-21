"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq, inArray } from "drizzle-orm";
import { blank, docId, EDITORS, parseDocId, placeholderWarnings, validateDoc, type CollectionKey } from "@din/content";
import { db, approval, user } from "@din/db";
import { contentStore, StaleDraftError } from "@din/db/store";
import { sendMail } from "@din/db/mail";
import { requireAction } from "@/lib/session";
import { can } from "@/lib/permissions";
import { log } from "@/lib/activity";
import { adminContent, docData, docTitle, isCollection } from "@/lib/content-admin";

const consoleUrl = () => process.env.BETTER_AUTH_URL ?? "http://127.0.0.1:3334";

function check(id: string) {
  const ref = parseDocId(id);
  if (!ref) throw new Error("Unknown document.");
  return ref;
}

export async function saveDraft(id: string, data: Record<string, unknown>) {
  const me = await requireAction("content.edit");
  check(id);
  const clean = JSON.parse(JSON.stringify(data)) as Record<string, unknown>;
  for (const k of Object.keys(clean)) if (k.startsWith("_")) delete clean[k];
  if (JSON.stringify(clean).length > 500_000) throw new Error("That document is too large to save.");
  const rev = await contentStore().saveDraft(id, clean, me.name);
  return { rev, savedAt: new Date().toISOString() };
}

export async function discardDraft(id: string) {
  const me = await requireAction("content.edit");
  check(id);
  await contentStore().discardDraft(id);
  await log(me, "content", `discarded the draft of ${id}`);
  revalidatePath("/content", "layout");
}

export async function removeItem(id: string) {
  const me = await requireAction("content.edit");
  const ref = check(id);
  if (!ref.slug) throw new Error("Pages can't be deleted.");
  const { live, working } = await adminContent();
  const title = docTitle(docData(live, id) ? live : working, id);
  if (!docData(live, id)) {
    // Never published: nothing on the website changes, so no approval is needed.
    await contentStore().discardDraft(id);
    await log(me, "content", `deleted the unpublished ${EDITORS[ref.kind].itemName ?? "item"} “${title}”`);
    revalidatePath("/content", "layout");
    redirect(`/content/${ref.kind}`);
  }
  await contentStore().saveDraft(id, {}, me.name, { deleted: true, liveSnapshot: docData(live, id) as Record<string, unknown> });
  const approvalId = await createApproval(me, [id], `Delete ${title}`, "");
  redirect(`/approvals/${approvalId}`);
}

export async function createItem(kind: string, form: FormData) {
  const me = await requireAction("content.edit");
  if (!isCollection(kind)) throw new Error("Unknown list.");
  const name = String(form.get("name") ?? "").trim().slice(0, 140);
  if (!name) throw new Error("Give it a name.");
  const { working } = await adminContent();
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 60) || kind;
  const taken = new Set(((working as unknown as Record<string, { slug: string }[]>)[kind]).map((x) => x.slug));
  let slug = base;
  for (let i = 2; taken.has(slug); i++) slug = `${base}-${i}`;
  const titleField = EDITORS[kind].titleField ?? "title";
  await contentStore().saveDraft(docId(kind as CollectionKey, slug), { ...blank(kind as CollectionKey), [titleField]: name }, me.name);
  await log(me, "content", `started a new ${EDITORS[kind].itemName}: “${name}”`);
  redirect(`/content/${kind}/${slug}`);
}

const IMAGE = ["image/jpeg", "image/png", "image/webp", "image/svg+xml"];
export async function uploadFile(form: FormData) {
  await requireAction("content.edit");
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0) throw new Error("Choose a file.");
  const isImage = IMAGE.includes(file.type);
  if (!isImage && file.type !== "application/pdf") throw new Error("Use a JPG, PNG, WebP, SVG or PDF.");
  if (file.size > (isImage ? 15 : 40) * 1024 * 1024) throw new Error(`That file is too large (limit ${isImage ? 15 : 40} MB).`);
  const url = await contentStore().uploadAsset(Buffer.from(await file.arrayBuffer()), file.name, file.type);
  return { url };
}

async function createApproval(me: { id: string; name: string }, ids: string[], title: string, note: string) {
  const { states, live } = await adminContent();
  const docs = ids.map((id) => {
    const s = states.find((x) => x.id === id);
    if (!s?.draftRev) throw new Error("There is nothing new to send. Make a change first.");
    return { id, rev: s.draftRev };
  });
  const sensitive = ids.some((id) => EDITORS[check(id).kind].sensitive);
  // One open request per document: a newer one replaces the older.
  const open = await db.select().from(approval).where(eq(approval.status, "pending"));
  for (const a of open) if (a.docs.some((d) => ids.includes(d.id))) await db.update(approval).set({ status: "withdrawn" }).where(eq(approval.id, a.id));
  const [row] = await db.insert(approval).values({ title, note, docs, sensitive, submittedBy: me.id, submittedByName: me.name }).returning({ id: approval.id });
  await log(me, "content", `sent “${title}” for approval`, { approval: row.id });
  void live;
  return row.id;
}

export async function sendForApproval(ids: string[], note: string) {
  const me = await requireAction("content.edit");
  ids.forEach(check);
  const { live } = await adminContent();
  const title = ids.map((id) => docTitle(live, id)).join(", ");
  const id = await createApproval(me, ids, title, note.slice(0, 1000));
  if (!can(me.role, "content.publish")) {
    const publishers = await db.select({ email: user.email, name: user.name }).from(user).where(and(inArray(user.role, ["publisher", "admin"]), eq(user.disabled, false)));
    for (const p of publishers)
      await sendMail(p.email, `Waiting for your approval: ${title}`, `${me.name} sent “${title}” for approval.${note ? `\n\nTheir note: ${note}` : ""}\n\nReview it: ${consoleUrl()}/approvals/${id}`);
  }
  redirect(`/approvals/${id}`);
}

export type DecisionResult = { ok: true } | { ok: false; message: string; stale?: boolean };

export async function publishApproval(id: number): Promise<DecisionResult> {
  const me = await requireAction("content.publish");
  // Claim it first: if two publishers press Publish together, only one proceeds.
  const [claimed] = await db.update(approval).set({ status: "publishing" }).where(and(eq(approval.id, id), eq(approval.status, "pending"))).returning();
  if (!claimed) {
    const [a] = await db.select().from(approval).where(eq(approval.id, id));
    return { ok: false, message: a?.decidedByName ? `Already ${a.status === "published" ? "published" : "decided"} by ${a.decidedByName}.` : "This request is no longer waiting." };
  }
  const release = () => db.update(approval).set({ status: "pending" }).where(eq(approval.id, id));
  if (claimed.sensitive && claimed.submittedBy === me.id) {
    await release();
    return { ok: false, message: "This change touches the Convener, the convening line, the readiness questions or the privacy notice, so a second person must approve it." };
  }
  const { working } = await adminContent();
  const problems = claimed.docs.flatMap((d) => {
    const ref = check(d.id);
    return ref.slug && !docData(working, d.id) ? [] : validateDoc(EDITORS[ref.kind], docData(working, d.id) ?? {});
  });
  if (problems.length) {
    await release();
    return { ok: false, message: `Fix these first: ${problems.slice(0, 3).join(" ")}` };
  }
  try {
    await contentStore().publish(claimed.docs, me.name);
  } catch (e) {
    await release();
    if (e instanceof StaleDraftError) return { ok: false, stale: true, message: "The draft changed after it was sent. Review the new version before publishing." };
    throw e;
  }
  await db.update(approval).set({ status: "published", decidedBy: me.id, decidedByName: me.name, decidedAt: new Date() }).where(eq(approval.id, id));
  await log(me, "content", claimed.submittedBy === me.id ? `published “${claimed.title}”` : `approved and published “${claimed.title}” from ${claimed.submittedByName}`, { approval: id, docs: claimed.docs });
  if (claimed.submittedBy !== me.id) {
    const [u] = await db.select({ email: user.email }).from(user).where(eq(user.id, claimed.submittedBy));
    if (u) await sendMail(u.email, `Published: ${claimed.title}`, `${me.name} approved and published “${claimed.title}”. It is live on the website now.`);
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function returnApproval(id: number, comment: string): Promise<DecisionResult> {
  const me = await requireAction("content.publish");
  if (!comment.trim()) return { ok: false, message: "Say what needs changing." };
  const [a] = await db.update(approval).set({ status: "returned", decidedBy: me.id, decidedByName: me.name, decidedAt: new Date(), comment: comment.slice(0, 2000) }).where(and(eq(approval.id, id), eq(approval.status, "pending"))).returning();
  if (!a) return { ok: false, message: "Someone else has already decided on this." };
  await log(me, "content", `sent “${a.title}” back to ${a.submittedByName}`, { approval: id, comment });
  const [u] = await db.select({ email: user.email }).from(user).where(eq(user.id, a.submittedBy));
  if (u) await sendMail(u.email, `Sent back: ${a.title}`, `${me.name} sent “${a.title}” back with this comment:\n\n${comment}\n\nOpen your draft: ${consoleUrl()}/approvals/${id}`);
  return { ok: true };
}

/** After the draft changed, a publisher can review the new version under the same request. */
export async function refreshApproval(id: number) {
  const me = await requireAction("content.edit");
  const [a] = await db.select().from(approval).where(eq(approval.id, id));
  if (!a || a.status !== "pending") return;
  if (a.submittedBy !== me.id && !can(me.role, "content.publish")) return;
  const { states } = await adminContent();
  const docs = a.docs.map((d) => ({ id: d.id, rev: states.find((s) => s.id === d.id)?.draftRev ?? d.rev }));
  await db.update(approval).set({ docs }).where(eq(approval.id, id));
  revalidatePath(`/approvals/${id}`);
}

export async function withdrawApproval(id: number) {
  const me = await requireAction("content.edit");
  await db.update(approval).set({ status: "withdrawn", decidedAt: new Date(), decidedBy: me.id, decidedByName: me.name }).where(and(eq(approval.id, id), eq(approval.submittedBy, me.id), eq(approval.status, "pending")));
  revalidatePath("/approvals");
}

export async function restoreVersion(versionId: number) {
  const me = await requireAction("content.edit");
  await contentStore().restore(versionId, me.name);
  await log(me, "content", `restored an earlier version (#${versionId}) as a draft`);
}

/** Home screen switch: open or close requests for the next summit. */
export async function setRequestsOpen(slug: string, open: boolean): Promise<DecisionResult> {
  const me = await requireAction("content.publish");
  const id = docId("summits", slug);
  const { working } = await adminContent();
  const data = docData(working, id);
  if (!data) return { ok: false, message: "That summit doesn't exist." };
  const store = contentStore();
  const rev = await store.saveDraft(id, { ...data, requestsOpen: open }, me.name);
  try {
    await store.publish([{ id, rev }], me.name);
  } catch {
    return { ok: false, message: "Someone is editing that summit right now. Try again in a moment." };
  }
  await log(me, "content", `${open ? "opened" : "closed"} requests to participate for ${String(data.title)}`);
  revalidatePath("/");
  return { ok: true };
}

export async function placeholderCheck(ids: string[]) {
  await requireAction("content.edit");
  const { working } = await adminContent();
  return ids.flatMap((id) => placeholderWarnings(docData(working, id)));
}
