import test from "node:test";
import assert from "node:assert/strict";
import { slideImageUrl, uploadedPreviewUrl } from "../sanity/slide-media.ts";
const image = {
  asset: { _ref: "image-abc123-2400x1600-jpg" },
  hotspot: { x: 0.8, y: 0.5, width: 0.1, height: 0.1 },
};
test("uses different image crops for laptop and phone while preserving focal point", () => {
  const desktop = new URL(slideImageUrl(image)!);
  const mobile = new URL(slideImageUrl(image, true)!);
  assert.equal(desktop.searchParams.get("w"), "1920");
  assert.equal(mobile.searchParams.get("w"), "900");
  assert.equal(mobile.searchParams.get("h"), "1200");
  assert.notEqual(
    desktop.searchParams.get("rect"),
    mobile.searchParams.get("rect"),
  );
});
test("accepts only supported Sanity image and preview asset references", () => {
  assert.equal(
    slideImageUrl({ asset: { _ref: "javascript:alert(1)" } }),
    undefined,
  );
  assert.equal(
    uploadedPreviewUrl({ asset: { _ref: "file-abc123-pdf" } }),
    undefined,
  );
  assert.equal(
    uploadedPreviewUrl({ asset: { _ref: "file-abc123-webm" } }),
    "https://cdn.sanity.io/files/5zfa1v0o/production/abc123.webm",
  );
});
