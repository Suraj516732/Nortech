/**
 * Product catalogue. Specs, packing, grades and FAQs sourced from the current
 * nofal.in product pages (FeMo, FeSiMg, NORMESH). Spec tables only render when
 * values exist; otherwise the page offers "Request datasheet".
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
      "Ferro molybdenum that adds hardness, strength and corrosion resistance to steel built for extreme conditions.",
    summary:
      "An iron–molybdenum alloy that raises the strength, hardenability and corrosion resistance of steel while keeping it weldable.",
    description: [
      "Ferro molybdenum is an alloy of iron and molybdenum. It strengthens steel and improves corrosion resistance and weldability, and is widely used where durable, heat-resistant materials are required for demanding conditions and critical applications.",
      "We manufacture ferro molybdenum by thermite reduction in Kanpur, crush and size it to your order, and supply steel plants in India and abroad.",
      "As a ferro molybdenum manufacturer and supplier, we focus on consistent chemistry, strength, corrosion resistance and weldability so the alloy performs reliably across construction, automotive, aerospace and energy steel applications.",
    ],
    features: [
      {
        title: "Hardening agent effectiveness",
        text: "Strengthens steel for enhanced toughness and durability in demanding applications.",
      },
      {
        title: "Superior corrosion resistance",
        text: "Protects steel from rust and chemical damage in harsh environments.",
      },
      {
        title: "High melting temperature",
        text: "Maintains steel integrity under extreme heat for demanding industrial processes.",
      },
    ],
    applications: ["Alloy and heat-resistant steels", "Automotive steel", "Aerospace applications", "Energy and power equipment", "Heavy engineering", "Construction"],
    packing: ["100 kg steel drums", "1 MT jumbo PP bags", "50 kg gunny bags"],
    packingNote: "Sizes can be customised to suit buyer requirements.",
    specs: {
      columns: ["Mo", "Si", "C", "Cu", "S", "P"],
      rows: [
        { grade: "Grade 1", values: ["60–65%", "2% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
        { grade: "Grade 2", values: ["65–70%", "1.5% max", "0.1% max", "0.5% max", "0.05% max", "0.05% max"] },
      ],
      note: "Specification can be customised as per the ordered grade.",
      gaugeColumn: "Mo",
    },
    faqs: [
      {
        question: "How does ferro molybdenum improve the quality of steel?",
        answer:
          "Ferro molybdenum enhances steel by adding hardness, toughness and corrosion resistance while preserving weldability. It strengthens steel without compromising flexibility, making it suitable for harsh environments and critical industrial applications.",
      },
      {
        question: "What makes your ferro molybdenum stand out?",
        answer:
          "It is manufactured with high precision for exceptional consistency, superior hardness and improved corrosion resistance — suited to demanding, high-performance industrial applications.",
      },
      {
        question: "How do you ensure the quality of your ferro molybdenum?",
        answer:
          "We run quality checks at every stage of production so ferro molybdenum consistently meets industry standards before any consignment is released.",
      },
      {
        question: "What industries benefit most from ferro molybdenum?",
        answer:
          "Steel, automotive, aerospace and energy industries use ferro molybdenum where strength, hardness and corrosion resistance are critical in high-performance alloys.",
      },
      {
        question: "Why choose an Indian ferro molybdenum manufacturer?",
        answer:
          "Indian manufacturers offer strong cost efficiency, consistent quality assurance and reliable access to high-purity alloys tailored for steel, aerospace, automotive and foundry-grade applications.",
      },
      {
        question: "What certifications should a ferro molybdenum manufacturer have?",
        answer:
          "A reliable manufacturer should hold ISO certifications, meet BIS and ASTM standards, and follow rigorous quality checks to ensure global compliance.",
      },
      {
        question: "Why choose NORTECH as your ferro molybdenum supplier?",
        answer:
          "We focus on quality, timely delivery, competitive pricing and strong technical support for manufacturers that need bulk ferro alloys.",
      },
      {
        question: "Can the specification be customised?",
        answer: "Yes. Grade and size can be adjusted to your requirement. Share your target chemistry in the quote form.",
      },
      {
        question: "How is ferro molybdenum packed?",
        answer: "In 100 kg steel drums, 1 MT jumbo PP bags or 50 kg gunny bags. Sizes can be customised to suit buyer requirements.",
      },
      {
        question: "Do you support bulk export of ferro molybdenum?",
        answer:
          "Yes. We handle bulk export orders worldwide with consistent product quality, on-time deliveries and packing to the ordered grade. Tell us the destination port in your enquiry.",
      },
    ],
    image: {
      hero: "/images/hero/femo.webp",
      bag: "/images/products/bag-femo-v2.webp",
      material: "/images/products/material-femo.webp",
      alt: "NORTECH ferro molybdenum industrial bag with scarlet product band",
      materialAlt: "Close-up of ferro molybdenum alloy chunks with metallic iridescence",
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
      "Ferro silicon magnesium (FeSiMg) is essential for producing high-grade ductile cast iron. It enhances strength, toughness, machinability and corrosion resistance by promoting a refined nodular graphite structure — suited to automotive components, construction materials and heavy machinery.",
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
        question: "How do you ensure the quality of ferro silicon magnesium?",
        answer:
          "Every batch undergoes chemical composition testing, process monitoring and compliance checks against the ordered grade. Raw-material selection and continuous quality assurance keep the product reliable for demanding foundry applications.",
      },
      {
        question: "What industries typically use your ferro silicon magnesium?",
        answer:
          "Casting units across automotive, construction, heavy machinery and industrial sectors that produce ductile cast iron.",
      },
      {
        question: "Do you supply ferro silicon magnesium internationally?",
        answer:
          "Yes. We supply consistent, high-quality FeSiMg with logistics support for export orders. Tell us the destination port in your enquiry.",
      },
      {
        question: "How quickly can you deliver to meet our production timelines?",
        answer:
          "We plan production for on-time delivery without compromising quality. Please allow a lead time of 7–10 days to keep operations smooth.",
      },
      {
        question: "What packaging options do you offer?",
        answer: "25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and grades are available upon request.",
      },
      {
        question: "Can grades be customised?",
        answer:
          "Yes. Nomag grades can be supplied with tailored Ca and TRE levels for the magnesium recovery your process needs.",
      },
    ],
    image: {
      hero: "/images/hero/fesimg.webp",
      bag: "/images/products/bag-fesimg-v2.webp",
      material: "/images/products/material-fesimg.webp",
      alt: "NORTECH ferro silicon magnesium bag with scarlet product band",
      materialAlt: "Close-up of crushed ferro silicon magnesium granules on a dark background",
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
          "Inoculants refine the structure of cast iron by improving graphite distribution, reducing embrittlement, and enhancing strength, toughness and machinability.",
      },
      {
        question: "Why choose NORMESH inoculants for your foundry?",
        answer:
          "NORMESH is formulated specifically for grey cast iron to reduce white-iron tendencies, refine the structure and improve overall quality and consistency. Customisable grades are available to match your casting process.",
      },
      {
        question: "Can NORMESH be customised to my production requirements?",
        answer:
          "Yes. Different NORMESH grades can be supplied with tailored chemical compositions and specifications so you can match process requirements and product targets.",
      },
      {
        question: "How do inoculants help reduce defects in castings?",
        answer:
          "By promoting effective graphitisation and refining the microstructure, they minimise brittle white iron and improve uniform graphite distribution. That reduces defects, improves mechanical properties and enhances machinability.",
      },
      {
        question: "What grades of NORMESH are available?",
        answer:
          "NORMESH-S, NORMESH-C, NORMESH-B and NORMESH-Sr — each with defined Si, Ba, Sr, Zr, Re, Ca, Al and Fe balance so foundries can select the grade for their cast iron chemistry and process.",
      },
      {
        question: "What packaging options are available?",
        answer: "25 kg bags, 50 kg bags or 1 MT jumbo bags. Custom sizes and special grades are available upon request.",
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
