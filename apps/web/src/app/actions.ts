"use server";
import { headers } from "next/headers";
import { z } from "zod";
import { db, notifySignup, readinessShare, contactMessage, activity } from "@din/db";
import { sendMail } from "@din/db/mail";
import { submitRequest } from "@din/db/registration";
import { scoreReadiness, summitCycle, type Answer } from "@din/content";
import { getContent } from "@/lib/content";
import { PREVIEW_FORM_MESSAGE, previewOnly } from "@/lib/preview-mode";

export type FormState = { ok: boolean; message?: string; errors?: Record<string, string>; result?: { status: string; reference: string } } | null;

const text = (label: string, max = 200) => z.string().trim().min(1, `Enter your ${label}.`).max(max, `Keep it under ${max} characters.`);
const email = z.string().trim().toLowerCase().email("Enter an email like name@organisation.org.").max(200);

/* A light guard against scripted floods: 8 submissions per address per 10 minutes. */
const hits = new Map<string, number[]>();
async function tooMany() {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "local";
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 8;
}

function fail(error: z.ZodError): FormState {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) errors[String(issue.path[0])] ??= issue.message;
  return { ok: false, errors, message: "Please check the highlighted fields." };
}
const bot = (form: FormData) => String(form.get("website") ?? "") !== "";
const busy: FormState = { ok: false, message: "Too many attempts. Please wait a few minutes and try again." };
const broken: FormState = { ok: false, message: "We could not save that just now. Please try again, or email us." };

export async function requestToParticipate(_: FormState, form: FormData): Promise<FormState> {
  if (previewOnly) return { ok: false, message: PREVIEW_FORM_MESSAGE };
  if (bot(form)) return { ok: true, result: { status: "waiting", reference: "" } };
  if (await tooMany()) return busy;
  const { c, today } = await getContent();
  const cycle = summitCycle(c.summits, today);
  const summit = cycle.next;
  if (!cycle.requestsOpen || !summit) return { ok: false, message: "Requests are closed at the moment. Leave your email to hear when they open." };
  const register = summit.registrationMode === "register";
  const optional = z.string().trim().max(500).optional().default("");
  const parsed = z
    .object({
      fullName: text("full name"),
      jobTitle: text("job title"),
      organisation: text("organisation"),
      orgType: z.string().refine((v) => c.request.orgTypes.includes(v), "Choose the type of organisation."),
      email,
      phone: z.string().trim().max(40).regex(/^[+\d\s()-]*$/, "Use digits, spaces and + only."),
      sectors: z.array(z.enum(["energy", "transport", "urban-development", "agriculture"])),
      bring: register ? z.string().trim().max(1500) : z.string().trim().min(10, "Tell us in a sentence or two what you would bring.").max(1500),
      dietary: optional,
      accessibility: optional,
      project: summit.askProject ? z.enum(["yes", "no", "not-sure"], { message: "Choose an answer." }) : optional,
      heardFrom: optional,
      nameOnId: register && summit.askSecurity ? text("name as it appears on your ID") : optional,
      idType: register && summit.askSecurity ? z.enum(["National ID (NIN)", "International passport", "Driver's licence", "Staff ID"], { message: "Choose the ID you will bring." }) : optional,
      idNumber: register && summit.askSecurity ? text("ID number", 40) : optional,
      consent: z.literal("yes", { message: "Tick the box to agree, so we can store your request." }),
    })
    .safeParse({ ...Object.fromEntries(form), sectors: form.getAll("sectors") });
  if (!parsed.success) return fail(parsed.error);
  const v = parsed.data;
  const answers: Record<string, string> = {};
  if (summit.askDietary && v.dietary) answers.dietary = v.dietary;
  if (summit.askAccessibility && v.accessibility) answers.accessibility = v.accessibility;
  if (summit.askProject && v.project) answers.project = v.project;
  if (summit.askHeardFrom && v.heardFrom) answers.heardFrom = v.heardFrom;
  try {
    const row = await submitRequest(
      {
        fullName: v.fullName,
        jobTitle: v.jobTitle,
        organisation: v.organisation,
        orgType: v.orgType,
        email: v.email,
        phone: v.phone,
        sectors: v.sectors,
        bring: v.bring,
        answers,
        security: register && summit.askSecurity ? { nameOnId: v.nameOnId, idType: v.idType, idNumber: v.idNumber } : null,
      },
      summit,
      { content: c, siteUrl: siteUrl(), actor: v.fullName },
    );
    return { ok: true, result: { status: row.status, reference: row.reference ?? "" } };
  } catch (e) {
    console.error(e);
    return broken;
  }
}

