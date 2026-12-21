import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { parseDocId, placeholderWarnings, validateDoc, EDITORS } from "@din/content";
import { db, approval } from "@din/db";
import { requirePage } from "@/lib/session";
import { can } from "@/lib/permissions";
import { adminContent, changes, docData, docTitle, previewPath, stateFor } from "@/lib/content-admin";
import { siteUrl } from "@/lib/refs";
import { PreviewFrame } from "@/components/preview-frame";
import { EmailPreview } from "@/components/email-preview";
import { Decide } from "./decide";

export const metadata = { title: "Review & publish" };

export default async function Review({ params }: { params: Promise<{ id: string }> }) {
  const me = await requirePage();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [a] = await db.select().from(approval).where(eq(approval.id, id));
  if (!a) notFound();
  const { states, live, working } = await adminContent();
  const items = a.docs.map((d) => {
    const ref = parseDocId(d.id)!;
    const s = stateFor(states, d.id);
    const draft = docData(working, d.id);
    return {
      id: d.id,
      title: docTitle(working, d.id),
      changed: changes(ref.kind, docData(live, d.id), draft, !!s?.draftDeleted),
      stale: a.status === "pending" && s?.draftRev !== d.rev,
      problems: s?.draftDeleted ? [] : validateDoc(EDITORS[ref.kind], draft ?? {}),
      placeholders: placeholderWarnings(draft),
      editHref: ref.slug ? `/content/${ref.kind}/${ref.slug}` : `/content/${ref.kind}`,
      deleted: !!s?.draftDeleted,
      /** A deletion that has been published: the item is gone from the website. */
      gone: a.status === "published" && !!s?.publishedDeleted && !s?.draft,
      data: draft ?? {},
    };
  });
  const stale = items.some((i) => i.stale);
  const problems = items.flatMap((i) => i.problems);
  const placeholders = items.flatMap((i) => i.placeholders);
  const publisher = can(me.role, "content.publish");
  const ownSensitive = a.sensitive && a.submittedBy === me.id;
  const first = items[0];
  return (
    <>
      <div className="page-head">
        <div>
          <p className="small" style={{ margin: "0 0 4px" }}><Link href="/approvals">← Approvals</Link></p>
          <h1>Review &amp; publish</h1>
          <p>{a.title} · from {a.submittedByName}, {a.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
        </div>
      </div>
      <div className="editor">
        <div className="editor-form">
          {a.status !== "pending" && (
            <p className={`note ${a.status === "published" ? "ok" : a.status === "returned" ? "warn" : ""}`}>
              {a.status === "published" && `Published by ${a.decidedByName} on ${a.decidedAt?.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}.`}
              {a.status === "returned" && <>Sent back by {a.decidedByName}: “{a.comment}”. <Link href={first.editHref}>Open the draft</Link>, make the change, then send it again.</>}
              {a.status === "withdrawn" && "Withdrawn. A newer version was sent, or the sender took it back."}
              {a.status === "publishing" && "Being published right now…"}
            </p>
          )}
          {a.note && <p className="note"><strong>Note from {a.submittedByName}:</strong> {a.note}</p>}
          {stale && <p className="note warn" role="alert">The draft has changed since it was sent. Look at the preview again, then review the latest version.</p>}
          {problems.length > 0 && a.status === "pending" && (
            <div className="note error">
              <strong>Can&apos;t publish yet:</strong>
              <ul style={{ margin: "6px 0 0", paddingLeft: 18 }}>{problems.map((p) => <li key={p}>{p}</li>)}</ul>
            </div>
          )}
          {placeholders.length > 0 && a.status === "pending" && (
            <div className="note warn">
              <strong>Placeholder text still in place:</strong> {placeholders.slice(0, 3).join(" · ")}
            </div>
          )}
          {items.map((i) => (
            <section key={i.id} className="card group">
              {i.gone ? (
                <>
                  <h2 style={{ margin: 0 }}>{a.title.replace(/^Delete /, "")}</h2>
                  <p className="note" style={{ marginTop: 10 }}>
                    Deleted from the website. To bring it back, open <Link href={`/content/history?id=${encodeURIComponent(i.id)}`}>Version history</Link> and restore the last version.
                  </p>
                </>
              ) : (
              <>
              <div className="spread"><h2 style={{ margin: 0 }}>{i.title}</h2><Link className="small" href={i.editHref}>Open in the editor</Link></div>
              <p className="small muted" style={{ margin: "6px 0 4px" }}>{i.changed.length === 0 ? "No differences from what's live." : `${i.changed.length} ${i.changed.length === 1 ? "change" : "changes"}:`}</p>
              </>
              )}
              {!i.gone && i.changed.map((c) => (
                <div key={c.label} className="diff">
                  <div><div className="tiny muted" style={{ fontWeight: 800 }}>{c.label}: now</div><div className="before">{c.before}</div></div>
                  <div><div className="tiny muted" style={{ fontWeight: 800 }}>After publishing</div><div>{c.after}</div></div>
                </div>
              ))}
            </section>
          ))}
          {a.status === "pending" && (
            <section className="card group">
              <h2>Decision</h2>
              {publisher ? (
                ownSensitive ? (
                  <p className="note">This touches the Convener, the convening line, the readiness questions or the privacy notice, so another Publisher or Admin must approve it.</p>
                ) : (
                  <Decide id={a.id} stale={stale} blocked={problems.length > 0} />
                )
              ) : (
                <p className="note">Waiting for a Publisher. They&apos;ve been emailed. You can keep editing; they&apos;ll be told the draft changed.</p>
              )}
              {a.submittedBy === me.id && <Decide id={a.id} withdrawOnly />}
            </section>
          )}
        </div>
        {first && !first.deleted && !first.gone && (previewPath(first.id, working) ? <PreviewFrame siteUrl={siteUrl()} path={previewPath(first.id, working)} docs={items.map((i) => ({ id: i.id, data: i.data }))} label="How it will look" /> : <EmailPreview data={first.data} />)}
      </div>
    </>
  );
}
