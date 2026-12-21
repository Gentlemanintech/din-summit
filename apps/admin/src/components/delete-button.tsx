"use client";
import { useState, useTransition } from "react";
import { removeItem } from "@/app/(console)/content/actions";

/** Delete a summit, resource, partner…: straight away if it was never published, otherwise through approval. */
export function DeleteButton({ id, itemName, title, live, variant = "small" }: { id: string; itemName: string; title: string; live: boolean; variant?: "small" | "full" }) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const ask = live
    ? `Delete the ${itemName} “${title}” from the website?\n\nIt stays live until a publisher approves the deletion. It can be restored later from Version history.`
    : `Delete the ${itemName} “${title}”?\n\nIt was never published, so it is deleted straight away.`;
  return (
    <>
      <button
        type="button"
        className={`btn danger ${variant === "small" ? "small" : ""}`}
        disabled={pending}
        aria-label={variant === "small" ? `Delete ${title}` : undefined}
        onClick={() => {
          if (!confirm(ask)) return;
          setError("");
          start(async () => {
            try {
              await removeItem(id);
            } catch (e) {
              // A redirect is how success ends; anything else is a real error.
              if (e && typeof e === "object" && "digest" in e && String((e as { digest: unknown }).digest).startsWith("NEXT_REDIRECT")) throw e;
              setError(e instanceof Error ? e.message : "That didn't work.");
            }
          });
        }}
      >
        {pending ? "Deleting…" : variant === "small" ? "Delete" : `Delete this ${itemName}`}
      </button>
      {error && <span className="tiny" style={{ color: "var(--danger)" }}>{error}</span>}
    </>
  );
}
