/**
 * The DIN content model. Every fact is entered in exactly one document;
 * pages read it from there (see docs/redesign-plan.md, "every fact entered once").
 */
export type Img = { src: string; alt: string };
export type Pair = { a: string; b: string };
export type Link = { label: string; href: string };

export type Settings = {
  email: string;
  phone: string;
  socialHandle: string;
  socialNote: string;
  socialLinks: Link[];
  address: string;
  conveningLine: string;
  footerBlurb: string;
  siteDescription: string;
};

/** Dates are YYYY-MM-DD in Lagos time. Empty means no limit. */
export type ShowWindow = { showFrom: string; showUntil: string };

/** An extra hero slide, shown after the main one. No autoplay: people move between slides themselves. */
export type HeroSlide = ShowWindow & {
  headline: string;
  lead: string;
  image: Img;
  button: Link;
};

export type Highlight = { title: string; text: string; link: Link };

/**
 * The homepage's layout and order are fixed. The team can only:
 * add up to MAX_SLIDES extra hero slides, switch the optional sections on or off,
 * choose how many items some sections show, and set dates for them.
 */
export type HomeOptions = {
  slides: HeroSlide[];
  highlightsShow: boolean;
  highlightsFrom: string;
  highlightsUntil: string;
  highlights: Highlight[];
  videoShow: boolean;
  videoFrom: string;
  videoUntil: string;
  videoEyebrow: string;
  videoHeading: string;
  videoBody: string;
  videoUrl: string;
  videoPoster: Img;
  galleryShow: boolean;
  galleryAlbum: string;
  galleryCount: string;
  resourcesShow: boolean;
  resourcesCount: string;
};

export const HOME_LIMITS = {
  /** Extra slides after the main hero: five slides in all. */
  slides: 4,
  highlights: 3,
  gallery: { min: 3, max: 8 },
  resources: { min: 1, max: 3 },
} as const;

export type Home = HomeOptions & {
  heroHeadline: string;
  heroLead: string;
  heroImage: Img;
  heroPrimary: Link;
  heroSecondary: Link;
  outcomesHeading: string;
  outcomesEyebrow: string;
  convenerPerson: string;
  convenerQuote: string;
  convenerLink: Link;
  secondPerson: string;
  secondQuote: string;
  speedsEyebrow: string;
  speedsHeading: string;
  speedsBody: string;
  speedOne: Pair;
  speedTwo: Pair;
  pillarsHeading: string;
  pillarsBody: string;
  sectorsHeading: string;
  sectorsBody: string;
  summitsHeading: string;
  galleryHeading: string;
  ctaHeading: string;
  ctaClosed: string;
  ctaOpen: string;
};

export type About = {
  eyebrow: string;
  heading: string;
  lead: string;
  vision: string;
  mission: string;
  conveneHeading: string;
  conveneBody: string;
  cycleHeading: string;
  cycle: Pair[];
};

export type Pillar = {
  slug: string;
  n: string;
  icon: "policy" | "partners" | "projects" | "finance";
  title: string;
  promise: string;
  proof: string;
  intro: string;
  who: string;
  image: Img;
  figures: Pair[];
  does: Pair[];
  objectives: Pair[];
  cta: Link;
};

export type Sector = {
  slug: string;
  name: string;
  teaser: string;
  headline: string;
  intro: string;
  stats: { n: string; t: string }[];
  barriers: { h: string; t: string }[];
  opportunities: { h: string; t: string }[];
};

export type Outcome = { figure: string; text: string; pillar: string; label: string; homepage: boolean };

export type Summit = {
  slug: string;
  edition: string;
  ordinal: string;
  title: string;
  theme: string;
  subtitle: string;
  date: string;
  venue: string;
  venueLong: string;
  format: string;
  participants: string;
  headline: string;
  summary: string;
  summaryNote: string;
  focus: string;
  image: Img;
  requestsOpen: boolean;
  requestsClose: string;
} & SummitRegistration & {
  figures: { value: string; label: string; homepage: boolean }[];
  outcomes: Outcome[];
  speakers: string[];
};

