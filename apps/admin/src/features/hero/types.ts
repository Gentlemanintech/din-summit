export const homeHandle = {
  documentId: "homePage",
  documentType: "homePage",
  projectId: "5zfa1v0o",
  dataset: "production",
} as const;
export type Slide = {
  _key: string;
  _type: "heroSlide";
  label?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  action?: string;
  href?: string;
  theme?: "film" | "summit" | "knowledge";
  layout?: "signature" | "editorial" | "announcement";
  eventDate?: string;
  eventLocation?: string;
  eventStatus?: string;
  mediaType?: "image" | "video" | "color";
  backgroundStyle?: "forest" | "sage" | "ivory" | "teal";
  image?: Poster;
  mobileImage?: Poster;
  imageAlt?: string;
  previewVideo?: { _type: "file"; asset: { _type: "reference"; _ref: string } };
  previewSrc?: string;
  fullSrc?: string;
  fullEmbedSrc?: string;
};
export type Poster = {
  hotspot?: {
    _type?: "sanity.imageHotspot";
    x: number;
    y: number;
    width: number;
    height: number;
  };
  crop?: {
    _type?: "sanity.imageCrop";
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
  _type: "image";
  asset: { _type: "reference"; _ref: string };
};
export const fieldPath = (key: string, field: string) =>
  `heroSlides[_key==${JSON.stringify(key)}].${field}`;
export function posterUrl(poster: Poster | null | undefined) {
  const ref = poster?.asset?._ref;
  if (!ref || !/^image-[a-zA-Z0-9]+-\d+x\d+-(jpg|png|webp|gif|avif)$/.test(ref))
    return null;
  return `https://cdn.sanity.io/images/5zfa1v0o/production/${ref.slice(6).replace(/-([a-z0-9]+)$/, ".$1")}`;
}
