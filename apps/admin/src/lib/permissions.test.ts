import { test } from "node:test";
import assert from "node:assert/strict";
import { can } from "./permissions.ts";

test("only publishers and admins publish", () => {
  assert.ok(can("publisher", "content.publish"));
  assert.ok(can("admin", "content.publish"));
  assert.ok(!can("editor", "content.publish"));
  assert.ok(can("editor", "content.edit"));
});

test("personal data is fenced to admin and programme", () => {
  for (const role of ["publisher", "editor", "readonly"] as const) assert.ok(!can(role, "participants.view"), role);
  assert.ok(can("programme", "participants.export"));
  assert.ok(!can("programme", "content.edit"));
});

test("only admins manage the team", () => {
  assert.deepEqual((["admin", "publisher", "editor", "programme", "readonly"] as const).filter((r) => can(r, "team.manage")), ["admin"]);
  assert.ok(!can(undefined, "content.edit"));
});
