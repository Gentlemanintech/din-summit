"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

const RESEND_AFTER = 30;

export default function TwoStep() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentAt, setSentAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const sent = useRef(false);

  async function send() {
    setError("");
    const { error } = await authClient.twoFactor.sendOtp();
    if (error) return setError(error.status === 429 ? "Too many codes requested. Wait a minute, then try again." : "We couldn't send a code. Go back and sign in again.");
    setSentAt(Date.now());
  }

  // Send the first code as soon as the page opens.
  useEffect(() => {
    if (sent.current) return;
    sent.current = true;
    void send();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const code = String(new FormData(e.currentTarget).get("code")).replace(/\s/g, "");
    setBusy(true);
    const { error } = await authClient.twoFactor.verifyOtp({ code, trustDevice: false });
    setBusy(false);
    if (error) return setError(error.status === 429 ? "Too many wrong codes. Go back and sign in again." : "That code didn't work. Check the latest email; codes expire after 5 minutes.");
    router.push("/");
    router.refresh();
  }

  const wait = sentAt && now ? Math.max(0, RESEND_AFTER - Math.floor((now - sentAt) / 1000)) : 0;
  return (
    <main className="auth">
      <div className="card auth-card">
        <h1 style={{ margin: "0 0 6px", fontSize: 24, color: "var(--teal-deep)" }}>Check your email</h1>
        <p className="muted" style={{ margin: "0 0 18px" }}>
          {sentAt ? "We've emailed you a 6-digit code. It expires in 5 minutes." : "Sending your code…"}
        </p>
        <form onSubmit={submit} className="grid" style={{ gap: 14 }}>
          <label className="field">
            Code
            <input name="code" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9 ]*" required style={{ fontSize: 22, letterSpacing: ".2em", textAlign: "center" }} />
          </label>
          {error && <p className="note error" role="alert" style={{ margin: 0 }}>{error}</p>}
          <button className="btn" disabled={busy}>{busy ? "Checking…" : "Sign in"}</button>
          <button type="button" className="link-btn" disabled={wait > 0} onClick={send}>
            {wait > 0 ? `Send a new code in ${wait}s` : "Send a new code"}
          </button>
          <a className="small" href="/sign-in">Back to sign in</a>
        </form>
      </div>
    </main>
  );
}
