import { RequestView } from "@/views/request";
import { load } from "@/lib/page";
import { capacityOf, placesTaken } from "@din/db/registration";

export const metadata = { title: "Request to participate" };
export default async function Page({ searchParams }: { searchParams: Promise<{ project?: string }> }) {
  // Coming from the readiness check's results: they are bringing a project.
  const bringingProject = (await searchParams).project === "yes";
  const { c, cycle } = await load();
  const next = cycle.next;
  const cap = next ? capacityOf(next) : null;
  const full = !!next && cap !== null && (await placesTaken(next.slug).catch(() => 0)) >= cap;
  return <RequestView c={c} cycle={cycle} full={full} bringingProject={bringingProject} />;
}
