import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { twoFactor } from "better-auth/plugins";
import { and, eq, gt, isNull } from "drizzle-orm";
import { db, schema, invitation, activity } from "@din/db";
import { sendMail } from "@din/db/mail";


/** An open invitation for this email, if there is one. */
export async function openInvitation(email: string) {
  const [row] = await db
    .select()
    .from(invitation)
    .where(and(eq(invitation.email, email.toLowerCase()), isNull(invitation.acceptedAt), isNull(invitation.revokedAt), gt(invitation.expiresAt, new Date())))
    .limit(1);
  return row;
}

/**
 * The DIN Console's own sign-in. Staff sign in with their email and password,
 * then a code sent to their email, and only once they have been invited. Content and accounts
 * both live in this server's Postgres database.
 */
export const auth = betterAuth({
  appName: "DIN Console",
  baseURL: process.env.BETTER_AUTH_URL ?? "http://127.0.0.1:3334",
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: { user: schema.user, session: schema.session, account: schema.account, verification: schema.verification, twoFactor: schema.twoFactor },
  }),
  emailAndPassword: { enabled: true, minPasswordLength: 12, autoSignIn: true },
  session: { expiresIn: 60 * 60 * 12, updateAge: 60 * 30 },
  user: {
    additionalFields: {
      role: { type: "string", input: false, defaultValue: "readonly" },
      disabled: { type: "boolean", input: false, defaultValue: false },
    },
  },
  rateLimit: { enabled: true, window: 60, max: 30, customRules: { "/sign-in/email": { window: 60, max: 5 }, "/two-factor/*": { window: 60, max: 5 } } },
  databaseHooks: {
    user: {
      create: {
        // No invitation, no account.
        before: async (user) => {
          const invite = await openInvitation(user.email);
          if (!invite) return false;
          // Every account signs in with an emailed code after the password.
          return { data: { ...user, email: user.email.toLowerCase(), name: user.name || invite.name || user.email, role: invite.role, twoFactorEnabled: true } };
        },
        after: async (user) => {
          await db.update(invitation).set({ acceptedAt: new Date() }).where(and(eq(invitation.email, user.email.toLowerCase()), isNull(invitation.acceptedAt)));
          await db.insert(activity).values({ actorId: user.id, actorName: user.name, area: "team", action: "accepted their invitation and signed in for the first time" });
        },
      },
    },
    session: {
      create: {
        // A removed person cannot start a new session.
        before: async (session) => {
          const [u] = await db.select({ disabled: schema.user.disabled }).from(schema.user).where(eq(schema.user.id, session.userId));
          return u?.disabled ? false : undefined;
        },
      },
    },
  },
  // The second step is a code sent by email, and nothing else: no authenticator
  // apps, no backup codes, and nobody can switch it off for their own account.
  disabledPaths: [
    "/two-factor/enable",
    "/two-factor/disable",
    "/two-factor/get-totp-uri",
    "/two-factor/verify-totp",
    "/two-factor/generate-backup-codes",
    "/two-factor/verify-backup-code",
  ],
  plugins: [
    twoFactor({
      issuer: "DIN Console",
      totpOptions: { disable: true },
      otpOptions: {
        period: 5,
        allowedAttempts: 5,
        storeOTP: "hashed",
        sendOTP: async ({ user, otp }) => {
          await sendMail(
            user.email,
            "Your DIN Console sign-in code",
            `Your DIN Console sign-in code is:\n\n${otp}\n\nIt expires in 5 minutes. If you didn't just try to sign in, someone has your password: change it and tell an Admin.`,
            { secret: true },
          );
        },
      },
    }),
    nextCookies(),
  ],
});
