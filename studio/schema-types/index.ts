import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentIcon } from "@sanity/icons/Document";
import { CogIcon } from "@sanity/icons/Cog";
import { LinkIcon } from "@sanity/icons/Link";
import { PlayIcon } from "@sanity/icons/Play";
import { initialHomepage, initialSettings } from "../initial-content";

const text = (name: string, required = true) =>
  defineField({
    name,
    type: "string",
    validation: (rule) => (required ? rule.required().max(300) : rule.max(300)),
  });
const paragraph = (name: string) =>
  defineField({
    name,
    type: "text",
    rows: 3,
    validation: (rule) => rule.required().max(800),
  });
const href = defineField({
  name: "href",
  type: "string",
  description: "Use /page, #section or a full https:// address.",
  validation: (rule) =>
    rule
      .required()
      .custom(
        (value) =>
          !value ||
          /^(\/(?!\/)|#[\w-]+$|https:\/\/[^\s]+$)/.test(value) ||
          "Use a local path, section anchor or HTTPS URL.",
      ),
});
const link = defineType({
  name: "contentLink",
  type: "object",
  icon: LinkIcon,
  fields: [text("label"), href],
});
const heroSlide = defineType({
  name: "heroSlide",
  type: "object",
  icon: PlayIcon,
  fields: [
    defineField({
      name: "layout",
      title: "Slide layout",
      type: "string",
      initialValue: "signature",
      options: {
        list: [
          { title: "Signature", value: "signature" },
          { title: "Editorial split", value: "editorial" },
          { title: "Summit announcement", value: "announcement" },
        ],
      },
    }),
    ...["eventDate", "eventLocation", "eventStatus"].map((name) =>
      defineField({
        name,
        title:
          name === "eventDate"
            ? "Event date"
            : name === "eventLocation"
              ? "Location"
              : "Announcement label",
        type: "string",
        hidden: ({ parent }) => parent?.layout !== "announcement",
        validation: (r) =>
          r.max(100).custom((value, context) => {
            const parent = context.parent as { layout?: string } | undefined;
            return name === "eventStatus" ||
              parent?.layout !== "announcement" ||
              value?.trim()
              ? true
              : "Add event details, or clearly mark them as to be announced.";
          }),
      }),
    ),
    defineField({
      name: "mediaType",
      title: "Background media",
      type: "string",
      initialValue: "image",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
          { title: "Colour background", value: "color" },
        ],
        layout: "radio",
      },
    }),
    defineField({
      name: "backgroundStyle",
      title: "Colour look",
      type: "string",
      initialValue: "forest",
      options: {
        list: [
          { title: "Forest", value: "forest" },
          { title: "Sage", value: "sage" },
          { title: "Ivory", value: "ivory" },
          { title: "Teal", value: "teal" },
        ],
      },
      hidden: ({ parent }) => parent?.mediaType !== "color",
    }),
    defineField({
      name: "image",
      title: "Slide image / video poster",
      type: "image",
      hidden: ({ parent }) => parent?.mediaType === "color",
      options: { hotspot: true },
      validation: (r) =>
        r.custom((value, context) => {
          const parent = context.parent as { mediaType?: string } | undefined;
          return !parent?.mediaType ||
            parent.mediaType === "color" ||
            value?.asset?._ref
            ? true
            : "Upload an image or video poster for this slide.";
        }),
    }),
    defineField({
      name: "mobileImage",
      title: "Phone image (optional)",
      type: "image",
      hidden: ({ parent }) => parent?.mediaType === "color",
      options: { hotspot: true },
    }),
    text("imageAlt", false),
    defineField({
      name: "previewVideo",
      title: "Short video preview",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      description:
        "Short, muted preview only (up to 30 seconds / 20 MB in the custom admin). Host full films on a streaming service.",
      hidden: ({ parent }) => parent?.mediaType !== "video",
    }),
    defineField({
      name: "previewSrc",
      title: "Hosted preview URL",
      type: "string",
      description:
        "Direct MP4/WebM URL; used if there is no uploaded short preview.",
      validation: (r) =>
        r.custom(
          (v) =>
            !v ||
            /^(\/(?!\/)|https:\/\/)/.test(v) ||
            "Use a local path or HTTPS URL.",
        ),
    }),
    defineField({
      name: "fullSrc",
      title: "Full video URL",
      type: "url",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "fullEmbedSrc",
      title: "Full video embed URL",
      type: "url",
      validation: (r) => r.uri({ scheme: ["https"] }),
    }),
    text("label"),
    text("eyebrow", false),
    text("title"),
    paragraph("description"),
    text("action"),
    href,
    defineField({
      name: "theme",
      type: "string",
      options: {
        list: [
          { title: "Event film", value: "film" },
          { title: "Summit photograph", value: "summit" },
          { title: "Knowledge illustration", value: "knowledge" },
        ],
      },
      initialValue: "film",
      validation: (r) => r.required(),
    }),
  ],
  preview: { select: { title: "title", subtitle: "label" } },
});
const priority = defineType({
  name: "priority",
  type: "object",
  icon: DocumentIcon,
  fields: [text("title"), paragraph("description")],
});
const partner = defineType({
  name: "partnerIdentity",
  type: "object",
  icon: DocumentIcon,
  fields: [
    text("name"),
    text("descriptor"),
    defineField({
      name: "symbol",
      type: "string",
      options: { list: ["landmark", "bridge", "network", "leaf", "sun"] },
      validation: (r) => r.required(),
    }),
  ],
});
const footerGroup = defineType({
  name: "footerGroup",
  type: "object",
  icon: LinkIcon,
  fields: [
    text("title"),
    defineField({
      name: "links",
      type: "array",
      of: [defineArrayMember({ type: "contentLink" })],
      validation: (r) => r.required().min(1).max(8),
    }),
  ],
});
const homePage = defineType({
  name: "homePage",
  type: "document",
  title: "Homepage",
  icon: DocumentIcon,
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "summit", title: "Summit" },
    { name: "partners", title: "Partners" },
    { name: "invitation", title: "Closing invitation" },
  ],
  initialValue: initialHomepage,
  fields: [
    defineField({
      name: "heroSlides",
      type: "array",
      group: "hero",
      of: [defineArrayMember({ type: "heroSlide" })],
      validation: (r) => r.required().min(1).max(6),
    }),
    defineField({
      name: "heroMedia",
      type: "object",
      group: "hero",
      icon: PlayIcon,
      description:
        "Store streaming URLs here. Do not upload the full film as a Sanity file asset.",
      fields: [
        defineField({
          name: "previewSrc",
          type: "string",
          description:
            "A short muted MP4 preview: /videos/file.mp4 or an HTTPS media URL.",
          validation: (r) =>
            r.custom(
              (v) =>
                !v ||
                /^(\/(?!\/)|https:\/\/)/.test(v) ||
                "Use a local path or HTTPS URL.",
            ),
        }),
        defineField({
          name: "fullSrc",
          type: "url",
          description: "Direct streaming/CDN MP4 URL (optional).",
          validation: (r) => r.uri({ scheme: ["https"] }),
        }),
        defineField({
          name: "fullEmbedSrc",
          type: "url",
          description: "A supported Drive, YouTube or Vimeo embed URL.",
          validation: (r) => r.uri({ scheme: ["https"] }),
        }),
        defineField({
          name: "poster",
          type: "image",
          options: { hotspot: true },
        }),
      ],
    }),
    defineField({
      name: "summit",
      type: "object",
      group: "summit",
      icon: DocumentIcon,
      fields: [
        text("eyebrow"),
        text("theme"),
        text("heading"),
        paragraph("introduction"),
        paragraph("description"),
        defineField({
          name: "priorities",
          type: "array",
          of: [defineArrayMember({ type: "priority" })],
          validation: (r) => r.required().min(1).max(5),
        }),
        text("note"),
        text("status"),
      ],
    }),
    defineField({
      name: "partners",
      type: "object",
      group: "partners",
      icon: DocumentIcon,
      fields: [
        text("eyebrow"),
        text("heading"),
        paragraph("description"),
        text("note"),
        defineField({
          name: "partners",
          type: "array",
          of: [defineArrayMember({ type: "partnerIdentity" })],
          validation: (r) => r.required().min(1).max(12),
        }),
      ],
    }),
    defineField({
      name: "invitation",
      type: "object",
      group: "invitation",
      icon: DocumentIcon,
      fields: [
        text("eyebrow"),
        text("heading"),
        paragraph("description"),
        defineField({
          name: "primary",
          type: "contentLink",
          validation: (r) => r.required(),
        }),
        defineField({
          name: "secondary",
          type: "contentLink",
          validation: (r) => r.required(),
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({
      title: "DIN homepage",
      subtitle: "Hero, summit, partners and invitation",
    }),
  },
});
const siteSettings = defineType({
  name: "siteSettings",
  type: "document",
  icon: CogIcon,
  initialValue: initialSettings,
  fields: [
    defineField({
      name: "footerGroups",
      type: "array",
      of: [defineArrayMember({ type: "footerGroup" })],
      validation: (r) => r.required().min(1).max(4),
    }),
    defineField({
      name: "socialChannels",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "socialChannel",
          icon: LinkIcon,
          fields: [
            defineField({
              name: "label",
              type: "string",
              options: { list: ["LinkedIn", "Instagram", "X", "YouTube"] },
              validation: (r) => r.required(),
            }),
            defineField({
              name: "href",
              type: "url",
              description:
                "Leave blank until the official profile is confirmed.",
              validation: (r) => r.uri({ scheme: ["https"] }),
            }),
          ],
        }),
      ],
      validation: (r) => r.max(4),
    }),
  ],
  preview: {
    prepare: () => ({
      title: "DIN site settings",
      subtitle: "Footer and official social channels",
    }),
  },
});
export const schemaTypes = [
  link,
  heroSlide,
  priority,
  partner,
  footerGroup,
  homePage,
  siteSettings,
];
