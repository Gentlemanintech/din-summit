import { getCliClient } from "sanity/cli";
import { initialHomepage, initialSettings } from "../initial-content";

const client = getCliClient({ apiVersion: "2026-02-01" }).withConfig({
  perspective: "raw",
  useCdn: false,
});
async function seed() {
  for (const document of [
    { _id: "drafts.homePage", _type: "homePage", ...initialHomepage },
    { _id: "drafts.siteSettings", _type: "siteSettings", ...initialSettings },
  ]) {
    const publishedId = document._id.replace(/^drafts\./, "");
    const existing = await client.fetch<number>("count(*[_id in $ids])", {
      ids: [document._id, publishedId],
    });
    if (existing) {
      console.log(`Preserved existing ${publishedId} content.`);
      continue;
    }
    await client.createIfNotExists<Record<string, unknown>>(document);
    console.log(`Created ${document._id}. Not published.`);
  }
}
seed().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : "Draft creation failed",
  );
  process.exitCode = 1;
});
