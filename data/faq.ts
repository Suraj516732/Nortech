import type { Faq } from "./products";
import { quoteHref } from "./site";

export type FaqCategory = "ordering" | "products" | "quality" | "shipping";

export const faqCategories: { id: FaqCategory; label: string }[] = [
  { id: "ordering", label: "Ordering" },
  { id: "products", label: "Products" },
  { id: "quality", label: "Quality" },
  { id: "shipping", label: "Shipping" },
];

export type FaqItem = Faq & {
  id: string;
  category: FaqCategory;
  /** Optional follow-up link shown under the answer. Links only, never new facts. */
  link?: { label: string; href: string };
};

/**
 * Home page FAQ.
 * Answers lead with a direct 1–2 sentence reply (AEO), then optional detail.
 * Keep FAQPage schema text identical to the visible copy.
 */
export const faqs: FaqItem[] = [
  {
    id: "products",
    category: "products",
    question: "What products do you offer for the Steel & Alloys industry?",
    answer:
      "Ferro Molybdenum, Ferro Silicon Magnesium and NORMESH inoculants. FeMo serves steelmakers; FeSiMg and NORMESH serve foundries.",
    link: { label: "View products", href: "/products" },
  },
  {
    id: "location",
    category: "shipping",
    question: "Where is the production unit situated?",
    answer:
      "In Kanpur, Uttar Pradesh — C-38, Site 1, Panki Industrial Area, Kanpur – 208022. That is NORTECH’s head office and manufacturing address.",
    link: { label: "Contact us", href: "/contact" },
  },
  {
    id: "lead-time",
    category: "ordering",
    question: "What is the lead time for delivery?",
    answer:
      "Usually 7–10 working days. Exact timing depends on destination, grade and order quantity — confirm on your quote.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "moq",
    category: "ordering",
    question: "What is the minimum order quantity?",
    answer: "100 kg. Larger lots and export packing are available on request.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "packing",
    category: "shipping",
    question: "What are the packing standards that NORTECH uses?",
    answer:
      "50 kg gunny bags, 100 kg steel drums and 1 MT jumbo bags. Foundry products are also available in 25 kg bags.",
    link: { label: "See products and packing", href: "/products" },
  },
  {
    id: "manufacturer",
    category: "products",
    question: "Are you a manufacturer or a trader?",
    answer:
      "A manufacturer. NORTECH makes ferro molybdenum, ferro silicon magnesium and NORMESH inoculants in Kanpur — we do not only trade material.",
    link: { label: "Why buyers choose us", href: "/why-us" },
  },
  {
    id: "quality-checks",
    category: "quality",
    question: "How do you check quality before dispatch?",
    answer:
      "Chemistry, size and packing are checked against your order before dispatch. Packs are labelled with batch, lot, packing date and net weight.",
    link: { label: "See our quality process", href: "/quality" },
  },
  {
    id: "femo-manufacturer-india",
    category: "products",
    question: "Who manufactures ferro molybdenum in Kanpur, India?",
    answer:
      "NORTECH Ferro Alloys Pvt. Ltd., at Panki Industrial Area, Kanpur, since 1990. We also produce FeSiMg and NORMESH inoculants.",
    link: { label: "Ferro molybdenum product page", href: "/products/ferro-molybdenum" },
  },
  {
    id: "export",
    category: "shipping",
    question: "Do you export ferro alloys outside India?",
    answer:
      "Yes — to buyers in India and worldwide. Share destination port and grade in your enquiry for packing and lead time.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "iso",
    category: "quality",
    question: "Which ISO certifications does NORTECH hold?",
    answer:
      "ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018. Certificate copies are available on request with your enquiry.",
    link: { label: "Quality and certifications", href: "/quality" },
  },
];
