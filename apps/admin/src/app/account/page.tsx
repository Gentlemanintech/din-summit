import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/session";
import { ROLE_LABEL } from "@/lib/permissions";

export const metadata = { title: "Your account" };

export default async function Account({ searchParams }: { searchParams: Promise<{ welcome?: string }> }) {
  const me = await currentUser();
  if (!me) redirect("/sign-in");
  const { welcome } = await searchParams;
  return (
    <main className="auth" style={{ alignItems: "flex-start", paddingTop: 48 }}>
      <div className="card auth-card" style={{ maxWidth: 560 }}>
        <h1 style={{ margin: "0 0 4px", fontSize: 24, color: "var(--teal-deep)" }}>{welcome ? `Welcome, ${me.name.split(" ")[0]}` : "Your account"}</h1>
        <p className="muted" style={{ margin: "0 0 20px" }}>{me.email} · {ROLE_LABEL[me.role]}</p>
        <h2 className="h2" style={{ marginTop: 8 }}>Two-step sign-in</h2>
        <p className="note ok">On. Each time you sign in, we email a 6-digit code to {me.email}. It can&apos;t be switched off.</p>
        <p style={{ marginTop: 24 }}>
          <Link className="btn" href="/">Go to the DIN Console</Link>
        </p>
      </div>
    </main>
  );
}
