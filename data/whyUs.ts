/**
 * Reasons buyers choose NORTECH. Used on /why-us and a compact home strip.
 * Keep each item to one short sentence — BellRock / Mayborne style.
 */

export type WhyReason = {
  number: string;
  title: string;
  text: string;
};

export const whyReasons: WhyReason[] = [
  {
    number: "01",
    title: "We manufacture",
    text: "Material is made in our Kanpur plant, not bought and resold. You deal with the people who produce it.",
  },
  {
    number: "02",
    title: "Checked to your order",
    text: "Chemistry, size and packing are verified against what you specified before a consignment leaves.",
  },
  {
    number: "03",
    title: "Grades you can specify",
    text: "Defined grades for FeMo, FeSiMg and NORMESH, with composition and packing adjusted when your process needs it.",
  },
  {
    number: "04",
    title: "Direct access",
    text: "Phone, email or WhatsApp to the same team that runs the order — no call-centre layers between you and the plant.",
  },
  {
    number: "05",
    title: "Built for the long term",
    text: "Since 1990 under the S.P. Group. We work for repeat supply, not one-off trades.",
  },
];

export const whyContrast = [
  {
    label: "A trader",
    points: ["Sources from whoever is available", "Limited control over chemistry", "Harder to trace a batch back to the furnace"],
  },
  {
    label: "NORTECH",
    points: ["Owns the manufacturing stages", "Checks each order against the grade you placed", "Batch, lot, date and net weight on every pack"],
  },
] as const;

/** Tall credentials panel on /why-us (layout inspired by supplier “proof” cards — NORTECH copy only). */
export const whyCredentials = {
  lead: "Our Kanpur plant is the hub. Material leaves here for steelmakers and foundries in India and overseas.",
  claims: [
    {
      icon: "steel" as const,
      title: "Ferro molybdenum",
      text: "Manufacturer for steelmakers — grades, sizes and packing to the order.",
    },
    {
      icon: "foundries" as const,
      title: "Foundry alloys",
      text: "FeSiMg nodularisers and NORMESH inoculants, made for ductile iron and grey iron.",
    },
  ],
  stats: [
    { icon: "clock" as const, value: "30+", label: "Years manufacturing" },
    { icon: "globe" as const, value: "50+", label: "Clients served" },
  ],
};
