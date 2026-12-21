import { summitCycle } from "@din/content";
import { getContent } from "@/lib/content";
import { Chrome } from "@/components/chrome";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const { c, today } = await getContent();
  return <Chrome c={c} cycle={summitCycle(c.summits, today)}>{children}</Chrome>;
}
