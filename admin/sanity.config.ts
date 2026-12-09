import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || "yourProjectId";
const dataset = process.env.SANITY_STUDIO_DATASET || "production";

export default defineConfig({
  name: "nortech-admin",
  title: "NORTECH Admin",
  projectId,
  dataset,
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([S.listItem().title("Blog posts").child(S.documentTypeList("post").title("Blog posts"))]),
    }),
    visionTool(),
  ],
  schema: { types: schemaTypes },
});
