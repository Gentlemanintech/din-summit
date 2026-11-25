export type Pillar = {
  id: string;
  slug: string;
  title: string;
  description: string;
  action: string;
  introduction: string;
  focus: readonly string[];
};

export const pillars: readonly Pillar[] = [
  {
    id: "01",
    slug: "policy-strategy",
    title: "Policy & Strategy",
    action: "Explore policy",
    description:
      "Build the conditions for low-carbon, climate-resilient infrastructure through policy, evidence and shared priorities.",
    introduction:
      "Infrastructure decisions shape communities for generations. This pillar brings policy and practical delivery into the same conversation.",
    focus: [
      "An enabling environment for low-carbon infrastructure",
      "Climate resilience in infrastructure planning",
      "Evidence that connects policy with implementation",
    ],
  },
  {
    id: "02",
    slug: "partners",
    title: "Partnerships & Stakeholders",
    action: "Meet the network",
    description:
      "Connect government, business, development partners and civil society around a shared infrastructure agenda.",
    introduction:
      "Lasting infrastructure progress depends on people working across institutions, disciplines and sectors.",
    focus: [
      "Government and public institutions",
      "Private sector and development partners",
      "Civil society and academia",
    ],
  },
  {
    id: "03",
    slug: "project-origination",
    title: "Project Origination",
    action: "Explore project readiness",
    description:
      "Assess readiness, identify gaps and understand what your infrastructure project needs to move forward.",
    introduction:
      "Turn an infrastructure idea into a clearer preparation plan. Start by understanding the work still needed across delivery, climate and finance.",
    focus: [
      "Project definition and feasibility",
      "Delivery readiness and safeguards",
      "Finance preparation",
    ],
  },
  {
    id: "04",
    slug: "climate-finance",
    title: "Climate Finance",
    action: "Explore finance",
    description:
      "Discover funding opportunities and connect infrastructure ambition with the capital needed for delivery.",
    introduction:
      "Different projects need different forms of capital. This pillar will bring together curated opportunities and explain how to evaluate their relevance.",
    focus: [
      "Grants and project preparation support",
      "Loans, equity and guarantees",
      "Sector suitability and eligibility",
    ],
  },
  {
    id: "05",
    slug: "knowledge-hub",
    title: "Knowledge Hub",
    action: "Browse resources",
    description:
      "Find research, reports and practical lessons to inform better infrastructure decisions and implementation.",
    introduction:
      "A place for evidence, lessons and ideas that help move infrastructure from ambition to implementation.",
    focus: [
      "Policy and research",
      "Project preparation",
      "Summit insights and outputs",
    ],
  },
  {
    id: "06",
    slug: "summit",
    title: "Summit & Events",
    action: "Explore the summit",
    description:
      "Bring policymakers, investors and project developers together to turn dialogue into commitments and action.",
    introduction:
      "The flagship convening of the DIN platform, connecting the people shaping Nigeria’s infrastructure transition.",
    focus: [
      "Dialogue across policy, projects and capital",
      "Knowledge exchange and practical lessons",
      "Connections that support delivery",
    ],
  },
];
