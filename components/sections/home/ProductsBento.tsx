import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { TextLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { productHref, products, type Product } from "@/data/products";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

function TileArrow() {
  return (
    <span
      className="absolute top-2.5 right-2.5 z-20 grid size-6 place-items-center rounded-full border border-white/30 bg-charcoal/40 backdrop-blur-sm transition-all duration-500 ease-precise group-hover:border-scarlet group-hover:bg-scarlet sm:top-5 sm:right-5 sm:size-10"
      aria-hidden="true"
    >
      <Icon
        name="arrow-up-right"
        className="size-3 transition-transform duration-500 ease-precise group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:size-[18px]"
      />
    </span>
  );
}

function FeatureTile({ product }: { product: Product }) {
  const words = product.name.split(" ");
  const accent = words.pop();
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate flex h-full min-h-[280px] flex-col justify-end overflow-hidden rounded-card border border-white/10 bg-charcoal sm:min-h-[400px] lg:min-h-[700px]"
    >
      <Image
        src={product.image.material}
        alt={product.image.materialAlt}
        fill
        sizes="(min-width: 1024px) 45vw, 100vw"
        quality={65}
        priority
        placeholder="blur"
        blurDataURL={DARK_IMAGE_BLUR}
        className="object-cover object-center transition-transform duration-700 ease-precise group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/55 to-charcoal/15"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-scarlet transition-transform duration-500 ease-precise group-hover:scale-x-100" />
      <TileArrow />
      <div className="relative z-10 p-5 sm:p-7 md:p-8">
        <p className="eyebrow text-white/80">{product.audience}</p>
        <h3 className="mt-2.5 text-[22px] leading-tight font-bold text-white sm:mt-3 sm:text-h3">
          {words.join(" ")} <span className="text-scarlet">{accent}</span>
        </h3>
      </div>
    </Link>
  );
}

function SideTile({ product }: { product: Product }) {
  return (
    <Link
      href={productHref(product)}
      className="group relative isolate flex h-full min-h-[200px] flex-col justify-end overflow-hidden rounded-card border border-white/10 bg-charcoal transition-colors duration-500 hover:border-white/25 sm:min-h-[280px] lg:min-h-[700px]"
    >
      <Image
        src={product.image.material}
        alt={product.image.materialAlt}
        fill
        sizes="(min-width: 1024px) 22vw, 100vw"
        quality={65}
        priority
        placeholder="blur"
        blurDataURL={DARK_IMAGE_BLUR}
        className="object-cover object-center transition-transform duration-700 ease-precise group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-scarlet transition-transform duration-500 ease-precise group-hover:scale-x-100" />
      <TileArrow />
      <div className="relative z-10 p-5 sm:p-7 lg:p-8 xl:p-9">
        <p className="eyebrow text-white/80">{product.audience}</p>
        <h3 className="mt-2 text-[18px] leading-snug font-bold text-white sm:mt-3 sm:text-h4 md:text-[28px] md:leading-tight">
          {product.name}
        </h3>
      </div>
    </Link>
  );
}

export function ProductsBento() {
  const [feature, ...foundry] = products;
  return (
    <section aria-labelledby="products-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src="/images/products/coal-texture.webp"
          alt=""
          fill
          sizes="100vw"
          quality={65}
          loading="eager"
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/80 to-charcoal" />
      </div>
      <div className="container-x">
        <div className="flex flex-col gap-5 sm:gap-8 lg:flex-row lg:items-end lg:justify-between">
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
            lead="Ferro molybdenum manufacturer for steelmakers. Nodularisers and inoculants for foundries — each with defined grades, sizes and packing."
            leadClassName="text-[15px] leading-[1.5] sm:text-[17px] sm:leading-[1.55] md:text-lead"
          />
          <Reveal className="shrink-0 lg:pb-3">
            <TextLink href="/products" tone="light">
              All products
            </TextLink>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-3 sm:mt-14 sm:gap-5 lg:mt-20 lg:grid-cols-[1fr_1.45fr_1fr] lg:items-stretch">
          <Reveal className="order-2 lg:order-1 lg:h-full">
            <SideTile product={foundry[0]} />
          </Reveal>
          <Reveal index={1} className="order-1 lg:order-2 lg:h-full">
            <FeatureTile product={feature} />
          </Reveal>
          <Reveal index={2} className="order-3 lg:h-full">
            <SideTile product={foundry[1]} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
