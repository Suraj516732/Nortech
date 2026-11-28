import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/data/industries";

/** Scarlet number on a white tag: scarlet text is only AA on light, and the tag keeps it solid (no outline). */
export function NumberTag({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex h-6 items-center rounded-full bg-white px-2.5 text-[13px] leading-none font-semibold tracking-[0.04em] text-scarlet ${className}`}
    >
      {children}
    </span>
  );
}

export function ProductChips({ items, tabIndex }: { items: Industry["products"]; tabIndex?: number }) {
  return (
    <ul className="flex flex-wrap gap-2" aria-label="Products used">
      {items.map((product) => (
        <li key={product.href}>
          <Link
            href={product.href}
            tabIndex={tabIndex}
            className="inline-flex min-h-10 items-center rounded-full border border-white/30 px-4 py-2 text-[14px] leading-tight font-semibold text-white transition-colors duration-300 hover:border-scarlet hover:bg-scarlet focus-visible:border-scarlet focus-visible:bg-scarlet"
          >
            {product.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function LearnMore({ href, title, tabIndex }: { href: string; title: string; tabIndex?: number }) {
  return (
    <Link
      href={href}
      tabIndex={tabIndex}
      aria-label={`Learn more about ${title}`}
      className="group/learn inline-flex min-h-11 items-center gap-2 rounded-control bg-scarlet px-5 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-charcoal focus-visible:bg-white focus-visible:text-charcoal"
    >
      Learn more
      <Icon name="arrow-right" className="size-[18px] transition-transform duration-300 ease-precise group-hover/learn:translate-x-1" strokeWidth={1.8} />
    </Link>
  );
}
