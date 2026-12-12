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

export type LabInstrument = {
  id: string;
  name: string;
  role: string;
  image: string;
  alt: string;
};

/** Studio shots of typical ferroalloy QC instruments — illustrative, not claimed as plant inventory. */
export const labInstruments: LabInstrument[] = [
  {
    id: "oes",
    name: "Optical spectrometer",
    role: "Elemental chemistry of metal samples",
    image: "/images/quality/optical-spectrometer.webp",
    alt: "Benchtop optical emission spectrometer for metal chemistry analysis",
  },
  {
    id: "elemental",
    name: "Elemental analyser",
    role: "Nitrogen, oxygen and related gas analysis",
    image: "/images/quality/elemental-analyser.webp",
    alt: "Elemental analyser with furnace column for gas analysis in the lab",
  },
  {
    id: "benchtop",
    name: "Automated analyser",
    role: "Repeatable multi-sample chemistry checks",
    image: "/images/quality/benchtop-analyser.webp",
    alt: "Benchtop analytical instrument with sample carousel and touchscreen",
  },
  {
    id: "sieve",
    name: "Sieve shaker",
    role: "Particle size distribution",
    image: "/images/quality/sieve-shaker.webp",
    alt: "Laboratory sieve shaker with stacked stainless steel sieves",
  },
  {
    id: "handheld-xrf",
    name: "Handheld XRF",
    role: "On-the-spot alloy verification",
    image: "/images/quality/handheld-xrf.webp",
    alt: "Handheld XRF analyser for rapid alloy chemistry checks",
  },
  {
    id: "automated-xrf",
    name: "Automated XRF",
    role: "High-throughput composition screening",
    image: "/images/quality/automated-xrf.webp",
    alt: "Floor-standing automated XRF system with sample carousel",
  },
];
