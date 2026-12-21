/**
 * First admin: there is nobody yet to send an invitation from the console.
 *   npm run invite --workspace=@din/admin -- someone@example.org "Their Name" admin
 */
import { randomBytes } from "node:crypto";
import { db, invitation, pool, ROLES, type Role } from "@din/db";

const [email, name = "", role = "admin"] = process.argv.slice(2);
if (!email || !ROLES.includes(role as Role)) {
  console.error(`Usage: invite <email> "<name>" <${ROLES.join("|")}>`);
  process.exit(1);
}
const token = randomBytes(24).toString("base64url");
await db.insert(invitation).values({ email: email.toLowerCase(), name, role: role as Role, token, invitedBy: "command line", expiresAt: new Date(Date.now() + 7 * 864e5) });
const base = process.env.BETTER_AUTH_URL ?? "http://127.0.0.1:3334";
console.log(`Invited ${email} as ${role}.\nThey set a password here:\n${base}/invite/${token}`);
await pool.end();
