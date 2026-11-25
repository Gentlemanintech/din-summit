import "server-only";
import { cache } from "react";
import { connection } from "next/server";
import { client } from "./lib/client";
import { SITE_CONTENT_QUERY } from "./queries";
import { normalizeSiteContent } from "./normalize";
export const getSiteContent = cache(async () => {
  await connection();
  try {
    const data = await client.fetch(
      SITE_CONTENT_QUERY,
      {},
      { cache: "no-store", useCdn: false, perspective: "published" },
    );
    return normalizeSiteContent(data);
  } catch {
    console.warn(
      "[DIN content] Sanity is unavailable; using the local editorial fallback.",
    );
    return normalizeSiteContent({});
  }
});
