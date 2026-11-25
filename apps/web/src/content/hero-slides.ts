/** Homepage editorial slides; future Sanity content uses this view model. */
export type HeroSlide = {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  action: string;
  href: string;
  theme: "film" | "summit" | "knowledge";
  layout?: "signature" | "editorial" | "announcement";
  eventDate?: string;
  eventLocation?: string;
  eventStatus?: string;
  media?: {
    type: "image" | "video" | "color";
    backgroundStyle?: "forest" | "sage" | "ivory" | "teal";
    image: string;
    mobileImage?: string;
    alt?: string;
    previewSrc?: string;
    fullSrc?: string;
    fullEmbedSrc?: string;
  };
};
export const heroSlides: readonly HeroSlide[] = [
  {
    id: "purpose",
    label: "Our shared purpose",
    eyebrow: "Decarbonizing infrastructure in Nigeria",
    title: "A stronger future. Built together.",
    description:
      "Connecting policy, projects and capital for a low-carbon, climate-resilient Nigeria.",
    action: "Explore the six pillars",
    href: "#pillars",
    theme: "film",
  },
  {
    id: "summit",
    label: "The DIN Summit",
    eyebrow: "Dialogue. Partnership. Progress.",
    title: "One room. A national ambition.",
    description:
      "Where government, industry and development partners explore the next chapter of Nigeria’s infrastructure transition.",
    action: "Discover the summit",
    href: "/summit",
    theme: "summit",
    media: { type: "image", image: "/images/din-conference.jpg", alt: "" },
  },
  {
    id: "knowledge",
    label: "Ideas into action",
    eyebrow: "Evidence for the way forward",
    title: "Better insights. Stronger foundations.",
    description:
      "Explore perspectives and practical knowledge to inform the infrastructure decisions that matter.",
    action: "Visit the Knowledge Hub",
    href: "/knowledge-hub",
    theme: "knowledge",
    media: { type: "image", image: "/images/din-video-poster.jpg", alt: "" },
  },
];
