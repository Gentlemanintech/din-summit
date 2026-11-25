import test from "node:test";
import assert from "node:assert/strict";
import { normalizeSiteContent } from "../sanity/normalize.ts";
const slide = {
  id: "actual",
  label: "Live slide",
  eyebrow: "Latest intro",
  title: "Latest published headline",
  description: "Latest body",
  action: "New button",
  href: "/summit",
  theme: "film",
  layout: null,
  eventDate: null,
  eventLocation: null,
  eventStatus: null,
};
test("keeps published slides when GROQ returns null for optional event fields", () => {
  const result = normalizeSiteContent({ home: { heroSlides: [slide] } });
  assert.equal(result.heroSlides.length, 1);
  assert.equal(result.heroSlides[0]?.title, slide.title);
  assert.equal(result.heroSlides[0]?.layout, "signature");
});
test("draft previews show unfinished edits rather than silently substituting sample slides", () => {
  const result = normalizeSiteContent(
    {
      home: {
        heroSlides: [
          {
            ...slide,
            title: "",
            description: "Typing…",
            href: "javascript:bad",
          },
        ],
      },
    },
    { draft: true },
  );
  assert.equal(result.heroSlides[0]?.id, "actual");
  assert.equal(result.heroSlides[0]?.title, "");
  assert.equal(result.heroSlides[0]?.description, "Typing…");
  assert.equal(result.heroSlides[0]?.href, "#");
});
test("normalizes a colour slide without a photo or film", () => {
  const result = normalizeSiteContent({
    home: {
      heroSlides: [{ ...slide, mediaType: "color", backgroundStyle: "ivory" }],
    },
  });
  assert.equal(result.heroSlides[0]?.media?.type, "color");
  assert.equal(result.heroSlides[0]?.media?.backgroundStyle, "ivory");
  assert.equal(result.heroSlides[0]?.media?.previewSrc, undefined);
});
