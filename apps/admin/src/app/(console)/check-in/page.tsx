import { and, asc, count, eq, isNotNull } from "drizzle-orm";
import { db, participantRequest } from "@din/db";
import { lagosToday, summitCycle } from "@din/content";
import { requirePage } from "@/lib/session";
import { adminContent } from "@/lib/content-admin";
import { CheckInDesk } from "./desk";

export const metadata = { title: "Check-in" };
export const dynamic = "force-dynamic";

export default async function CheckIn({ searchParams }: { searchParams: Promise<{ summit?: string }> }) {
  await requirePage("checkin");
  const { live } = await adminContent();
  const sp = await searchParams;
  const cycle = summitCycle(live.summits, lagosToday());
  const summit = sp.summit ?? cycle.next?.slug ?? cycle.latest?.slug ?? live.summits[0]?.slug ?? "";
  const s = live.summits.find((x) => x.slug === summit);
  const people = await db
    .select({ id: participantRequest.id, name: participantRequest.fullName, organisation: participantRequest.organisation, reference: participantRequest.reference, arrived: participantRequest.checkedInAt })
    .from(participantRequest)
    .where(and(eq(participantRequest.summit, summit), eq(participantRequest.status, "confirmed")))
    .orderBy(asc(participantRequest.fullName));
  const [{ n: arrived }] = await db.select({ n: count() }).from(participantRequest).where(and(eq(participantRequest.summit, summit), eq(participantRequest.status, "confirmed"), isNotNull(participantRequest.checkedInAt)));
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Check-in</h1>
          <p>{s?.title ?? "No summit"} · scan an entry pass or find someone by name.</p>
        </div>
        {live.summits.length > 1 && (
          <form className="row" style={{ gap: 8 }}>
            <label className="sr-only" htmlFor="summit">Summit</label>
            <select id="summit" name="summit" className="input" defaultValue={summit} style={{ width: "auto" }}>
              {live.summits.map((x) => <option key={x.slug} value={x.slug}>{x.title}</option>)}
            </select>
            <button className="btn secondary small">Show</button>
          </form>
        )}
      </div>
      <CheckInDesk
        people={people.map((p) => ({ ...p, reference: p.reference ?? "", arrived: p.arrived?.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Lagos" }) ?? null }))}
        arrived={arrived}
      />
    </>
  );
}
