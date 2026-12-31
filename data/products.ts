/**
 * Product catalogue. Specs, packing, grades and FAQs sourced from the current
 * nofal.in product pages (FeMo, FeSiMg, NORMESH). Spec tables only render when
 * values exist; otherwise the page offers "Download datasheet".
 * See /docs/content-todo.md for confirmation status.
 */

export type ProductKey = "femo" | "fesimg" | "normesh";
export type ProductSlug = "ferro-molybdenum" | "ferro-silicon-magnesium" | "inoculants-normesh";

export type SpecTable = {
  /** Column headings after the "Grade" column. */
  columns: string[];
  rows: { grade: string; values: string[] }[];
  note?: string;
  /**
   * Column used for the interactive grade gauge (must contain min–max % values).
   * When omitted or unparsable, the gauge is hidden.
   */
  gaugeColumn?: string;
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
  /** Lump size ranges in millimetres, as discussed for the FeMo datasheet. */
  sizes?: string[];
  /** Typical lead time when published on nofal.in (e.g. FeSiMg 7–10 days). */
  leadTime?: string;
  specs?: SpecTable;
  faqs: Faq[];
  image: {
    hero: string;
    bag: string;
    /** Macro material texture (alloy / inoculant pile) for cards and section backdrops. */
    material: string;
    alt: string;
    materialAlt: string;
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
      "Ferro Molybdenum that adds hardness, strength and corrosion resistance to steel built for extreme conditions.",
    summary:
      "An iron–molybdenum alloy that raises the strength, hardenability and corrosion resistance of steel while keeping it weldable.",
    description: [
      "Ferro Molybdenum is an alloy of iron and molybdenum. It strengthens steel and improves corrosion resistance and weldability, and is widely used where durable, heat-resistant materials are required for demanding conditions and critical applications.",
      "We manufacture Ferro Molybdenum by thermite reduction in Kanpur, crush and size it to your order, and supply steel plants in India and abroad.",
      "As a Ferro Molybdenum manufacturer and supplier, we focus on consistent chemistry, reliable delivery, and precise sizing.",
    ],
    features: [
      {
        title: "Molybdenum addition",
        text: "An iron–molybdenum alloy used to add molybdenum to steel.",
      },
      {
        title: "Grade chemistry",
        text: "Molybdenum content and impurity limits define the grade. Chemistry is checked against the ordered specification.",
      },
      {
        title: "Sized lumps",
        text: "Crushed and screened to the size range needed for furnace or ladle addition.",
      },
    ],
    applications: ["Alloy and heat-resistant steels", "Automotive steel", "Aerospace applications", "Energy and power equipment", "Heavy engineering", "Construction"],
    packing: ["100 kg steel drums", "1 MT jumbo PP bags", "50 kg gunny bags"],
    packingNote: "Sizes can be customised to suit buyer requirements.",
    sizes: ["0–1 mm", "1–10 mm", "10–50 mm", "10–70 mm", "20–100 mm"],
    specs: {
      columns: ["Mo", "Si", "C", "Cu", "S", "P"],
      rows: [
        { grade: "Grade 1", values: ["60–65%", "2% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
        { grade: "Grade 2", values: ["65–70%", "1.5% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
        { grade: "Grade 3", values: ["70–75%", "On request", "On request", "On request", "On request", "On request"] },
      ],
      note: "Specification can be customised as per the ordered grade. Impurity limits for Grade 3 are confirmed on the order.",
      gaugeColumn: "Mo",
    },
    faqs: [
      {
        question: "How does Ferro Molybdenum improve the quality of steel?",
        answer:
          "Ferro Molybdenum enhances steel by adding hardness, toughness and corrosion resistance while preserving weldability. It strengthens steel without compromising flexibility, making it suitable for harsh environments and critical industrial applications.",
      },
      {
        question: "What makes your Ferro Molybdenum stand out?",
        answer:
          "It is manufactured to the ordered grade, with consistent chemistry, reliable delivery, and precise sizing.",
      },
      {
        question: "How do you ensure the quality of your Ferro Molybdenum?",
        answer:
          "We run quality checks at every stage of production so Ferro Molybdenum consistently meets industry standards before any consignment is released.",
      },
      {
        question: "What industries benefit most from Ferro Molybdenum?",
        answer:
          "Steel, automotive, aerospace and energy industries use Ferro Molybdenum where strength, hardness and corrosion resistance are critical in high-performance alloys.",
      },
      {
        question: "Why choose an Indian Ferro Molybdenum manufacturer?",
        answer:
          "Indian manufacturers offer strong cost efficiency, consistent quality assurance and reliable access to high-purity alloys tailored for steel, aerospace, automotive and foundry-grade applications.",
      },
      {
        question: "What certifications should a Ferro Molybdenum manufacturer have?",
        answer:
          "A reliable manufacturer should hold ISO certifications, meet BIS and ASTM standards, and follow rigorous quality checks to ensure global compliance.",
      },
      {
        question: "Why choose NORTECH as your Ferro Molybdenum supplier?",
        answer:
          "We focus on quality, timely delivery, competitive pricing and strong technical support for manufacturers that need bulk ferro alloys.",
      },
      {
        question: "Can the specification be customised?",
        answer:
          "Yes. Grade and size can be adjusted to your requirement. Standard size ranges are 0–1 mm, 1–10 mm, 10–50 mm, 10–70 mm and 20–100 mm. Share your target chemistry in the quote form.",
      },
      {
        question: "How is Ferro Molybdenum packed?",
        answer: "In 100 kg steel drums, 1 MT jumbo PP bags or 50 kg gunny bags. Sizes can be customised to suit buyer requirements.",
      },
      {
        question: "Do you support bulk export of Ferro Molybdenum?",
        answer:
          "Yes. We handle bulk export orders worldwide with consistent product quality, on-time deliveries and packing to the ordered grade. Tell us the destination port in your enquiry.",
      },
    ],
    image: {
      hero: "/images/hero/femo.webp",
      bag: "/images/products/bag-femo-v2.webp",
      material: "/images/products/material-femo.webp",
      alt: "NORTECH Ferro Molybdenum industrial bag with scarlet product band",
      materialAlt: "Close-up of Ferro Molybdenum alloy chunks with metallic iridescence",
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
      "Ferro Silicon Magnesium (FeSiMg) is essential for producing high-grade ductile cast iron. It enhances strength, toughness, machinability and corrosion resistance by promoting a refined nodular graphite structure — suited to automotive components, construction materials and heavy machinery.",
      "Our Nomag grades are made with controlled calcium and rare-earth (TRE) levels for optimal magnesium recovery, with customised grades and sizes available to meet specific foundry needs.",
      "Premium-quality nodulisers from controlled manufacturing keep batch consistency high. Custom grades and sizes support automotive, heavy machinery and construction foundries that need reliable magnesium recovery.",
    ],
    features: [
      {
        title: "Improved ductile iron",
        text: "Enhances nodular graphite formation, improving cast iron’s toughness and machinability significantly.",
      },
      {
        title: "Increased corrosion resistance",
        text: "Provides excellent protection against rust, extending the lifespan of cast components.",
      },
      {
        title: "Customisable alloy composition",
        text: "Grades tailored with precise Ca and TRE levels for optimal magnesium recovery.",
      },
    ],
    applications: ["Automotive castings", "Construction materials", "Agricultural machinery", "Power infrastructure", "Heavy engineering"],
    packing: ["25 kg bags", "50 kg bags", "1 MT jumbo bags"],
    packingNote: "Custom sizes and grades are available upon request.",
    leadTime: "7–10 days",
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
      gaugeColumn: "Mg",
    },
    faqs: [
      {
        question: "How do you ensure the quality of Ferro Silicon Magnesium?",
        answer:
          "Each batch is checked for chemistry against the ordered grade before release. Process monitoring and raw-material control keep Nomag grades consistent for foundry use.",
      },
      {
        question: "What industries typically use your Ferro Silicon Magnesium?",
        answer:
          "Ductile iron foundries — especially automotive, construction, heavy machinery and industrial casting units.",
      },
      {
        question: "Do you supply Ferro Silicon Magnesium internationally?",
        answer:
          "Yes. Share the destination port in your enquiry and we will quote packing and logistics for export.",
      },
      {
        question: "How quickly can you deliver to meet our production timelines?",
        answer: "Allow 7–10 days lead time. We plan production to hit that window without skipping grade checks.",
      },
      {
        question: "What packaging options do you offer?",
        answer: "25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and grades are available on request.",
      },
      {
        question: "Can grades be customised?",
        answer: "Yes. Nomag grades can be tailored for Ca and TRE levels to match the magnesium recovery you need.",
      },
    ],
    image: {
      hero: "/images/hero/fesimg.webp",
      bag: "/images/products/bag-fesimg-v2.webp",
      material: "/images/products/material-fesimg.webp",
      alt: "NORTECH Ferro Silicon Magnesium bag with scarlet product band",
      materialAlt: "Close-up of crushed Ferro Silicon Magnesium granules on a dark background",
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
      "NORMESH inoculants enhance metallurgical performance by refining graphite morphology and minimising white-iron formation. They improve strength, machinability and durability for demanding, precision-driven casting processes.",
      "Developed for consistency across foundry applications, NORMESH is engineered for optimal melt treatment — effective, uniform nucleation even when production conditions fluctuate. Controlled composition promotes homogeneous microstructures, fewer casting defects and better process efficiency.",
      "Formulated for grey cast iron machinability, strength and durability, with customisable grades so the final casting meets the durability and reliability your process needs.",
    ],
    features: [
      {
        title: "Improved graphitisation quality",
        text: "Enhances graphite formation, leading to stronger and more durable cast iron.",
      },
      {
        title: "Reduced white tendency",
        text: "Minimises white-iron formation, ensuring better overall casting quality and consistency.",
      },
      {
        title: "Refined matrix structure",
        text: "Strengthens cast iron by refining the microstructure for superior mechanical properties.",
      },
    ],
    applications: ["Grey iron foundries", "Ductile iron foundries", "Automotive casting units", "Machinery manufacturing", "Heavy engineering"],
    packing: ["25 kg bags", "50 kg bags", "1 MT jumbo bags"],
    packingNote: "Custom sizes and special grades are available upon request.",
    specs: {
      columns: ["Si", "Ba", "Sr", "Zr", "Re", "Ca", "Al", "Fe"],
      rows: [
        { grade: "NORMESH-S", values: ["65–70%", "—", "—", "—", "—", "0.6–1.0%", "1.0% max", "Balance"] },
        { grade: "NORMESH-C", values: ["70–75%", "—", "—", "—", "—", "1.5–2.0%", "1.0% max", "Balance"] },
        { grade: "NORMESH-B", values: ["70–75%", "2–3%", "—", "—", "—", "0.6–1.0% or 1–2%", "1.0% max", "Balance"] },
        { grade: "NORMESH-Sr", values: ["70–75%", "—", "0.6–1.0%", "—", "—", "0.1% max", "1.0% max", "Balance"] },
      ],
      note: "Tailored compositions are available to match your process.",
      gaugeColumn: "Si",
    },
    faqs: [
      {
        question: "How do inoculants improve cast iron?",
        answer:
          "They refine graphite distribution and reduce embrittlement. That improves strength, toughness and machinability in the casting.",
      },
      {
        question: "Why choose NORMESH inoculants for your foundry?",
        answer:
          "NORMESH is made for grey cast iron — less white-iron tendency, finer structure, more consistent quality. Grades can be matched to your process.",
      },
      {
        question: "Can NORMESH be customised to my production requirements?",
        answer: "Yes. Chemistry and grade can be tailored so the melt treatment fits your targets.",
      },
      {
        question: "How do inoculants help reduce defects in castings?",
        answer:
          "Better graphitisation and a finer microstructure cut brittle white iron and uneven graphite — fewer defects, better machinability.",
      },
      {
        question: "What grades of NORMESH are available?",
        answer: "NORMESH-S, NORMESH-C, NORMESH-B and NORMESH-Sr — each with defined Si and companion elements for different cast iron processes.",
      },
      {
        question: "What packaging options are available?",
        answer: "25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and special grades on request.",
      },
    ],
    image: {
      hero: "/images/hero/normesh.webp",
      bag: "/images/products/bag-normesh-v2.webp",
      material: "/images/products/material-normesh.webp",
      alt: "NORTECH NORMESH inoculants bag with scarlet product band",
      materialAlt: "Close-up of dark NORMESH inoculant grains",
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

export function safetyDatasheetHref(product: Product): string {
  return `/contact?product=${product.key}&intent=datasheet&doc=safety#quote`;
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
