import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { DEFAULT_CONTENT, lagosToday, mergeContent, type SiteContent } from "@din/content";
import { publishedDocs } from "@din/db/store";
import { previewOnly } from "./preview-mode";

/** Published content: the DIN team's saved documents laid over the approved defaults. */
export const getContent = cache(async (): Promise<{ c: SiteContent; today: string }> => {
  await connection();
  if (previewOnly) return { c: DEFAULT_CONTENT, today: lagosToday() };
  try {
    return { c: mergeContent(DEFAULT_CONTENT, await publishedDocs()), today: lagosToday() };
  } catch (error) {
    console.warn("[DIN content] Content store unavailable; showing the default copy.", error);
    return { c: DEFAULT_CONTENT, today: lagosToday() };
  }
});
