import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ProcessStory } from "@/components/sections/ProcessStory";
import { PackingSection } from "@/components/sections/PackingSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { productHref, products } from "@/data/products";
import { quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Manufacturing",
  description:
    "How NORTECH makes ferro molybdenum in Kanpur: thermite reduction, ingot, crushing and sizing, packing and dispatch.",
  path: "/manufacturing",
});

export default function ManufacturingPage() {
  const foundry = products.filter((product) => product.path === "foundry");
  return (
    <PageTransition>
      <PageHero
        eyebrow="Manufacturing"
        title="Made in Kanpur. Made to your order."
        lead={`We manufacture, we don't trade. Every stage from reduction to dispatch runs under our control at our Kanpur operation, in business since ${site.foundedYear}.`}
        image={{ src: "/images/process/thermite-reduction.jpg", alt: "Molten metal glowing on the shop floor" }}
        crumbs={[{ label: "Manufacturing" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="process-title" className="on-light section-y bg-white">
        <div className="container-x">
          <SectionHeading
            id="process-title"
            eyebrow="Ferro molybdenum process"
            title="Four stages, one standard."
            lead="Each stage hands over to the next only when the material matches the order."
          />
          <div className="mt-14 lg:mt-8">
            <ProcessStory />
          </div>
        </div>
      </section>

      <PackingSection />

      <section aria-labelledby="foundry-title" className="on-light section-y bg-white">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <SectionHeading
            id="foundry-title"
            eyebrow="Foundry products"
            title="Nodularisers and inoculants, to your composition."
            lead="Ferro silicon magnesium and NORMESH inoculants are supplied in defined grades, with tailored compositions on request."
          />
          <ul className="grid gap-4 self-end">
            {foundry.map((product, i) => (
              <Reveal as="li" key={product.key} index={i}>
                <Link
                  href={productHref(product)}
                  className="group flex items-center justify-between gap-6 rounded-card border border-charcoal/10 p-6 transition-colors duration-500 hover:border-charcoal hover:bg-charcoal hover:text-white md:p-8"
                >
                  <span>
                    <span className="block font-display text-h4 font-bold">{product.name}</span>
                    <span className="mt-1 block text-charcoal/75 transition-colors group-hover:text-white/75">
                      {product.specs?.rows.map((row) => row.grade).join(" · ")}
                    </span>
                  </span>
                  <Icon name="arrow-right" className="size-6 shrink-0 text-scarlet transition-transform group-hover:translate-x-1 group-hover:text-white" />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="location-title" className="on-light bg-tint py-20 md:py-24">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow text-charcoal/75">{site.contact.address.label}</p>
            <h2 id="location-title" className="mt-4 font-display text-h3 font-bold">
              {site.contact.address.lines.join(", ")}
            </h2>
          </div>
          <ButtonLink href={site.contact.address.mapHref} variant="outlineDark" icon="pin" external>
            Open in Google Maps
          </ButtonLink>
        </div>
      </section>

      <CtaBand />
    </PageTransition>
  );
}
