"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { RequestStatus } from "@din/db/schema";
import { decide, type Decision as D } from "./actions";

export const STATUS_LABEL: Record<RequestStatus, string> = {
  waiting: "Waiting",
  invited: "Invited",
  confirmed: "Confirmed",
  waitlist: "Waitlist",
  declined: "Declined",
  released: "Lapsed",
  cancelled: "Cancelled",
};

const CHIP: Record<RequestStatus, string> = {
  waiting: "waiting",
  invited: "pending",
  confirmed: "live",
  waitlist: "waitlist",
  declined: "declined",
  released: "withdrawn",
  cancelled: "withdrawn",
};

export function StatusChip({ status }: { status: RequestStatus }) {
  return <span className={`chip ${CHIP[status]}`}>{STATUS_LABEL[status]}</span>;
}

const CONFIRM: Partial<Record<D, string>> = {
  decline: "Decline this request? They'll get an email saying so.",
  cancel: "Cancel this person's place? They'll get an email, and the place goes to the waiting list.",
  resend: "Send a new invitation link? The old link stops working and the deadline starts again.",
};

export function Decision({ id, status, compact }: { id: number; status: RequestStatus; compact?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const act = (d: D) => {
    if (CONFIRM[d] && !confirm(CONFIRM[d])) return;
    start(async () => {
      setError("");
      try {
        await decide(id, d);
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "That didn't work.");
      }
    });
  };
  const btn = (d: D, label: string, kind = "secondary") => (
    <button key={d} className={`btn ${kind} small`} disabled={pending} onClick={() => act(d)}>{label}</button>
  );
  const actions: Record<RequestStatus, React.ReactNode[]> = {
    waiting: [btn("invite", "Invite", ""), btn("waitlist", "Waitlist"), btn("decline", "Decline", "danger")],
    waitlist: [btn("invite", "Invite", ""), btn("decline", "Decline", "danger")],
    invited: compact ? [] : [btn("resend", "Send a new link"), btn("cancel", "Cancel place", "danger")],
    confirmed: compact ? [] : [btn("cancel", "Cancel place", "danger")],
    declined: compact ? [] : [btn("waiting", "Reconsider")],
    released: compact ? [] : [btn("invite", "Invite again")],
    cancelled: compact ? [] : [btn("invite", "Invite again")],
  };
  return (
    <span className="grid" style={{ gap: 6 }}>
      <span className="row" style={{ gap: 6 }}>
        {(status !== "waiting" || !compact) && <StatusChip status={status} />}
        {actions[status]}
      </span>
      {pending && <span className="tiny muted">Saving and emailing…</span>}
      {error && <span className="tiny" style={{ color: "var(--danger)" }}>{error}</span>}
    </span>
  );
}
