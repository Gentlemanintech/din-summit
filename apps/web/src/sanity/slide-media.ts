import { createImageUrlBuilder } from "@sanity/image-url";
const builder = createImageUrlBuilder({
  projectId: "5zfa1v0o",
  dataset: "production",
});
export function slideImageUrl(
  value: unknown,
  mobile = false,
): string | undefined {
  try {
    if (!value || typeof value !== "object") return;
    const image = value as { asset?: { _ref?: string } };
    if (
      !image.asset?._ref ||
      !/^image-[a-zA-Z0-9]+-\d+x\d+-(jpg|png|webp|gif|avif)$/.test(
        image.asset._ref,
      )
    )
      return;
    return builder
      .image(image)
      .width(mobile ? 900 : 1920)
      .height(mobile ? 1200 : 1080)
      .fit("crop")
      .auto("format")
      .url();
  } catch {
    return;
  }
}
export function uploadedPreviewUrl(value: unknown): string | undefined {
  if (typeof value !== "object" || !value) return;
  const ref = (value as { asset?: { _ref?: string } }).asset?._ref;
  if (!ref || !/^file-[a-zA-Z0-9]+-(mp4|webm)$/.test(ref)) return;
  return `https://cdn.sanity.io/files/5zfa1v0o/production/${ref.slice(5).replace(/-(mp4|webm)$/, ".$1")}`;
}
