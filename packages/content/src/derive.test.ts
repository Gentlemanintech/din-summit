import { test } from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_CONTENT } from "./defaults.ts";
import { mergeContent, scoreReadiness, summitCycle, pillarOutcomes, homepageFigures, type Answer } from "./derive.ts";
import { EDITORS, validateDoc, placeholderWarnings } from "./fields.ts";

test("between editions after Summit 2.0", () => {
  const c = summitCycle(DEFAULT_CONTENT.summits, "2026-12-17");
  assert.equal(c.phase, "between");
  assert.equal(c.latest?.slug, "din-summit-2");
  assert.equal(c.requestsOpen, false);
});

test("an announced summit switches the site to upcoming, and requests follow the switch and closing date", () => {
  const content = mergeContent(DEFAULT_CONTENT, [
    { id: "summits/din-summit-3", data: { title: "DIN Summit 3.0", date: "2027-06-10", requestsOpen: true, requestsClose: "2027-05-01" } },
  ]);
  assert.equal(content.summits[0].slug, "din-summit-3");
  const c = summitCycle(content.summits, "2027-03-01");
  assert.equal(c.phase, "upcoming");
  assert.equal(c.next?.slug, "din-summit-3");
  assert.equal(c.daysToGo, 101);
  assert.equal(c.requestsOpen, true);
  assert.equal(summitCycle(content.summits, "2027-05-02").requestsOpen, false);
});

test("saved fields replace defaults, untouched ones remain, deletions remove", () => {
  const c = mergeContent(DEFAULT_CONTENT, [
    { id: "home", data: { heroHeadline: "New" } },
    { id: "partners/riple", data: {}, deleted: true },
  ]);
  assert.equal(c.home.heroHeadline, "New");
  assert.equal(c.home.heroLead, DEFAULT_CONTENT.home.heroLead);
  assert.ok(!c.partners.some((p) => p.slug === "riple"));
  assert.equal(DEFAULT_CONTENT.home.heroHeadline, "Close the infrastructure gap. Build it low-carbon.");
});

test("facts are read from one place", () => {
  assert.equal(homepageFigures(DEFAULT_CONTENT.summits).length, 4);
  const outs = pillarOutcomes(DEFAULT_CONTENT.summits, "climate-finance");
  assert.equal(outs.length, 3);
  assert.equal(outs[0].from, "Summit 1.0, 2025");
  assert.equal(outs[2].from, "Summit 2.0, 2026");
});

test("readiness scoring and bands", () => {
  const r = DEFAULT_CONTENT.readiness;
  assert.equal(scoreReadiness(r, Array(8).fill(2) as Answer[]).band, "Advanced preparation");
  const mid = scoreReadiness(r, [2, 1, 1, 0, 2, 1, 0, 1]);
  assert.equal(mid.score, 50);
  assert.equal(mid.band, "Developing");
  assert.equal(mid.gaps.length, 6);
  assert.equal(scoreReadiness(r, Array(8).fill(0) as Answer[]).band, "Early stage");
});

test("validation blocks missing photo descriptions and warns on brackets", () => {
  const problems = validateDoc(EDITORS.albums, { title: "A", photos: [{ src: "/x.jpg", alt: "" }] });
  assert.ok(problems.some((p) => p.includes("no description")));
  assert.equal(placeholderWarnings(DEFAULT_CONTENT.home).length, 0, "the approved defaults carry no [placeholders]");
  assert.equal(placeholderWarnings({ ...DEFAULT_CONTENT.home, convenerQuote: "[Approved quote]" }).length, 1);
  assert.deepEqual(validateDoc(EDITORS.home, DEFAULT_CONTENT.home as unknown as Record<string, unknown>), []);
});

test("requests stay closed before their opening date", async () => {
  const { summitCycle, participantReference, renderTemplate, DEFAULT_CONTENT, mergeContent } = await import("./index.ts");
  const base = mergeContent(DEFAULT_CONTENT, [{ id: "summits/din-summit-9", data: { title: "DIN Summit 9.0", edition: "9.0", date: "2030-06-10", venue: "Abuja", requestsOpen: true, requestsOpenFrom: "2030-03-01" } }]);
  assert.equal(summitCycle(base.summits, "2030-02-28").requestsOpen, false);
  assert.equal(summitCycle(base.summits, "2030-03-01").requestsOpen, true);
  const s = base.summits.find((x) => x.slug === "din-summit-9")!;
  assert.equal(s.registrationMode, "request", "new summits get registration defaults");
  assert.equal(participantReference(s, 142), "DIN9-0142");
  assert.equal(renderTemplate("Dear {name}, {unknown}", { name: "Ada" }), "Dear Ada, {unknown}");
});

test("email wording must keep the personal link", async () => {
  const { EDITORS, validateDoc, DEFAULT_CONTENT } = await import("./index.ts");
  assert.deepEqual(validateDoc(EDITORS.emails, DEFAULT_CONTENT.emails as never), []);
  const broken = { ...DEFAULT_CONTENT.emails, invited: { subject: "Hi", body: "No link here" } };
  assert.match(validateDoc(EDITORS.emails, broken as never).join(" "), /keep \{link\}/);
});

test("homepage options: dates, counts, video links and limits", async () => {
  const { isShowing, clampCount, videoEmbed, validateDoc, EDITORS, DEFAULT_CONTENT } = await import("./index.ts");
  assert.equal(isShowing("", "", "2027-01-01"), true);
  assert.equal(isShowing("2027-01-02", "", "2027-01-01"), false);
  assert.equal(isShowing("", "2026-12-31", "2027-01-01"), false);
  assert.equal(isShowing("2027-01-01", "2027-01-01", "2027-01-01"), true);
  assert.equal(clampCount("12", 3, 8, 5), 8);
  assert.equal(clampCount("", 3, 8, 5), 5);
  assert.equal(videoEmbed("https://youtu.be/dQw4w9WgXcQ")?.src.startsWith("https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"), true);
  assert.equal(videoEmbed("https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3")?.provider, "youtube");
  assert.equal(videoEmbed("https://vimeo.com/76979871")?.provider, "vimeo");
  assert.equal(videoEmbed("https://drive.google.com/file/d/1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN/view?usp=sharing")?.src, "https://drive.google.com/file/d/1hyFhWOSsiqz2RF_UKd5Xps71Z8BEXUTN/preview");
  assert.equal(videoEmbed("https://example.com/video.mp4"), null);
  const home = DEFAULT_CONTENT.home as unknown as Record<string, unknown>;
  assert.deepEqual(validateDoc(EDITORS.home, home).filter((p) => !p.includes("[")), []);
  const slide = { headline: "A", lead: "", image: { src: "/x.jpg", alt: "x" }, button: { label: "", href: "" }, showFrom: "", showUntil: "" };
  const tooMany = validateDoc(EDITORS.home, { ...home, slides: [slide, slide, slide, slide, slide] });
  assert.ok(tooMany.some((p) => p.includes("the most is 4")));
  const broken = validateDoc(EDITORS.home, { ...home, videoShow: true, videoUrl: "https://example.com", highlightsShow: true, highlights: [], galleryCount: "20", slides: [{ ...slide, showFrom: "2027-02-01", showUntil: "2027-01-01" }] });
  assert.ok(broken.some((p) => p.startsWith("Video: it is switched on, so it needs a YouTube")));
  assert.ok(broken.some((p) => p.startsWith("Highlights strip: it is switched on")));
  assert.ok(broken.some((p) => p.includes("between 3 and 8")));
  assert.ok(broken.some((p) => p.includes("“Show until” is before “Show from”")));
});
