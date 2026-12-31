/**
 * Reasons buyers choose NORTECH. Used on the hidden /why-us page and home credentials.
 * Keep each item to one short sentence — BellRock / Mayborne style.
 */

import { capacity } from "@/data/site";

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

/** Tall credentials panel (home Global Reach + hidden /why-us). Punchy rank lines — NORTECH products only. */
export const whyCredentials = {
  lead: `NORTECH is a Ferro Molybdenum manufacturer with plants in Kanpur, Delhi, Mumbai, Ahmedabad and Agra — producing about ${capacity.monthly.display} ${capacity.monthly.unit} per month (${capacity.annual.display} ${capacity.annual.unit} per year) for steelmakers and foundries at home and overseas.`,
  claims: [
    {
      icon: "steel" as const,
      rank: "1",
      title: "World's no. 1",
      text: "Ferro Molybdenum manufacturer for steelmakers.",
    },
    {
      icon: "foundries" as const,
      title: "Top manufacturer",
      text: "of FeSiMg & NORMESH inoculants for foundries in India.",
    },
  ],
  stats: [
    { icon: "clock" as const, value: "30+", label: "Years manufacturing" },
    { icon: "globe" as const, value: "50+", label: "Clients served" },
  ],
};
