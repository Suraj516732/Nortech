export type Client = {
  name: string;
  logo: string;
  /** Intrinsic size of the cropped, transparent logo file. */
  width: number;
  height: number;
  /** Rendered height in px inside the 160 × 56 box, tuned so every logo has the same visual weight. */
  displayHeight: number;
};

/**
 * Logos on the "Serving clients with excellence" strip. The files are cropped tight and have transparent
 * backgrounds (Frontier's navy panel and Bajaj's white square were removed), so the strip can render them all
 * in one monochrome treatment.
 */
export const clients: Client[] = [
  { name: "Frontier Alloy Steels", logo: "/images/clients/frontier-alloy-steels-clean.webp", width: 146, height: 43, displayHeight: 44 },
  { name: "Thermit", logo: "/images/clients/thermit-clean.webp", width: 159, height: 119, displayHeight: 56 },
  { name: "PTC Industries", logo: "/images/clients/ptc-industries-clean.webp", width: 299, height: 80, displayHeight: 46 },
  { name: "Bajaj Mukand", logo: "/images/clients/bajaj-mukand-clean.webp", width: 96, height: 118, displayHeight: 56 },
  { name: "JSL Jindal Stainless", logo: "/images/clients/jsl-jindal-stainless.webp", width: 178, height: 37, displayHeight: 36 },
  { name: "Larsen & Toubro", logo: "/images/clients/larsen-toubro.webp", width: 202, height: 38, displayHeight: 36 },
  { name: "JMPI", logo: "/images/clients/jmpi.webp", width: 140, height: 76, displayHeight: 46 },
  { name: "Arora Iron & Steel", logo: "/images/clients/arora-iron-steel.webp", width: 119, height: 82, displayHeight: 48 },
  { name: "MTC Group", logo: "/images/clients/mtc-group.webp", width: 125, height: 93, displayHeight: 46 },
  { name: "Viraj", logo: "/images/clients/viraj.webp", width: 124, height: 68, displayHeight: 40 },
];
