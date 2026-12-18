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
 * First five items match the core NORTECH FAQ set (products, plant, lead time, MOQ, packing).
 */
export const faqs: FaqItem[] = [
  {
    id: "products",
    category: "products",
    question: "What products do you offer for the Steel & Alloys industry?",
    answer:
      "We offer Ferro Molybdenum, Ferro Silicon Magnesium and NORMESH inoculants for steelmakers and foundries.",
    link: { label: "View products", href: "/products" },
  },
  {
    id: "location",
    category: "shipping",
    question: "Where is the production unit situated?",
    answer:
      "The production unit is located in Kanpur, Uttar Pradesh — C-38, Site 1, Panki Industrial Area, Kanpur – 208022.",
    link: { label: "Contact us", href: "/contact" },
  },
  {
    id: "lead-time",
    category: "ordering",
    question: "What is the lead time for delivery?",
    answer:
      "Our team works to deliver every order on time. Delivery is usually 7–10 working days, depending on the location and order quantity.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "moq",
    category: "ordering",
    question: "What is the minimum order quantity?",
    answer: "Minimum order quantity is 100 kg.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "packing",
    category: "shipping",
    question: "What are the packing standards that NORTECH uses?",
    answer:
      "NORTECH offers three packing options — 50 kg gunny bags, 100 kg steel drums and 1 MT jumbo bags. Foundry products are also available in 25 kg bags.",
    link: { label: "See products and packing", href: "/products" },
  },
  {
    id: "manufacturer",
    category: "products",
    question: "Are you a manufacturer or a trader?",
    answer:
      "NORTECH is a ferro molybdenum manufacturer in Kanpur. We also manufacture ferro silicon magnesium and NORMESH inoculants — we make the material in our plant, we do not only trade it.",
    link: { label: "Why buyers choose us", href: "/why-us" },
  },
  {
    id: "quality-checks",
    category: "quality",
    question: "How do you check quality before dispatch?",
    answer:
      "Chemistry, size and packing are verified against your order before a consignment leaves the plant. Packs are labelled with batch, lot, packing date and net weight.",
    link: { label: "See our quality process", href: "/quality" },
  },
  {
    id: "femo-manufacturer-india",
    category: "products",
    question: "Who manufactures ferro molybdenum in Kanpur, India?",
    answer:
      "NORTECH Ferro Alloys Pvt. Ltd. manufactures ferro molybdenum in Kanpur (Panki Industrial Area) since 1990, and also produces ferro silicon magnesium and NORMESH inoculants.",
    link: { label: "Ferro molybdenum product page", href: "/products/ferro-molybdenum" },
  },
  {
    id: "export",
    category: "shipping",
    question: "Do you export ferro alloys outside India?",
    answer:
      "Yes. NORTECH supplies ferro alloys to buyers in India and worldwide. Share the destination port and grade in your enquiry so we can quote packing and lead time.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "iso",
    category: "quality",
    question: "Which ISO certifications does NORTECH hold?",
    answer:
      "NORTECH operates under ISO 9001:2015 (quality), ISO 14001:2015 (environment) and ISO 45001:2018 (occupational health and safety). Certificate copies are available on request.",
    link: { label: "Quality and certifications", href: "/quality" },
  },
];
