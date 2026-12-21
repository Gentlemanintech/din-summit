import { notFound } from "next/navigation";
import { READINESS_PILLAR } from "@din/content";
import { ReadinessView } from "@/views/readiness";
import { load } from "@/lib/page";

export const metadata = { title: "Project readiness check", description: "How ready is your project for finance? Eight questions, about five minutes." };

/** The readiness check belongs to the Project origination pillar; other pillars don't have one. */
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug !== READINESS_PILLAR) notFound();
  const { c } = await load();
  return <ReadinessView c={c} />;
}