/** How people join a summit, and what the form asks. */
export type SummitRegistration = {
  /** "request": the team decides. "register": places are confirmed instantly until full. */
  registrationMode: "request" | "register";
  /** Number of places. Empty means no limit. */
  capacity: string;
  /** Requests open on this date (empty: as soon as the switch is on). */
  requestsOpenFrom: string;
  /** Days an invited person has to confirm. */
  confirmDays: string;
  startTime: string;
  arrivalNote: string;
  askDietary: boolean;
  askAccessibility: boolean;
  askProject: boolean;
  askHeardFrom: boolean;
  /** Ask for venue security details when people confirm. */
  askSecurity: boolean;
};

export const SUMMIT_REGISTRATION_DEFAULTS: SummitRegistration = {
  registrationMode: "request",
  capacity: "",
  requestsOpenFrom: "",
  confirmDays: "7",
  startTime: "",
  arrivalNote: "",
  askDietary: true,
  askAccessibility: true,
  askProject: false,
  askHeardFrom: false,
  askSecurity: false,
};

export const EMAIL_KINDS = ["received", "invited", "waitlist", "declined", "confirmed", "reminder7", "reminder1", "released", "cancelled"] as const;
export type EmailKind = (typeof EMAIL_KINDS)[number];
export type EmailTemplate = { subject: string; body: string };
export type Emails = Record<EmailKind, EmailTemplate> & { copyTo: string };

export type ResourceKind = "report" | "communique" | "speech" | "video" | "news";
export type Resource = {
  slug: string;
  kind: ResourceKind;
  title: string;
  date: string;
  publisher: string;
  meta: string;
  summary: string;
  url: string;
  fileUrl: string;
  pages: string;
  summit: string;
  sectors: string[];
  featured: boolean;
  cover: string;
  body: string[];
  highlights: string[];
  targets: { n: string; t: string }[];
  contents: string[];
  citation: string;
};

export type Album = {
  slug: string;
  summit: string;
  title: string;
  credit: string;
  photos: { src: string; alt: string; caption: string; tag: string }[];
};

export type PartnerRole =
  | "convening"
  | "co-convener"
  | "lead-technical"
  | "engagement-technical"
  | "strategic"
  | "sponsor";
export type Partner = {
  slug: string;
  name: string;
  role: PartnerRole;
  logo: string;
  logoOnDark: string;
  about: string;
  url: string;
  summits: string[];
};

export type Person = { slug: string; name: string; title: string; organisation: string; photo: string };

export type ReadinessQuestion = { sec: string; secTitle: string; text: string; guide: string };
export type Readiness = {
  version: number;
  heading: string;
  lead: string;
  questions: ReadinessQuestion[];
  disclaimer: string;
  /** The band on the Project origination page that leads into the check. */
  teaserHeading: string;
  teaser: string;
  /** How a project moves through DIN, shown on the Project origination page. */
  pathHeading: string;
  path: Pair[];
};

/** The pillar the readiness check belongs to. Its page features the check, and the check lives under it. */
export const READINESS_PILLAR = "project-origination";

export type RequestPage = {
  heading: string;
  lead: string;
  orgTypes: string[];
  nextSteps: string[];
  partnerNote: string;
};

export type Privacy = { updated: string; draftNote: string; sections: Pair[] };

export type ContactPage = { heading: string; lead: string; topics: string[] };

export type SiteContent = {
  settings: Settings;
  home: Home;
  about: About;
  pillars: Pillar[];
  sectors: Sector[];
  summits: Summit[];
  resources: Resource[];
  albums: Album[];
  partners: Partner[];
  people: Person[];
  readiness: Readiness;
  request: RequestPage;
  privacy: Privacy;
  contact: ContactPage;
  emails: Emails;
};

/** Document types as stored (one document per singleton, one per item in collections). */
export const SINGLETONS = ["settings", "home", "about", "readiness", "request", "privacy", "contact", "emails"] as const;
export const COLLECTIONS = ["pillars", "sectors", "summits", "resources", "albums", "partners", "people"] as const;
export type SingletonKey = (typeof SINGLETONS)[number];
export type CollectionKey = (typeof COLLECTIONS)[number];
