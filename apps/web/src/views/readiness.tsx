"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { READINESS_PILLAR, scoreReadiness, type Answer, type SiteContent } from "@din/content";
import { shareReadiness, type FormState } from "@/app/actions";
import { PATHS } from "@/lib/paths";
import { PillarIcon } from "@/components/pillar-icon";
import { Field, FormMessage, Honeypot } from "./fields";

const OPTIONS: [string, Answer][] = [["Yes", 2], ["Partly", 1], ["No", 0]];
const colour = (pct: number) => (pct >= 70 ? "var(--leaf)" : pct >= 40 ? "var(--gold)" : "#d2694f");

export function ReadinessView({ c, preview }: { c: SiteContent; preview?: boolean }) {
  const r = c.readiness;
  const [answers, setAnswers] = useState<(Answer | undefined)[]>(() => r.questions.map(() => undefined));
  const [done, setDone] = useState(false);
  const [state, share, pending] = useActionState<FormState, FormData>(shareReadiness, null);
  const answered = answers.filter((a) => a !== undefined).length;
  const ready = answered === r.questions.length;
  const result = scoreReadiness(r, answers.map((a) => a ?? 0) as Answer[]);
  const e = state?.errors ?? {};
  const pillar = c.pillars.find((p) => p.slug === READINESS_PILLAR);

  return (
    <>
      <section className="page-head">
        <div className="wrap" style={{ maxWidth: 900, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
          <nav aria-label="Breadcrumb" className="crumbs">
            <span>Our pillars</span>
            {pillar && <> / <Link href={PATHS.pillar(pillar.slug)}>{pillar.title}</Link></>}
            {" / "}
            <span aria-current="page">Readiness check</span>
          </nav>
          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 16 }}>
            <span className="pillar-icon" style={{ width: 72, height: 72 }}><PillarIcon icon={pillar?.icon ?? "projects"} size={52} /></span>
            <p className="eyebrow" style={{ margin: 0 }}>{pillar ? `Pillar ${pillar.n} · ${pillar.title}` : "Project origination"}</p>
          </div>
          <h1 className="h1">{r.heading}</h1>
          <p className="lead">{r.lead}</p>
        </div>
      </section>
      <section className="section-sm">
        <div className="wrap" style={{ maxWidth: 900, marginLeft: "max(0px, calc((100% - var(--wrap)) / 2))" }}>
          {!done ? (
            <>
              <div style={{ position: "sticky", top: 76, background: "#fff", padding: "12px 0", zIndex: 3 }}>
                <p className="small" style={{ margin: "0 0 8px", fontWeight: 700 }} aria-live="polite">{answered} of {r.questions.length} answered</p>
                <div className="progress"><span style={{ width: `${(answered / r.questions.length) * 100}%` }} /></div>
              </div>
              {r.questions.map((q, i) => (
                <div key={i}>
                  {(i === 0 || r.questions[i - 1].sec !== q.sec) && <h2 className="eyebrow" style={{ marginTop: 32 }}>{q.secTitle}</h2>}
                  <fieldset className="question" style={{ border: 0, margin: 0, padding: "22px 0" }}>
                    <legend>{i + 1}. {q.text}</legend>
                    <div className="answers">
                      {OPTIONS.map(([label, v]) => (
                        <button key={label} type="button" className="answer" aria-pressed={answers[i] === v} onClick={() => setAnswers((a) => a.map((x, k) => (k === i ? v : x)))}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                </div>
              ))}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center", marginTop: 16 }}>
                <button className="btn" aria-disabled={!ready} onClick={() => ready && (setDone(true), window.scrollTo({ top: 0 }))}>See my result</button>
                <span className="small muted">{ready ? "All questions answered." : `${r.questions.length - answered} questions left. Answer every question to see your result.`}</span>
              </div>
            </>
          ) : (
            <>
              <div className="score">
                <div className="ring" style={{ background: `conic-gradient(var(--gold) ${result.score * 3.6}deg, rgba(255,255,255,.14) 0)` }}>
                  <div><strong>{result.score}</strong><span className="small" style={{ color: "var(--on-dark-muted)" }}>out of 100</span></div>
                </div>
                <div>
                  <p className="eyebrow" style={{ color: "var(--gold)" }}>YOUR READINESS</p>
                  <h2 style={{ margin: "0 0 8px", fontSize: 30 }}>{result.band}</h2>
                  <p style={{ margin: 0, color: "var(--on-dark)", lineHeight: 1.6 }}>{result.bandText}</p>
                  <p className="small" style={{ margin: "10px 0 0", color: "var(--on-dark-muted)" }}>Bands: Early stage 0–39 · Developing 40–69 · Advanced preparation 70–100</p>
                </div>
              </div>
              <h2 className="h3" style={{ marginTop: 32 }}>By section</h2>
              {result.sections.map((s) => (
                <div key={s.id} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginBottom: 6 }}><span>{s.title}</span><span>{s.pct}%</span></div>
                  <div className="bar"><span style={{ width: `${s.pct}%`, background: colour(s.pct) }} /></div>
                </div>
              ))}
              <h2 className="h3" style={{ marginTop: 32 }}>What to work on next</h2>
              <p className="muted">{result.gaps.length ? "Based on the questions you answered Partly or No:" : "No gaps on these questions. Share your result so the secretariat knows about the project."}</p>
              {result.gaps.map((g, i) => (
                <div className="gap" key={i}><p className="where">{g.section} · {g.answer}</p><p>{g.guide}</p></div>
              ))}
              <p className="notice" style={{ margin: "20px 0 32px" }}>{r.disclaimer}</p>
              <div className="next-steps">
                <h2 className="h3" style={{ margin: "0 0 12px" }}>Where to go from here</h2>
                <ul>
                  <li>
                    <Link href={`${PATHS.request}?project=yes`}><strong>Bring the project to the summit</strong></Link>
                    <span>Request a place at the next edition. We&apos;ll note that you&apos;re bringing a project.</span>
                  </li>
                  {pillar && (
                    <li>
                      <Link href={PATHS.pillar(pillar.slug)}><strong>How DIN works with projects</strong></Link>
                      <span>The {pillar.title.toLowerCase()} pillar, and the steps a project takes through DIN.</span>
                    </li>
                  )}
                  <li>
                    <Link href={PATHS.resources}><strong>Read the summit reports</strong></Link>
                    <span>What financiers asked for at earlier editions.</span>
                  </li>
                </ul>
              </div>
              {state?.ok ? (
                <div className="success" role="status">
                  <h2 style={{ margin: "0 0 6px", fontSize: 20 }}>✓ Thank you. Your result has been shared.</h2>
                  <p style={{ margin: 0 }}>We&apos;ve emailed you a copy. The secretariat reviews shared projects before each edition and will contact you if there is a fit.</p>
                </div>
              ) : (
                <form action={preview ? undefined : share} className="form card form-panel" noValidate>
                  <div className="full">
                    <h2 className="h3">Share your result with the DIN secretariat</h2>
                    <p className="muted" style={{ margin: 0 }}>Optional. Projects that are shared may be considered for the summit&apos;s investment pipeline and introduced to counterparties.</p>
                  </div>
                  <Honeypot />
                  <input type="hidden" name="answers" value={answers.join(",")} />
                  <FormMessage message={state?.message} />
                  <Field name="projectName" label="Project name" error={e.projectName} />
                  <Field name="sector" label="Sector" error={e.sector}>
                    <option value="" disabled>Choose one</option>
                    {c.sectors.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
                  </Field>
                  <Field name="name" label="Your name" autoComplete="name" error={e.name} />
                  <Field name="organisation" label="Organisation" autoComplete="organization" error={e.organisation} />
                  <Field name="email" label="Work email" type="email" autoComplete="email" error={e.email} />
                  <Field name="state" label="State" required={false} error={e.state} />
                  <Field name="description" label="Describe the project in two or three sentences" rows={3} full required={false} error={e.description} />
                  <div className="full">
                    <label className="consent">
                      <input type="checkbox" name="consent" value="yes" required />
                      <span>I agree that DIN may store these details and my answers to contact me about this project, as set out in the <Link href={PATHS.privacy}>privacy notice</Link>.</span>
                    </label>
                    {e.consent && <span className="field-error">{e.consent}</span>}
                  </div>
                  <div className="full btn-row">
                    <button className="btn" disabled={pending || preview}>{pending ? "Sharing…" : "Share with DIN"}</button>
                    <button type="button" className="btn btn-outline" onClick={() => (setDone(false), setAnswers(r.questions.map(() => undefined)))}>Start again</button>
                    <button type="button" className="btn btn-outline" onClick={() => window.print()}>Print my result</button>
                  </div>
                </form>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
