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
  { name: "Frontier Alloy Steels", logo: "/images/clients/frontier-alloy-steels-clean.webp", width: 150, height: 47, displayHeight: 44 },
  { name: "Thermit", logo: "/images/clients/thermit-clean.webp", width: 164, height: 120, displayHeight: 56 },
  { name: "PTC Industries", logo: "/images/clients/ptc-industries-clean.webp", width: 303, height: 84, displayHeight: 46 },
  { name: "Bajaj Mukand", logo: "/images/clients/bajaj-mukand-clean.webp", width: 113, height: 125, displayHeight: 56 },
  { name: "JSL Jindal Stainless", logo: "/images/clients/jsl-jindal-stainless.webp", width: 184, height: 44, displayHeight: 36 },
  { name: "Larsen & Toubro", logo: "/images/clients/larsen-toubro.webp", width: 209, height: 44, displayHeight: 36 },
  { name: "JMPI", logo: "/images/clients/jmpi.webp", width: 146, height: 83, displayHeight: 46 },
  { name: "Arora Iron & Steel", logo: "/images/clients/arora-iron-steel.webp", width: 125, height: 88, displayHeight: 48 },
  { name: "MTC Group", logo: "/images/clients/mtc-group.webp", width: 131, height: 99, displayHeight: 46 },
  { name: "Viraj", logo: "/images/clients/viraj.webp", width: 131, height: 74, displayHeight: 40 },
];
