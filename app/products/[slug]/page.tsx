import Image from "next/image";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ReadMore } from "@/components/ui/ReadMore";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { BrandElement } from "@/components/brand/BrandElement";
import { ProductCard } from "@/components/sections/ProductCard";
import { ProductPackApps } from "@/components/sections/product/ProductPackApps";
import { ProductSpecs } from "@/components/sections/product/ProductSpecs";
import { CtaBand } from "@/components/sections/CtaBand";
import { faqJsonLd } from "@/components/sections/home/FaqSection";
import { datasheetHref, getProduct, productHref, products, quoteHrefFor, safetyDatasheetHref } from "@/data/products";
import { capitaliseAudience, featureIcon } from "@/lib/product-ui";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { productSchema } from "@/lib/schema";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const titleByKey: Record<string, string> = {
    femo: "Ferro Molybdenum (FeMo) manufacturer in Kanpur",
    fesimg: "Ferro Silicon Magnesium manufacturer in India",
    normesh: "NORMESH inoculants for foundries",
  };
  const descriptionByKey: Record<string, string> = {
    femo: `${product.summary} Grades, packing and datasheet from NORTECH Ferro Alloys, Kanpur. MOQ ${site.moq.label}; typical lead time ${site.leadTime}.`,
    fesimg: `Ferro Silicon Magnesium (FeSiMg) manufacturer in India — Nomag grades for ductile iron foundries. Packing, lead time and quote from NORTECH, Kanpur.`,
    normesh: `NORMESH inoculants refine graphite and reduce white tendencies in cast iron. Grades, packing and datasheet from NORTECH Ferro Alloys, Kanpur.`,
  };
  return pageMetadata({
    title: titleByKey[product.key] ?? `${product.name} manufacturer`,
    description: descriptionByKey[product.key] ?? product.summary,
    path: productHref(product),
    ownImage: true,
    keywords: [
      product.key === "fesimg"
        ? "Ferro Silicon Magnesium manufacturer in India"
        : product.key === "normesh"
          ? "NORMESH inoculants"
          : "Ferro Molybdenum manufacturer Kanpur",
      `${product.name} supplier India`,
      product.shortName,
      "NORTECH Ferro Alloys",
    ],
  });
}

