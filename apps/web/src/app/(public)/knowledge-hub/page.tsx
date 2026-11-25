import type { Metadata } from "next";
import { PageIntroduction } from "@/components/ui/page-introduction";
import { ResourceLibrary } from "@/features/knowledge/resource-library";

export const metadata: Metadata = {
  title: "Knowledge Hub",
  description:
    "Evidence, insights and practical lessons for Nigeria’s infrastructure transition.",
};
export default function KnowledgePage() {
  return (
    <div className="content-page section-shell">
      <PageIntroduction
        eyebrow="Knowledge Hub"
        title="Knowledge for the next step."
      >
        <p>
          Explore evidence, ideas and practical lessons. These initial articles
          are editorial drafts; approved reports and event outputs will follow.
        </p>
      </PageIntroduction>
      <ResourceLibrary />
    </div>
  );
}
