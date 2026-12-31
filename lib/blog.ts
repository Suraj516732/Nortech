import { createImageUrlBuilder } from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url";
import {
  formatDate,
  getPost as getStaticPost,
  posts as staticPosts,
  type BlogBlock,
  type BlogPost,
} from "@/data/blog";
import { sanityClient, sanityConfigured, sanityFetch } from "@/lib/sanity";

export type { BlogBlock, BlogPost };
export { formatDate, staticPosts };

/** Keep product names in title case even if a CMS post uses sentence case. */
function recaseProductNames(text: string) {
  return text
    .replace(/(?<![\w-])[Ff]erro [Mm]olybdenum/g, "Ferro Molybdenum")
    .replace(/(?<![\w-])[Ff]erro [Ss]ilicon [Mm]agnesium/g, "Ferro Silicon Magnesium");
}

function recaseBlogBlock(block: BlogBlock): BlogBlock {
  if (block.type === "p" || block.type === "h2") {
    return { ...block, text: recaseProductNames(block.text) };
  }
  if (block.type === "ul") {
    return { ...block, items: block.items.map(recaseProductNames) };
  }
  return {
    ...block,
    items: block.items.map((item) => ({
      title: recaseProductNames(item.title),
      text: recaseProductNames(item.text),
    })),
  };
}

function recasePost(post: BlogPost): BlogPost {
  return {
    ...post,
    title: recaseProductNames(post.title),
    excerpt: recaseProductNames(post.excerpt),
    imageAlt: recaseProductNames(post.imageAlt),
    body: post.body.map(recaseBlogBlock),
  };
}

type SanityBodyBlock =
  | { _type: "paragraph"; text: string }
  | { _type: "heading"; text: string }
  | { _type: "bullets"; items: string[] }
  | { _type: "steps"; items: { title: string; text: string }[] };

type SanityPost = {
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  date: string;
  readingMinutes: number;
  image: SanityImageSource & { alt?: string };
  body: SanityBodyBlock[];
};

const POSTS_QUERY = `*[_type == "post" && published != false && defined(slug.current)] | order(date desc) {
  title,
  "slug": slug.current,
  excerpt,
  category,
  date,
  readingMinutes,
  image,
  body
}`;

const POST_QUERY = `*[_type == "post" && published != false && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  excerpt,
  category,
  date,
  readingMinutes,
  image,
  body
}`;

function imageUrl(source: SanityImageSource): string {
  if (!sanityClient) return "";
  // Keep CDN source small — Next still serves responsive sizes, but cold downloads stay light on mobile.
  return createImageUrlBuilder(sanityClient).image(source).width(960).height(540).fit("crop").quality(70).url();
}

function mapBody(body: SanityBodyBlock[] | undefined): BlogBlock[] {
  if (!body?.length) return [];
  return body.flatMap((block): BlogBlock[] => {
    switch (block._type) {
      case "paragraph":
        return block.text ? [{ type: "p", text: block.text }] : [];
      case "heading":
        return block.text ? [{ type: "h2", text: block.text }] : [];
      case "bullets":
        return block.items?.length ? [{ type: "ul", items: block.items }] : [];
      case "steps":
        return block.items?.length ? [{ type: "ol", items: block.items }] : [];
      default:
        return [];
    }
  });
}

function mapPost(doc: SanityPost): BlogPost | null {
  if (!doc?.slug || !doc.title) return null;
  const image = doc.image ? imageUrl(doc.image) : "";
  if (!image) return null;
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    category: doc.category,
    date: doc.date,
    readingMinutes: doc.readingMinutes || 4,
    image,
    imageAlt: (doc.image as { alt?: string })?.alt || doc.title,
    body: mapBody(doc.body),
  };
}

/** All published posts: Sanity when configured, otherwise the static seed in data/blog.ts. */
export async function getPosts(): Promise<BlogPost[]> {
  if (!sanityConfigured) return staticPosts.map(recasePost);
  const docs = await sanityFetch<SanityPost[]>(POSTS_QUERY);
  if (!docs?.length) return staticPosts.map(recasePost);
  const mapped = docs.map(mapPost).filter((post): post is BlogPost => Boolean(post));
  return (mapped.length ? mapped : staticPosts).map(recasePost);
}

/** One post by slug. Prefers Sanity, then the static seed. */
export async function getPost(slug: string): Promise<BlogPost | undefined> {
  if (sanityConfigured) {
    const doc = await sanityFetch<SanityPost>(POST_QUERY, { slug });
    const mapped = doc ? mapPost(doc) : null;
    if (mapped) return recasePost(mapped);
  }
  const fallback = getStaticPost(slug);
  return fallback ? recasePost(fallback) : undefined;
}
