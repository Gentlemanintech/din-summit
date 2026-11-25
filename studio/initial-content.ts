import { heroSlides } from "../apps/web/src/content/hero-slides";
import { summitPreview } from "../apps/web/src/content/summit-preview";
import {
  partnerPreview,
  closingInvitation,
  footerGroups,
  socialChannels,
} from "../apps/web/src/content/home-closing";
export const initialHomepage = {
  heroSlides: heroSlides.map(({ media, ...slide }) => ({
    ...slide,
    _type: "heroSlide",
    _key: slide.id,
  })),
  heroMedia: {
    previewSrc: "/videos/din-preview.mp4",
    fullEmbedSrc:
      "https://drive.google.com/file/d/1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN/preview",
  },
  summit: {
    ...summitPreview,
    priorities: summitPreview.priorities.map((item, index) => ({
      ...item,
      _type: "priority",
      _key: `priority-${index}`,
    })),
  },
  partners: {
    ...partnerPreview,
    partners: partnerPreview.partners.map((item, index) => ({
      ...item,
      _type: "partnerIdentity",
      _key: `partner-${index}`,
    })),
  },
  invitation: closingInvitation,
};
export const initialSettings = {
  footerGroups: footerGroups.map((group, index) => ({
    ...group,
    _type: "footerGroup",
    _key: `group-${index}`,
    links: group.links.map((link, index) => ({
      ...link,
      _type: "contentLink",
      _key: `link-${index}`,
    })),
  })),
  socialChannels: socialChannels.map((channel, index) => ({
    ...channel,
    href: channel.href || undefined,
    _type: "socialChannel",
    _key: `social-${index}`,
  })),
};
