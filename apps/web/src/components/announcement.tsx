import Link from "next/link";
import { formatDate, type Cycle } from "@din/content";
import { PATHS } from "@/lib/paths";

export function Announcement({ cycle }: { cycle: Cycle }) {
  const s = cycle.next;
  if (!s || cycle.phase !== "upcoming") return null;
  return (
    <div className="announce" role="region" aria-label="Next summit">
      <div className="wrap">
        <span>
          <strong>{s.title}</strong> · {formatDate(s.date)}
          {s.venue ? ` · ${s.venue}` : ""}
          {cycle.requestsOpen ? " · Requests to participate are open" : " · Requests open soon"}
        </span>
        <Link href={cycle.requestsOpen ? PATHS.request : PATHS.summit(s.slug)}>
          {cycle.requestsOpen ? "Request to participate →" : "About this edition →"}
        </Link>
      </div>
    </div>
  );
}
