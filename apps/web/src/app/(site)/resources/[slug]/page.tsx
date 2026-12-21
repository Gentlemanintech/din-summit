import type { Metadata } from "next";
import { ResourceView } from "@/views/resource";
import { load, must } from "@/lib/page";

type P = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { c } = await load();
  const r = c.resources.find((x) => x.slug === slug);
  return r ? { title: r.title, description: r.summary || r.meta } : {};
}
export default async function Page({ params }: P) {
  const { slug } = await params;
  const { c } = await load();
  must(c.resources.find((x) => x.slug === slug));
  return <ResourceView c={c} slug={slug} />;
}
