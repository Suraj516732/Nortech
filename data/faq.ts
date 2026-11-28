import type { Faq } from "./products";
import { quoteHref, site } from "./site";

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

/** Home page FAQ. Answers use only facts from the brief and the current public site. */
export const faqs: FaqItem[] = [
  {
    id: "products",
    category: "products",
    question: "What products do you manufacture?",
    answer:
      "Ferro molybdenum (FeMo) for steelmakers, and ferro silicon magnesium (FeSiMg) and NORMESH inoculants for foundries.",
    link: { label: "View products", href: "/products" },
  },
  {
    id: "moq",
    category: "ordering",
    question: "What is the minimum order quantity?",
    answer: "The minimum order quantity is 100 kg.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "location",
    category: "shipping",
    question: "Where are you located?",
    answer:
      "Our head office and production are in Kanpur, Uttar Pradesh: C-38, Site 1, Panki Industrial Area, Kanpur – 208022.",
    link: { label: "View on map", href: site.contact.address.mapHref },
  },
  {
    id: "lead-time",
    category: "ordering",
    question: "What is the usual delivery lead time?",
    answer: "Usually 7–10 working days, depending on the delivery location and order quantity.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "packing",
    category: "shipping",
    question: "How do you pack orders?",
    answer:
      "Ferro molybdenum ships in 50 kg gunny bags, 100 kg steel drums or 1 MT jumbo bags. Foundry products ship in 25 kg bags, 50 kg bags or 1 MT jumbo bags.",
    link: { label: "See products and packing", href: "/products" },
  },
  {
    id: "iso",
    category: "quality",
    question: "Are you ISO certified?",
    answer: "Yes. NORTECH holds ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certifications.",
    link: { label: "See our quality system", href: "/quality" },
  },
  {
    id: "export",
    category: "shipping",
    question: "Do you export?",
    answer: "Yes. We supply customers in India and worldwide. Mention your destination country and port when you ask for a quote.",
    link: { label: "Request a quote", href: quoteHref },
  },
  {
    id: "quote",
    category: "ordering",
    question: "How do I get a quote?",
    answer:
      "Use the quote form with your product, grade and quantity, call +91 96211 70133 or email contact@nofal.in. We are open Monday to Saturday, 10 am to 7 pm.",
    link: { label: "Open the quote form", href: quoteHref },
  },
];
