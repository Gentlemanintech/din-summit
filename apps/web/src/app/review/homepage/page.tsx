import type { Metadata } from "next";
import { getSiteContent } from "@/sanity/content";
import { HomepageReview } from "./review-client";
export const metadata: Metadata = {
  title: "DIN · Private draft review",
  robots: { index: false, follow: false },
};
export default async function ReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  const heroOnly = (await searchParams).mode === "hero";
  if (heroOnly) return <HomepageReview heroOnly settings={{}} />;
  const content = await getSiteContent();
  return (
    <HomepageReview
      heroOnly={heroOnly}
      settings={{
        footerGroups: content.footerGroups,
        socialChannels: content.socialChannels,
      }}
    />
  );
}
