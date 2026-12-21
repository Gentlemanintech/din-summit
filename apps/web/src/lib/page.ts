import "server-only";
import { notFound } from "next/navigation";
import { summitCycle } from "@din/content";
import { getContent } from "./content";

export async function load() {
  const { c, today } = await getContent();
  return { c, today, cycle: summitCycle(c.summits, today) };
}

export function must<T>(value: T | undefined): T {
  if (value === undefined) notFound();
  return value;
}
