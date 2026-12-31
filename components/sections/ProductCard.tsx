import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { datasheetHref, productHref, type Product } from "@/data/products";

/** Product card with real packaging visual, for listings and related products. */
export function ProductCard({ product, tone = "light" }: { product: Product; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-card border transition-colors duration-500 ${
        dark ? "border-white/10 bg-white/[0.04] text-white hover:border-white/25" : "border-charcoal/10 bg-white hover:border-charcoal/30"
      }`}
    >
      <div className="on-dark relative isolate flex h-80 flex-col overflow-hidden bg-charcoal sm:h-[22rem]">
        <div className="relative min-h-0 flex-1 overflow-hidden">
          <Image
            src={product.image.material}
            alt=""
            fill
            sizes="(min-width: 768px) 33vw, 90vw"
            className="object-cover object-center transition-transform duration-700 ease-precise group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-transparent" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-scarlet/20 to-transparent" aria-hidden="true" />
          <div className="relative z-10 flex h-full items-end justify-center px-4 pb-3 pt-10">
            <Image
              src={product.image.bag}
              alt={product.image.alt}
              width={370}
              height={537}
              sizes="(min-width: 768px) 280px, 70vw"
              className="h-[88%] w-auto max-w-[75%] object-contain object-bottom drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)] transition-transform duration-700 ease-precise group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-7">
        <p className={`eyebrow ${dark ? "text-white/75" : "text-charcoal/75"}`}>{product.audience}</p>
        <h3 className="mt-4 font-display text-h4 font-bold">
          <Link href={productHref(product)} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className={`mt-3 ${dark ? "text-white/75" : "text-charcoal/75"}`}>{product.summary}</p>
        {product.specs ? (
          <p className={`mt-3 text-[13px] leading-snug ${dark ? "text-white/55" : "text-charcoal/55"}`}>
            Grades: {product.specs.rows.map((row) => row.grade).join(" · ")}
          </p>
        ) : null}
        <div className="flex-1" />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 font-semibold" aria-hidden="true">
            View product
            <Icon name="arrow-right" className={`size-[18px] transition-transform duration-300 group-hover:translate-x-1 ${dark ? "" : "text-scarlet"}`} />
          </span>
          <Link
            href={datasheetHref(product)}
            className={`relative z-10 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4 ${
              dark ? "text-white/80 decoration-white/40 hover:text-white" : "text-charcoal/75 decoration-scarlet hover:text-charcoal"
            }`}
          >
            <Icon name="download" className="size-4" />
            Download datasheet
          </Link>
        </div>
      </div>
    </article>
  );
}
