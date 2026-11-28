import Image from "next/image";
import { notFound } from "next/navigation";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpecTable } from "@/components/ui/SpecTable";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { BrandElement } from "@/components/brand/BrandElement";
import { ProductCard } from "@/components/sections/ProductCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { faqJsonLd } from "@/components/sections/home/FaqSection";
import { datasheetHref, getProduct, productHref, products, quoteHrefFor } from "@/data/products";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name}${product.symbol && product.symbol !== "NORMESH" ? ` (${product.symbol})` : ""} manufacturer`,
    description: `${product.summary} Grades, packing and datasheet from NORTECH Ferro Alloys, Kanpur, India.`,
    path: productHref(product),
    ownImage: true,
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const related = products.filter((item) => item.key !== product.key);
  const glance = [
    { label: "For", value: product.audience.replace("For ", "") },
    { label: "Grades", value: product.specs ? product.specs.rows.map((row) => row.grade).join(", ") : "On request" },
    { label: "Packing", value: product.packing ? product.packing.join(" · ") : "On request" },
    { label: "Minimum order", value: site.moq.label },
  ];

  return (
    <PageTransition>
      <PageHero
        eyebrow={`${product.audience} · ${product.symbol ?? product.name}`}
        title={product.name}
        lead={product.summary}
        image={{ src: product.image.hero, alt: "" }}
        crumbs={[{ label: "Products", href: "/products" }, { label: product.name }]}
        aside={
          <div className="relative mx-auto flex h-[440px] w-[340px] items-end justify-center">
            <div className="absolute inset-x-6 bottom-0 h-3/4 bg-gradient-to-t from-scarlet/45 to-transparent blur-2xl" aria-hidden="true" />
            <Image
              src={product.image.bag}
              alt={product.image.alt}
              width={370}
              height={537}
              priority
              sizes="300px"
              className="relative h-[420px] w-auto drop-shadow-[0_40px_40px_rgb(0_0_0/0.6)]"
            />
          </div>
        }
      >
        <ButtonLink href={quoteHrefFor(product)} size="lg">
          Request a Quote
        </ButtonLink>
        <ButtonLink href={datasheetHref(product)} variant="outlineLight" size="lg" icon="download">
          Request datasheet
        </ButtonLink>
      </PageHero>

      {/* Overview */}
      <section aria-labelledby="overview-title" className="on-light section-y bg-white">
        <div className="container-x grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <SectionHeading id="overview-title" eyebrow="Overview" title={`What ${product.symbol ?? product.name} does.`} />
            <div className="mt-8 grid max-w-[64ch] gap-5 text-lead text-charcoal/80">
              {product.description.map((paragraph, i) => (
                <Reveal key={paragraph.slice(0, 24)} index={i + 2}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal className="self-start">
            <aside aria-label="At a glance" className="rounded-card border-t-2 border-scarlet bg-tint p-8">
              <h2 className="font-display text-h4 font-bold">At a glance</h2>
              <dl className="mt-6 grid gap-5">
                {glance.map((row) => (
                  <div key={row.label} className="grid gap-1 border-b border-charcoal/10 pb-5 last:border-0 last:pb-0">
                    <dt className="text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">{row.label}</dt>
                    <dd className="font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href={datasheetHref(product)} variant="outlineDark" icon="download" className="mt-8 w-full">
                Request datasheet
              </ButtonLink>
            </aside>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section aria-labelledby="features-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
        <BrandElement
          className="pointer-events-none absolute -bottom-40 -left-40 -z-10 w-[520px]"
          colorClass="text-scarlet"
          style={{ opacity: 0.18 }}
        />
        <div className="container-x">
          <SectionHeading id="features-title" tone="dark" eyebrow="Key features" title="Why buyers specify it." />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {product.features.map((feature, i) => (
              <Reveal as="li" key={feature.title} index={i}>
                <article className="h-full rounded-card border border-white/10 bg-white/[0.03] p-8">
                  <p className="font-display text-[56px] leading-none font-bold text-white/25">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-8 font-display text-h4 font-bold">{feature.title}</h3>
                  <p className="mt-3 text-white/75">{feature.text}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Specifications */}
      <section aria-labelledby="specs-title" className="on-light section-y bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              id="specs-title"
              eyebrow="Specifications"
              title="Grades and chemistry."
              lead={product.specs ? "Typical composition by grade. Ask for the full datasheet with sizing." : undefined}
            />
            <Reveal className="shrink-0 lg:pb-3">
              <ButtonLink href={datasheetHref(product)} icon="download">
                Request datasheet
              </ButtonLink>
            </Reveal>
          </div>
          <Reveal className="mt-12">
            {product.specs ? (
              <SpecTable data={product.specs} caption={`${product.name} grades and chemical composition`} />
            ) : (
              <div className="rounded-card border border-charcoal/10 bg-tint p-10">
                <p className="max-w-[52ch] text-lead">
                  Grades and sizes are matched to your process. Request the datasheet and our team will send the current
                  specification.
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* Packing and applications */}
      <section aria-label="Packing and applications" className="on-light section-y bg-tint">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {product.packing ? (
            <Reveal>
              <article className="h-full rounded-card bg-white p-8 md:p-10">
                <span className="grid size-14 place-items-center rounded-tile bg-charcoal text-white">
                  <Icon name="package" className="size-7" strokeWidth={1.4} />
                </span>
                <h2 className="mt-6 font-display text-h3 font-bold">Packing</h2>
                <ul className="mt-6 grid gap-3">
                  {product.packing.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <Icon name="check" className="size-5 text-scarlet" strokeWidth={2} />
                      {item}
                    </li>
                  ))}
                </ul>
                {product.packingNote ? <p className="mt-5 text-charcoal/70">{product.packingNote}</p> : null}
              </article>
            </Reveal>
          ) : null}
          <Reveal index={1}>
            <article className="h-full rounded-card bg-white p-8 md:p-10">
              <span className="grid size-14 place-items-center rounded-tile bg-charcoal text-white">
                <Icon name={product.path === "steel" ? "steel" : "foundries"} className="size-7" strokeWidth={1.4} />
              </span>
              <h2 className="mt-6 font-display text-h3 font-bold">Applications</h2>
              <ul className="mt-6 grid gap-3">
                {product.applications.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <Icon name="check" className="size-5 text-scarlet" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="product-faq-title" className="on-light section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <SectionHeading id="product-faq-title" eyebrow="FAQ" title={`${product.symbol ?? product.name} questions.`} />
          <Reveal>
            <Accordion items={product.faqs} />
          </Reveal>
        </div>
        <JsonLd data={faqJsonLd(product.faqs)} />
      </section>

      {/* Related */}
      <section aria-labelledby="related-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
        <div className="container-x">
          <SectionHeading id="related-title" tone="dark" eyebrow="Also from NORTECH" title="Other products." />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {related.map((item, i) => (
              <Reveal as="li" key={item.key} index={i}>
                <ProductCard product={item} tone="dark" />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand lead={`Tell us the ${product.symbol ?? product.name} grade, size and quantity you need. We manufacture to your order.`} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: product.summary,
          category: "Ferro alloys",
          image: new URL(product.image.bag, site.url).toString(),
          url: new URL(productHref(product), site.url).toString(),
          brand: { "@type": "Brand", name: product.key === "normesh" ? "NORMESH" : "NORTECH" },
          manufacturer: { "@id": `${site.url}/#organization` },
          ...(product.specs
            ? {
                additionalProperty: product.specs.rows.map((row) => ({
                  "@type": "PropertyValue",
                  name: row.grade,
                  value: row.values.map((value, i) => `${product.specs!.columns[i]} ${value}`).join(", "),
                })),
              }
            : {}),
        }}
      />
    </PageTransition>
  );
}
