import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pillars } from "@/content/pillars";
import { PageIntroduction } from "@/components/ui/page-introduction";
import { ArrowLink } from "@/components/ui/arrow-link";

const genericSlugs = ["policy-strategy", "partners", "climate-finance"];
export function generateStaticParams() {
  return genericSlugs.map((pillar) => ({ pillar }));
}
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ pillar: string }>;
}): Promise<Metadata> {
  const { pillar } = await params;
  const entry = pillars.find((p) => p.slug === pillar);
  return { title: entry?.title, description: entry?.description };
}

export default async function PillarPage({
  params,
}: {
  params: Promise<{ pillar: string }>;
}) {
  const { pillar: slug } = await params;
  const pillar = pillars.find(
    (p) => p.slug === slug && genericSlugs.includes(slug),
  );
  if (!pillar) notFound();
  const pending =
    slug === "partners"
      ? [
          "Our network is taking shape.",
          "Approved partner profiles and logos will appear here. Partnership announcements have not yet been published.",
        ]
      : slug === "climate-finance"
        ? [
            "Opportunities are being curated.",
            "Funding opportunities will be published with provider links, eligibility information and deadlines. No funding application is collected on this site.",
          ]
        : [
            "Policy resources are coming soon.",
            "Approved policy briefs, position papers and supporting documents will be published here.",
          ];
  return (
    <div className="content-page section-shell">
      <PageIntroduction eyebrow={`Pillar ${pillar.id}`} title={pillar.title}>
        <p>{pillar.introduction}</p>
      </PageIntroduction>
      <section className="focus-section" aria-labelledby="focus-heading">
        <h2 id="focus-heading">Areas of focus</h2>
        <ol className="focus-list">
          {pillar.focus.map((focus, i) => (
            <li key={focus}>
              <span>0{i + 1}</span>
              <h3>{focus}</h3>
            </li>
          ))}
        </ol>
      </section>
      <section className="empty-state">
        <p className="eyebrow">What’s next</p>
        <h2>{pending[0]}</h2>
        <p>{pending[1]}</p>
        <ArrowLink href="/knowledge-hub">Explore the Knowledge Hub</ArrowLink>
      </section>
    </div>
  );
}
