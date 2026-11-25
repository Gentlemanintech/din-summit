import type { MetadataRoute } from "next";

// Explicit launch gate: keep draft content and unapproved assets out of search indexes.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", disallow: "/" } };
}
