import type { Metadata } from "next";
import { PillarView } from "@/views/pillar";
import { load, must } from "@/lib/page";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { c } = await load();
  const p = c.pillars.find((x) => x.slug === slug);
  return p ? { title: p.title, description: p.promise } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const { c } = await load();
  must(c.pillars.find((x) => x.slug === slug));
  return <PillarView c={c} slug={slug} />;
}
