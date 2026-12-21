"use client";
import { useTransition } from "react";
import { markCheck, markMessage } from "./actions";

export function MarkCheck({ id, status }: { id: number; status: string }) {
  const [pending, start] = useTransition();
  return status === "new" ? (
    <button className="btn small" disabled={pending} onClick={() => start(() => markCheck(id, "followed-up"))}>Mark as followed up</button>
  ) : (
    <button className="link-btn small" disabled={pending} onClick={() => start(() => markCheck(id, "new"))}>Mark as new again</button>
  );
}

export function MarkMessage({ id, handled }: { id: number; handled: boolean }) {
  const [pending, start] = useTransition();
  return handled ? (
    <button className="link-btn small" disabled={pending} onClick={() => start(() => markMessage(id, false))}>Mark as not answered</button>
  ) : (
    <button className="btn small" disabled={pending} onClick={() => start(() => markMessage(id, true))}>Mark as answered</button>
  );
}
