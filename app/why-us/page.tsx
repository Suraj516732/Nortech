import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { WhyCredentials } from "@/components/sections/why-us/WhyCredentials";
import { whyContrast, whyReasons } from "@/data/whyUs";
import { certifications } from "@/data/certifications";
import { quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why NORTECH",
  description:
    "Why steelmakers and foundries buy from NORTECH: we manufacture in Kanpur, check every order, and keep you in direct contact with the plant team.",
  path: "/why-us",
});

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
        lead="We manufacture noble ferro alloys in Kanpur, check them against your grade, and stay reachable until the material is at your plant."
        image={{ src: "/images/about/team-floor.jpg", alt: "Production floor at the NORTECH plant" }}
        crumbs={[{ label: "Why NORTECH" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
        <ButtonLink href="/products" variant="outlineLight" icon={null} size="lg">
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
            lead="Short points. No brochure language."
          />
          <ol className="mt-14 grid gap-0 border-t border-charcoal/10 md:grid-cols-2 lg:grid-cols-3">
            {whyReasons.map((reason, i) => (
              <Reveal as="li" key={reason.number} index={i} className="border-b border-charcoal/10 py-10 md:pr-10 lg:odd:border-r lg:[&:nth-child(3n)]:border-r-0">
                <p className="font-display text-[13px] font-bold tracking-[0.14em] text-scarlet uppercase">{reason.number}</p>
                <h3 className="mt-4 font-display text-h3 font-bold">{reason.title}</h3>
                <p className="mt-3 max-w-[42ch] text-charcoal/75">{reason.text}</p>
              </Reveal>
            ))}
          </ol>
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
          />
          <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
            {whyContrast.map((column, i) => (
              <Reveal key={column.label} index={i} className={i === 1 ? "lg:border-l lg:border-white/15 lg:pl-16" : ""}>
                <h3 className={`text-[12px] font-semibold tracking-[0.14em] uppercase ${i === 1 ? "text-scarlet" : "text-white/55"}`}>
                  {column.label}
                </h3>
                <ul className="mt-6 grid gap-4">
                  {column.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[17px] leading-relaxed text-white/80">
                      <span className={`mt-2 size-1.5 shrink-0 rounded-full ${i === 1 ? "bg-scarlet" : "bg-white/40"}`} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="proof-title" className="on-light section-y bg-white">
        <div className="container-x">
          <SectionHeading id="proof-title" eyebrow="In practice" title="Facts behind the promise." />
          <ul className="mt-14 grid gap-8 border-t border-charcoal/10 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-charcoal/10">
            {proofs.map((item, i) => (
              <Reveal as="li" key={item.label} index={i} className="lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <p className="font-display text-[clamp(28px,3vw,36px)] leading-none font-bold tracking-[-0.02em]">{item.value}</p>
                <p className="mt-3 text-[15px] text-charcoal/70">{item.label}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </PageTransition>
  );
}
