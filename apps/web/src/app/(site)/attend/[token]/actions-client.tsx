"use client";
import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { cancelPlace, confirmPlace, type AttendState } from "../actions";
import { Field, FormMessage } from "@/views/fields";
import { ID_TYPES } from "@/views/request";

export function AttendActions({ token, mode, needsSecurity, label, note }: { token: string; mode: "confirm" | "cancel"; needsSecurity?: boolean; label?: string; note?: string }) {
  const router = useRouter();
  const [state, action, pending] = useActionState<AttendState, FormData>(mode === "confirm" ? confirmPlace : cancelPlace, null);
  const [asking, setAsking] = useState(false);
  useEffect(() => {
    if (state?.ok) router.refresh();
  }, [state, router]);
  const e = state?.errors ?? {};

  if (mode === "cancel") {
    return (
      <div style={{ marginTop: 20 }}>
        {!asking ? (
          <button type="button" className="btn btn-outline" onClick={() => setAsking(true)}>{label}</button>
        ) : (
          <form action={action} className="card" style={{ padding: 20 }}>
            <input type="hidden" name="token" value={token} />
            <p style={{ margin: "0 0 12px" }}><strong>Are you sure?</strong> {note}</p>
            <FormMessage message={state?.message} />
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
              <button className="btn" disabled={pending}>{pending ? "Saving…" : "Yes, I’m sure"}</button>
              <button type="button" className="btn btn-outline" onClick={() => setAsking(false)}>Keep it</button>
            </div>
          </form>
        )}
      </div>
    );
  }
  return (
    <form action={action} className="form card form-panel" noValidate>
      <input type="hidden" name="token" value={token} />
      <input type="hidden" name="needsSecurity" value={needsSecurity ? "yes" : "no"} />
      <FormMessage message={state?.message} />
      {needsSecurity && (
        <>
          <p className="full" style={{ margin: 0 }}><strong>For venue security.</strong> The venue needs these to admit you. They&apos;re only shared with venue security and are deleted after the summit.</p>
          <Field name="nameOnId" label="Name as it appears on your ID" error={e.nameOnId} />
          <Field name="idType" label="ID you will bring" error={e.idType}>
            <option value="" disabled>Choose one</option>
            {ID_TYPES.map((t) => <option key={t}>{t}</option>)}
          </Field>
          <Field name="idNumber" label="ID number" error={e.idNumber} />
        </>
      )}
      <div className="full"><button className="btn" disabled={pending}>{pending ? "Confirming…" : "Confirm my place"}</button></div>
    </form>
  );
}
