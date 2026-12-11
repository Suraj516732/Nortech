import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

function packingVisual(item: string): { icon: IconName; weight: string; label: string } {
  const lower = item.toLowerCase();
  const weightMatch = item.match(/(\d+\s*kg|1\s*MT)/i);
  const weight = weightMatch ? weightMatch[1]!.replace(/\s+/g, " ") : item;
  if (lower.includes("drum")) return { icon: "drum", weight, label: "Steel drums" };
  if (lower.includes("jumbo")) return { icon: "jumbo-bag", weight, label: "Jumbo bags" };
  if (lower.includes("gunny")) return { icon: "gunny-bag", weight, label: "Gunny bags" };
  return { icon: "package", weight, label: "Bags" };
}

function applicationIcon(item: string, path: Product["path"]): IconName {
  const t = item.toLowerCase();
  if (t.includes("automotive")) return "automotive";
  if (t.includes("steel") || t.includes("alloy") || t.includes("heat")) return "steel";
  if (t.includes("aerospace")) return "globe";
  if (t.includes("energy") || t.includes("power") || t.includes("engineering")) return "engineering";
  if (t.includes("iron") || t.includes("heavy")) return "iron";
  if (t.includes("foundry") || t.includes("ductile") || t.includes("grey") || t.includes("construction")) return "foundries";
  if (t.includes("agricultur") || t.includes("machinery")) return "engineering";
  return path === "steel" ? "steel" : "foundries";
}

type ProductPackAppsProps = {
  product: Product;
};

/** Packing tiles + applications icon grid for the product detail page. */
export function ProductPackApps({ product }: ProductPackAppsProps) {
  const packing = product.packing ?? [];

  return (
    <section
      aria-label="Packing and applications"
      className="on-light section-y bg-tint max-md:[padding-block:48px]"
    >
      <div className="container-x grid gap-10 max-md:gap-10 lg:grid-cols-2 lg:gap-14">
        {packing.length ? (
          <Reveal>
            <div>
              <h2 className="font-display text-h3 font-bold">Packing</h2>
              {product.packingNote ? (
                <p className="mt-2 text-[15px] text-charcoal/70 max-md:text-[14px]">{product.packingNote}</p>
              ) : null}
              <ul className="mt-6 grid grid-cols-3 gap-2 max-md:gap-2 md:gap-3">
                {packing.map((item) => {
                  const visual = packingVisual(item);
                  return (
                    <li
                      key={item}
                      className="flex flex-col items-start rounded-[14px] border border-charcoal/8 bg-white p-5 shadow-[0_12px_28px_-22px_rgb(20_20_20/0.35)] max-md:items-center max-md:p-3 max-md:text-center md:items-start"
                    >
                      <span className="grid size-12 place-items-center rounded-[12px] bg-charcoal text-white max-md:size-9 max-md:rounded-[10px]">
                        <Icon name={visual.icon} className="size-6 max-md:size-4" strokeWidth={1.5} />
                      </span>
                      <p className="mt-4 font-display text-[28px] leading-none font-bold tracking-[-0.02em] text-charcoal max-md:mt-2.5 max-md:!text-[18px] sm:text-[32px]">
                        {visual.weight}
                      </p>
                      <p className="mt-2 text-[13px] font-medium text-charcoal/60 max-md:mt-1 max-md:text-[11px] max-md:leading-tight">
                        {visual.label}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ) : null}

        <Reveal index={1}>
          <div>
            <h2 className="font-display text-h3 font-bold">Applications</h2>
            <p className="mt-2 text-[15px] text-charcoal/70 max-md:text-[14px]">Where this product is typically specified.</p>
            {/* Mobile: single list with thin dividers */}
            <ul className="mt-6 divide-y divide-charcoal/10 border-y border-charcoal/10 md:hidden">
              {product.applications.map((item) => (
                <li key={item} className="flex items-center gap-3 py-3.5">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-scarlet/[0.08] text-scarlet">
                    <Icon name={applicationIcon(item, product.path)} className="size-4" strokeWidth={1.5} />
                  </span>
                  <span className="text-[14px] leading-snug font-semibold text-charcoal">{item}</span>
                </li>
              ))}
            </ul>
            {/* Tablet / desktop: 2×2-style cards */}
            <ul className="mt-6 hidden grid-cols-2 gap-3 md:grid">
              {product.applications.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[14px] border border-charcoal/8 bg-white p-4 shadow-[0_12px_28px_-22px_rgb(20_20_20/0.35)]"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-scarlet/[0.08] text-scarlet">
                    <Icon name={applicationIcon(item, product.path)} className="size-5" strokeWidth={1.5} />
                  </span>
                  <span className="pt-1.5 text-[14px] leading-snug font-semibold text-charcoal">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
