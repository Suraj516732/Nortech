import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { WhyCredentials } from "@/components/sections/why-us/WhyCredentials";
import { WhyProofs } from "@/components/sections/why-us/WhyProofs";
import { WhyReasons } from "@/components/sections/why-us/WhyReasons";
import { whyContrast } from "@/data/whyUs";
import { certifications } from "@/data/certifications";
import { quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "Why buy from a ferro molybdenum manufacturer",
    keywords: ["ferro molybdenum manufacturer vs trader", "buy FeMo from manufacturer India"],
    description:
      "Why steelmakers and foundries buy from NORTECH: we manufacture in Kanpur, check every order against grade and size, and keep you in direct contact with the plant team.",
    path: "/why-us",
  }),
  // Hidden from nav, footer and sitemap after director review. Direct URL still works.
  robots: { index: false, follow: false },
};

const proofs = [
  { value: `Since ${site.foundedYear}`, label: "Manufacturing in Kanpur" },
  { value: site.moq.label, label: "Minimum order" },
  { value: site.leadTime, label: "Typical lead time" },
  { value: "3 ISO", label: certifications.map((c) => c.standard).join(" · ") },
];

export default function WhyUsPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Why NORTECH"
        title="Trusted supply for a clearer order."
        lead="NORTECH is a ferro molybdenum manufacturer in Kanpur. We also make FeSiMg and NORMESH, check every order against your grade, and stay reachable until the material is at your plant."
        image={{ src: "/images/about/team-floor.webp", alt: "Production floor at the NORTECH plant" }}
        crumbs={[{ label: "Why NORTECH" }]}
      >
        <ButtonLink
          href={quoteHref}
          className="!h-10 !gap-2 !px-4 !text-[13px] sm:!h-12 sm:!px-6 sm:!text-[15px] [&_svg]:!size-3.5 sm:[&_svg]:!size-[18px]"
        >
          Request a Quote
        </ButtonLink>
        <ButtonLink
          href="/products"
          variant="outlineLight"
          icon={null}
          className="!h-10 !px-4 !text-[13px] sm:!h-12 sm:!px-6 sm:!text-[15px]"
        >
          View products
        </ButtonLink>
      </PageHero>

      <WhyCredentials />

      <section aria-labelledby="reasons-title" className="on-light section-y bg-white">
        <div className="container-x">
          <SectionHeading
            id="reasons-title"
            eyebrow="Five reasons"
            title="What buyers notice after the first order."
            lead="Clear points from the plant floor — not brochure language."
          />
          <WhyReasons />
        </div>
      </section>

      <section aria-labelledby="contrast-title" className="on-dark section-y bg-charcoal text-white">
        <div className="container-x">
          <SectionHeading
            id="contrast-title"
            eyebrow="Manufacturer, not trader"
            title={site.tagline}
            lead="The difference shows up in control, traceability and who picks up the phone."
            tone="dark"
            leadClassName="text-[14px] leading-[1.5] sm:text-lead"
          />
          <div className="mt-10 grid gap-8 sm:mt-14 sm:gap-10 lg:grid-cols-2 lg:gap-16">
            {whyContrast.map((column, i) => (
              <Reveal key={column.label} index={i} variant="scale" className={i === 1 ? "lg:border-l lg:border-white/15 lg:pl-16" : ""}>
                <h3
                  className={`text-[11px] font-semibold tracking-[0.14em] uppercase sm:text-[12px] ${
                    i === 1 ? "text-scarlet" : "text-white/55"
                  }`}
                >
                  {column.label}
                </h3>
                <ul className="mt-4 grid gap-3 sm:mt-6 sm:gap-4">
                  {column.points.map((point, j) => (
                    <Reveal
                      as="li"
                      key={point}
                      index={j}
                      delay={0.15 + i * 0.08}
                      className="flex gap-2.5 text-[14px] leading-snug text-white/78 sm:gap-3 sm:text-[17px] sm:leading-relaxed sm:text-white/80"
                    >
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full sm:mt-2 ${i === 1 ? "bg-scarlet" : "bg-white/40"}`}
                        aria-hidden="true"
                      />
                      {point}
                    </Reveal>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="on-light section-y bg-tint">
        <div className="container-x">
          <SectionHeading
            id="proof-title"
            eyebrow="In practice"
            title="Facts behind the promise."
            lead="The numbers buyers ask for before they place an order."
          />
          <WhyProofs items={proofs} />
        </div>
      </section>

      <CtaBand />
    </PageTransition>
  );
}
