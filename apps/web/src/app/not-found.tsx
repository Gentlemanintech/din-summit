import { summitCycle } from "@din/content";
import { getContent } from "@/lib/content";
import { Chrome } from "@/components/chrome";
import NotFoundView from "./not-found-view";

export default async function NotFound() {
  const { c, today } = await getContent();
  return (
    <Chrome c={c} cycle={summitCycle(c.summits, today)}>
      <NotFoundView />
    </Chrome>
  );
}
