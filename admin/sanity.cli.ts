import { defineCliConfig } from "sanity/cli";

/**
 * Project ID and dataset come from the environment so this Studio can be
 * pointed at any Sanity project without editing source.
 * Create a free project at https://www.sanity.io/manage then paste the IDs below
 * into admin/.env (see README).
 */
export default defineCliConfig({
  api: {
    projectId: process.env.SANITY_STUDIO_PROJECT_ID || "yourProjectId",
    dataset: process.env.SANITY_STUDIO_DATASET || "production",
  },
  studioHost: process.env.SANITY_STUDIO_HOST,
});
