import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./schema-types";

export default defineConfig({
  name: "din",
  title: "DIN • Content Studio",
  projectId: "5zfa1v0o",
  dataset: "production",
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("DIN content")
          .items([
            S.listItem()
              .id("homePage")
              .title("Homepage")
              .child(
                S.document().schemaType("homePage").documentId("homePage"),
              ),
            S.listItem()
              .id("siteSettings")
              .title("Site settings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings"),
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) =>
      templates.filter(
        (template) =>
          !["homePage", "siteSettings"].includes(template.schemaType),
      ),
  },
  document: {
    actions: (actions, context) =>
      ["homePage", "siteSettings"].includes(context.schemaType)
        ? actions.filter(
            ({ action }) => !["delete", "duplicate"].includes(action || ""),
          )
        : actions,
  },
});
