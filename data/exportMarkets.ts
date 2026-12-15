/**
 * Map artwork: CC BY 4.0, from @svg-maps/world (viewBox 0 0 1010 666).
 * Positions below are in the same viewBox units.
 */
export const MAP_W = 1010;
export const MAP_H = 666;

/** Primary hub — export arcs still fly from Kanpur. */
export const HUB = { x: 708, y: 392 }; // Kanpur, India

/** NORTECH manufacturing units — listed under the map (pins stay Kanpur-only to keep India readable). */
export const PLANT_CITIES = ["Kanpur", "Delhi", "Mumbai", "Ahmedabad", "Agra"] as const;

/**
 * Export destination pins (viewBox coords).
 */
export const EXPORT_MARKETS: { name: string; x: number; y: number }[] = [
  { name: "Germany", x: 505, y: 296 },
  { name: "United States", x: 144, y: 306 },
  { name: "Brazil", x: 323, y: 505 },
  { name: "South Africa", x: 550, y: 562 },
  { name: "UAE", x: 627, y: 394 },
  { name: "Saudi Arabia", x: 602, y: 392 },
  { name: "Turkey", x: 574, y: 345 },
  { name: "Vietnam", x: 775, y: 415 },
  { name: "Japan", x: 854, y: 357 },
  { name: "Indonesia", x: 810, y: 470 },
];
