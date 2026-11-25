import test from "node:test";
import assert from "node:assert/strict";
import { scoreReadiness } from "./readiness.ts";

const sections = [
  {
    id: "a",
    title: "A",
    weight: 25,
    questions: [{ id: "q1", text: "One", guidance: "Prepare one" }],
  },
  {
    id: "b",
    title: "B",
    weight: 75,
    questions: [{ id: "q2", text: "Two", guidance: "Prepare two" }],
  },
];
test("does not score an incomplete assessment", () =>
  assert.equal(scoreReadiness(sections, { q1: 2 }), null));
test("applies section weights and reports only preparation gaps", () => {
  const result = scoreReadiness(sections, { q1: 2, q2: 0 });
  assert.equal(result?.score, 25);
  assert.equal(result?.band, "Early stage");
  assert.deepEqual(
    result?.gaps.map((q) => q.id),
    ["q2"],
  );
});
test("full readiness and midpoint produce the expected bands", () => {
  assert.equal(scoreReadiness(sections, { q1: 2, q2: 2 })?.score, 100);
  assert.equal(scoreReadiness(sections, { q1: 1, q2: 1 })?.band, "Developing");
});
test("band thresholds use the actual score rather than a rounded display value", () => {
  const threshold = (weight: number) => [
    { ...sections[0]!, weight },
    { ...sections[1]!, weight: 100 - weight },
  ];
  assert.equal(
    scoreReadiness(threshold(40), { q1: 2, q2: 0 })?.band,
    "Developing",
  );
  assert.equal(
    scoreReadiness(threshold(70), { q1: 2, q2: 0 })?.band,
    "Advanced preparation",
  );
  assert.equal(
    scoreReadiness(threshold(39.9), { q1: 2, q2: 0 })?.band,
    "Early stage",
  );
});
test("rejects invalid answers and invalid or ambiguous checklist definitions", () => {
  assert.throws(() => scoreReadiness(sections, { q1: 99, q2: 0 }));
  assert.throws(() =>
    scoreReadiness([{ ...sections[0]!, weight: 0 }], { q1: 2 }),
  );
  assert.throws(() => scoreReadiness([sections[0]!, sections[0]!], { q1: 2 }));
});
