"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function AcceptForm({ email, name }: { token: string; email: string; name: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const password = String(f.get("password"));
    if (password !== String(f.get("confirm"))) return setError("The two passwords don't match.");
    setBusy(true);
    const { error } = await authClient.signUp.email({ email, password, name: String(f.get("name")) });
    setBusy(false);
    if (error) return setError(error.message?.includes("characters") ? "Use at least 12 characters." : "We couldn't set up your account. The invitation may have been used already.");
    router.push("/account?welcome=1");
  }
  return (
    <>
      <form onSubmit={submit} className="grid" style={{ gap: 14 }}>
        <label className="field">Your name as colleagues know it<input name="name" defaultValue={name} required autoComplete="name" /></label>
        <label className="field">Choose a password<span className="help">At least 12 characters. A short sentence works well.</span><input name="password" type="password" minLength={12} required autoComplete="new-password" /></label>
        <label className="field">Type it again<input name="confirm" type="password" minLength={12} required autoComplete="new-password" /></label>
        {error && <p className="note error" role="alert" style={{ margin: 0 }}>{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "Setting up…" : "Create my account"}</button>
      </form>
    </>
  );
}
