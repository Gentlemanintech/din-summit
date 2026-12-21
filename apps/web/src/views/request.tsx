"use client";
import Link from "next/link";
import { useActionState } from "react";
import { formatDate, type Cycle, type SiteContent } from "@din/content";
import { notifyMe, requestToParticipate, type FormState } from "@/app/actions";
import { PATHS } from "@/lib/paths";
import { PageHead } from "./page-head";
import { Field, FormMessage, Honeypot } from "./fields";

export const ID_TYPES = ["National ID (NIN)", "International passport", "Driver's licence", "Staff ID"];

export function RequestView({ c, cycle, preview, full, bringingProject }: { c: SiteContent; cycle: Cycle; preview?: boolean; full?: boolean; bringingProject?: boolean }) {
  const [state, submit, pending] = useActionState<FormState, FormData>(requestToParticipate, null);
  const [nState, notify, nPending] = useActionState<FormState, FormData>(notifyMe, null);
  const e = state?.errors ?? {};
  const next = cycle.next;
  const register = next?.registrationMode === "register";
  return (
    <>
      <PageHead eyebrow="Request to participate" title={c.request.heading} lead={c.request.lead} />
      <section className="section-sm">
        <div className="wrap split">
          <div>
            {!cycle.requestsOpen ? (
              nState?.ok ? (
                <div className="success" role="status"><strong>You&apos;re on the list.</strong> We&apos;ll email you when requests for the next edition open.</div>
              ) : (
                <div className="card" style={{ padding: 32, background: "var(--pale)", border: 0 }}>
                  <p className="eyebrow">{next ? "OPENING SOON" : "BETWEEN EDITIONS"}</p>
                  <h2 className="h2" style={{ fontSize: 26 }}>{next ? `Requests for ${next.title} aren't open yet.` : "Requests for the next edition aren't open yet."}</h2>
                  <p style={{ margin: "0 0 20px", fontSize: 17, lineHeight: 1.6, color: "var(--body)" }}>
                    {cycle.latest && !next ? `${cycle.latest.title} took place on ${formatDate(cycle.latest.date)}. ` : ""}
                    Leave your email and we&apos;ll write once {next ? "requests open" : "the next date is set and requests open"}. That&apos;s the only email you&apos;ll get.
                  </p>
                  <form action={preview ? undefined : notify} style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "flex-end" }}>
                    <Honeypot />
                    <div className="field" style={{ flex: "1 1 260px" }}>
                      <label htmlFor="notify-email">Work email</label>
                      <input id="notify-email" name="email" type="email" autoComplete="email" required aria-invalid={nState?.errors?.email ? true : undefined} />
                      {nState?.errors?.email && <span className="field-error">{nState.errors.email}</span>}
                    </div>
                    <button className="btn" disabled={nPending || preview}>{nPending ? "Saving…" : "Notify me"}</button>
                  </form>
                  {nState?.message && !nState.errors && <p role="alert" className="field-error">{nState.message}</p>}
                  <p className="small" style={{ margin: "16px 0 0" }}>
                    Meanwhile: {cycle.latest && <><Link href={PATHS.summit(cycle.latest.slug)} style={{ fontWeight: 700 }}>see what {cycle.latest.title.replace("DIN ", "")} covered</Link> · </>}
                    <Link href={PATHS.readiness} style={{ fontWeight: 700 }}>check a project&apos;s readiness</Link>
                  </p>
                </div>
              )
            ) : state?.ok ? (
              <div className="success" role="status">
                {state.result?.status === "confirmed" ? (
                  <>
                    <h2 style={{ margin: "0 0 8px", fontSize: 22 }}>You&apos;re registered. See you at {next?.title}.</h2>
                    <p style={{ margin: 0 }}>Your entry pass is on its way to your email. Show it at the entrance, on your phone or printed.</p>
                  </>
                ) : state.result?.status === "waitlist" ? (
                  <>
                    <h2 style={{ margin: "0 0 8px", fontSize: 22 }}>You&apos;re on the waiting list.</h2>
                    <p style={{ margin: 0 }}>All places are taken for now. If one opens, we&apos;ll email you straight away with a link to confirm it.</p>
                  </>
                ) : (
                  <>
                    <h2 style={{ margin: "0 0 8px", fontSize: 22 }}>Thank you. Your request is with the DIN team.</h2>
                    <p style={{ margin: 0 }}>We have sent a copy to your email. The team reviews every request personally, and you will hear from us by email either way.</p>
                  </>
                )}
                {state.result?.reference && <p style={{ margin: "12px 0 0" }}>Your reference: <strong>{state.result.reference}</strong></p>}
              </div>
            ) : (
              <>
                <p className="success" style={{ padding: "12px 16px", marginBottom: 20, fontWeight: 700 }}>
                  {register ? "Registration is open" : "Requests are open"} for {next?.title} · {next && formatDate(next.date)}
                  {next?.requestsClose ? ` · close ${formatDate(next.requestsClose)}` : ""}
                </p>
                {full && (
                  <p className="notice" style={{ marginBottom: 20 }}>
                    <strong>All places are taken.</strong> You can still {register ? "register" : "send a request"}; you&apos;ll join the waiting list and hear from us if a place opens.
                  </p>
                )}
                <form action={preview ? undefined : submit} className="form card form-panel" noValidate>
                  <Honeypot />
                  <FormMessage message={state?.message} />
                  <Field name="fullName" label="Full name" autoComplete="name" error={e.fullName} />
                  <Field name="jobTitle" label="Job title" autoComplete="organization-title" error={e.jobTitle} />
                  <Field name="organisation" label="Organisation" autoComplete="organization" error={e.organisation} />
                  <Field name="orgType" label="Type of organisation" error={e.orgType}>
                    <option value="" disabled>Choose one</option>
                    {c.request.orgTypes.map((t) => <option key={t}>{t}</option>)}
                  </Field>
                  <Field name="email" label="Email" type="email" autoComplete="email" error={e.email} />
                  <Field name="phone" label="Phone" type="tel" autoComplete="tel" required={false} error={e.phone} />
                  <fieldset className="full" style={{ border: 0, padding: 0, margin: 0 }}>
                    <legend style={{ fontWeight: 700, marginBottom: 10 }}>Sectors you work in</legend>
                    <div className="checks">
                      {c.sectors.map((s) => (
                        <label key={s.slug} className="check"><input type="checkbox" name="sectors" value={s.slug} />{s.name}</label>
                      ))}
                    </div>
                  </fieldset>
                  <Field name="bring" label="What would you bring to the table?" hint="A project, capital, a policy mandate, expertise. Two or three sentences is plenty." rows={4} full required={!register} error={e.bring} />
                  {next?.askDietary && <Field name="dietary" label="Dietary needs" required={false} error={e.dietary} hint="For example: vegetarian, halal, allergies." />}
                  {next?.askAccessibility && <Field name="accessibility" label="Accessibility needs" required={false} error={e.accessibility} hint="Anything that would help you take part fully." />}
                  {next?.askProject && (
                    <Field name="project" label="Are you bringing a project?" error={e.project} hint="A project looking for finance, partners or policy support." defaultValue={bringingProject ? "yes" : undefined}>
                      <option value="" disabled>Choose one</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                      <option value="not-sure">Not sure yet</option>
                    </Field>
                  )}
                  {next?.askHeardFrom && <Field name="heardFrom" label="How did you hear about the summit?" required={false} error={e.heardFrom} />}
                  {next?.askProject && (
                    <p className="small full" style={{ margin: "-6px 0 0" }}>
                      Bringing a project? <Link href={PATHS.readiness}>Check how ready it is</Link> in about five minutes.
                    </p>
                  )}
                  {register && next?.askSecurity && (
                    <fieldset className="full" style={{ border: 0, padding: 0, margin: 0 }}>
                      <legend style={{ fontWeight: 700, marginBottom: 6 }}>For venue security</legend>
                      <p className="hint" style={{ margin: "0 0 10px" }}>The venue needs these to admit you. They&apos;re only shared with venue security and are deleted after the summit.</p>
                      <div className="form" style={{ padding: 0 }}>
                        <Field name="nameOnId" label="Name as it appears on your ID" error={e.nameOnId} />
                        <Field name="idType" label="ID you will bring" error={e.idType}>
                          <option value="" disabled>Choose one</option>
                          {ID_TYPES.map((t) => <option key={t}>{t}</option>)}
                        </Field>
                        <Field name="idNumber" label="ID number" error={e.idNumber} />
                      </div>
                    </fieldset>
                  )}
                  <div className="full">
                    <label className="consent">
                      <input type="checkbox" name="consent" value="yes" required aria-invalid={e.consent ? true : undefined} />
                      <span>I agree that the DIN Summit secretariat may store and use these details to assess my request and contact me about DIN Summit, as described in the <Link href={PATHS.privacy}>privacy notice</Link>. I can ask for them to be deleted at any time.</span>
                    </label>
                    {e.consent && <span className="field-error">{e.consent}</span>}
                  </div>
                  <div className="full"><button className="btn" disabled={pending || preview}>{pending ? "Sending…" : full ? "Join the waiting list" : register ? "Register" : "Send my request"}</button></div>
                </form>
              </>
            )}
          </div>
          <aside>
            <div className="card side-card">
              <h2 className="h3">What happens next</h2>
              <ol className="item-list" style={{ listStyle: "none" }}>
                {c.request.nextSteps.map((s, i) => (
                  <li key={i} style={{ display: "flex", gap: 12 }}><span className="num" style={{ flex: "none", width: 30, height: 30, borderRadius: "50%", background: "var(--gold)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{i + 1}</span><p>{s}</p></li>
                ))}
              </ol>
              <p style={{ margin: "16px 0 6px", fontWeight: 800 }}>{c.request.partnerNote}</p>
              <p className="small" style={{ margin: 0 }}><a href={`mailto:${c.settings.email}`}>{c.settings.email}</a><br />{c.settings.phone}</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
