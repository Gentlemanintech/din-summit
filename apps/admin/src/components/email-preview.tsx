"use client";
import { useState } from "react";
import { EMAIL_KINDS, renderTemplate, type EmailKind } from "@din/content";

const LABEL: Record<EmailKind, string> = {
  received: "Request received",
  invited: "Invitation",
  waitlist: "Waiting list",
  declined: "Declined",
  confirmed: "Entry pass",
  reminder7: "One week before",
  reminder1: "Day before",
  released: "Lapsed",
  cancelled: "Cancelled",
};

const SAMPLE = {
  name: "Amina",
  fullName: "Amina Bello",
  summit: "DIN Summit 3.0",
  date: "10 June 2027",
  time: "Doors open 8:30, programme starts 9:30",
  venue: "UN House, Abuja",
  reference: "DIN3-0142",
  link: "https://dinsummit.org/attend/…",
  deadline: "17 March 2027, 17:00 (Nigeria time)",
  arrival: "Bring the ID you registered with.",
  contact: "exhibitions@dinsummit.org",
};

/** Shows each email as one example person would receive it. */
export function EmailPreview({ data }: { data: Record<string, unknown> }) {
  const [kind, setKind] = useState<EmailKind>("invited");
  const t = (data[kind] ?? {}) as { subject?: string; body?: string };
  return (
    <aside className="card preview-panel" aria-label="Email preview">
      <div className="preview-bar" style={{ flexWrap: "wrap", gap: 8 }}>
        <span>How it reads <span className="muted tiny">· example: Amina Bello</span></span>
        <select className="input" style={{ width: "auto", padding: "6px 8px" }} value={kind} onChange={(e) => setKind(e.target.value as EmailKind)} aria-label="Which email">
          {EMAIL_KINDS.map((k) => <option key={k} value={k}>{LABEL[k]}</option>)}
        </select>
      </div>
      <div style={{ padding: 20, background: "#fff" }}>
        <p className="tiny muted" style={{ margin: "0 0 4px" }}>To: amina@example.org{data.copyTo ? ` · Copy: ${String(data.copyTo)}` : ""}</p>
        <p style={{ margin: "0 0 16px", fontWeight: 800, fontSize: 17 }}>{renderTemplate(t.subject ?? "", SAMPLE)}</p>
        <div style={{ whiteSpace: "pre-wrap", fontSize: 15, lineHeight: 1.6 }}>{renderTemplate(t.body ?? "", SAMPLE)}</div>
        {kind === "confirmed" && <p className="note" style={{ marginTop: 16 }}>Attached: entry pass with a QR code.</p>}
      </div>
    </aside>
  );
}
