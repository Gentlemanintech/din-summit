"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { eraseDetails } from "../actions";

export function EraseButton({ id }: { id: number }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <p style={{ margin: "16px 0 0" }}>
      <button
        className="link-btn small"
        style={{ color: "var(--danger)" }}
        disabled={pending}
        onClick={() => confirm("Delete this person's name, contact details and answers? Only the counts are kept. This can't be undone.") && start(async () => { await eraseDetails(id); router.refresh(); })}
      >
        {pending ? "Deleting…" : "Delete their personal details (on request)"}
      </button>
    </p>
  );
}
