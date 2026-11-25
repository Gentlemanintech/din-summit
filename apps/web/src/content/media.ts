/** Public media URLs only. These values are passed to the browser, never use credentials. */
export const heroMedia = {
  previewSrc: process.env.HERO_PREVIEW_VIDEO_SRC || "/videos/din-preview.mp4",
  fullSrc: process.env.HERO_FULL_VIDEO_SRC || undefined,
  fullEmbedSrc: process.env.HERO_FULL_VIDEO_SRC
    ? undefined
    : "https://drive.google.com/file/d/1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN/preview",
  captionsSrc: process.env.HERO_VIDEO_CAPTIONS_SRC || undefined,
  poster: "/images/din-video-poster.jpg",
};
