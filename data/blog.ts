/**
 * Blog posts. Adapted from the articles published on nofal.in, edited to plain, factual copy.
 * Body is structured blocks so the article page can render it without a CMS.
 */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: { title: string; text: string }[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  body: BlogBlock[];
};

export const posts: BlogPost[] = [
  {
    slug: "cru-ferroalloys-europe-2025-amsterdam",
    title: "CRU Ferroalloys Europe 2025: why Amsterdam hosts the industry’s key event",
    excerpt:
      "The 12th CRU Ferroalloys Europe Connections Summit runs 10–12 June 2025 in Amsterdam. What to expect, and the topics shaping ferroalloy demand.",
    category: "Industry",
    date: "2025-05-20",
    readingMinutes: 4,
    image: "/images/blog/cru-ferroalloys-europe-2025.webp",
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
    image: "/images/blog/high-purity-inoculants.webp",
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
    image: "/images/blog/green-steel-india.webp",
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

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}
