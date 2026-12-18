import Image from "next/image";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { IsoSeal } from "@/components/ui/IsoSeal";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { LabEquipment } from "@/components/sections/quality/LabEquipment";
import { CtaBand } from "@/components/sections/CtaBand";
import { qualityChecks } from "@/data/quality";
import { certificationHref, certifications } from "@/data/certifications";
import { quoteHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Quality checks & ISO certifications",
  keywords: ["ferro alloy quality control", "ISO 9001 ferro molybdenum", "Kanpur ferro alloy lab"],
  description:
    "Chemistry, size and packing checked on every NORTECH consignment before dispatch. ISO 9001:2015, ISO 14001:2015 and ISO 45001:2018 certified systems in Kanpur.",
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
        title={
          <>
            Checked against your order
            <br />
            before it ships.
          </>
        }
        titleClassName="max-w-[26ch]"
        lead="Chemistry, size and packing checked on every consignment — under ISO-certified systems."
        image={{ src: "/images/about/quality-check-dispatch.webp", alt: "Indian quality inspector checking dispatch records at the plant" }}
        crumbs={[{ label: "Quality" }]}
      >
        <ButtonLink href={quoteHref} className="!h-10 !gap-2 !px-4 !text-[13px] sm:!h-12 sm:!px-6 sm:!text-[15px] [&_svg]:!size-3.5 sm:[&_svg]:!size-[18px]">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="checks-title" className="on-light section-y bg-tint">
        <div className="container-x">
          <SectionHeading
            id="checks-title"
            eyebrow="Three checks"
            title="What we check, every time."
            titleClassName="text-[26px] leading-tight sm:text-h2"
          />
          {/* Mobile: quiet stacked cards */}
          <ol className="mt-8 grid gap-3 sm:hidden">
            {qualityChecks.map((check, i) => (
              <Reveal as="li" key={check.title} index={i}>
                <article className="rounded-[14px] border border-charcoal/[0.08] bg-white px-4 py-5">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-[10px] bg-scarlet text-white">
                      <Icon name={check.icon} className="size-5" strokeWidth={1.5} />
                    </span>
                    <p className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <span aria-hidden="true" className="mt-4 block h-0.5 w-9 bg-scarlet" />
                  <h3 className="mt-4 font-display text-[18px] leading-snug font-bold tracking-[-0.02em] text-charcoal">
                    {check.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.55] text-charcoal/70">{check.text}</p>
                </article>
              </Reveal>
            ))}
          </ol>

          {/* Desktop: editorial columns — same language as Why us / home reasons */}
          <div className="mt-14 hidden sm:block">
            <div
              aria-hidden="true"
              className="h-px w-full bg-[linear-gradient(90deg,transparent_0%,rgb(162_26_26/0.35)_12%,rgb(162_26_26/0.35)_88%,transparent_100%)]"
            />
            <ol className="relative grid sm:grid-cols-2 lg:grid-cols-3">
              {qualityChecks.map((check, i) => (
                <Reveal as="li" key={check.title} index={i} className="group relative px-0 py-10 sm:px-8 lg:px-10 lg:py-12 lg:first:pl-0 lg:last:pr-0">
                  {i < qualityChecks.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-10 right-0 bottom-10 hidden w-px bg-[linear-gradient(180deg,transparent_0%,rgb(162_26_26/0.35)_22%,rgb(162_26_26/0.35)_78%,transparent_100%)] lg:block"
                    />
                  ) : null}
                  <div className="flex items-center gap-3.5">
                    <span className="grid size-11 place-items-center rounded-[12px] border border-charcoal/15 bg-white text-charcoal transition-[background-color,border-color,color] duration-300 ease-precise group-hover:border-scarlet group-hover:bg-scarlet group-hover:text-white lg:size-12">
                      <Icon name={check.icon} className="size-5 lg:size-6" strokeWidth={1.5} />
                    </span>
                    <p className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                  </div>
                  <span aria-hidden="true" className="mt-5 block h-0.5 w-11 origin-left bg-scarlet transition-transform duration-300 ease-precise group-hover:scale-x-125" />
                  <h3 className="mt-5 max-w-[18ch] font-display text-[22px] leading-tight font-bold tracking-[-0.02em] text-charcoal transition-colors duration-300 group-hover:text-scarlet lg:text-[24px]">
                    {check.title}
                  </h3>
                  <p className="mt-3 max-w-[34ch] text-[15px] leading-[1.6] text-charcoal/70">{check.text}</p>
                </Reveal>
              ))}
            </ol>
            <div
              aria-hidden="true"
              className="h-px w-full bg-[linear-gradient(90deg,transparent_0%,rgb(162_26_26/0.35)_12%,rgb(162_26_26/0.35)_88%,transparent_100%)]"
            />
          </div>
        </div>
      </section>

      <LabEquipment />

      <section aria-labelledby="certs-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
        <div className="container-x">
          <SectionHeading
            id="certs-title"
            tone="dark"
            eyebrow="Certifications"
            title="Certified systems behind every order."
            lead="Copies of our certificates are available on request with your enquiry."
            titleClassName="text-[26px] leading-tight sm:text-h2"
            leadClassName="text-[14px] leading-[1.5] sm:text-lead"
          />

          {/* Image + ISO cards share one top edge so nothing sits higher/lower. */}
          <div className="mt-8 grid gap-6 sm:mt-10 lg:mt-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-10 xl:gap-14">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-charcoal/40 sm:rounded-card lg:aspect-auto lg:min-h-[28rem]">
              <Image
                src="/images/quality/lab-certificate-review.webp"
                alt="Quality engineer reviewing a material test certificate in the metallurgy lab"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[center_20%]"
              />
            </Reveal>

            <ul className="grid gap-3 sm:gap-3.5">
              {certifications.map((cert, i) => (
                <Reveal as="li" key={cert.standard} index={i}>
                  <Link
                    href={certificationHref(cert)}
                    className="group relative block overflow-hidden rounded-[16px] border border-white/[0.1] bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-4 pl-5 outline-none transition-colors duration-300 hover:border-white/20 hover:from-white/[0.1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:rounded-card sm:p-5 sm:pl-6"
                    aria-label={`View ${cert.standard}:${cert.year} on About`}
                  >
                    <span aria-hidden="true" className="absolute inset-y-4 left-0 w-[3px] rounded-full bg-scarlet sm:inset-y-5" />
                    <div className="flex items-start gap-3.5 sm:gap-5">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-charcoal shadow-[0_8px_24px_-12px_rgb(0_0_0/0.55)] sm:size-[58px]">
                        <IsoSeal className="size-10 sm:size-12" />
                      </span>
                      <div className="min-w-0 flex-1 pt-0.5">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <span className="font-mono text-[11px] font-semibold tracking-[0.08em] text-scarlet/90 sm:text-[12px]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <h3 className="font-display text-[18px] leading-none font-bold tracking-[-0.02em] text-white sm:text-[22px]">
                            {cert.standard}
                            <span className="text-white/45">:{cert.year}</span>
                          </h3>
                        </div>
                        <p className="mt-1.5 text-[12px] font-medium tracking-[0.04em] text-white/55 uppercase sm:mt-2 sm:text-[13px]">
                          {cert.scope}
                        </p>
                        <p className="mt-2.5 max-w-[48ch] text-[13px] leading-snug text-white/72 sm:mt-3 sm:text-[15px] sm:leading-normal">
                          {certDetail[cert.standard]}
                        </p>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
              <Reveal as="li" index={3}>
                <ButtonLink
                  href="/contact?intent=quote#quote"
                  variant="outlineLight"
                  className="mt-1 !h-10 !px-4 !text-[13px] sm:mt-2 sm:!h-12 sm:!px-6 sm:!text-[15px]"
                >
                  Request certificate copies
                </ButtonLink>
              </Reveal>
            </ul>
          </div>
        </div>
      </section>

      <StatsSection />
      <CtaBand />
    </PageTransition>
  );
}
