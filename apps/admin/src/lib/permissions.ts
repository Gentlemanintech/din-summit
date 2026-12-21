import type { Role } from "@din/db/schema";

/**
 * What each role may do. The server checks these on every action; the
 * interface only hides what a person cannot use.
 */
export const PERMISSIONS = {
  "content.edit": ["admin", "publisher", "editor"],
  "content.publish": ["admin", "publisher"],
  "participants.view": ["admin", "programme"],
  "participants.decide": ["admin", "programme"],
  "participants.export": ["admin", "programme"],
  "readiness.view": ["admin", "programme"],
  checkin: ["admin", "programme"],
  "inbox.view": ["admin", "programme"],
  "team.manage": ["admin"],
  "activity.all": ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;

export function can(role: Role | undefined, permission: Permission) {
  return !!role && (PERMISSIONS[permission] as readonly Role[]).includes(role);
}

export const ROLE_LABEL: Record<Role, string> = {
  admin: "Admin",
  publisher: "Publisher",
  editor: "Editor",
  programme: "Programme",
  readonly: "Read-only",
};

export const ROLE_HELP: Record<Role, string> = {
  admin: "Everything, including the team, roles and site-wide settings.",
  publisher: "Edits and publishes website content, and approves editors' changes.",
  editor: "Edits drafts and sends them for approval. Cannot publish or see personal details.",
  programme: "Participation requests, invitations, project checks and messages, including personal details.",
  readonly: "The dashboard and counts. No personal details, no editing.",
};

/** Which activity a role sees in the log. */
export function activityScope(role: Role): "all" | "content" | "participants" | "own" | "none" {
  return role === "admin" ? "all" : role === "publisher" ? "content" : role === "programme" ? "participants" : role === "editor" ? "own" : "none";
}
