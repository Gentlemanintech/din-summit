import test from "node:test";
import assert from "node:assert/strict";
import { validateHomepage } from "./review-validation.ts";
const page = {
  heroSlides: [
    {
      _key: "first",
      label: "DIN",
      title: "A shared platform",
      description: "Connect policy and projects.",
      action: "Explore",
      href: "#pillars",
      theme: "film",
    },
  ],
  heroMedia: {
    previewSrc: "/videos/preview.mp4",
    fullEmbedSrc: "https://drive.google.com/file/d/example/preview",
  },
  summit: {
    eyebrow: "Summit",
    theme: "DIN",
    heading: "Build together",
    introduction: "Introduction",
    description: "Description",
    note: "Note",
    status: "Upcoming",
    priorities: [{ title: "Policy", description: "Details" }],
  },
  partners: {
    eyebrow: "Partners",
    heading: "Together",
    description: "Our partners",
    note: "Sample partners",
    partners: [{ name: "Sample", descriptor: "Illustrative", symbol: "leaf" }],
  },
  invitation: {
    eyebrow: "Join",
    heading: "Take part",
    description: "Connect",
    primary: { label: "Join", href: "/summit" },
    secondary: { label: "Contact", href: "/contact" },
  },
};
test("validates the entire publishable homepage", () =>
  assert.deepEqual(validateHomepage(page), []));
test("blocks unsafe links and duplicate slide identifiers", () => {
  const copy = structuredClone(page);
  copy.heroSlides.push({ ...copy.heroSlides[0]!, href: "javascript:alert(1)" });
  const errors = validateHomepage(copy);
  assert.ok(errors.some((error) => error.includes("destination")));
  assert.ok(errors.some((error) => error.includes("duplicate")));
});
test("blocks invalid content outside the hero and unsupported embeds", () => {
  const copy = structuredClone(page);
  copy.summit.heading = "";
  copy.heroMedia.fullEmbedSrc = "https://example.com/embed";
  const errors = validateHomepage(copy);
  assert.ok(errors.some((error) => error.includes("Summit · heading")));
  assert.ok(errors.some((error) => error.includes("fullEmbedSrc")));
});
test("enforces slide count and media URL protocol", () => {
  assert.ok(validateHomepage({ ...page, heroSlides: [] }).length);
  assert.ok(
    validateHomepage({
      ...page,
      heroMedia: { fullSrc: "http://example.com/movie.mp4" },
    }).length,
  );
});

test("new image slides require their own image but legacy slides still validate", () => {
  const slide = { ...page.heroSlides[0], mediaType: "image" };
  assert.ok(
    validateHomepage({ ...page, heroSlides: [slide] }).some((e) =>
      e.includes("slide image"),
    ),
  );
  assert.deepEqual(
    validateHomepage({
      ...page,
      heroSlides: [
        {
          ...slide,
          image: {
            _type: "image",
            asset: { _ref: "image-abc123-1920x1080-jpg" },
          },
        },
      ],
    }),
    [],
  );
});
test("video slides require a preview and reject unsafe per-slide full video URLs", () => {
  const slide = {
    ...page.heroSlides[0],
    mediaType: "video",
    image: { asset: { _ref: "image-abc123-1920x1080-jpg" } },
    fullSrc: "javascript:alert(1)",
  };
  const errors = validateHomepage({ ...page, heroSlides: [slide] });
  assert.ok(errors.some((e) => e.includes("short preview")));
  assert.ok(errors.some((e) => e.includes("fullSrc")));
  assert.deepEqual(
    validateHomepage({
      ...page,
      heroSlides: [
        {
          ...slide,
          fullSrc: "https://example.com/film.mp4",
          previewVideo: { asset: { _ref: "file-abcd1234-mp4" } },
        },
      ],
    }),
    [],
  );
});

test("announcement layouts require date and location; other layouts keep them optional", () => {
  const slide = { ...page.heroSlides[0], layout: "announcement" };
  const errors = validateHomepage({ ...page, heroSlides: [slide] });
  assert.ok(errors.some((e) => e.includes("event date")));
  assert.ok(errors.some((e) => e.includes("location")));
  assert.deepEqual(
    validateHomepage({
      ...page,
      heroSlides: [
        {
          ...slide,
          eventDate: "Date to be announced",
          eventLocation: "Venue to be announced",
        },
      ],
    }),
    [],
  );
  assert.deepEqual(
    validateHomepage({
      ...page,
      heroSlides: [{ ...slide, layout: "editorial" }],
    }),
    [],
  );
});
test("rejects an unknown slide layout instead of publishing an unintended composition", () => {
  assert.ok(
    validateHomepage({
      ...page,
      heroSlides: [{ ...page.heroSlides[0], layout: "unknown" }],
    }).some((e) => e.includes("supported layout")),
  );
});

test("colour backgrounds need no asset, but restrict looks to the DIN palette", () => {
  const slide = {
    ...page.heroSlides[0],
    mediaType: "color",
    backgroundStyle: "sage",
  };
  assert.deepEqual(validateHomepage({ ...page, heroSlides: [slide] }), []);
  assert.ok(
    validateHomepage({
      ...page,
      heroSlides: [{ ...slide, backgroundStyle: "random" }],
    }).some((e) => e.includes("colour look")),
  );
});
