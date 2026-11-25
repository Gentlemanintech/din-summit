import { slideImageUrl, uploadedPreviewUrl } from "./slide-media.ts";
import { z } from "zod";
import { heroSlides } from "../content/hero-slides.ts";
import { heroMedia } from "../content/media.ts";
import { summitPreview } from "../content/summit-preview.ts";
import {
  partnerPreview,
  closingInvitation,
  footerGroups,
  socialChannels,
} from "../content/home-closing.ts";
const text = z.string().trim().min(1).max(2000);
const linkTarget = text.refine((value) =>
  /^(\/(?!\/)|#[\w-]+$|https:\/\/[^\s]+$)/.test(value),
);
const link = z.object({ label: text, href: linkTarget });
const slides = z
  .array(
    z.object({
      id: text,
      label: text,
      eyebrow: z.string().catch(""),
      title: text,
      description: text,
      action: text,
      href: linkTarget,
      theme: z.enum(["film", "summit", "knowledge"]).catch("film"),
      layout: z
        .enum(["signature", "editorial", "announcement"])
        .catch("signature"),
      eventDate: z
        .string()
        .max(100)
        .nullish()
        .transform((v) => v ?? undefined),
      eventLocation: z
        .string()
        .max(100)
        .nullish()
        .transform((v) => v ?? undefined),
      eventStatus: z
        .string()
        .max(100)
        .nullish()
        .transform((v) => v ?? undefined),
      media: z
        .object({
          type: z.enum(["image", "video", "color"]),
          backgroundStyle: z
            .enum(["forest", "sage", "ivory", "teal"])
            .optional(),
          image: text,
          mobileImage: z.string().optional(),
          alt: z.string().optional(),
          previewSrc: z.string().optional(),
          fullSrc: z.string().optional(),
          fullEmbedSrc: z.string().optional(),
        })
        .optional(),
    }),
  )
  .min(1)
  .max(6);
const summit = z.object({
  eyebrow: text,
  theme: text,
  heading: text,
  introduction: text,
  description: text,
  priorities: z
    .array(z.object({ title: text, description: text }))
    .min(1)
    .max(5),
  note: text,
  status: text,
});
const partners = z.object({
  eyebrow: text,
  heading: text,
  description: text,
  note: text,
  partners: z
    .array(
      z.object({
        name: text,
        descriptor: text,
        symbol: z.enum(["landmark", "bridge", "network", "leaf", "sun"]),
      }),
    )
    .min(1)
    .max(12),
});
const invitation = z.object({
  eyebrow: text,
  heading: text,
  description: text,
  primary: link,
  secondary: link,
});
const groups = z
  .array(z.object({ title: text, links: z.array(link).min(1).max(8) }))
  .min(1)
  .max(4);
const socials = z
  .array(
    z.object({
      label: z.enum(["LinkedIn", "Instagram", "X", "YouTube"]),
      href: z
        .url()
        .refine((value) => value.startsWith("https://"))
        .nullish()
        .transform((value) => value || null),
    }),
  )
  .max(4);
const envelope = z.object({
  home: z.record(z.string(), z.unknown()).nullish(),
  settings: z.record(z.string(), z.unknown()).nullish(),
});
function validated<T>(schema: z.ZodType<T>, value: unknown, fallback: T): T {
  const parsed = schema.safeParse(value);
  return parsed.success ? parsed.data : fallback;
}
function mediaUrl(value: unknown): string | undefined {
  return typeof value === "string" &&
    /^(\/(?!\/)|https:\/\/[^\s]+$)/.test(value)
    ? value
    : undefined;
}
function embedUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  try {
    const url = new URL(value);
    if (
      url.protocol === "https:" &&
      [
        "drive.google.com",
        "www.youtube.com",
        "www.youtube-nocookie.com",
        "player.vimeo.com",
      ].includes(url.hostname)
    )
      return value;
  } catch {}
}
const draftSlides = z
  .array(
    slides.element.extend({
      label: z.string().max(2000),
      title: z.string().max(2000),
      description: z.string().max(2000),
      action: z.string().max(2000),
      href: z
        .string()
        .transform((v) => (linkTarget.safeParse(v).success ? v : "#")),
    }),
  )
  .min(1)
  .max(6);
export function normalizeSiteContent(
  input: unknown,
  { draft = false }: { draft?: boolean } = {},
) {
  const parsed = envelope.safeParse(input);
  const result = parsed.success ? parsed.data : {};
  const home = result.home || {},
    settings = result.settings || {};
  const media =
    typeof home.heroMedia === "object" && home.heroMedia !== null
      ? (home.heroMedia as Record<string, unknown>)
      : {};
  const fullSrc = mediaUrl(media.fullSrc);
  return {
    heroSlides: validated(
      draft ? draftSlides : slides,
      Array.isArray(home.heroSlides)
        ? home.heroSlides.map((raw: Record<string, unknown>) => {
            if (
              raw.mediaType !== "image" &&
              raw.mediaType !== "video" &&
              raw.mediaType !== "color"
            )
              return raw;
            const image = slideImageUrl(raw.image) || heroMedia.poster;
            const full = mediaUrl(raw.fullSrc);
            return {
              ...raw,
              media: {
                type: raw.mediaType,
                backgroundStyle: ["forest", "sage", "ivory", "teal"].includes(
                  String(raw.backgroundStyle),
                )
                  ? raw.backgroundStyle
                  : "forest",
                image,
                mobileImage:
                  slideImageUrl(raw.mobileImage || raw.image, true) || image,
                alt: typeof raw.imageAlt === "string" ? raw.imageAlt : "",
                previewSrc:
                  raw.mediaType === "video"
                    ? uploadedPreviewUrl(raw.previewVideo) ||
                      mediaUrl(raw.uploadedPreview) ||
                      mediaUrl(raw.previewSrc)
                    : undefined,
                fullSrc: full,
                fullEmbedSrc: full ? undefined : embedUrl(raw.fullEmbedSrc),
              },
            };
          })
        : home.heroSlides,
      [...heroSlides],
    ),
    heroMedia: {
      ...heroMedia,
      previewSrc: mediaUrl(media.previewSrc) || heroMedia.previewSrc,
      poster: mediaUrl(media.poster) || heroMedia.poster,
      fullSrc: fullSrc || heroMedia.fullSrc,
      fullEmbedSrc: fullSrc
        ? undefined
        : embedUrl(media.fullEmbedSrc) || heroMedia.fullEmbedSrc,
    },
    summit: validated(summit, home.summit, summitPreview),
    partners: validated(partners, home.partners, partnerPreview),
    invitation: validated(invitation, home.invitation, closingInvitation),
    footerGroups: validated(groups, settings.footerGroups, footerGroups),
    socialChannels: validated(socials, settings.socialChannels, socialChannels),
  };
}
