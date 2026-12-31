/**
 * Company facts, contact details and navigation.
 * Every fact here is sourced from the brand guidelines (v2.0) or the current public site (nofal.in).
 * Open questions live in /docs/content-todo.md, never on the page.
 */

/** Plant output — confirmed with NORTECH (monthly band; annual matches ~12×). */
export const capacity = {
  monthly: { display: "200–300", unit: "MT", label: "Per month" },
  annual: { display: "2,500–3,500", unit: "MT", label: "Per annum" },
} as const;

/**
 * Public canonical origin for SEO / AEO / GEO (sitemap, schema, OG, llms.txt).
 * Always nofal.in — even when the deploy host is *.vercel.app (previews are noindexed).
 */
export const CANONICAL_ORIGIN = "https://nofal.in" as const;

export const site = {
  name: "NORTECH",
  legalName: "NORTECH Ferro Alloys Pvt. Ltd.",
  url: CANONICAL_ORIGIN,
  tagline: "We Manufacture, Not Just Supply.",
  description:
    "NORTECH is a Ferro Molybdenum manufacturer in Kanpur, India — also producing Ferro Silicon Magnesium and NORMESH inoculants for steelmakers and foundries. Since 1990.",
  foundedYear: 1990,
  parentGroup: "S.P. Group",
  summary:
    "NORTECH Ferro Alloys Pvt. Ltd. was founded in 1990 under the S.P. Group. From our head office in Kanpur we are a Ferro Molybdenum manufacturer supplying noble ferro alloys for the steel, iron, automotive and engineering industries, in India and worldwide.",
  mission:
    "Reliable ferroalloys that improve industrial performance, backed by long-term partnerships.",
  vision:
    "To be a globally recognised leader in ferroalloys.",
  contact: {
    phone: "+91 96211 70133",
    phoneHref: "tel:+919621170133",
    whatsappHref: "https://wa.me/919621170133",
    email: "contact@nofal.in",
    emailHref: "mailto:contact@nofal.in",
    address: {
      label: "Head office",
      lines: ["C-38, Site 1, Panki Industrial Area", "Kanpur, India – 208022"],
      street: "C-38, Site 1, Panki Industrial Area",
      locality: "Kanpur",
      region: "Uttar Pradesh",
      postalCode: "208022",
      country: "IN",
      mapHref:
        "https://www.google.com/maps/search/?api=1&query=C-38%2C+Site+1%2C+Panki+Industrial+Area%2C+Kanpur+208022",
      /** iframe src for contact Head office card embed. No API key — place query embed. */
      mapEmbedSrc:
        "https://maps.google.com/maps?q=C-38%2C+Site+1%2C+Panki+Industrial+Area%2C+Kanpur+208022&z=15&output=embed",
    },
    /** From the current nofal.in contact page (listed there as Regional Office). */
    regionalOffice: {
      label: "Regional office",
      lines: ["214, Antriksh Bhawan, 22 Kasturba Gandhi Marg", "New Delhi, India – 110001"],
      street: "214, Antriksh Bhawan, 22 Kasturba Gandhi Marg",
      locality: "New Delhi",
      region: "Delhi",
      postalCode: "110001",
      country: "IN",
      mapHref:
        "https://www.google.com/maps/search/?api=1&query=214%2C+Antriksh+Bhawan%2C+22+Kasturba+Gandhi+Marg%2C+New+Delhi+110001",
      mapEmbedSrc:
        "https://maps.google.com/maps?q=214%2C+Antriksh+Bhawan%2C+22+Kasturba+Gandhi+Marg%2C+New+Delhi+110001&z=15&output=embed",
    },
    hours: [
      { days: "Monday – Saturday", time: "10 am – 7 pm" },
      { days: "Sunday", time: "Closed" },
    ],
    hoursSchema: "Mo-Sa 10:00-19:00",
  },
  social: {
    linkedin: "https://www.linkedin.com/company/nortech-group/",
    /** Confirm handles with marketing before launch (placeholders for UI). */
    instagram: "https://www.instagram.com/nortechferroalloys/",
    youtube: "https://www.youtube.com/@nortechferroalloys",
    twitter: "https://x.com/nortechalloys",
    facebook: "https://www.facebook.com/nortechferroalloys",
  },
  moq: { value: 100, unit: "kg", label: "100 kg" },
  leadTime: "7–10 working days",
  capacity,
} as const;

/** Footer / top-bar social row. Icons live in `Icon`. Only LinkedIn for now — add others when ready. */
export const socialLinks = [
  { label: "LinkedIn", icon: "linkedin" as const, href: site.social.linkedin },
] as const;

export type NavItem = {
  label: string;
  href: string;
  /** Renders the products mega-menu instead of a plain link. */
  mega?: boolean;
};

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Products", href: "/products", mega: true },
  { label: "Quality", href: "/quality" },
  { label: "Industries", href: "/industries" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const quoteHref = "/quote#quote";

export type Stat =
  | { type?: "counter"; value: number; suffix: string; label: string }
  | { type: "text"; value: string; unit?: string; label: string };

/** Home / About / Quality numbers strip — production capacity is the buyer-facing proof. */
export const stats: Stat[] = [
  {
    type: "text",
    value: capacity.monthly.display,
    unit: capacity.monthly.unit,
    label: "Production capacity / month",
  },
  {
    type: "text",
    value: capacity.annual.display,
    unit: capacity.annual.unit,
    label: "Production capacity / year",
  },
];

export type Leader = {
  name: string;
  role: string;
  photo?: string;
  linkedin?: string;
  /** Personal email and phone — add only when supplied. */
  email?: string;
  phone?: string;
};

/**
 * Shown as a "Talk to our team" block only when every leader has a photo in /public/team.
 * Add `photo: "/team/<file>.jpg"` once approved portraits exist.
 */
export const leadership: Leader[] = [
  {
    name: "Rajendra Gupta",
    role: "Managing Director",
    photo: "/team/rajendra-gupta-v2.webp",
    // Personal profile not found publicly — falls back to company page until a profile URL is supplied.
    linkedin: "https://www.linkedin.com/company/nortech-group/",
  },
  {
    name: "Manish Gupta",
    role: "Director",
    photo: "/team/manish-gupta-v2.webp",
    linkedin: "https://www.linkedin.com/in/manish-gupta-b3a6b2300",
  },
  {
    name: "Puneet Gupta",
    role: "Director",
    photo: "/team/puneet-gupta-v2.webp",
    linkedin: "https://www.linkedin.com/in/puneet-gupta-9b381830a",
  },
  {
    name: "Radhika Gupta",
    role: "Business Development Consultant",
    photo: "/team/radhika-gupta-v2.webp",
    linkedin: "https://www.linkedin.com/in/radhikagupta31",
  },
];

export const footerLinks = {
  company: [
    { label: "About", href: "/about" },
    { label: "Quality", href: "/quality" },
    { label: "Industries", href: "/industries" },
    { label: "Blog", href: "/blog" },
  ],
  legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Refund & cancellation", href: "/refund-cancellation" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
};
