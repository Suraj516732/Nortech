import type { IconName } from "@/components/ui/Icon";
import type { Product } from "@/data/products";

/** Capitalise audience for glance (“steelmakers” → “Steelmakers”). */
export function capitaliseAudience(audience: string) {
  const raw = audience.replace(/^For\s+/i, "").trim();
  return raw.replace(/\b\w/g, (c) => c.toUpperCase());
}

/** Brand-red line icon for a key-feature card. */
export function featureIcon(title: string, path: Product["path"]): IconName {
  const t = title.toLowerCase();
  if (t.includes("harden") || t.includes("strength") || t.includes("steel") || t.includes("molybdenum")) return "steel";
  if (t.includes("corrosion") || t.includes("life") || t.includes("rust")) return "shield";
  if (t.includes("melting") || t.includes("temperature") || t.includes("heat") || t.includes("chem")) return "chemistry";
  if (t.includes("size") || t.includes("lump")) return "engineering";
  if (t.includes("ductile") || t.includes("graphite") || t.includes("graphit") || t.includes("white")) return "foundries";
  if (t.includes("custom") || t.includes("compos")) return "chemistry";
  if (t.includes("matrix") || t.includes("refined")) return "engineering";
  return path === "steel" ? "steel" : "foundries";
}
