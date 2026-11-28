export type ProcessStage = {
  step: string;
  title: string;
  text: string;
  image: string;
  alt: string;
};

/** How ferro molybdenum is made, in four stages. */
export const processStages: ProcessStage[] = [
  {
    step: "01",
    title: "Thermite reduction",
    text: "Molybdenum oxide is reduced in a controlled thermite reaction. The heat of the reaction separates the ferro molybdenum alloy from the slag.",
    image: "/images/process/thermite-reduction.jpg",
    alt: "Molten metal glowing during a high-temperature reaction on the shop floor",
  },
  {
    step: "02",
    title: "Ingot",
    text: "The alloy cools and solidifies as an ingot, which is then cleaned of slag before processing.",
    image: "/images/process/ingot.jpg",
    alt: "Molten metal being poured into a casting mould",
  },
  {
    step: "03",
    title: "Crushing and sizing",
    text: "Ingots are crushed and screened to the size range on your order.",
    image: "/images/process/crushing-sizing.jpg",
    alt: "Foundry worker in protective gear working beside a furnace",
  },
  {
    step: "04",
    title: "Packing and dispatch",
    text: "Material is packed in drums, bags or jumbo bags as ordered, labelled with batch, lot, packing date and net weight, then dispatched.",
    image: "/images/process/packing-dispatch.jpg",
    alt: "NORTECH branded steel drum and product bags ready for dispatch",
  },
];
