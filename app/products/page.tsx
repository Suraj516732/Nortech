import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProductCard } from "@/components/sections/ProductCard";
import { PackingSection } from "@/components/sections/PackingSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { products } from "@/data/products";
import { quoteHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";
import { productCollectionSchema } from "@/lib/schema";

export const metadata = pageMetadata({
  title: "Ferro molybdenum, FeSiMg & NORMESH inoculants",
  description:
    "Buy ferro molybdenum for steelmakers, plus ferro silicon magnesium and NORMESH inoculants for foundries. Grades, packing and datasheets from NORTECH, Kanpur.",
  path: "/products",
});

const paths = [
  {
    key: "steel",
    eyebrow: "For steelmakers",
    title: "Steel path",
    text: "Ferro molybdenum to raise strength, hardenability and corrosion resistance in alloy and heat-resistant steels.",
  },
  {
    key: "foundry",
    eyebrow: "For foundries",
    title: "Foundry path",
    text: "Ferro silicon magnesium for ductile iron and NORMESH inoculants for finer graphite and less chill.",
  },
] as const;

export default function ProductsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Products"
        title="Ferro alloys for steel and foundry."
        lead="Three products. Two buyer paths. Defined grades, sizes and packing — datasheets on request."
        image={{ src: "/images/hero/fesimg.webp", alt: "Molten metal pouring from a ladle in a foundry" }}
        crumbs={[{ label: "Products" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      {paths.map((path, i) => {
        const items = products.filter((product) => product.path === path.key);
        return (
          <section
            key={path.key}
            aria-labelledby={`path-${path.key}`}
            className={`on-light section-y ${i % 2 === 0 ? "bg-white" : "bg-tint"}`}
          >
            <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <Reveal>
                  <p className="eyebrow text-charcoal/75">{path.eyebrow}</p>
                </Reveal>
                <Reveal index={1}>
                  <h2 id={`path-${path.key}`} className="mt-5 text-h2 font-bold">
                    {path.title}
                  </h2>
                </Reveal>
                <Reveal index={2}>
                  <p className="mt-6 max-w-[44ch] text-lead text-charcoal/75">{path.text}</p>
                </Reveal>
              </div>
              <ul className={`grid gap-6 ${items.length > 1 ? "md:grid-cols-2" : "md:max-w-[520px]"}`}>
                {items.map((product, index) => (
                  <Reveal as="li" key={product.key} index={index}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <PackingSection />
      <CtaBand />
      <JsonLd data={productCollectionSchema()} />
    </PageTransition>
  );
}
