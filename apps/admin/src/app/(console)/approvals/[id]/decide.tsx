"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { publishApproval, refreshApproval, returnApproval, withdrawApproval } from "../../content/actions";

export function Decide({ id, stale, blocked, withdrawOnly }: { id: number; stale?: boolean; blocked?: boolean; withdrawOnly?: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [message, setMessage] = useState("");
  const [comment, setComment] = useState("");
  const [returning, setReturning] = useState(false);
  if (withdrawOnly)
    return (
      <p style={{ margin: "14px 0 0" }}>
        <button className="link-btn" disabled={pending} onClick={() => start(async () => { await withdrawApproval(id); router.push("/approvals"); })}>Withdraw this request</button>
      </p>
    );
  const run = (fn: () => Promise<{ ok: boolean; message?: string }>) =>
    start(async () => {
      const r = await fn();
      if (!r.ok) setMessage(r.message ?? "That didn't work.");
      else router.refresh();
    });
  return (
    <div className="grid" style={{ gap: 12 }}>
      {message && <p className="note error" role="alert" style={{ margin: 0 }}>{message}</p>}
      {stale ? (
        <button className="btn" disabled={pending} onClick={() => start(async () => { await refreshApproval(id); setMessage(""); router.refresh(); })}>Review the latest version</button>
      ) : (
        <button className="btn gold" disabled={pending || blocked} onClick={() => run(() => publishApproval(id))}>{pending ? "Publishing…" : "Publish now"}</button>
      )}
      {returning ? (
        <>
          <label className="field">What needs changing?<textarea rows={3} value={comment} onChange={(e) => setComment(e.target.value)} /></label>
          <div className="row">
            <button className="btn secondary" disabled={pending} onClick={() => run(() => returnApproval(id, comment))}>Send back with this comment</button>
            <button className="link-btn" onClick={() => setReturning(false)}>Cancel</button>
          </div>
        </>
      ) : (
        <button className="btn secondary" onClick={() => setReturning(true)}>Send back with a comment</button>
      )}
    </div>
  );
}
