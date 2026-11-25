export type ChecklistSection = {
  id: string;
  title: string;
  weight: number;
  questions: readonly { id: string; text: string; guidance: string }[];
};

export type ReadinessAnswers = Readonly<Record<string, number>>;

/** Indicative browser-only calculation; submitted scores must later be recalculated server-side. */
export function scoreReadiness(
  sections: readonly ChecklistSection[],
  answers: ReadinessAnswers,
) {
  if (
    !sections.length ||
    sections.some(
      (s) => !s.questions.length || !Number.isFinite(s.weight) || s.weight <= 0,
    )
  ) {
    throw new Error(
      "Each checklist section must have questions and a positive weight.",
    );
  }
  const questions = sections.flatMap((section) => section.questions);
  if (new Set(questions.map((q) => q.id)).size !== questions.length)
    throw new Error("Question IDs must be unique.");
  if (questions.some((q) => answers[q.id] === undefined)) return null;
  if (questions.some((q) => ![0, 1, 2].includes(answers[q.id]!)))
    throw new Error("Answers must be 0, 1 or 2.");
  const scores = sections.map((section) => ({
    id: section.id,
    title: section.title,
    weight: section.weight,
    score:
      (section.questions.reduce((sum, q) => sum + answers[q.id]!, 0) /
        (section.questions.length * 2)) *
      100,
  }));
  const raw =
    scores.reduce((sum, s) => sum + s.score * s.weight, 0) /
    scores.reduce((sum, s) => sum + s.weight, 0);
  return {
    score: Math.round(raw),
    band:
      raw < 40
        ? "Early stage"
        : raw < 70
          ? "Developing"
          : "Advanced preparation",
    sections: scores,
    gaps: questions.filter((q) => answers[q.id]! < 2),
  };
}
