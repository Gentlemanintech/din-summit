import { requirePage } from "@/lib/session";
import { attentionCounts } from "@/lib/counts";
import { Shell } from "@/components/shell";

export default async function ConsoleLayout({ children }: { children: React.ReactNode }) {
  const me = await requirePage();
  return <Shell me={me} counts={await attentionCounts()}>{children}</Shell>;
}
