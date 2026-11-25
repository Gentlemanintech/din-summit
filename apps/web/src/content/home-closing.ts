/** Preview content: replace these view models with validated Sanity content later. */
export const partnerPreview = {
  eyebrow: "A shared effort",
  heading: "Different perspectives. Shared progress.",
  description:
    "Bringing public ambition, private expertise and development experience into the same conversation.",
  note: "Illustrative partner identities for layout preview · Not confirmed DIN partners",
  partners: [
    { name: "Terra", descriptor: "INFRASTRUCTURE", symbol: "landmark" },
    { name: "Greenbridge", descriptor: "CLIMATE CAPITAL", symbol: "bridge" },
    { name: "Nexus", descriptor: "DEVELOPMENT GROUP", symbol: "network" },
    { name: "Fieldwork", descriptor: "POLICY & RESEARCH", symbol: "leaf" },
    { name: "Aster", descriptor: "ENERGY PARTNERS", symbol: "sun" },
  ],
};

export const closingInvitation = {
  eyebrow: "Shape what comes next",
  heading: "The next connection could change what’s possible.",
  description:
    "Bring your perspective, your project or your ambition. Let’s explore how we can move Nigeria’s infrastructure transition forward, together.",
  primary: { label: "Partner with DIN", href: "/contact" },
  secondary: { label: "Start a conversation", href: "/contact" },
};

export const footerGroups = [
  {
    title: "Explore DIN",
    links: [
      { label: "Our purpose", href: "/#about" },
      { label: "The six pillars", href: "/#pillars" },
      { label: "Knowledge Hub", href: "/knowledge-hub" },
    ],
  },
  {
    title: "Take the next step",
    links: [
      { label: "The DIN Summit", href: "/summit" },
      { label: "Express interest", href: "/summit/register" },
      { label: "Project readiness", href: "/project-origination" },
    ],
  },
  {
    title: "Stay connected",
    links: [
      { label: "Partner with DIN", href: "/contact" },
      { label: "Contact the team", href: "/contact" },
    ],
  },
];

/** Official profile URLs will come from Sanity; null keeps preview items inactive. */
export const socialChannels: { label: string; href: string | null }[] = [
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "X", href: null },
  { label: "YouTube", href: null },
];
