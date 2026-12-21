import { boolean, integer, jsonb, pgTable, serial, text, timestamp, index } from "drizzle-orm/pg-core";

/* ---------- Sign-in (Better Auth's tables, plus our role) ---------- */

export const ROLES = ["admin", "publisher", "editor", "programme", "readonly"] as const;
export type Role = (typeof ROLES)[number];

export const user = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").$type<Role>().notNull().default("readonly"),
  twoFactorEnabled: boolean("two_factor_enabled").default(false),
  disabled: boolean("disabled").notNull().default(false),
  lastActiveAt: timestamp("last_active_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const session = pgTable("session", {
  id: text("id").primaryKey(),
  expiresAt: timestamp("expires_at").notNull(),
  token: text("token").notNull().unique(),
  ipAddress: text("ip_address"),
  userAgent: text("user_agent"),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const account = pgTable("account", {
  id: text("id").primaryKey(),
  accountId: text("account_id").notNull(),
  providerId: text("provider_id").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  idToken: text("id_token"),
  accessTokenExpiresAt: timestamp("access_token_expires_at"),
  refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
  scope: text("scope"),
  password: text("password"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const verification = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const twoFactor = pgTable("two_factor", {
  id: text("id").primaryKey(),
  secret: text("secret").notNull(),
  backupCodes: text("backup_codes").notNull(),
  userId: text("user_id").notNull().references(() => user.id, { onDelete: "cascade" }),
  verified: boolean("verified").default(false),
  failedVerificationCount: integer("failed_verification_count").default(0),
  lockedUntil: timestamp("locked_until"),
});

/** Nobody can create an account without an invitation. */
export const invitation = pgTable("invitation", {
  id: serial("id").primaryKey(),
  email: text("email").notNull(),
  name: text("name").notNull().default(""),
  role: text("role").$type<Role>().notNull(),
  token: text("token").notNull().unique(),
  invitedBy: text("invited_by"),
  expiresAt: timestamp("expires_at").notNull(),
  acceptedAt: timestamp("accepted_at"),
  revokedAt: timestamp("revoked_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------- Content workflow ---------- */

/**
 * The content store: every page and item of the website, as draft and as published.
 */
export const contentDoc = pgTable("content_doc", {
  id: text("id").primaryKey(),
  draft: jsonb("draft").$type<Record<string, unknown> | null>(),
  draftRev: integer("draft_rev").notNull().default(0),
  draftDeleted: boolean("draft_deleted").notNull().default(false),
  published: jsonb("published").$type<Record<string, unknown> | null>(),
  publishedDeleted: boolean("published_deleted").notNull().default(false),
  updatedBy: text("updated_by"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

/** Every published version, for history and restore (both stores). */
export const contentVersion = pgTable(
  "content_version",
  {
    id: serial("id").primaryKey(),
    docId: text("doc_id").notNull(),
    data: jsonb("data").$type<Record<string, unknown> | null>(),
    deleted: boolean("deleted").notNull().default(false),
    publishedBy: text("published_by"),
    publishedAt: timestamp("published_at").notNull().defaultNow(),
  },
  (t) => [index("content_version_doc").on(t.docId)],
);

export type ApprovalStatus = "pending" | "publishing" | "published" | "returned" | "withdrawn";
export const approval = pgTable("approval", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  note: text("note").notNull().default(""),
  /** The exact draft revisions submitted: publishing refuses if any has changed since. */
  docs: jsonb("docs").$type<{ id: string; rev: string }[]>().notNull(),
  status: text("status").$type<ApprovalStatus>().notNull().default("pending"),
  sensitive: boolean("sensitive").notNull().default(false),
  submittedBy: text("submitted_by").notNull(),
  submittedByName: text("submitted_by_name").notNull(),
  decidedBy: text("decided_by"),
  decidedByName: text("decided_by_name"),
  decidedAt: timestamp("decided_at"),
  comment: text("comment"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------- Public forms ---------- */

/**
 * waiting → invited → confirmed (or released if not confirmed in time, or cancelled).
 * waitlist people are offered places as they free up. declined is final.
 */
export type RequestStatus = "waiting" | "invited" | "confirmed" | "waitlist" | "declined" | "released" | "cancelled";
export const participantRequest = pgTable("participant_request", {
  id: serial("id").primaryKey(),
  summit: text("summit").notNull(),
  fullName: text("full_name").notNull(),
  jobTitle: text("job_title").notNull(),
  organisation: text("organisation").notNull(),
  orgType: text("org_type").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  sectors: jsonb("sectors").$type<string[]>().notNull().default([]),
  bring: text("bring").notNull().default(""),
  status: text("status").$type<RequestStatus>().notNull().default("waiting"),
  reference: text("reference").unique(),
  /** Optional questions: dietary, accessibility, project, heardFrom. */
  answers: jsonb("answers").$type<Record<string, string>>().notNull().default({}),
  /** Venue security details, asked when confirming if the summit needs them. */
  security: jsonb("security").$type<{ nameOnId: string; idType: string; idNumber: string } | null>(),
  /** Hashes only: the personal link and the entry pass are bearer tokens. */
  linkHash: text("link_hash").unique(),
  /** With the server secret, rebuilds the personal link (for reminders). Useless without the secret. */
  linkNonce: text("link_nonce"),
  passHash: text("pass_hash").unique(),
  invitedAt: timestamp("invited_at"),
  confirmBy: timestamp("confirm_by"),
  confirmedAt: timestamp("confirmed_at"),
  reminder7At: timestamp("reminder7_at"),
  reminder1At: timestamp("reminder1_at"),
  checkedInAt: timestamp("checked_in_at"),
  checkedInBy: text("checked_in_by"),
  /** Personal details were deleted (on request, or after the retention period). */
  erasedAt: timestamp("erased_at"),
  teamNote: text("team_note").notNull().default(""),
  decidedBy: text("decided_by"),
  decidedAt: timestamp("decided_at"),
  consentAt: timestamp("consent_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const notifySignup = pgTable("notify_signup", {
  id: serial("id").primaryKey(),
  email: text("email").notNull().unique(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  notifiedAt: timestamp("notified_at"),
});

export const readinessShare = pgTable("readiness_share", {
  id: serial("id").primaryKey(),
  version: integer("version").notNull(),
  answers: jsonb("answers").$type<number[]>().notNull(),
  score: integer("score").notNull(),
  band: text("band").notNull(),
  projectName: text("project_name").notNull(),
  sector: text("sector").notNull(),
  name: text("name").notNull(),
  organisation: text("organisation").notNull(),
  email: text("email").notNull(),
  state: text("state").notNull().default(""),
  description: text("description").notNull().default(""),
  status: text("status").notNull().default("new"),
  consentAt: timestamp("consent_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const contactMessage = pgTable("contact_message", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  topic: text("topic").notNull(),
  message: text("message").notNull(),
  handled: boolean("handled").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

/* ---------- Records ---------- */

export const activity = pgTable(
  "activity",
  {
    id: serial("id").primaryKey(),
    at: timestamp("at").notNull().defaultNow(),
    actorId: text("actor_id"),
    actorName: text("actor_name").notNull(),
    area: text("area").$type<"content" | "participants" | "team" | "readiness" | "account">().notNull(),
    action: text("action").notNull(),
    detail: jsonb("detail").$type<Record<string, unknown>>(),
  },
  (t) => [index("activity_at").on(t.at)],
);

/** Every email the system sends. Without SMTP settings, emails are kept here and shown in the admin. */
export const outbox = pgTable("outbox", {
  id: serial("id").primaryKey(),
  to: text("to").notNull(),
  subject: text("subject").notNull(),
  body: text("body").notNull(),
  sentAt: timestamp("sent_at"),
  error: text("error"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
