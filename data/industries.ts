import type { StaticImageData } from "next/image";
import steelImage from "@/public/images/industries/steel.webp";
import ironImage from "@/public/images/industries/iron.webp";
import foundriesImage from "@/public/images/industries/foundries.webp";
import automotiveImage from "@/public/images/industries/automotive.webp";
import engineeringImage from "@/public/images/industries/engineering.webp";

export type IndustryProduct = { label: string; href: string };

export type Industry = {
  id: "steel" | "iron" | "foundries" | "automotive" | "engineering";
  number: string;
  title: string;
  description: string;
  products: IndustryProduct[];
  /** Static import, so next/image gets the size and a blur placeholder for free. Omit to use the brand fallback. */
  image?: StaticImageData;
  imageAlt: string;
  /** CSS object-position for the panel crop. */
  imagePosition?: string;
  href: string;
};

const femo: IndustryProduct = { label: "Ferro Molybdenum", href: "/products/ferro-molybdenum" };
const fesimg: IndustryProduct = { label: "Ferro Silicon Magnesium", href: "/products/ferro-silicon-magnesium" };
const normesh: IndustryProduct = { label: "NORMESH inoculants", href: "/products/inoculants-normesh" };
const allProducts: IndustryProduct = { label: "View all products", href: "/products" };

export const industries: Industry[] = [
  {
    id: "steel",
    number: "01",
    title: "Stainless steel",
    description:
      "Ferro Molybdenum for alloy and heat-resistant steels that need strength, hardenability and corrosion resistance.",
    products: [femo],
    image: steelImage,
    imageAlt: "Cold-rolled steel coils lined up in a modern plant warehouse",
    imagePosition: "40% 50%",
    href: "/industries#steel",
  },
  {
    id: "iron",
    number: "02",
    title: "Iron",
    description: "Nodularisers and inoculants for ductile and grey iron with consistent graphite structure.",
    products: [fesimg, normesh],
    image: ironImage,
    imageAlt: "Molten iron pouring from a ladle in a dark foundry",
    imagePosition: "45% 50%",
    href: "/industries#iron",
  },
  {
    id: "foundries",
    number: "03",
    title: "Foundries",
    description: "FeSiMg and NORMESH inoculants for reliable nodularity, lower chill and fewer casting defects.",
    products: [fesimg, normesh],
    image: foundriesImage,
    imageAlt: "Foundry worker pouring molten metal from a ladle into a mould",
    imagePosition: "45% 28%",
    href: "/industries#foundries",
  },
  {
    id: "automotive",
    number: "04",
    title: "Automotive",
    description: "Alloys behind cast and steel components that must stay tough, machinable and durable.",
    products: [allProducts],
    image: automotiveImage,
    imageAlt: "Precision helical gears with industrial lubricant",
    imagePosition: "50% 50%",
    href: "/industries#automotive",
  },
  {
    id: "engineering",
    number: "05",
    title: "Engineering",
    description: "Materials for heavy engineering parts built for load, heat and wear.",
    products: [allProducts],
    image: engineeringImage,
    imageAlt: "Heavy engineering hall with large machined steel housings and overhead crane",
    imagePosition: "40% 50%",
    href: "/industries#engineering",
  },
];
