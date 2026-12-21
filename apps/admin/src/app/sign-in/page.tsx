import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { SignInForm } from "./form";

export const metadata = { title: "Sign in" };

export default async function SignIn({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await currentUser()) redirect("/");
  const { error } = await searchParams;
  return (
    <main className="auth">
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div className="auth-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/din-emblem.png" alt="" style={{ margin: "0 auto" }} />
          <p style={{ margin: "10px 0 0", fontSize: 18, fontWeight: 800 }}>DIN Console</p>
        </div>
        <div className="card auth-card">
          <h1 style={{ margin: "0 0 4px", fontSize: 24, color: "var(--teal-deep)" }}>Sign in</h1>
          <p className="muted" style={{ margin: "0 0 20px" }}>For the DIN team only.</p>
          {error && (
            <p className="note error" role="alert">
              Sign-in didn&apos;t complete. Please try again.
            </p>
          )}
          <SignInForm />
        </div>
        <p style={{ textAlign: "center", color: "#9fb8ae", fontSize: 13, marginTop: 18 }}>No account? Ask a DIN Console admin to invite you.</p>
      </div>
    </main>
  );
}