const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";

export async function notifyMe(_: FormState, form: FormData): Promise<FormState> {
  if (previewOnly) return { ok: false, message: PREVIEW_FORM_MESSAGE };
  if (bot(form)) return { ok: true };
  if (await tooMany()) return busy;
  const parsed = z.object({ email }).safeParse({ email: form.get("email") });
  if (!parsed.success) return fail(parsed.error);
  try {
    await db.insert(notifySignup).values({ email: parsed.data.email }).onConflictDoNothing();
  } catch (e) {
    console.error(e);
    return broken;
  }
  return { ok: true };
}

export async function shareReadiness(_: FormState, form: FormData): Promise<FormState> {
  if (previewOnly) return { ok: false, message: PREVIEW_FORM_MESSAGE };
  if (bot(form)) return { ok: true };
  if (await tooMany()) return busy;
  const { c } = await getContent();
  const answers = String(form.get("answers") ?? "").split(",").map(Number);
  if (answers.length !== c.readiness.questions.length || answers.some((a) => ![0, 1, 2].includes(a)))
    return { ok: false, message: "Answer every question before sharing." };
  const parsed = z
    .object({
      projectName: text("project name"),
      sector: z.enum(["energy", "transport", "urban-development", "agriculture"], { message: "Choose a sector." }),
      name: text("name"),
      organisation: text("organisation"),
      email,
      state: z.string().trim().max(60),
      description: z.string().trim().max(1200),
      consent: z.literal("yes", { message: "Tick the box to agree before sharing." }),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(parsed.error);
  const v = parsed.data;
  const result = scoreReadiness(c.readiness, answers as Answer[]);
  try {
    await db.insert(readinessShare).values({ version: c.readiness.version, answers, score: result.score, band: result.band, projectName: v.projectName, sector: v.sector, name: v.name, organisation: v.organisation, email: v.email, state: v.state, description: v.description, consentAt: new Date() });
    await sendMail(v.email, `Your project readiness result: ${result.score}/100`, `Dear ${v.name},\n\nThank you for sharing "${v.projectName}" with the DIN secretariat.\n\nScore: ${result.score} out of 100 (${result.band})\n${result.sections.map((s) => `${s.title}: ${s.pct}%`).join("\n")}\n\nWhat to work on next:\n${result.gaps.map((g) => `- ${g.section} (${g.answer}): ${g.guide}`).join("\n") || "- No gaps on these questions."}\n\nThe secretariat reviews shared projects before each edition and will contact you if there is a fit.\n\n${c.readiness.disclaimer}`);
    await db.insert(activity).values({ actorName: v.name, area: "readiness", action: `shared a readiness result for “${v.projectName}” (${result.score}/100)` });
  } catch (e) {
    console.error(e);
    return broken;
  }
  return { ok: true };
}

export async function sendMessage(_: FormState, form: FormData): Promise<FormState> {
  if (previewOnly) return { ok: false, message: PREVIEW_FORM_MESSAGE };
  if (bot(form)) return { ok: true };
  if (await tooMany()) return busy;
  const { c } = await getContent();
  const parsed = z
    .object({
      name: text("name"),
      email,
      topic: z.string().refine((v) => c.contact.topics.includes(v), "Choose what it is about."),
      message: z.string().trim().min(10, "Write a little more so we can help.").max(3000),
    })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return fail(parsed.error);
  try {
    await db.insert(contactMessage).values(parsed.data);
    await sendMail(c.settings.email, `Website message: ${parsed.data.topic}`, `From ${parsed.data.name} <${parsed.data.email}>\n\n${parsed.data.message}`);
  } catch (e) {
    console.error(e);
    return broken;
  }
  return { ok: true };
}
