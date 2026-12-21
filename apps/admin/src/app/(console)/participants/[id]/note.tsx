"use client";
import { useState, useTransition } from "react";
import { saveNote } from "../actions";

export function NoteForm({ id, note }: { id: number; note: string }) {
  const [value, setValue] = useState(note);
  const [saved, setSaved] = useState(false);
  const [pending, start] = useTransition();
  return (
    <label className="field">
      Note for the team
      <span className="help">Only the programme team sees this. The person never does.</span>
      <textarea rows={3} value={value} onChange={(e) => (setValue(e.target.value), setSaved(false))} onBlur={() => value !== note && start(async () => { await saveNote(id, value); setSaved(true); })} />
      <span className="tiny muted">{pending ? "Saving…" : saved ? "Saved" : ""}</span>
    </label>
  );
}
