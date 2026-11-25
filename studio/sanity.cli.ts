import { defineCliConfig } from "sanity/cli";
export default defineCliConfig({
  api: { projectId: "5zfa1v0o", dataset: "production" },
  typegen: {
    enabled: true,
    path: "../apps/web/src/**/*.{ts,tsx}",
    schema: "schema.json",
    generates: "../apps/web/src/sanity/types.ts",
  },
});
