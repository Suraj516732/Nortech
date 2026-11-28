/**
 * Product catalogue. Specs, packing and grades are optional: a spec table only renders when values exist,
 * otherwise the page offers "Request datasheet" (opens the quote form with the product preselected).
 * Current values are taken from the nofal.in product pages; see /docs/content-todo.md for confirmation status.
 */

export type ProductKey = "femo" | "fesimg" | "normesh";
export type ProductSlug = "ferro-molybdenum" | "ferro-silicon-magnesium" | "inoculants-normesh";

export type SpecTable = {
  /** Column headings after the "Grade" column. */
  columns: string[];
  rows: { grade: string; values: string[] }[];
  note?: string;
};

export type Feature = { title: string; text: string };
export type Faq = { question: string; answer: string };

export type Product = {
  key: ProductKey;
  slug: ProductSlug;
  name: string;
  /** Short name for chips, menus and the form select. */
  shortName: string;
  symbol?: string;
  path: "steel" | "foundry";
  audience: string;
  /** Hero slide headline and supporting line. */
  headline: string;
  headlineLine: string;
  summary: string;
  description: string[];
  features: Feature[];
  applications: string[];
  packing?: string[];
  packingNote?: string;
  specs?: SpecTable;
  faqs: Faq[];
  image: {
    hero: string;
    bag: string;
    alt: string;
  };
};

