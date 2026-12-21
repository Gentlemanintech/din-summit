"use client";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { restoreVersion } from "../actions";

export function RestoreButton({ versionId, back, label = "Restore as draft" }: { versionId: number; back: string; label?: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  return (
    <button className="btn secondary small" disabled={pending} onClick={() => start(async () => { await restoreVersion(versionId); router.push(back); })}>
      {pending ? "Restoring…" : label}
    </button>
  );
}
