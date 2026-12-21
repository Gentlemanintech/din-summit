import nodemailer from "nodemailer";
import { eq } from "drizzle-orm";
import { db } from "./index.ts";
import { outbox } from "./schema.ts";

/**
 * Every email is written to the outbox first, then sent if SMTP is configured
 * (SMTP_URL, e.g. smtps://user:pass@smtp.example.org). Without SMTP the admin
 * shows queued emails so nothing is lost while the provider is being set up.
 *
 * Resend: SMTP_URL=smtps://resend:<API key>@smtp.resend.com:465
 */
export type MailOptions = {
  /** Sign-in codes: never stored, never copied. */
  secret?: boolean;
  /** A copy to the team's inbox. */
  bcc?: string;
  attachments?: { filename: string; content: Buffer; contentType: string }[];
};

export async function sendMail(to: string, subject: string, body: string, opts: MailOptions = {}) {
  // Sign-in codes are never stored: the outbox is readable in the console.
  const stored = opts.secret ? "(This email contained a sign-in code. Codes are not kept.)" : body;
  const [row] = await db.insert(outbox).values({ to, subject, body: stored }).returning({ id: outbox.id });
  const url = process.env.SMTP_URL;
  if (!url) {
    // Development without email: show the code in the server log so sign-in can be tested.
    if (opts.secret && process.env.NODE_ENV !== "production") console.info(`[mail] ${subject} for ${to}:\n${body}`);
    return { queued: true };
  }
  try {
    const transport = nodemailer.createTransport(url);
    await transport.sendMail({
      from: process.env.MAIL_FROM ?? "DIN Summit <no-reply@dinsummit.org>",
      to,
      bcc: opts.secret ? undefined : opts.bcc || undefined,
      subject,
      text: body,
      attachments: opts.attachments,
    });
    await db.update(outbox).set({ sentAt: new Date() }).where(eq(outbox.id, row.id));
    return { queued: false };
  } catch (e) {
    await db.update(outbox).set({ error: String(e).slice(0, 500) }).where(eq(outbox.id, row.id));
    return { queued: true };
  }
}
