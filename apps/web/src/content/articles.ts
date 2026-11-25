export type Article = {
  slug: string;
  title: string;
  type: "Insight" | "Guide";
  pillar: string;
  summary: string;
  body: readonly { heading: string; text: string }[];
};

// Original draft copy for client review; never presented as an approved publication.
export const articles: readonly Article[] = [
  {
    slug: "preparing-projects-for-climate-finance",
    title: "Preparing projects for climate finance",
    type: "Guide",
    pillar: "Project Origination",
    summary:
      "A starting point for defining your project, explaining its climate contribution and identifying preparation gaps.",
    body: [
      {
        heading: "Start with a clear project definition",
        text: "Describe the infrastructure problem, the people it affects and the solution you propose. Record the location, delivery organization and main assumptions. A clear brief makes the next preparation tasks easier to identify.",
      },
      {
        heading: "Document the climate contribution",
        text: "Explain the project’s expected mitigation or resilience benefits, the baseline you are comparing against and the information still needed. Treat estimates as estimates and document their limitations.",
      },
      {
        heading: "Identify the next preparation tasks",
        text: "List outstanding feasibility, safeguards, approvals, cost and funding questions. Assign owners and dependencies. The DIN readiness checklist offers an indicative starting point; it does not replace technical or financial due diligence.",
      },
    ],
  },
  {
    slug: "policy-pathways-for-resilient-infrastructure",
    title: "Policy pathways for resilient infrastructure",
    type: "Insight",
    pillar: "Policy & Strategy",
    summary:
      "Why infrastructure planning needs to connect policy ambition with practical delivery and climate resilience.",
    body: [
      {
        heading: "Connect ambition and implementation",
        text: "A policy objective becomes useful to a project when the responsibilities, requirements and delivery pathways are clear. Infrastructure planning benefits from early conversations between public institutions, developers and communities.",
      },
      {
        heading: "Consider the whole infrastructure lifespan",
        text: "Climate resilience asks how an asset will perform as conditions change. Considering risks during planning can help teams identify the assessments and design decisions that need specialist input.",
      },
      {
        heading: "Build a shared evidence base",
        text: "Documenting assumptions, learning from implementation and sharing lessons can improve future decisions. DIN’s Policy & Strategy pillar is intended to connect those conversations.",
      },
    ],
  },
  {
    slug: "from-dialogue-to-delivery",
    title: "From dialogue to delivery",
    type: "Insight",
    pillar: "Summit & Events",
    summary:
      "Making space for the relationships and practical conversations that infrastructure delivery depends on.",
    body: [
      {
        heading: "Bring different perspectives together",
        text: "Policymakers, investors, project developers and communities see different parts of an infrastructure challenge. A shared conversation helps make those dependencies visible.",
      },
      {
        heading: "Make the next step specific",
        text: "Useful dialogue ends with a clearer question, an agreed follow-up or a preparation task with an owner. The summit sits within a year-round platform so knowledge and relationships can continue beyond the event.",
      },
    ],
  },
];
