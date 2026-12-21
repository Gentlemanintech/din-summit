import { and, asc, desc, eq, isNull, type SQL } from "drizzle-orm";
import { db, participantRequest, type RequestStatus } from "@din/db";
import { requireAction, Forbidden } from "@/lib/session";
import { log } from "@/lib/activity";

const cell = (v: unknown) => {
  let s = String(v ?? "");
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`; // keep spreadsheets from running it as a formula
  return `"${s.replace(/"/g, '""')}"`;
};

export async function GET(req: Request) {
  let me;
  try {
    me = await requireAction("participants.export");
  } catch (e) {
    if (e instanceof Forbidden) return new Response("Forbidden", { status: 403 });
    throw e;
  }
  const url = new URL(req.url);
  const summit = url.searchParams.get("summit") ?? "";
  const kind = url.searchParams.get("kind") ?? "list";
  const status = kind === "list" ? url.searchParams.get("status") ?? "all" : "confirmed";
  const where: SQL[] = [eq(participantRequest.summit, summit), isNull(participantRequest.erasedAt)];
  if (status !== "all") where.push(eq(participantRequest.status, status as RequestStatus));
  const rows = await db.select().from(participantRequest).where(and(...where)).orderBy(kind === "list" ? desc(participantRequest.createdAt) : asc(participantRequest.fullName));
  const t = (d: Date | null) => d?.toLocaleString("en-GB", { timeZone: "Africa/Lagos" }) ?? "";
  const a = (r: (typeof rows)[number], k: string) => r.answers[k] ?? "";
  let head: string[];
  let data: unknown[][];
  if (kind === "attendees") {
    // For the venue and security: everyone with a confirmed place.
    head = ["Reference", "Name", "Job title", "Organisation", "Email", "Phone", "Name on ID", "ID type", "ID number", "Dietary needs", "Accessibility needs", "Confirmed"];
    data = rows.map((r) => [r.reference, r.fullName, r.jobTitle, r.organisation, r.email, r.phone, r.security?.nameOnId, r.security?.idType, r.security?.idNumber, a(r, "dietary"), a(r, "accessibility"), t(r.confirmedAt)]);
  } else if (kind === "badges") {
    // For printing name badges: only what goes on the badge.
    head = ["Name", "Job title", "Organisation", "Reference"];
    data = rows.map((r) => [r.fullName, r.jobTitle, r.organisation, r.reference]);
  } else if (kind === "arrivals") {
    head = ["Reference", "Name", "Organisation", "Arrived", "Checked in by"];
    data = rows.map((r) => [r.reference, r.fullName, r.organisation, r.checkedInAt ? t(r.checkedInAt) : "Not yet", r.checkedInBy]);
  } else {
    head = ["Reference", "Name", "Job title", "Organisation", "Type", "Email", "Phone", "Sectors", "What they bring", "Bringing a project", "Heard from", "Dietary needs", "Accessibility needs", "Status", "Team note", "Received", "Confirm by", "Confirmed", "Arrived"];
    data = rows.map((r) => [r.reference, r.fullName, r.jobTitle, r.organisation, r.orgType, r.email, r.phone, r.sectors.join("; "), r.bring, a(r, "project"), a(r, "heardFrom"), a(r, "dietary"), a(r, "accessibility"), r.status, r.teamNote, t(r.createdAt), t(r.confirmBy), t(r.confirmedAt), t(r.checkedInAt)]);
  }
  const body = data.map((row) => row.map(cell).join(","));
  const what = kind === "list" ? `${status === "all" ? "" : status + " "}requests` : kind === "badges" ? "badge names" : kind;
  await log(me, "participants", `downloaded ${rows.length} ${what} for ${summit} as CSV`);
  return new Response("﻿" + [head.map(cell).join(","), ...body].join("\r\n"), {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="din-${summit}-${kind === "list" ? status : kind}.csv"`, "Cache-Control": "no-store" },
  });
}