export const products: Product[] = [
  {
    key: "femo",
    slug: "ferro-molybdenum",
    name: "Ferro Molybdenum",
    shortName: "Ferro Molybdenum",
    symbol: "FeMo",
    path: "steel",
    audience: "For steelmakers",
    headline: "Boost Your Steel’s Durability & Strength",
    headlineLine:
      "Ferro molybdenum that adds hardness, strength and corrosion resistance to steel built for extreme conditions.",
    summary:
      "An iron–molybdenum alloy that raises the strength, hardenability and corrosion resistance of steel while keeping it weldable.",
    description: [
      "Ferro molybdenum is an alloy of iron and molybdenum. Added to the melt, it strengthens steel and improves its corrosion resistance and weldability, which is why it is specified for heat-resistant steels that work in demanding conditions.",
      "We manufacture ferro molybdenum by thermite reduction in Kanpur, crush and size it to your order, and supply steel plants in India and abroad.",
    ],
    features: [
      {
        title: "Hardening agent",
        text: "Strengthens steel for higher toughness and durability in demanding applications.",
      },
      {
        title: "Corrosion resistance",
        text: "Helps protect steel from rust and chemical attack in harsh environments.",
      },
      {
        title: "High-temperature integrity",
        text: "Helps steel hold its properties under extreme heat in industrial processes.",
      },
    ],
    applications: ["Alloy and heat-resistant steels", "Automotive steel", "Energy and power equipment", "Heavy engineering"],
    packing: ["100 kg steel drums", "1 MT jumbo PP bags", "50 kg gunny bags"],
    packingNote: "Sizes can be customised to your requirement.",
    specs: {
      columns: ["Mo", "Si", "C", "Cu", "S", "P"],
      rows: [
        { grade: "Grade 1", values: ["60–65%", "2% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
        { grade: "Grade 2", values: ["65–70%", "1.5% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
      ],
      note: "Specification can be customised to your requirement.",
    },
    faqs: [
      {
        question: "How does ferro molybdenum improve steel?",
        answer:
          "It adds hardness, toughness and corrosion resistance while preserving weldability, so steel performs in harsh environments and critical applications.",
      },
      {
        question: "Can the specification be customised?",
        answer: "Yes. Grade and size can be adjusted to your requirement. Share your target chemistry in the quote form.",
      },
      {
        question: "How is ferro molybdenum packed?",
        answer: "In 100 kg steel drums, 1 MT jumbo PP bags or 50 kg gunny bags.",
      },
      {
        question: "Do you supply bulk export orders?",
        answer: "Yes. We supply steel plants in India and abroad. Tell us the destination port in your enquiry.",
      },
    ],
    image: {
      hero: "/images/hero/femo.jpg",
      bag: "/images/products/bag-femo.webp",
      alt: "NORTECH ferro molybdenum bag with scarlet product band",
    },
  },
  {
    key: "fesimg",
    slug: "ferro-silicon-magnesium",
    name: "Ferro Silicon Magnesium",
    shortName: "Ferro Silicon Magnesium",
    symbol: "FeSiMg",
    path: "foundry",
    audience: "For foundries",
    headline: "Achieve Superior Toughness in Your Casting",
    headlineLine: "A nodulariser that improves ductility, strength and stability in ductile cast iron.",
    summary:
      "A magnesium-bearing nodulariser that promotes nodular graphite, the basis of strong, machinable ductile iron.",
    description: [
      "Ferro silicon magnesium (FeSiMg) is the nodulariser used to produce ductile cast iron. It promotes a refined, nodular graphite structure that improves strength, toughness, machinability and corrosion resistance.",
      "Our Nomag grades are made with controlled calcium and rare-earth levels for consistent magnesium recovery, for castings in automotive, construction and heavy machinery.",
    ],
    features: [
      {
        title: "Better ductile iron",
        text: "Promotes nodular graphite formation for tougher, more machinable cast iron.",
      },
      {
        title: "Longer component life",
        text: "Improves corrosion resistance and extends the life of cast components.",
      },
      {
        title: "Tailored composition",
        text: "Grades with controlled Ca and TRE levels for optimal magnesium recovery.",
      },
    ],
    applications: ["Automotive castings", "Agricultural machinery", "Power infrastructure", "Heavy engineering"],
    packing: ["25 kg bags", "50 kg bags", "1 MT jumbo bags"],
    packingNote: "Custom sizes and grades on request.",
    specs: {
      columns: ["Si", "Mg", "Ca", "TRE", "Al"],
      rows: [
        { grade: "Nomag 680", values: ["42–48%", "6–8%", "1.0–1.5%", "0.8–1.2%", "1.2% max"] },
        { grade: "Nomag 681", values: ["42–48%", "6–8%", "1.0–1.5%", "1.0–1.5%", "1.2% max"] },
        { grade: "Nomag 682", values: ["42–48%", "6–8%", "1.0–1.5%", "1.5–2.0%", "1.2% max"] },
        { grade: "Nomag 810", values: ["42–48%", "8–10%", "1.0–1.5%", "0.8–1.2%", "1.2% max"] },
        { grade: "Nomag 811", values: ["42–48%", "8–10%", "1.0–1.5%", "1.0–1.5%", "1.2% max"] },
        { grade: "Nomag 812", values: ["42–48%", "8–10%", "1.0–1.5%", "1.5–2.0%", "1.2% max"] },
      ],
      note: "Custom grades are available on request.",
    },
    faqs: [
      {
        question: "How do you control the quality of ferro silicon magnesium?",
        answer:
          "Every batch is checked for chemical composition against the ordered grade, alongside process monitoring and raw-material selection.",
      },
      {
        question: "Which industries use your ferro silicon magnesium?",
        answer:
          "Casting units in automotive, construction, heavy machinery and general engineering that produce ductile cast iron.",
      },
      {
        question: "What lead time should we plan for?",
        answer: "Please allow a lead time of 7–10 days to keep delivery smooth.",
      },
      {
        question: "How is it packed?",
        answer: "In 25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and grades are available on request.",
      },
    ],
    image: {
      hero: "/images/hero/fesimg.jpg",
      bag: "/images/products/bag-fesimg.webp",
      alt: "NORTECH ferro silicon magnesium bag with scarlet product band",
    },
  },
  {
    key: "normesh",
    slug: "inoculants-normesh",
    name: "Inoculants (NORMESH)",
    shortName: "NORMESH Inoculants",
    symbol: "NORMESH",
    path: "foundry",
    audience: "For foundries",
    headline: "Finer graphite structure. Fewer white tendencies.",
    headlineLine:
      "NORMESH inoculants refine the microstructure of cast iron for strength, ductility and machinability.",
    summary:
      "Inoculants that refine graphite morphology and minimise white-iron formation for consistent, high-quality cast iron.",
    description: [
      "NORMESH inoculants refine graphite morphology and minimise white-iron formation. The result is cast iron with better strength, machinability and durability, suited to precision casting work.",
      "Controlled composition gives uniform nucleation even when production conditions fluctuate, so foundries see more homogeneous microstructures, fewer casting defects and better process efficiency.",
    ],
    features: [
      {
        title: "Improved graphitisation",
        text: "Enhances graphite formation for stronger, more durable cast iron.",
      },
      {
        title: "Reduced white tendency",
        text: "Minimises white-iron formation for consistent casting quality.",
      },
      {
        title: "Refined matrix",
        text: "Refines the microstructure for better mechanical properties.",
      },
    ],
    applications: ["Grey iron foundries", "Ductile iron foundries", "Automotive casting units", "Machinery manufacturing"],
    packing: ["25 kg bags", "50 kg bags", "1 MT jumbo bags"],
    packingNote: "Custom sizes and special grades on request.",
    specs: {
      columns: ["Si", "Ba", "Sr", "Ca", "Al", "Fe"],
      rows: [
        { grade: "NORMESH-S", values: ["65–70%", "—", "—", "0.6–1.0%", "1.0% max", "Balance"] },
        { grade: "NORMESH-C", values: ["70–75%", "—", "—", "1.5–2.0%", "1.0% max", "Balance"] },
        { grade: "NORMESH-B", values: ["70–75%", "2–3%", "—", "0.6–1.0% or 1–2%", "1.0% max", "Balance"] },
        { grade: "NORMESH-Sr", values: ["70–75%", "—", "0.6–1.0%", "0.1% max", "1.0% max", "Balance"] },
      ],
      note: "Tailored compositions are available to match your process.",
    },
    faqs: [
      {
        question: "How do inoculants improve cast iron?",
        answer:
          "They improve the distribution of graphite, reduce embrittlement and raise strength, toughness and machinability.",
      },
      {
        question: "Can NORMESH be customised to our process?",
        answer:
          "Yes. NORMESH grades can be supplied with tailored chemistry to match your cast iron, performance targets and process conditions.",
      },
      {
        question: "How do inoculants reduce casting defects?",
        answer:
          "By promoting effective graphitisation they minimise brittle white iron and give a uniform graphite distribution, so castings machine better with fewer defects.",
      },
      {
        question: "How is NORMESH packed?",
        answer: "In 25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and special grades are available on request.",
      },
    ],
    image: {
      hero: "/images/hero/normesh.jpg",
      bag: "/images/products/bag-normesh.webp",
      alt: "NORTECH NORMESH inoculants bag with scarlet product band",
    },
  },
];

export const productOptions = [
  ...products.map((product) => ({ value: product.key, label: product.shortName })),
  { value: "other", label: "Other / not sure" },
] as const;

export type ProductOption = (typeof productOptions)[number]["value"];

export function getProduct(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductByKey(key: string): Product | undefined {
  return products.find((product) => product.key === key);
}

export function productHref(product: Product): string {
  return `/products/${product.slug}`;
}

export function datasheetHref(product: Product): string {
  return `/contact?product=${product.key}&intent=datasheet#quote`;
}

export function quoteHrefFor(product: Product): string {
  return `/contact?product=${product.key}#quote`;
}

export const packingOptions = [
  "No preference",
  "25 kg bags",
  "50 kg bags",
  "50 kg gunny bags",
  "100 kg steel drums",
  "1 MT jumbo bags",
] as const;
