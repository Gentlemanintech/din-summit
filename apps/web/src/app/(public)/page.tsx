import { Hero } from "@/features/home/hero";
import { PillarsSection } from "@/features/pillars/pillars-section";
import { SummitSpotlight } from "@/features/home/summit-spotlight";
import { KnowledgePreview } from "@/features/home/knowledge-preview";

import { HomeClosing } from "@/features/home/home-closing";

import { getSiteContent } from "@/sanity/content";

export default async function HomePage() {
  const content = await getSiteContent();
  return (
    <>
      <Hero />
      <PillarsSection />
      <SummitSpotlight content={content.summit} />
      <KnowledgePreview />
      <HomeClosing
        partners={content.partners}
        invitation={content.invitation}
      />
    </>
  );
}
