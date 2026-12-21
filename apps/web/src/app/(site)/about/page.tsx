import { AboutView } from "@/views/about";
import { load } from "@/lib/page";

export const metadata = { title: "About" };
export default async function Page() {
  const { c, cycle } = await load();
  return <AboutView c={c} cycle={cycle} />;
}
