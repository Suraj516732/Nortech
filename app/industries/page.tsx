import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { CtaBand } from "@/components/sections/CtaBand";
import { industries } from "@/data/industries";
import { quoteHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Industries we serve",
  description: "Ferro alloys for steel, iron, foundries, automotive and engineering. Which NORTECH product fits each industry.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Industries"
        title="Steel, iron and the parts made from them."
        lead="Alloys for steel plants and foundries — and from there into automotive and engineering."
        image={{ src: "/images/industries/industries-hero.jpg", alt: "Steel coils in a plant warehouse" }}
        crumbs={[{ label: "Industries" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <div className="on-light bg-white">
        {industries.map((industry, i) => {
          const reversed = i % 2 === 1;
          return (
            <section
              key={industry.id}
              id={industry.id}
              aria-labelledby={`${industry.id}-title`}
              className={`scroll-mt-28 py-16 md:py-24 ${i > 0 ? "border-t border-charcoal/10" : "pt-24 md:pt-32"}`}
            >
              <div className="container-x grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-20">
                <Reveal className={reversed ? "md:order-2" : "md:order-1"}>
                  <div className="photo-overlay relative aspect-[4/3] overflow-hidden rounded-card bg-charcoal sm:aspect-[16/11]">
                    {industry.image ? (
                      <Image
                        src={industry.image}
                        alt={industry.imageAlt}
                        fill
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover"
                        style={industry.imagePosition ? { objectPosition: industry.imagePosition } : undefined}
                      />
                    ) : null}
                  </div>
                </Reveal>
                <div className={reversed ? "md:order-1" : "md:order-2"}>
                  <Reveal>
                    <span className="grid size-16 place-items-center rounded-tile bg-scarlet text-white">
                      <Icon name={industry.id} className="size-9" strokeWidth={1.3} />
                    </span>
                  </Reveal>
                  <Reveal index={1}>
                    <h2 id={`${industry.id}-title`} className="mt-6 text-h2 font-bold">
                      {industry.title}
                    </h2>
                  </Reveal>
                  <Reveal index={2}>
                    <p className="mt-5 max-w-[50ch] text-lead text-charcoal/75">{industry.description}</p>
                  </Reveal>
                  <Reveal index={3}>
                    <p className="mt-8 text-label font-semibold tracking-[0.14em] text-charcoal/70 uppercase">Products used</p>
                    <ul className="mt-3 flex flex-wrap gap-3">
                      {industry.products.map((product) => (
                        <li key={product.href}>
                          <Link
                            href={product.href}
                            className="inline-flex items-center gap-2 rounded-control border border-charcoal/20 px-4 py-2.5 font-semibold transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white"
                          >
                            {product.label}
                            <Icon name="arrow-right" className="size-4" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CtaBand />
    </PageTransition>
  );
}
