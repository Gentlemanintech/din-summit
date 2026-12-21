"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignInForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true);
    setError("");
    const { data, error } = await authClient.signIn.email({ email: String(f.get("email")), password: String(f.get("password")) });
    setBusy(false);
    if (error) return setError(error.status === 429 ? "Too many attempts. Wait a minute and try again." : "That email and password don't match an account.");
    if (data && "twoFactorRedirect" in data && data.twoFactorRedirect) return router.push("/sign-in/two-step");
    router.push("/");
    router.refresh();
  }
  return (
    <>
      <form onSubmit={submit} className="grid" style={{ gap: 14 }}>
        <label className="field">Work email<input name="email" type="email" autoComplete="username" required /></label>
        <label className="field">Password<input name="password" type="password" autoComplete="current-password" required /></label>
        {error && <p className="note error" role="alert" style={{ margin: 0 }}>{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Checking…" : "Continue"}</button>
        <p className="tiny muted" style={{ margin: 0 }}>Forgot your password? Ask an admin to send you a new invitation link.</p>
      </form>
    </>
  );
}
