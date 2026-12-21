import type { Metadata } from "next";
import Link from "next/link";
import { formatDate } from "@din/content";
import { byLink, passQr, summitOf } from "@din/db/registration";
import { load } from "@/lib/page";
import { PATHS } from "@/lib/paths";
import { AttendActions } from "./actions-client";
import { notFound } from "next/navigation";
import { previewOnly } from "@/lib/preview-mode";

export const metadata: Metadata = { title: "Your place", robots: { index: false, follow: false }, referrer: "no-referrer" };

export default async function Attend({ params }: { params: Promise<{ token: string }> }) {
  if (previewOnly) notFound();
  const { token } = await params;
  const { c } = await load();
  const row = await byLink(token);
  const summit = row ? summitOf(c, row.summit) : undefined;
  if (!row || !summit) {
    return (
      <Shell title="This link isn't valid any more">
        <p>It may have been replaced by a newer email from us, or the details may have been deleted. Check your latest email from the DIN Summit secretariat, or write to <a href={`mailto:${c.settings.email}`}>{c.settings.email}</a>.</p>
      </Shell>
    );
  }
  const expired = row.status === "invited" && !!row.confirmBy && row.confirmBy < new Date();
  const deadline = row.confirmBy?.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" });
  const facts = (
    <dl className="pass-facts">
      <div><dt>Summit</dt><dd>{summit.title}</dd></div>
      <div><dt>Date</dt><dd>{summit.date ? formatDate(summit.date) : "To be confirmed"}</dd></div>
      {summit.startTime && <div><dt>Time</dt><dd>{summit.startTime}</dd></div>}
      <div><dt>Venue</dt><dd>{summit.venueLong || summit.venue}</dd></div>
      <div><dt>Name</dt><dd>{row.fullName}</dd></div>
      <div><dt>Reference</dt><dd>{row.reference}</dd></div>
    </dl>
  );

  if (row.status === "confirmed") {
    const svg = await passQr(token, "svg");
    return (
      <Shell title="Your place is confirmed" eyebrow="ENTRY PASS">
        <div className="pass card">
          <div className="pass-qr" role="img" aria-label={`Entry pass QR code for ${row.fullName}`} dangerouslySetInnerHTML={{ __html: svg }} />
          <div>{facts}</div>
        </div>
        <p>Show this code at the entrance, on your phone or printed. It was also emailed to you.</p>
        {summit.arrivalNote && <p className="notice">{summit.arrivalNote}</p>}
        <AttendActions token={token} mode="cancel" label="I can no longer attend" note="Your place will go to someone on the waiting list. This can't be undone." />
      </Shell>
    );
  }
  if (row.status === "invited" && !expired) {
    return (
      <Shell title={`You're invited to ${summit.title}`} eyebrow="INVITATION">
        {facts}
        <p>Please confirm by <strong>{deadline}</strong>. Places not confirmed in time go to the waiting list.</p>
        <AttendActions token={token} mode="confirm" needsSecurity={summit.askSecurity} />
        <AttendActions token={token} mode="cancel" label="I can't attend" note="Thank you for letting us know. Your place will go to someone on the waiting list." />
      </Shell>
    );
  }
  const messages: Record<string, [string, React.ReactNode]> = {
    waiting: ["Your request is with the DIN team", <>The team reviews every request personally. You&apos;ll hear from us by email either way.</>],
    waitlist: ["You're on the waiting list", <>All places are taken for now. If one opens, we&apos;ll email you a link to confirm it.</>],
    declined: ["We couldn't offer you a place this time", <>Thank you for your interest. We&apos;ll keep you informed about future editions.</>],
    released: ["This invitation has lapsed", <>We didn&apos;t receive a confirmation by the deadline, so the place went to the waiting list. If you still wish to attend, write to <a href={`mailto:${c.settings.email}`}>{c.settings.email}</a>.</>],
    cancelled: ["Your place is cancelled", <>Thank you for letting us know. We hope to see you at a future edition.</>],
    invited: ["This invitation has lapsed", <>The deadline to confirm has passed. If you still wish to attend, write to <a href={`mailto:${c.settings.email}`}>{c.settings.email}</a>.</>],
  };
  const [title, body] = messages[expired ? "invited" : row.status] ?? messages.waiting;
  return (
    <Shell title={title}>
      {facts}
      <p>{body}</p>
      {(row.status === "waiting" || row.status === "waitlist") && (
        <AttendActions token={token} mode="cancel" label={row.status === "waiting" ? "Withdraw my request" : "Leave the waiting list"} note="We won't contact you about this edition again." />
      )}
      <p className="small" style={{ marginTop: 24 }}>
        <Link href={PATHS.summit(summit.slug)}>About {summit.title}</Link>
      </p>
    </Shell>
  );
}

function Shell({ title, eyebrow = "YOUR PLACE", children }: { title: string; eyebrow?: string; children: React.ReactNode }) {
  return (
    <section className="section-sm">
      <div className="wrap" style={{ maxWidth: 760 }}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h2" style={{ marginBottom: 20 }}>{title}</h1>
        {children}
      </div>
    </section>
  );
}
