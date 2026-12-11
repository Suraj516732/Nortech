/**
 * One-shot: upload cover images + create the 3 seed blog posts in Sanity.
 * Usage:
 *   SANITY_API_TOKEN=sk... node scripts/seed-sanity-blog.mjs
 *
 * Create a token with Editor rights at:
 *   https://www.sanity.io/manage/project/f8w807c3/api#tokens
 */
import { createClient } from "@sanity/client";
import { createReadStream, existsSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const root = join(__dirname, "..");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "f8w807c3";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_TOKEN;

if (!token) {
  console.error("Missing SANITY_API_TOKEN. Create an Editor token in Sanity Manage → API → Tokens.");
  process.exit(1);
}

const client = createClient({
  projectId,
  dataset,
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
});

function mapBody(blocks) {
  return blocks.map((block, i) => {
    const key = `b${i}`;
    if (block.type === "p") return { _type: "paragraph", _key: key, text: block.text };
    if (block.type === "h2") return { _type: "heading", _key: key, text: block.text };
    if (block.type === "ul") return { _type: "bullets", _key: key, items: block.items };
    if (block.type === "ol") {
      return {
        _type: "steps",
        _key: key,
        items: block.items.map((item, j) => ({
          _type: "object",
          _key: `s${j}`,
          title: item.title,
          text: item.text,
        })),
      };
    }
    throw new Error(`Unknown block type: ${block.type}`);
  });
}

async function uploadImage(relPath, alt) {
  const abs = join(root, "public", relPath.replace(/^\//, ""));
  if (!existsSync(abs)) throw new Error(`Image not found: ${abs}`);
  const asset = await client.assets.upload("image", createReadStream(abs), {
    filename: basename(abs),
  });
  return {
    _type: "image",
    alt,
    asset: { _type: "reference", _ref: asset._id },
  };
}

const posts = [
  {
    slug: "cru-ferroalloys-europe-2025-amsterdam",
    title: "CRU Ferroalloys Europe 2025: why Amsterdam hosts the industry’s key event",
    excerpt:
      "The 12th CRU Ferroalloys Europe Connections Summit runs 10–12 June 2025 in Amsterdam. What to expect, and the topics shaping ferroalloy demand.",
    category: "Industry",
    date: "2025-05-20",
    readingMinutes: 4,
    image: "/images/blog/cru-ferroalloys-europe-2025.jpg",
    imageAlt: "Conference venue in Amsterdam for the CRU Ferroalloys Europe summit",
    body: [
      {
        type: "p",
        text: "The 12th CRU Ferroalloys Europe Connections Summit takes place from 10 to 12 June 2025 in Amsterdam, The Netherlands. Formerly the CRU Ferroalloys Europe Conference, it has become a central networking platform for the ferroalloys industry across Europe and beyond.",
      },
      {
        type: "p",
        text: "For anyone working in ferroalloys, steel or critical raw materials, the summit combines market intelligence with direct access to buyers and producers over an expanded three-day format.",
      },
      { type: "h2", text: "Event details" },
      {
        type: "ul",
        items: [
          "Event: 12th CRU Ferroalloys Europe Connections Summit",
          "Dates: 10–12 June 2025",
          "Location: Amsterdam, The Netherlands",
          "Hashtag: #CRUferroalloysEU",
        ],
      },
      { type: "h2", text: "What to expect in 2025" },
      {
        type: "p",
        text: "The previous edition hosted more than 450 professionals from over 250 companies across 46 countries. This year adds networking sessions across all three days, analyst briefings and direct access to decision-makers from the steel and ferroalloy sectors.",
      },
      {
        type: "ul",
        items: [
          "Steel production forecasts for H2 2025 and beyond",
          "The Carbon Border Adjustment Mechanism (CBAM) and its impact on European steel",
          "Geopolitical disruption and raw-material supply chains",
          "Energy-transition demand for alloys such as Mo, Ni and Co",
        ],
      },
      { type: "h2", text: "Why it matters for alloy buyers" },
      {
        type: "p",
        text: "Decarbonisation and CBAM compliance are changing how European steelmakers choose suppliers. Consistent chemistry, documented quality and reliable delivery are becoming as important as price. These are the conversations NORTECH has with steelmakers who buy ferro molybdenum from India.",
      },
    ],
  },
  {
    slug: "benefits-of-high-purity-inoculants",
    title: "7 benefits of high-purity inoculants in modern foundries",
    excerpt:
      "Why foundries use high-purity inoculants such as NORMESH: finer graphite, less chill, better machinability and more consistent castings.",
    category: "Foundry",
    date: "2021-12-29",
    readingMinutes: 3,
    image: "/images/blog/high-purity-inoculants.jpg",
    imageAlt: "Molten iron being poured in a foundry",
    body: [
      {
        type: "p",
        text: "Foundries are under pressure to deliver castings with tighter tolerances and consistent mechanical properties. High-purity inoculants are one of the most effective levers for better cast iron. These are the benefits foundries see when they use them well.",
      },
      {
        type: "ol",
        items: [
          {
            title: "Better graphite structure",
            text: "Uniform nucleation refines graphite morphology, giving stronger and more consistent components.",
          },
          {
            title: "Less white chill",
            text: "Inoculants prevent hard, brittle cementite from forming, reducing chill in castings.",
          },
          {
            title: "Improved mechanical properties",
            text: "Tensile strength, ductility and machinability improve with the right inoculant and addition practice.",
          },
          {
            title: "Better machinability and surface finish",
            text: "Even graphite distribution makes post-casting machining easier and improves finish.",
          },
          {
            title: "Higher metal yield",
            text: "Fewer defects and inclusions mean less rework and scrap.",
          },
          {
            title: "Grades for each application",
            text: "NORMESH inoculants are available in compositions for grey, ductile and compacted graphite iron.",
          },
          {
            title: "Repeatable casting quality",
            text: "Tight process control gives repeatable performance from melt to melt.",
          },
        ],
      },
      { type: "h2", text: "Why NORMESH" },
      {
        type: "p",
        text: "NORMESH inoculants are made from selected raw materials and checked against the ordered grade before dispatch. Choosing a controlled, performance-driven inoculant helps foundries deliver better castings at a lower cost of quality.",
      },
    ],
  },
  {
    slug: "india-ferro-alloys-green-steel",
    title: "How India’s ferro alloy sector supports the shift to green steel",
    excerpt:
      "Green steel needs cleaner processes across the whole supply chain, including the ferro alloys that give steel its performance.",
    category: "Steel",
    date: "2021-12-29",
    readingMinutes: 3,
    image: "/images/blog/green-steel-india.jpg",
    imageAlt: "Industrial process plant with pipework",
    body: [
      {
        type: "p",
        text: "Steel is being pushed toward lower-carbon production. Green steel relies on cleaner energy, electric arc furnaces and raw materials with a lower footprint. Ferro alloys sit inside that supply chain, so the way they are made matters too.",
      },
      { type: "h2", text: "Why green steel needs responsible ferro alloys" },
      {
        type: "p",
        text: "Ferro molybdenum, ferro silicon magnesium and inoculants are essential to high-performance steel and cast iron. As steelmakers measure the footprint of every input, alloy producers are expected to use energy efficiently, reduce material loss and document their quality.",
      },
      { type: "h2", text: "India’s position" },
      {
        type: "p",
        text: "India has access to key raw materials for alloy manufacturing and policy support through programmes such as Make in India. Indian producers are increasingly supplying sustainable supply chains in Europe, the Middle East and South-East Asia.",
      },
      { type: "h2", text: "What buyers should ask their alloy supplier" },
      {
        type: "ul",
        items: [
          "Is the chemistry verified against the ordered grade for every batch?",
          "Can the supplier provide custom grades for your process?",
          "Is delivery reliable and documented?",
          "Can the supplier support your quality and compliance reporting?",
        ],
      },
      {
        type: "p",
        text: "Green steel is not only about clean energy. It depends on every component in the supply chain, including the alloys that give steel its strength.",
      },
    ],
  },
];

async function main() {
  for (const post of posts) {
    const existing = await client.fetch(`*[_type=="post" && slug.current==$slug][0]._id`, {
      slug: post.slug,
    });
    if (existing) {
      console.log(`skip (exists): ${post.slug}`);
      continue;
    }

    console.log(`uploading image: ${post.image}`);
    const image = await uploadImage(post.image, post.imageAlt);

    const doc = {
      _type: "post",
      title: post.title,
      slug: { _type: "slug", current: post.slug },
      excerpt: post.excerpt,
      category: post.category,
      date: post.date,
      readingMinutes: post.readingMinutes,
      image,
      body: mapBody(post.body),
      published: true,
    };

    const created = await client.create(doc);
    console.log(`created: ${post.slug} → ${created._id}`);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
