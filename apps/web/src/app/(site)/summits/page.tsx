import { SummitsView } from "@/views/summits";
import { load } from "@/lib/page";

export const metadata = { title: "Summits" };
export default async function Page() {
  const { c, cycle } = await load();
  return <SummitsView c={c} cycle={cycle} />;
}
