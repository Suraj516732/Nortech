import type { StaticImageData } from "next/image";
import exportImage from "@/public/images/hero/export-ship.webp";
import exportMobileImage from "@/public/images/hero/export-ship-mobile.webp";
import femoImage from "@/public/images/hero/femo.webp";
import fesimgImage from "@/public/images/hero/fesimg.webp";
import normeshImage from "@/public/images/hero/normesh.webp";
import { getProductByKey, productHref, quoteHrefFor, type ProductKey } from "./products";
import { quoteHref } from "./site";

export type HeroSlide = {
  key: ProductKey | "company";
  /** Short label for the product tabs. */
  tab: string;
  eyebrow: string;
  headline: string;
  support: string;
  /** Featured-product card. */
  product: { name: string; audience: string; href: string };
  quoteHref: string;
  image: StaticImageData;
  /** Still used below 768px, when the hero keeps a photo instead of video. */
  mobileImage?: StaticImageData;
  /** object-position: biased right so the molten pour stays the focal point. */
  position: string;
  /** Mobile crop for `mobileImage`. Falls back to `position`. */
  mobilePosition?: string;
  /**
   * Optional muted looping background video (public path).
   * The still `image` is the poster and the reduced-motion fallback.
   */
  video?: string;
};

function productFor(key: ProductKey) {
  const product = getProductByKey(key);
  if (!product) throw new Error(`Unknown product: ${key}`);
  return product;
}

function slide(
  key: ProductKey,
  rest: Omit<HeroSlide, "key" | "product" | "quoteHref">,
): HeroSlide {
  const product = productFor(key);
  return {
    key,
    ...rest,
    product: { name: product.name, audience: product.audience, href: productHref(product) },
    quoteHref: quoteHrefFor(product),
  };
}

export const heroSlides: HeroSlide[] = [
  slide("femo", {
    tab: "Ferro Molybdenum",
    eyebrow: "Ferro molybdenum manufacturer · Kanpur",
    headline: "Boost Your Steel’s Durability & Strength",
    support:
      "NORTECH is a ferro molybdenum manufacturer in Kanpur — top-grade FeMo for hardness, strength and reliability in extreme steel conditions.",
    image: femoImage,
    position: "72% 50%",
    // Temporary AI hero loop; replace with real plant footage when the shoot lands.
    video: "/videos/hero.mp4",
  }),
  {
    key: "company",
    tab: "NORTECH",
    eyebrow: "Ferro alloys exporter · Kanpur",
    headline: "Exporting Ferro Alloys to the World.",
    support:
      "Made in Kanpur and supplied to steelmakers, foundries and engineering buyers in India and overseas.",
    product: { name: "NORTECH", audience: "For steel and foundry buyers", href: "/products" },
    quoteHref,
    image: exportImage,
    mobileImage: exportMobileImage,
    position: "50% 58%",
    mobilePosition: "50% 52%",
    video: "/videos/hero-export.mp4",
  },
  slide("fesimg", {
    tab: "Ferro Silicon Magnesium",
    eyebrow: "Ferro Silicon Magnesium · For foundries",
    headline: "Achieve Superior Toughness in Your Casting",
    support:
      "Ferro silicon magnesium that improves cast iron quality with enhanced durability, strength and stability for industrial use.",
    image: fesimgImage,
    position: "78% 50%",
  }),
  slide("normesh", {
    tab: "NORMESH",
    eyebrow: "Inoculants (NORMESH) · For foundries",
    headline: "Finer graphite structure. Fewer white tendencies.",
    support: "NORMESH inoculants refine the microstructure of cast iron for strength, ductility and machinability.",
    image: normeshImage,
    position: "82% 50%",
  }),
];
