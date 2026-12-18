import { Suspense } from "react";
import Link from "next/link";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { Icon, type IconName } from "@/components/ui/Icon";
import { QuoteForm } from "@/components/form/QuoteForm";
import { QuoteFormFromParams } from "@/components/form/QuoteFormFromParams";
import { certificationHref, certifications } from "@/data/certifications";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Request a ferro alloy quote — Kanpur plant",
  keywords: ["ferro molybdenum quote", "FeMo supplier contact India", "NORTECH Kanpur contact"],
  description:
    "Request a quote or datasheet for ferro molybdenum, FeSiMg or NORMESH. Call +91 96211 70133 or write to contact@nofal.in — NORTECH plant, Panki Industrial Area, Kanpur.",
  path: "/contact",
});

const channels: { icon: IconName; label: string; value: string; href: string }[] = [
  { icon: "phone", label: "Call", value: site.contact.phone, href: site.contact.phoneHref },
  { icon: "mail", label: "Email", value: site.contact.email, href: site.contact.emailHref },
  { icon: "whatsapp", label: "WhatsApp", value: site.contact.phone, href: site.contact.whatsappHref },
];

export default function ContactPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Contact"
        title="Request a quote."
        lead={`Tell us the product, grade and quantity. Minimum order ${site.moq.label}. Typical lead time ${site.leadTime}.`}
        image={{ src: "/images/process/ingot.webp", alt: "Ferro alloy ingot on the production floor" }}
        crumbs={[{ label: "Contact" }]}
      />

      <section aria-label="Quote form and contact details" className="on-light bg-tint pb-16 md:pb-24">
        <div className="container-x">
          <div>
            {/* Form: full container width (lines up with the hero text), fields spread across three columns on large screens */}
            <div
              id="quote"
              className="relative z-10 -mt-12 scroll-mt-28 rounded-card bg-white p-5 shadow-[0_30px_80px_-40px_rgb(20_20_20/0.45)] sm:p-8 md:-mt-16 lg:p-10"
            >
              <h2 className="font-display text-[24px] font-bold sm:text-h3">Your enquiry</h2>
              <div className="mt-5 sm:mt-6">
                <Suspense fallback={<QuoteForm />}>
                  <QuoteFormFromParams />
                </Suspense>
              </div>
            </div>

            {/* Contact details: one horizontal band under the form, same width */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
              <div className="on-dark relative isolate flex h-full flex-col overflow-hidden rounded-card bg-charcoal p-5 text-white sm:p-6 lg:p-8">
                <h2 className="font-display text-[20px] font-bold sm:text-h4">Talk to us directly</h2>
                <ul className="mt-4 flex flex-1 flex-col justify-end gap-2 sm:mt-5 sm:gap-2.5">
                  {channels.map((channel) => (
                    <li key={channel.label}>
                      <a
                        href={channel.href}
                        {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group flex items-center gap-3 rounded-control border border-white/10 p-2.5 transition-colors hover:border-white/40 hover:bg-white/[0.05] sm:gap-3.5 sm:p-3"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-tile bg-white/10 sm:size-10">
                          <Icon name={channel.icon} className="size-4 sm:size-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[10px] leading-none font-semibold tracking-[0.14em] text-white/70 uppercase sm:text-[11px]">
                            {channel.label}
                          </span>
                          <span className="mt-1 block truncate text-[14px] font-semibold sm:text-[16px]">{channel.value}</span>
                        </span>
                        <Icon name="arrow-right" className="ml-auto size-3.5 shrink-0 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white sm:size-4" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex h-full flex-col rounded-card bg-white p-5 sm:p-6 lg:p-8">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-tile bg-scarlet text-white sm:size-11">
                    <Icon name="pin" className="size-4 sm:size-5" />
                  </span>
                  <span className="font-display text-[20px] font-bold sm:text-h4">{site.contact.address.label}</span>
                </div>
                <address className="mt-3 not-italic text-[13px] leading-[1.45] text-charcoal/80 sm:mt-3.5 sm:text-[15px] sm:leading-[1.5]">
                  <span className="block">{site.legalName}</span>
                  <span className="mt-0.5 block">
                    {site.contact.address.lines.join(", ")}
                  </span>
                </address>
                <a
                  href={site.contact.address.mapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex items-center gap-2 text-[13px] font-semibold text-scarlet underline-offset-4 hover:underline sm:mt-4 sm:text-[15px]"
                >
                  Open in Google Maps
                  <Icon name="arrow-right" className="size-3.5 sm:size-4" />
                </a>
                <div className="mt-auto flex min-h-[128px] flex-1 flex-col pt-3.5 sm:min-h-[140px] sm:pt-4">
                  <div className="relative min-h-[128px] flex-1 overflow-hidden rounded-tile border border-charcoal/10 bg-tint sm:min-h-[140px]">
                    <iframe
                      title="NORTECH head office on Google Maps"
                      src={site.contact.address.mapEmbedSrc}
                      className="absolute inset-0 h-full w-full border-0 grayscale-[0.15] contrast-[1.02]"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                    />
                  </div>
                </div>
              </div>

              <div className="flex h-full flex-col rounded-card bg-white p-5 sm:col-span-2 sm:p-6 lg:col-span-1 lg:p-8">
                <div className="flex items-center gap-3">
                  <Icon name="clock" className="size-4 text-scarlet sm:size-5" />
                  <h3 className="font-display text-[20px] font-bold sm:text-h4">Working hours</h3>
                </div>
                <dl className="mt-3.5 grid gap-2 sm:mt-4 sm:gap-2.5">
                  {site.contact.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-6 text-[13px] sm:text-[16px]">
                      <dt className="text-charcoal/75">{row.days}</dt>
                      <dd className="font-semibold">{row.time}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-5 flex flex-1 flex-col justify-center gap-3 rounded-tile bg-tint px-3.5 py-4 sm:mt-6 sm:gap-3.5 sm:px-4 sm:py-5">
                  <div className="flex items-baseline justify-between gap-3 text-[13px] sm:text-[15px]">
                    <span className="text-charcoal/70">Minimum order</span>
                    <span className="font-semibold text-charcoal">{site.moq.label}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 text-[13px] sm:text-[15px]">
                    <span className="text-charcoal/70">Typical lead time</span>
                    <span className="font-semibold text-charcoal">{site.leadTime}</span>
                  </div>
                  <p className="border-t border-charcoal/10 pt-3 text-[12px] leading-snug text-charcoal/65 sm:text-[13px]">
                    Call or WhatsApp in working hours for the fastest reply on grade and quantity.
                  </p>
                </div>

                <ul
                  className="mt-5 grid grid-cols-3 gap-2 border-t border-charcoal/10 pt-5"
                  aria-label="Certifications"
                >
                  {certifications.map((cert) => (
                    <li key={cert.standard}>
                      <Link
                        href={certificationHref(cert)}
                        className="flex flex-col items-center gap-1.5 text-center outline-none transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-scarlet"
                        aria-label={`View ${cert.standard}:${cert.year} on About`}
                      >
                        <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-charcoal" aria-hidden="true" fill="none">
                          <circle cx="12" cy="12" r="10.5" stroke="currentColor" strokeOpacity="0.35" />
                          <circle cx="12" cy="12" r="7.5" fill="#a21a1a" />
                          <path
                            d="m8.8 12.2 2.1 2.1 4.3-4.4"
                            stroke="#fff"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="text-[11px] leading-tight font-semibold tracking-[-0.01em] text-charcoal">
                          {cert.standard.replace("ISO ", "")}
                          <span className="block font-medium text-charcoal/55">:{cert.year}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>
    </PageTransition>
  );
}