/** Mobile-only section rhythm (48px). Tablet/desktop keep `.section-y`. */
const sectionPad = "section-y max-md:[padding-block:48px]";

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((item) => item.key !== product.key);
  const audienceLabel = capitaliseAudience(product.audience);
  const [overviewFirst, ...overviewRest] = product.description;

  return (
    <PageTransition>
      <PageHero
        productLayout
        asideWide={product.key === "femo"}
        eyebrow={`${product.audience} · ${product.symbol ?? product.name}`}
        title={product.name}
        lead={product.summary}
        crumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
        aside={
          product.key === "femo" ? (
            <div className="relative mx-auto flex w-full max-w-[min(100%,520px)] items-end justify-center max-md:h-[250px] max-md:max-w-none md:aspect-[5/4]">
              <Image
                src="/images/products/jumbo-femo.webp"
                alt="NORTECH Ferro Molybdenum 1 ton jumbo bag with scarlet product band"
                width={587}
                height={802}
                priority
                sizes="(min-width: 1024px) 260px, 46vw"
                className="relative z-10 h-full max-h-[250px] w-auto object-contain object-bottom drop-shadow-[0_28px_40px_rgb(0_0_0/0.45)] md:h-[94%] md:max-h-none"
              />
              <Image
                src="/images/products/drum-femo.webp"
                alt="NORTECH branded steel drum for Ferro Molybdenum"
                width={469}
                height={713}
                priority
                sizes="(min-width: 1024px) 200px, 38vw"
                className="relative z-0 -ml-3 h-[86%] max-h-[220px] w-auto object-contain object-bottom drop-shadow-[0_24px_36px_rgb(0_0_0/0.5)] md:-ml-5 md:h-[82%] md:max-h-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2%] left-[28%] h-3 w-[34%] -translate-x-1/2 rounded-[100%] bg-black/45 blur-md md:h-4"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-[16%] bottom-[2%] h-3 w-[28%] rounded-[100%] bg-black/45 blur-md md:h-4"
              />
            </div>
          ) : (
            <div className="relative mx-auto flex w-full max-w-[min(100%,420px)] items-end justify-center max-md:h-[240px] max-md:max-w-none md:aspect-[3/4]">
              <Image
                src={product.image.bag}
                alt={product.image.alt}
                width={370}
                height={537}
                priority
                sizes="(min-width: 1024px) 420px, 70vw"
                className="relative h-full max-h-[240px] w-auto object-contain drop-shadow-[0_28px_40px_rgb(0_0_0/0.45)] md:h-[92%] md:max-h-none"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2%] left-1/2 h-3 w-[58%] -translate-x-1/2 rounded-[100%] bg-black/45 blur-md md:h-4"
              />
            </div>
          )
        }
      >
        <ButtonLink href={quoteHrefFor(product)} size="lg">
          Request a Quote
        </ButtonLink>
        <ButtonLink href={datasheetHref(product)} variant="outlineLight" size="lg" icon="download">
          Download datasheet
        </ButtonLink>
        <ButtonLink
          href={safetyDatasheetHref(product)}
          variant="outlineLight"
          size="lg"
          icon="download"
          className="max-md:basis-full"
        >
          Download MSDS
        </ButtonLink>
      </PageHero>

      {/* Overview — sticky glance stays inside this section only */}
      <section aria-labelledby="overview-title" className={`on-light bg-white ${sectionPad}`}>
        <div className="container-x grid items-start gap-14 max-md:gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading id="overview-title" eyebrow="Overview" title={`What ${product.symbol ?? product.name} does.`} />
            {/* Mobile: first paragraph + Read more */}
            <div className="mt-6 max-w-[64ch] text-lead text-charcoal/80 md:hidden">
              <ReadMore
                preview={<p>{overviewFirst}</p>}
                rest={
                  overviewRest.length ? (
                    <div className="mt-5 grid gap-5">
                      {overviewRest.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                      ))}
                    </div>
                  ) : null
                }
              />
            </div>
            {/* Tablet / desktop: full copy */}
            <div className="mt-8 hidden max-w-[64ch] gap-5 text-lead text-charcoal/80 md:grid">
              {product.description.map((paragraph, i) => (
                <Reveal key={paragraph.slice(0, 24)} index={i + 2}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <aside
            aria-label="At a glance"
            className="rounded-card border-t-2 border-scarlet bg-tint p-5 md:p-8 lg:sticky lg:top-28 lg:self-start"
          >
            <h2 className="font-display text-h4 font-bold">At a glance</h2>
            {/* Mobile glance layout */}
            <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5 md:hidden">
              <div className="col-span-2 grid gap-1 border-b border-charcoal/10 pb-4">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">For</dt>
                <dd className="text-[14px] font-semibold">{audienceLabel}</dd>
              </div>
              <div className="col-span-2 grid gap-1 border-b border-charcoal/10 pb-4">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Grades</dt>
                <dd className="text-[14px] font-semibold">
                  {product.specs ? product.specs.rows.map((row) => row.grade).join(", ") : "On request"}
                </dd>
              </div>
              {product.sizes ? (
                <div className="col-span-2 grid gap-1 border-b border-charcoal/10 pb-4">
                  <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Sizes</dt>
                  <dd className="text-[14px] font-semibold">{product.sizes.join(", ")}</dd>
                </div>
              ) : null}
              <div className="col-span-2 grid gap-1 border-b border-charcoal/10 pb-4">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Packing</dt>
                <dd className="text-[14px] font-semibold">
                  {product.packing ? (
                    <ul className="grid gap-1.5">
                      {product.packing.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    "On request"
                  )}
                </dd>
              </div>
              <div className="grid gap-1">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Minimum order</dt>
                <dd className="text-[14px] font-semibold">{site.moq.label}</dd>
              </div>
              {product.leadTime ? (
                <div className="grid gap-1">
                  <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Lead time</dt>
                  <dd className="text-[14px] font-semibold">{product.leadTime}</dd>
                </div>
              ) : null}
            </dl>
            {/* Tablet / desktop glance — unchanged stack */}
            <dl className="mt-6 hidden gap-5 md:grid">
              <div className="grid gap-1 border-b border-charcoal/10 pb-5">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">For</dt>
                <dd className="font-semibold">{audienceLabel}</dd>
              </div>
              <div className="grid gap-1 border-b border-charcoal/10 pb-5">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Grades</dt>
                <dd className="font-semibold">
                  {product.specs ? product.specs.rows.map((row) => row.grade).join(", ") : "On request"}
                </dd>
              </div>
              {product.sizes ? (
                <div className="grid gap-1 border-b border-charcoal/10 pb-5">
                  <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Sizes</dt>
                  <dd className="font-semibold">{product.sizes.join(", ")}</dd>
                </div>
              ) : null}
              <div className="grid gap-1 border-b border-charcoal/10 pb-5">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Packing</dt>
                <dd className="font-semibold">
                  {product.packing ? (
                    <ul className="grid gap-1.5">
                      {product.packing.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    "On request"
                  )}
                </dd>
              </div>
              {product.leadTime ? (
                <div className="grid gap-1 border-b border-charcoal/10 pb-5">
                  <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Lead time</dt>
                  <dd className="font-semibold">{product.leadTime}</dd>
                </div>
              ) : null}
              <div className="grid gap-1">
                <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Minimum order</dt>
                <dd className="font-semibold">{site.moq.label}</dd>
              </div>
            </dl>
            <div className="mt-6 grid gap-3 md:mt-8">
              <ButtonLink href={datasheetHref(product)} variant="outlineDark" icon="download" className="w-full">
                Download datasheet
              </ButtonLink>
              <ButtonLink href={safetyDatasheetHref(product)} variant="outlineDark" icon="download" className="w-full">
                Download MSDS
              </ButtonLink>
            </div>
          </aside>
        </div>
      </section>

      {/* Features */}
      <section
        aria-labelledby="features-title"
        className={`on-dark relative isolate overflow-hidden bg-charcoal text-white ${sectionPad}`}
      >
        <BrandElement
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 w-[520px] max-md:hidden"
          colorClass="text-scarlet"
          style={{ opacity: 0.18 }}
        />
        <div className="container-x">
          <SectionHeading id="features-title" tone="dark" eyebrow="Key features" title="Why buyers specify it." />
          <ol className="mt-8 grid gap-3 md:mt-14 md:grid-cols-3 md:gap-5">
            {product.features.map((feature, i) => (
              <Reveal as="li" key={feature.title} index={i}>
                <article className="group relative h-full overflow-hidden rounded-card border border-white/10 bg-white/[0.03] p-4 md:p-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-scarlet transition-transform duration-500 ease-precise group-hover:scale-x-100 motion-reduce:scale-x-100 motion-reduce:transition-none max-md:hidden"
                  />
                  {/* Mobile: compact horizontal row */}
                  <div className="flex items-start gap-3.5 md:block">
                    <span className="grid size-10 shrink-0 place-items-center rounded-[10px] border border-scarlet/35 text-scarlet md:size-12 md:rounded-[12px]">
                      <Icon
                        name={featureIcon(feature.title, product.path)}
                        className="size-5 md:size-6"
                        strokeWidth={1.6}
                      />
                    </span>
                    <div className="min-w-0 md:mt-8">
                      <h3 className="font-display text-[17px] leading-snug font-bold md:text-h4">{feature.title}</h3>
                      <p className="mt-1.5 text-[14px] leading-snug text-white/75 md:mt-3 md:text-[16px] md:leading-normal">
                        {feature.text}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Specifications */}
      <section aria-labelledby="specs-title" className={`on-light bg-white ${sectionPad}`}>
        <div className="container-x">
          <div className="flex flex-col gap-6 max-md:gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <SectionHeading
              id="specs-title"
              eyebrow="Specifications"
              title={product.sizes ? "Grades, chemistry and sizing." : "Grades and chemistry."}
              lead={
                product.specs
                  ? product.sizes
                    ? "Typical composition by grade, with available size ranges."
                    : "Typical composition by grade. Ask for the full datasheet with sizing."
                  : undefined
              }
            />
            <Reveal className="flex shrink-0 flex-wrap gap-3 max-md:hidden lg:pb-3">
              <ButtonLink href={datasheetHref(product)} icon="download">
                Download datasheet
              </ButtonLink>
              <ButtonLink href={safetyDatasheetHref(product)} variant="outlineDark" icon="download">
                Download MSDS
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="mt-8 md:mt-12">
            {product.specs ? (
              <ProductSpecs data={product.specs} caption={`${product.name} grades and chemical composition`} />
            ) : (
              <div className="rounded-card border border-charcoal/10 bg-tint p-10 max-md:p-5">
                <p className="max-w-[52ch] text-lead">
                  Grades and sizes are matched to your process. Request the datasheet and our team will send the current
                  specification.
                </p>
              </div>
            )}
            {product.sizes ? (
              <div className="mt-8 rounded-card border border-charcoal/10 bg-tint p-5 md:mt-10 md:p-8">
                <p className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Sizing</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <li
                      key={size}
                      className="rounded-control border border-charcoal/10 bg-white px-4 py-2.5 text-[14px] font-semibold tabular-nums text-charcoal"
                    >
                      {size}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm text-charcoal/70">Size can be customised as per the ordered grade.</p>
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      <ProductPackApps product={product} />

      {/* FAQ */}
      <section aria-labelledby="product-faq-title" className={`on-light bg-white ${sectionPad}`}>
        <div className="container-x">
          <Reveal className="mx-auto max-w-[720px] text-center max-md:mx-0 max-md:max-w-none max-md:text-left">
            <SectionHeading
              id="product-faq-title"
              eyebrow="FAQ"
              title={`${product.symbol ?? product.name} questions.`}
              className="mx-auto max-md:mx-0"
            />
          </Reveal>
          <Reveal index={1} className="mx-auto mt-8 max-w-[820px] max-md:mt-8 sm:mt-14">
            <Accordion items={product.faqs} />
          </Reveal>
        </div>
        <JsonLd data={faqJsonLd(product.faqs)} />
      </section>

      {/* Related */}
      <section
        aria-labelledby="related-title"
        className={`on-dark relative isolate overflow-hidden bg-charcoal text-white ${sectionPad}`}
      >
        <div className="container-x">
          <SectionHeading id="related-title" tone="dark" eyebrow="Also from NORTECH" title="Other products." />
          <ul className="mt-8 grid gap-6 md:mt-12 md:grid-cols-2">
            {related.map((item, i) => (
              <Reveal as="li" key={item.key} index={i}>
                <ProductCard product={item} tone="dark" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <div className="max-md:pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))] md:pb-0">
        <CtaBand lead={`Tell us the ${product.symbol ?? product.name} grade, size and quantity you need. We manufacture to your order.`} />
      </div>

      <JsonLd data={productSchema(product)} />
    </PageTransition>
  );
}
