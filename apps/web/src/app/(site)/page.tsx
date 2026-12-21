import { HomeView } from "@/views/home";
import { load } from "@/lib/page";

export default async function Page() {
  const { c, cycle, today } = await load();
  return <HomeView c={c} cycle={cycle} today={today} />;
}
