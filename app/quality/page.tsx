import Image from "next/image";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { IsoBadge } from "@/components/ui/IsoBadge";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { qualityChecks } from "@/data/quality";
import { certifications } from "@/data/certifications";
import { quoteHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality and certifications",
  description:
    "Chemistry verified against the ordered grade, size distribution checked, packing inspected before dispatch. ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018.",
  path: "/quality",
});

const certDetail: Record<string, string> = {
  "ISO 9001": "Quality management system covering how orders are produced, checked and released.",
  "ISO 14001": "Environmental management system for how the operation manages its environmental impact.",
  "ISO 45001": "Occupational health and safety management system for the people on our shop floor.",
};

export default function QualityPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Quality"
        title="Checked against your order before it ships."
        lead="Chemistry, size and packing checked on every consignment — under ISO-certified systems."
        image={{ src: "/images/about/quality-check-dispatch.jpg", alt: "Indian quality inspector checking dispatch records at the plant" }}
        crumbs={[{ label: "Quality" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="checks-title" className="on-light section-y bg-white">
        <div className="container-x">
          <SectionHeading id="checks-title" eyebrow="Three checks" title="What we check, every time." />
          <ol className="mt-14 grid gap-10 border-t border-charcoal/10 pt-12 lg:grid-cols-3 lg:gap-0 lg:divide-x lg:divide-charcoal/10">
            {qualityChecks.map((check, i) => (
              <Reveal as="li" key={check.title} index={i} className="lg:px-10 lg:first:pl-0 lg:last:pr-0">
                <article className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="grid size-14 place-items-center rounded-tile bg-scarlet text-white">
                      <Icon name={check.icon} className="size-7" strokeWidth={1.4} />
                    </span>
                    <span className="font-display text-[48px] leading-none font-bold text-charcoal/12">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-h4 font-bold">{check.title}</h3>
                  <p className="mt-3 max-w-[36ch] text-charcoal/75">{check.text}</p>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="certs-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
        <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              id="certs-title"
              tone="dark"
              eyebrow="Certifications"
              title="Certified systems behind every order."
              lead="Copies of our certificates are available on request with your enquiry."
            />
            <Reveal className="relative mt-12 aspect-[4/3] overflow-hidden rounded-card">
              <div className="duotone absolute inset-0">
                <Image src="/images/about/team-floor.jpg" alt="Engineers in safety gear on the plant floor" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
              </div>
            </Reveal>
          </div>
          <ul className="grid content-start gap-4">
            {certifications.map((cert, i) => (
              <Reveal as="li" key={cert.standard} index={i}>
                <article className="rounded-card border border-white/10 bg-white/[0.03] p-8">
                  <IsoBadge cert={cert} tone="dark" size="lg" showScope />
                  <p className="mt-5 max-w-[52ch] text-white/75">{certDetail[cert.standard]}</p>
                </article>
              </Reveal>
            ))}
            <Reveal as="li" index={3}>
              <ButtonLink href="/contact?intent=quote#quote" variant="outlineLight" className="mt-4">
                Request certificate copies
              </ButtonLink>
            </Reveal>
          </ul>
        </div>
      </section>

      <StatsSection />
      <CtaBand />
    </PageTransition>
  );
}
