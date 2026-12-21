import { and, eq, gt, isNull } from "drizzle-orm";
import { db, invitation } from "@din/db";
import { ROLE_LABEL } from "@/lib/permissions";
import { AcceptForm } from "./form";

export const metadata = { title: "Accept your invitation" };

export default async function Invite({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const [invite] = await db
    .select()
    .from(invitation)
    .where(and(eq(invitation.token, token), isNull(invitation.acceptedAt), isNull(invitation.revokedAt), gt(invitation.expiresAt, new Date())));
  return (
    <main className="auth">
      <div className="card auth-card">
        {invite ? (
          <>
            <h1 style={{ margin: "0 0 6px", fontSize: 24, color: "var(--teal-deep)" }}>Welcome to the DIN Console</h1>
            <p className="muted" style={{ margin: "0 0 18px" }}>
              You&apos;ve been invited as <strong>{ROLE_LABEL[invite.role]}</strong> with <strong>{invite.email}</strong>.
            </p>
            <AcceptForm token={token} email={invite.email} name={invite.name} />
          </>
        ) : (
          <>
            <h1 style={{ margin: "0 0 6px", fontSize: 24, color: "var(--teal-deep)" }}>This link has expired</h1>
            <p className="muted" style={{ margin: 0 }}>Invitation links work once and expire after 7 days. Ask an admin to send a new one.</p>
          </>
        )}
      </div>
    </main>
  );
}
