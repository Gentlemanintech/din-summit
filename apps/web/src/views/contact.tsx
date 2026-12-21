"use client";
import Link from "next/link";
import { useActionState } from "react";
import type { SiteContent } from "@din/content";
import { sendMessage, type FormState } from "@/app/actions";
import { PATHS } from "@/lib/paths";
import { PageHead } from "./page-head";
import { Field, FormMessage, Honeypot } from "./fields";

export function ContactView({ c, preview }: { c: SiteContent; preview?: boolean }) {
  const [state, submit, pending] = useActionState<FormState, FormData>(sendMessage, null);
  const e = state?.errors ?? {};
  const s = c.settings;
  return (
    <>
      <PageHead eyebrow="Contact" title={c.contact.heading} lead={c.contact.lead} />
      <section className="section-sm">
        <div className="wrap split split-5-7">
          <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
            <dl className="card" style={{ padding: 24, margin: 0, display: "grid", gap: 16 }}>
              {[["EMAIL", <a key="e" href={`mailto:${s.email}`}>{s.email}</a>], ["PHONE", <a key="p" href={`tel:${s.phone.replace(/\s/g, "")}`}>{s.phone}</a>], ["SOCIAL", <span key="s">{s.socialHandle}<br /><span className="small muted">{s.socialNote}</span></span>], ["SECRETARIAT", s.address]].map(([k, v]) => (
                <div key={k as string}><dt className="badge-label">{k}</dt><dd style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>{v}</dd></div>
              ))}
            </dl>
            <div className="card" style={{ padding: 24, background: "var(--pale)", border: 0 }}>
              <h2 className="h3">Want to attend?</h2>
              <p style={{ margin: "0 0 12px", color: "var(--body)" }}>Seats are by invitation. Use the participation form so your request reaches the review list.</p>
              <Link className="more" href={PATHS.request}>Request to participate →</Link>
            </div>
          </div>
          <div>
            {state?.ok ? (
              <div className="success" role="status"><strong>Message sent.</strong> The secretariat will reply to your email.</div>
            ) : (
              <form action={preview ? undefined : submit} className="form card form-panel" noValidate>
                <h2 className="h3 full">Send a message</h2>
                <Honeypot />
                <FormMessage message={state?.message} />
                <Field name="name" label="Full name" autoComplete="name" error={e.name} />
                <Field name="email" label="Email" type="email" autoComplete="email" error={e.email} />
                <div className="full">
                  <Field name="topic" label="What is it about?" error={e.topic}>
                    <option value="" disabled>Choose one</option>
                    {c.contact.topics.map((t) => <option key={t}>{t}</option>)}
                  </Field>
                </div>
                <Field name="message" label="Message" rows={6} full error={e.message} />
                <div className="full"><button className="btn" disabled={pending || preview}>{pending ? "Sending…" : "Send message"}</button></div>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
