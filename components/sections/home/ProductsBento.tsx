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
      className="absolute top-5 right-5 z-10 grid size-11 place-items-center rounded-full border border-white/30 transition-all duration-500 ease-precise group-hover:border-scarlet group-hover:bg-scarlet"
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
  // Last word of the name (Molybdenum) is picked out in scarlet
  const words = product.name.split(" ");
  const accent = words.pop();
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-card bg-tint sm:min-h-[460px] lg:min-h-[700px]"
    >
      <Image
        src="/images/products/packaging-range.jpg"
        alt="NORTECH ferro molybdenum packed in branded steel drum and bags"
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        className="-z-20 object-cover object-[50%_40%] transition-transform duration-[1200ms] ease-precise group-hover:scale-[1.05]"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-charcoal via-charcoal/70 to-transparent" />
      <TileArrow />
      <div className="p-7 md:p-10">
        <div className="max-w-[40ch]">
          <p className="eyebrow text-white/80">{product.audience}</p>
          <h3 className="mt-4 text-h3 font-bold text-white">
            {words.join(" ")} <span className="text-scarlet">{accent}</span>
          </h3>
        </div>
      </div>
    </Link>
  );
}

function SideTile({ product }: { product: Product }) {
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate flex h-full min-h-[300px] flex-col overflow-hidden rounded-card border border-white/10 bg-white/[0.04] transition-colors duration-500 hover:border-white/25 sm:min-h-[280px] sm:grid sm:grid-cols-[1fr_auto] lg:flex lg:min-h-[640px] lg:flex-col"
    >
      <TileArrow />
      <div className="min-w-0 p-6 pr-16 sm:p-7 sm:pr-20 md:p-9 md:pr-20 lg:p-8 lg:pr-20 xl:p-9 xl:pr-20">
        <p className="eyebrow text-white/80">{product.audience}</p>
        <h3 className="mt-4 text-h4 font-bold text-white md:text-[28px] md:leading-tight">{product.name}</h3>
      </div>
      <div className="relative mt-auto flex w-full max-w-none items-end justify-center sm:w-[38vw] sm:max-w-[220px] sm:pr-4 md:w-[200px] lg:mt-auto lg:w-full lg:max-w-none lg:pr-0">
        <div className="absolute right-0 bottom-0 h-2/3 w-full bg-gradient-to-t from-scarlet/25 to-transparent" aria-hidden="true" />
        <Image
          src={product.image.bag}
          alt={product.image.alt}
          width={370}
          height={537}
          sizes="(min-width: 1024px) 240px, 220px"
          className="relative w-full translate-y-6 drop-shadow-[0_24px_30px_rgb(0_0_0/0.55)] transition-transform duration-700 ease-precise group-hover:translate-y-2 group-hover:scale-[1.04] lg:w-[min(62%,240px)]"
        />
      </div>
    </Link>
  );
}

export function ProductsBento() {
  const [feature, ...foundry] = products;
  return (
    <section aria-labelledby="products-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
      {/* Raw coal texture behind the section, kept low so it stays a quiet backdrop behind the heading and tiles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image src="/images/products/coal-texture.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/80 to-charcoal" />
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="products-title"
            tone="dark"
            eyebrow="Products"
            title={
              <>
                Two buyer paths.
                <br />
                <span className="text-scarlet">One manufacturer.</span>
              </>
            }
            lead="Ferro molybdenum for steelmakers. Nodularisers and inoculants for foundries — each with defined grades, sizes and packing."
          />
          <Reveal className="shrink-0 lg:pb-3">
            <TextLink href="/products" tone="light">
              All products
            </TextLink>
          </Reveal>
        </div>

        {/* Three across on desktop: foundry tile, large ferro molybdenum feature in the middle, foundry tile */}
        <div className="mt-14 grid gap-5 lg:mt-20 lg:grid-cols-[1fr_1.45fr_1fr]">
          <Reveal className="order-2 lg:order-1">
            <SideTile product={foundry[0]} />
          </Reveal>
          <Reveal index={1} className="order-1 lg:order-2">
            <FeatureTile product={feature} />
          </Reveal>
          <Reveal index={2} className="order-3">
            <SideTile product={foundry[1]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
