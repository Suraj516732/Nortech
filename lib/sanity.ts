import { createClient, type QueryParams } from "next-sanity";

/**
 * Read-only Sanity client for the public website.
 * The detachable admin panel lives in /admin and writes to the same project.
 * Without NEXT_PUBLIC_SANITY_PROJECT_ID the site falls back to data/blog.ts.
 */
export const sanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

export const sanityClient = sanityConfigured
  ? createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2025-01-01",
      useCdn: true,
    })
  : null;

export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.fetch<T>(query, params, { next: { revalidate: 60, tags: ["blog"] } });
  } catch {
    return null;
  }
}
