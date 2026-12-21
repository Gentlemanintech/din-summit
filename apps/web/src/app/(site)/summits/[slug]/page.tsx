import type { Metadata } from "next";
import { SummitView } from "@/views/summit";
import { load, must } from "@/lib/page";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { c } = await load();
  const s = c.summits.find((x) => x.slug === slug);
  return s ? { title: s.title, description: s.theme, openGraph: s.image.src ? { images: [s.image.src] } : undefined } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const { c, cycle } = await load();
  must(c.summits.find((x) => x.slug === slug));
  return <SummitView c={c} slug={slug} cycle={cycle} />;
}
