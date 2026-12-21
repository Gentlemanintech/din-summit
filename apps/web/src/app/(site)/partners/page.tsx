import { PartnersView } from "@/views/partners";
import { load } from "@/lib/page";

export const metadata = { title: "Partners" };
export default async function Page() {
  const { c } = await load();
  return <PartnersView c={c} />;
}
