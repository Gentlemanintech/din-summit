import { ResourcesView } from "@/views/resources";
import { load } from "@/lib/page";

export const metadata = { title: "Resources" };
export default async function Page({ searchParams }: { searchParams: Promise<{ sector?: string }> }) {
  const { sector } = await searchParams;
  const { c } = await load();
  return <ResourcesView c={c} initialSector={c.sectors.some((s) => s.slug === sector) ? sector : ""} />;
}
