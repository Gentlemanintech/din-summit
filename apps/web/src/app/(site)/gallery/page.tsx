import { GalleryView } from "@/views/gallery";
import { load } from "@/lib/page";

export const metadata = { title: "Gallery" };
export default async function Page({ searchParams }: { searchParams: Promise<{ edition?: string }> }) {
  const { edition } = await searchParams;
  const { c } = await load();
  return <GalleryView c={c} initialEdition={c.summits.some((s) => s.slug === edition) ? edition : "all"} />;
}
