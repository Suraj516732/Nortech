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
  title: "Ferro alloys for steel, foundry & engineering",
  keywords: ["ferro molybdenum for steel", "FeSiMg for foundries", "NORMESH inoculants industries"],
  description:
    "NORTECH ferro alloys for steel plants, iron and foundries, automotive and heavy engineering — which product fits each industry, from FeMo to NORMESH.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Steel, iron and the parts
            <br />
            made from them.
          </>
        }
        titleClassName="max-w-[26ch]"
        lead="Alloys for steel plants and foundries — and from there into automotive and engineering."
        image={{ src: "/images/industries/industries-hero.webp", alt: "Steel coils in a plant warehouse" }}
        crumbs={[{ label: "Industries" }]}
      >
        <ButtonLink href={quoteHref} className="!h-10 !gap-2 !px-4 !text-[13px] sm:!h-12 sm:!px-6 sm:!text-[15px] [&_svg]:!size-3.5 sm:[&_svg]:!size-[18px]">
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
                    <span className="grid size-11 place-items-center rounded-[10px] bg-scarlet text-white sm:size-16 sm:rounded-tile">
                      <Icon name={industry.id} className="size-5 sm:size-9" strokeWidth={1.3} />
                    </span>
                  </Reveal>
                  <Reveal index={1}>
                    <h2 id={`${industry.id}-title`} className="mt-4 text-[26px] leading-tight font-bold sm:mt-6 sm:text-h2 sm:leading-[var(--text-h2--line-height)]">
                      {industry.title}
                    </h2>
                  </Reveal>
                  <Reveal index={2}>
                    <p className="mt-3 max-w-[50ch] text-[14px] leading-[1.5] text-charcoal/75 sm:mt-5 sm:text-lead">
                      {industry.description}
                    </p>
                  </Reveal>
                  <Reveal index={3}>
                    <p className="mt-6 text-[11px] font-semibold tracking-[0.14em] text-charcoal/70 uppercase sm:mt-8 sm:text-label">
                      Products used
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-2 sm:mt-3 sm:gap-3">
                      {industry.products.map((product) => (
                        <li key={product.href}>
                          <Link
                            href={product.href}
                            className="inline-flex items-center gap-1.5 rounded-control border border-charcoal/20 px-3 py-1.5 text-[13px] font-semibold transition-colors hover:border-charcoal hover:bg-charcoal hover:text-white sm:gap-2 sm:px-4 sm:py-2.5 sm:text-[15px]"
                          >
                            {product.label}
                            <Icon name="arrow-right" className="size-3.5 sm:size-4" />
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
