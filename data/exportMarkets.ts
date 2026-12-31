/**
 * Map artwork: CC BY 4.0, from @svg-maps/world (viewBox 0 0 1010 666).
 * Positions below are in the same viewBox units.
 */
export const MAP_W = 1010;
export const MAP_H = 666;

/** Primary hub — export arcs still fly from Kanpur. */
export const HUB = { x: 708, y: 392 }; // Kanpur, India

/** Corporate and branch office cities — listed under the map (pins stay Kanpur-only to keep India readable). */
export const PLANT_CITIES = ["Kanpur", "Delhi", "Ahmedabad", "Agra"] as const;

export type MarketLabelSide = "above" | "below" | "left" | "right";

/**
 * Export destination pins (viewBox coords).
 * `label` keeps neighbouring country names from sitting on top of each other.
 */
export const EXPORT_MARKETS: { name: string; x: number; y: number; label: MarketLabelSide }[] = [
  { name: "Germany", x: 505, y: 296, label: "above" },
  { name: "United States", x: 144, y: 306, label: "above" },
  { name: "Mexico", x: 187, y: 394, label: "right" },
  { name: "Peru", x: 264, y: 489, label: "right" },
  { name: "South Africa", x: 550, y: 562, label: "below" },
  { name: "UAE", x: 627, y: 394, label: "below" },
  { name: "Saudi Arabia", x: 602, y: 392, label: "left" },
  { name: "Turkey", x: 574, y: 345, label: "above" },
  { name: "China", x: 767, y: 348, label: "above" },
  { name: "Vietnam", x: 775, y: 415, label: "right" },
  { name: "Japan", x: 854, y: 357, label: "above" },
  { name: "Indonesia", x: 810, y: 470, label: "below" },
];
