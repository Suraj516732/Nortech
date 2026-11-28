import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { productHref, products, type Product } from "@/data/products";

function TileArrow() {
  return (
    <span
      className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 transition-all duration-500 ease-precise group-hover:border-scarlet group-hover:bg-scarlet"
      aria-hidden="true"
    >
      <Icon
        name="arrow-up-right"
        className="size-5 transition-transform duration-500 ease-precise group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </span>
  );
}

function FeatureTile({ product }: { product: Product }) {
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate flex min-h-[520px] flex-col justify-end overflow-hidden rounded-card bg-tint lg:min-h-[680px]"
    >
      <Image
        src="/images/products/packaging-range.jpg"
        alt="NORTECH ferro molybdenum packed in branded steel drum and bags"
        fill
        sizes="(min-width: 1024px) 58vw, 100vw"
        className="-z-20 object-cover object-[50%_40%] transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent" />
      <div className="flex items-end justify-between gap-6 p-7 md:p-10">
        <div className="max-w-[46ch]">
          <p className="eyebrow text-white/80">{product.audience}</p>
          <h3 className="mt-4 text-h3 font-bold text-white">
            {product.name} <span className="font-medium text-white/60">({product.symbol})</span>
          </h3>
          <p className="mt-3 text-white/80">{product.summary}</p>
        </div>
        <TileArrow />
      </div>
    </Link>
  );
}

function SideTile({ product }: { product: Product }) {
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate grid min-h-[320px] grid-cols-[1fr_auto] overflow-hidden rounded-card border border-white/10 bg-white/[0.04] transition-colors duration-500 hover:border-white/25"
    >
      <div className="flex flex-col justify-between p-7 md:p-9">
        <div>
          <p className="eyebrow text-white/80">{product.audience}</p>
          <h3 className="mt-4 text-h4 font-bold text-white md:text-[28px] md:leading-tight">{product.name}</h3>
          <p className="mt-3 max-w-[34ch] text-white/75">{product.summary}</p>
        </div>
        <div className="mt-6">
          <TileArrow />
        </div>
      </div>
      <div className="relative flex w-[38vw] max-w-[220px] items-end justify-center pr-4 sm:w-[200px]">
        <div className="absolute right-0 bottom-0 h-2/3 w-full bg-gradient-to-t from-scarlet/25 to-transparent" aria-hidden="true" />
        <Image
          src={product.image.bag}
          alt={product.image.alt}
          width={370}
          height={537}
          sizes="220px"
          className="relative w-full translate-y-6 drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)] transition-transform duration-700 ease-precise group-hover:translate-y-2 group-hover:scale-[1.04]"
        />
      </div>
    </Link>
  );
}

export function ProductsBento() {
  const [feature, ...foundry] = products;
  return (
    <section aria-labelledby="products-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="products-title"
            tone="dark"
            eyebrow="Products"
            title="Two buyer paths. One manufacturer."
            lead="Ferro molybdenum for steelmakers. Nodularisers and inoculants for foundries. Each with its own grades, sizes and packing."
          />
          <Reveal className="shrink-0 lg:pb-3">
            <TextLink href="/products" tone="light">
              All products
            </TextLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <FeatureTile product={feature} />
          </Reveal>
          <div className="grid gap-5 lg:col-span-5">
            {foundry.map((product, i) => (
              <Reveal key={product.key} index={i + 1}>
                <SideTile product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
