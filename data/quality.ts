export type QualityCheck = {
  icon: "chemistry" | "size" | "package";
  title: string;
  text: string;
};

export const qualityChecks: QualityCheck[] = [
  {
    icon: "chemistry",
    title: "Chemistry verified against ordered grade",
    text: "Each batch is checked against the grade on your order before it is released.",
  },
  {
    icon: "size",
    title: "Size distribution checked",
    text: "Delivered sizes are checked against the size range you ordered.",
  },
  {
    icon: "package",
    title: "Packing inspection before dispatch",
    text: "Packs are inspected and labelled with batch, lot, packing date and net weight before the consignment leaves site.",
  },
];
