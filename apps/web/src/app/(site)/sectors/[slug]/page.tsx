import type { Metadata } from "next";
import { SectorView } from "@/views/sector";
import { load, must } from "@/lib/page";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { c } = await load();
  const s = c.sectors.find((x) => x.slug === slug);
  return s ? { title: s.name, description: s.headline } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const { c } = await load();
  must(c.sectors.find((x) => x.slug === slug));
  return <SectorView c={c} slug={slug} />;
}
