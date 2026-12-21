"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { setRequestsOpen } from "./content/actions";

export function RequestsSwitch({ slug, open, closedByDate, canChange }: { slug: string; open: boolean; closedByDate: boolean; canChange: boolean }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  return (
    <div style={{ textAlign: "right", minWidth: 220 }}>
      <div className="row" style={{ justifyContent: "flex-end" }}>
        <span className="small" style={{ fontWeight: 800 }} id="req-label">Requests to participate</span>
        <button
          type="button"
          role="switch"
          aria-checked={open}
          aria-labelledby="req-label"
          className="switch"
          disabled={!canChange || pending}
          onClick={() =>
            confirm(open ? "Close requests? The website switches to “Get notified” straight away." : "Open requests? The request form goes live on the website straight away.") &&
            start(async () => {
              const r = await setRequestsOpen(slug, !open);
              if (!r.ok) setError(r.message);
              router.refresh();
            })
          }
        />
      </div>
      <p className="tiny muted" style={{ margin: "6px 0 0" }}>
        {closedByDate ? "Closed: the closing date has passed." : open ? "Open on the website now." : "Closed. The website shows “Get notified”."}
        {!canChange && " Only a Publisher or Admin can change this."}
      </p>
      {error && <p className="note error tiny">{error}</p>}
    </div>
  );
}
