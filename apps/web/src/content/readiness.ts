export const readinessChecklist = {
  version: "draft-1",
  sections: [
    {
      id: "definition",
      title: "Project definition",
      weight: 25,
      questions: [
        {
          id: "problem",
          text: "Is the infrastructure problem, location and intended beneficiary group clearly documented?",
          guidance:
            "Define the problem, location and beneficiaries in a short project brief.",
        },
        {
          id: "feasibility",
          text: "Is there a defined technical solution and an initial feasibility assessment?",
          guidance:
            "Document solution options and identify the feasibility work still needed.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Delivery readiness",
      weight: 25,
      questions: [
        {
          id: "ownership",
          text: "Is a responsible delivery organization and accountable project lead identified?",
          guidance:
            "Name the delivery organization, project lead and responsibilities.",
        },
        {
          id: "requirements",
          text: "Have land, access, permits and relevant stakeholder requirements been identified?",
          guidance:
            "Prepare a requirements register with owners and outstanding actions.",
        },
      ],
    },
    {
      id: "climate",
      title: "Climate and safeguards",
      weight: 25,
      questions: [
        {
          id: "benefits",
          text: "Is there an initial estimate of climate benefits with a stated baseline and assumptions?",
          guidance:
            "Establish baseline data and document the estimation method.",
        },
        {
          id: "risks",
          text: "Have environmental, social and climate-resilience risks been screened?",
          guidance:
            "Complete an initial risk screening and identify mitigation actions.",
        },
      ],
    },
    {
      id: "finance",
      title: "Finance preparation",
      weight: 25,
      questions: [
        {
          id: "costs",
          text: "Is there an initial capital and operating cost estimate with stated assumptions?",
          guidance: "Prepare a cost estimate and document its basis.",
        },
        {
          id: "funding",
          text: "Is the proposed revenue or funding model documented, including the financing gap?",
          guidance:
            "Explain funding sources, revenue assumptions and the remaining gap.",
        },
      ],
    },
  ],
} as const;
