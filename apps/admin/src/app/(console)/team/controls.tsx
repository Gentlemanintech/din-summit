"use client";
import { useActionState, useState, useTransition } from "react";
import { ROLES, type Role } from "@din/db/schema";
import { ROLE_LABEL } from "@/lib/permissions";
import { changeRole, invite, revokeInvite, setDisabled, type Result } from "./actions";

export function InviteForm() {
  const [state, action, pending] = useActionState<Result | null, FormData>(invite, null);
  return (
    <form action={action} className="grid" style={{ gap: 12 }}>
      <label className="field">Email<span className="help">Their work email. Sign-in codes are sent here.</span><input name="email" type="email" required /></label>
      <label className="field">Name<input name="name" /></label>
      <label className="field">Role
        <select name="role" defaultValue="editor">{ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}</select>
      </label>
      {state && <p className={`note ${state.ok ? "ok" : "error"}`} role="status" style={{ margin: 0 }}>{state.message}{state.link && <><br /><span className="tiny">If the email doesn&apos;t arrive, send them this link: <code style={{ wordBreak: "break-all" }}>{state.link}</code></span></>}</p>}
      <button className="btn" disabled={pending}>{pending ? "Sending…" : "Send invitation"}</button>
    </form>
  );
}

export function PersonControls({ id, role, disabled, self }: { id: string; role: Role; disabled: boolean; self: boolean }) {
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState<Result | null>(null);
  return (
    <div className="grid" style={{ gap: 6 }}>
      <select className="input" aria-label="Role" defaultValue={role} disabled={pending || disabled} onChange={(e) => start(async () => setMsg(await changeRole(id, e.target.value as Role)))} style={{ width: "auto", padding: "6px 8px" }}>
        {ROLES.map((r) => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
      </select>
      {!self && (
        <button className="link-btn tiny" style={{ color: disabled ? undefined : "var(--danger)", justifySelf: "start" }} disabled={pending}
          onClick={() => (disabled || confirm("Remove this person's access? They are signed out straight away.")) && start(async () => setMsg(await setDisabled(id, !disabled)))}>
          {disabled ? "Restore access" : "Remove access"}
        </button>
      )}
      {msg && <span className={`tiny ${msg.ok ? "muted" : ""}`} style={{ color: msg.ok ? undefined : "var(--danger)" }}>{msg.message}</span>}
    </div>
  );
}

export function RevokeInvite({ id }: { id: number }) {
  const [pending, start] = useTransition();
  return <button className="btn danger small" disabled={pending} onClick={() => start(() => revokeInvite(id))}>Cancel invitation</button>;
}
