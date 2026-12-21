export const PATHS = {
  home: "/",
  about: "/about",
  pillar: (slug: string) => `/pillars/${slug}`,
  sector: (slug: string) => `/sectors/${slug}`,
  summits: "/summits",
  summit: (slug: string) => `/summits/${slug}`,
  resources: "/resources",
  resource: (slug: string) => `/resources/${slug}`,
  gallery: "/gallery",
  partners: "/partners",
  readiness: "/pillars/project-origination/readiness-check",
  request: "/request",
  contact: "/contact",
  privacy: "/privacy",
} as const;

/** In the admin's live preview, links stay inside the preview frame. */
export function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}
