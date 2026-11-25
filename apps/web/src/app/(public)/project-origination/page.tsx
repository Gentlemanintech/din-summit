import type { Metadata } from "next";
import { PageIntroduction } from "@/components/ui/page-introduction";
import { ReadinessChecklist } from "@/features/readiness/readiness-checklist";

export const metadata: Metadata = {
  title: "Project Origination",
  description:
    "Explore an indicative infrastructure project-readiness checklist.",
};
export default function ProjectOriginationPage() {
  return (
    <div className="content-page section-shell">
      <PageIntroduction
        eyebrow="Pillar 03 · Project Origination"
        title="A clearer path from idea to project."
      >
        <p>
          Understand your project’s preparation, identify gaps and plan the next
          step.
        </p>
      </PageIntroduction>
      <ReadinessChecklist />
    </div>
  );
}
