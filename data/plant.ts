/**
 * About → Our plant grid.
 * Photos in `/public/images/plant/`. Replace with real Kanpur shoot when ready.
 */

export type PlantSlot = {
  id: "furnace" | "lab" | "testing" | "packing";
  label: string;
  /** Short caption — only what we can say without inventing plant details. */
  hint: string;
  image?: string;
  alt?: string;
};

export const plantSlots: PlantSlot[] = [
  {
    id: "furnace",
    label: "Furnace",
    hint: "Melt and heat on the shop floor",
    image: "/images/plant/furnace.webp",
    alt: "Foundry workers in heat-resistant gear at a glowing furnace opening",
  },
  {
    id: "lab",
    label: "Lab",
    hint: "Samples checked before release",
    image: "/images/plant/lab.webp",
    alt: "Lab technician inspecting a ferroalloy sample at a workbench",
  },
  {
    id: "testing",
    label: "Testing",
    hint: "Grade and size verification",
    image: "/images/plant/testing.webp",
    alt: "Worker inspecting alloy lumps on a tray with testing equipment nearby",
  },
  {
    id: "packing",
    label: "Packing",
    hint: "Bags, drums and dispatch",
    image: "/images/plant/packing.webp",
    alt: "Packing bay with bulk bags, drums, weighing and warehouse staff",
  },
];
