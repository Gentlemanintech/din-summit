"use client";

import { useEffect, useRef, useState } from "react";
import { readinessChecklist } from "@/content/readiness";
import { scoreReadiness } from "@/lib/readiness";

export function ReadinessChecklist() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (started) heading.current?.focus();
  }, [step, started, complete]);
  const section = readinessChecklist.sections[step]!;
  const count = readinessChecklist.sections.reduce(
    (sum, s) => sum + s.questions.length,
    0,
  );
  const result = complete
    ? scoreReadiness(readinessChecklist.sections, answers)
    : null;

  if (!started)
    return (
      <section className="checklist-intro">
        <h2>Understand where your project stands.</h2>
        <p>
          Answer eight questions across four preparation areas. You’ll receive
          an indicative score and guidance on gaps.
        </p>
        <p className="draft-notice">
          Sample assessment · Questions and scoring await DSN approval. Your
          answers stay in this page and are not submitted or saved. This is not
          certification, due diligence or a funding commitment.
        </p>
        <button className="button" onClick={() => setStarted(true)}>
          Start the readiness checklist
        </button>
      </section>
    );
  if (result)
    return (
      <section className="checklist-panel">
        <p className="eyebrow">
          Indicative result · {readinessChecklist.version}
        </p>
        <h2 ref={heading} tabIndex={-1}>
          Your preparation snapshot
        </h2>
        <div className="score-summary">
          <strong>
            {result.score}
            <span>/100</span>
          </strong>
          <p>{result.band}</p>
        </div>
        <p className="draft-notice">
          Based on sample questions and scoring. This result is not an
          investment-readiness certification or a funding decision.
        </p>
        <h3>By preparation area</h3>
        <ul className="score-sections">
          {result.sections.map((s) => (
            <li key={s.id}>
              <span>{s.title}</span>
              <strong>{Math.round(s.score)}%</strong>
            </li>
          ))}
        </ul>
        <h3>Suggested next steps</h3>
        {result.gaps.length ? (
          <ul className="guidance-list">
            {result.gaps.map((q) => (
              <li key={q.id}>{q.guidance}</li>
            ))}
          </ul>
        ) : (
          <p>
            No gaps were identified by these sample questions. Specialist
            assessments and project-specific requirements still apply.
          </p>
        )}
        <button
          className="button button--outline"
          onClick={() => {
            setAnswers({});
            setStep(0);
            setComplete(false);
          }}
        >
          Start again
        </button>
      </section>
    );
  return (
    <form
      className="checklist-panel"
      onSubmit={(event) => {
        event.preventDefault();
        if (section.questions.some((q) => answers[q.id] === undefined)) return;
        if (step === readinessChecklist.sections.length - 1) setComplete(true);
        else setStep(step + 1);
      }}
    >
      <div className="checklist-progress">
        <span>
          Section {step + 1} of {readinessChecklist.sections.length}
        </span>
        <span>
          {Object.keys(answers).length} of {count} answered
        </span>
      </div>
      <progress
        max={count}
        value={Object.keys(answers).length}
        aria-label="Checklist completion"
      />
      <h2 ref={heading} tabIndex={-1}>
        {section.title}
      </h2>
      {section.questions.map((q) => (
        <fieldset key={q.id}>
          <legend>{q.text}</legend>
          <div className="answer-options">
            {[
              { label: "Yes", value: 2 },
              { label: "Partly", value: 1 },
              { label: "No", value: 0 },
            ].map((option) => (
              <label className="answer-option" key={option.value}>
                <input
                  type="radio"
                  name={q.id}
                  value={option.value}
                  checked={answers[q.id] === option.value}
                  onChange={() =>
                    setAnswers({ ...answers, [q.id]: option.value })
                  }
                  required
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      <div className="action-row">
        {step > 0 && (
          <button
            type="button"
            className="button button--outline"
            onClick={() => setStep(step - 1)}
          >
            Back
          </button>
        )}
        <button className="button" type="submit">
          {step === readinessChecklist.sections.length - 1
            ? "See my result"
            : "Continue"}
        </button>
      </div>
    </form>
  );
}
