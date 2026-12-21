import Link from "next/link";
import { desc } from "drizzle-orm";
import { db, contactMessage, outbox } from "@din/db";
import { requirePage } from "@/lib/session";
import { MarkMessage } from "../project-checks/mark";

export const metadata = { title: "Messages and email" };

export default async function Inbox({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  await requirePage("inbox.view");
  const tab = (await searchParams).tab === "outbox" ? "outbox" : "messages";
  const smtp = !!process.env.SMTP_URL;
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Messages and email</h1>
          <p>Messages from the contact form, and every email the website has sent on the team&apos;s behalf.</p>
        </div>
      </div>
      <nav className="filters" aria-label="Show">
        <Link href="/inbox" className="filter" aria-current={tab === "messages" ? "page" : undefined}>Messages</Link>
        <Link href="/inbox?tab=outbox" className="filter" aria-current={tab === "outbox" ? "page" : undefined}>Emails sent</Link>
      </nav>
      {tab === "messages" ? <Messages /> : <Outbox smtp={smtp} />}
    </>
  );
}

async function Messages() {
  const rows = await db.select().from(contactMessage).orderBy(desc(contactMessage.createdAt)).limit(200);
  return (
    <div className="grid">
      {rows.map((m) => (
        <article key={m.id} className="card pad" style={{ borderLeft: m.handled ? undefined : "4px solid var(--gold)" }}>
          <div className="spread">
            <span><strong>{m.name}</strong> · <a href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`}>{m.email}</a></span>
            <span className="small muted">{m.topic} · {m.createdAt.toLocaleString("en-GB", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</span>
          </div>
          <p style={{ whiteSpace: "pre-wrap" }}>{m.message}</p>
          <div className="row">
            <a className="btn secondary small" href={`mailto:${m.email}?subject=${encodeURIComponent(`Re: ${m.topic}`)}`}>Reply by email</a>
            <MarkMessage id={m.id} handled={m.handled} />
          </div>
        </article>
      ))}
      {rows.length === 0 && <p className="card pad muted">No messages yet.</p>}
    </div>
  );
}

async function Outbox({ smtp }: { smtp: boolean }) {
  const rows = await db.select().from(outbox).orderBy(desc(outbox.createdAt)).limit(100);
  return (
    <>
      {!smtp && <p className="note warn">Email sending isn&apos;t set up yet, so emails are kept here and not delivered. Add SMTP_URL to the server settings to send them.</p>}
      <div className="grid">
        {rows.map((m) => (
          <details key={m.id} className="card pad">
            <summary className="spread" style={{ cursor: "pointer" }}>
              <span><strong>{m.subject}</strong><div className="small muted">To {m.to}</div></span>
              <span className={`chip ${m.sentAt ? "live" : m.error ? "declined" : "pending"}`}>{m.sentAt ? "Sent" : m.error ? "Failed" : "Not sent"}</span>
            </summary>
            <pre style={{ whiteSpace: "pre-wrap", fontFamily: "inherit", fontSize: 14 }}>{m.body}</pre>
            {m.error && <p className="note error small">{m.error}</p>}
          </details>
        ))}
        {rows.length === 0 && <p className="card pad muted">No emails yet.</p>}
      </div>
    </>
  );
}
