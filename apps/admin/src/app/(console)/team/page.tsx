import { and, asc, desc, gt, isNull } from "drizzle-orm";
import { db, invitation, user, ROLES } from "@din/db";
import { requirePage } from "@/lib/session";
import { ROLE_HELP, ROLE_LABEL } from "@/lib/permissions";
import { InviteForm, PersonControls, RevokeInvite } from "./controls";

export const metadata = { title: "Team and access" };

export default async function Team() {
  const me = await requirePage("team.manage");
  const [people, invites] = await Promise.all([
    db.select().from(user).orderBy(asc(user.disabled), asc(user.name)),
    db.select().from(invitation).where(and(isNull(invitation.acceptedAt), isNull(invitation.revokedAt), gt(invitation.expiresAt, new Date()))).orderBy(desc(invitation.createdAt)),
  ]);
  return (
    <>
      <div className="page-head">
        <div>
          <h1>Team and access</h1>
          <p>Only people invited here can sign in. Each person&apos;s role decides what they can see and do; the server checks it on every action.</p>
        </div>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", alignItems: "start", gap: 20 }}>
        <div>
          <div className="card table-wrap">
            <table className="t cards">
              <thead><tr><th>Person</th><th>Role</th></tr></thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p.id} style={{ opacity: p.disabled ? 0.6 : 1 }}>
                    <td><strong>{p.name}</strong>{p.id === me.id && <span className="tiny muted"> (you)</span>}<div className="small muted">{p.email}</div>{p.lastActiveAt && <div className="tiny muted">Last active {p.lastActiveAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div>}</td>
                    <td><PersonControls id={p.id} role={p.role} disabled={p.disabled} self={p.id === me.id} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {invites.length > 0 && (
            <>
              <h2 className="h2">Invitations not yet accepted</h2>
              <div className="card table-wrap">
                <table className="t cards"><tbody>
                  {invites.map((i) => (
                    <tr key={i.id}><td><strong>{i.email}</strong><div className="small muted">{ROLE_LABEL[i.role]} · expires {i.expiresAt.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</div></td><td style={{ textAlign: "right" }}><RevokeInvite id={i.id} /></td></tr>
                  ))}
                </tbody></table>
              </div>
            </>
          )}
        </div>
        <div className="grid" style={{ gap: 14 }}>
          <section className="card pad">
            <h2 style={{ margin: "0 0 12px", fontSize: 18 }}>Invite someone</h2>
            <InviteForm />
          </section>
          <section className="card pad">
            <h2 style={{ margin: "0 0 10px", fontSize: 18 }}>What each role can do</h2>
            <dl style={{ margin: 0, display: "grid", gap: 10 }}>
              {ROLES.map((r) => (<div key={r}><dt style={{ fontWeight: 800 }}>{ROLE_LABEL[r]}</dt><dd className="small muted" style={{ margin: 0 }}>{ROLE_HELP[r]}</dd></div>))}
            </dl>
          </section>
        </div>
      </div>
    </>
  );
}
