import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { SECTOR_OPTIONS } from "@din/content";
import { db, participantRequest } from "@din/db";
import { requirePage } from "@/lib/session";
import { adminContent } from "@/lib/content-admin";
import { Decision } from "../decision";
import { NoteForm } from "./note";
import { EraseButton } from "./erase";

export const metadata = { title: "Request" };

export default async function RequestDetail({ params }: { params: Promise<{ id: string }> }) {
  await requirePage("participants.view");
  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [r] = await db.select().from(participantRequest).where(eq(participantRequest.id, id));
  if (!r) notFound();
  const { live } = await adminContent();
  const summit = live.summits.find((s) => s.slug === r.summit);
  const rows: [string, React.ReactNode][] = [
    ["Job title", r.jobTitle],
    ["Organisation", r.organisation],
    ["Type", r.orgType],
    ["Email", <a key="e" href={`mailto:${r.email}`}>{r.email}</a>],
    ["Phone", r.phone || "Not given"],
    ["Sectors", r.sectors.map((s) => SECTOR_OPTIONS.find((o) => o.value === s)?.label ?? s).join(", ")],
    ["Summit", summit?.title ?? r.summit],
    ["Received", r.createdAt.toLocaleString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })],
    ["Reference", r.reference ?? ""],
    ["Consent", `Agreed to the privacy notice on ${r.consentAt.toLocaleDateString("en-GB")}`],
  ];
  const when = (d: Date | null) => d?.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const timeline: [string, string | undefined][] = [
    ["Request received", when(r.createdAt)],
    ["Invited", when(r.invitedAt)],
    ["Confirm by", r.status === "invited" ? when(r.confirmBy) : undefined],
    ["Confirmed", when(r.confirmedAt)],
    ["Reminder, one week before", when(r.reminder7At)],
    ["Reminder, day before", when(r.reminder1At)],
    ["Arrived", r.checkedInAt ? `${when(r.checkedInAt)} · checked in by ${r.checkedInBy}` : undefined],
    ["Details deleted", when(r.erasedAt)],
  ];
  const ANSWER: Record<string, string> = { dietary: "Dietary needs", accessibility: "Accessibility needs", project: "Bringing a project", heardFrom: "Heard about it from" };
  return (
    <>
      <div className="page-head">
        <div>
          <p className="small" style={{ margin: "0 0 4px" }}><Link href="/participants">← Participants</Link></p>
          <h1>{r.fullName}</h1>
          <p>{r.jobTitle}, {r.organisation}</p>
        </div>
        {!r.erasedAt && <Decision id={r.id} status={r.status} />}
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", alignItems: "start" }}>
        <section className="card pad">
          <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "130px 1fr", gap: "10px 14px", fontSize: 15 }}>
            {rows.map(([k, v]) => (<Fragment key={k}><dt className="muted">{k}</dt><dd style={{ margin: 0 }}>{v}</dd></Fragment>))}
          </dl>
        </section>
        <section className="card pad">
          <h2 style={{ margin: "0 0 8px", fontSize: 17 }}>What they hope to bring</h2>
          <p style={{ margin: "0 0 18px", whiteSpace: "pre-wrap" }}>{r.bring || <span className="muted">Nothing written.</span>}</p>
          <NoteForm id={r.id} note={r.teamNote} />
          {r.decidedBy && <p className="tiny muted" style={{ margin: "14px 0 0" }}>Last decision by {r.decidedBy}{r.decidedAt ? `, ${r.decidedAt.toLocaleDateString("en-GB")}` : ""}.</p>}
        </section>
        {Object.keys(r.answers).length > 0 && (
          <section className="card pad">
            <h2 style={{ margin: "0 0 8px", fontSize: 17 }}>Their answers</h2>
            <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "170px 1fr", gap: "8px 14px", fontSize: 15 }}>
              {Object.entries(r.answers).map(([k, v]) => (<Fragment key={k}><dt className="muted">{ANSWER[k] ?? k}</dt><dd style={{ margin: 0 }}>{k === "project" ? ({ yes: "Yes", no: "No", "not-sure": "Not sure yet" } as Record<string, string>)[v] ?? v : v}</dd></Fragment>))}
            </dl>
          </section>
        )}
        {r.security && (
          <section className="card pad">
            <h2 style={{ margin: "0 0 8px", fontSize: 17 }}>For venue security</h2>
            <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "170px 1fr", gap: "8px 14px", fontSize: 15 }}>
              <dt className="muted">Name on ID</dt><dd style={{ margin: 0 }}>{r.security.nameOnId}</dd>
              <dt className="muted">ID type</dt><dd style={{ margin: 0 }}>{r.security.idType}</dd>
              <dt className="muted">ID number</dt><dd style={{ margin: 0 }}>{r.security.idNumber}</dd>
            </dl>
          </section>
        )}
        <section className="card pad">
          <h2 style={{ margin: "0 0 8px", fontSize: 17 }}>History</h2>
          <ol style={{ margin: 0, paddingLeft: 18, fontSize: 15 }}>
            {timeline.filter(([, v]) => v).map(([k, v]) => <li key={k}><strong>{k}</strong> · {v}</li>)}
          </ol>
          {!r.erasedAt && <EraseButton id={r.id} />}
        </section>
      </div>
    </>
  );
}
