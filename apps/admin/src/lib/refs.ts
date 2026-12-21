import { COLLECTIONS, EDITORS, type SiteContent } from "@din/content";
import type { RefOptions } from "@/components/editor";

export function refOptions(content: SiteContent): RefOptions {
  const out: RefOptions = {};
  for (const k of COLLECTIONS) {
    const tf = EDITORS[k].titleField ?? "title";
    out[k] = (content[k] as unknown as Record<string, unknown>[]).map((x) => ({ value: String(x.slug), label: String(x[tf] ?? x.slug) }));
  }
  return out;
}

export const siteUrl = () => process.env.NEXT_PUBLIC_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";
