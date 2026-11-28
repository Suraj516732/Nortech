import { Suspense } from "react";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { Icon, type IconName } from "@/components/ui/Icon";
import { IsoBadge } from "@/components/ui/IsoBadge";
import { QuoteForm } from "@/components/form/QuoteForm";
import { QuoteFormFromParams } from "@/components/form/QuoteFormFromParams";
import { certifications } from "@/data/certifications";
import { site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact and request a quote",
  description:
    "Request a quote or datasheet for ferro molybdenum, ferro silicon magnesium or NORMESH inoculants. NORTECH Ferro Alloys, Panki Industrial Area, Kanpur. +91 96211 70133.",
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
        lead={`Tell us the product, grade and quantity. Minimum order is ${site.moq.label}.`}
        image={{ src: "/images/process/ingot.jpg", alt: "" }}
        crumbs={[{ label: "Contact" }]}
      />

      <section aria-label="Quote form and contact details" className="on-light bg-tint pb-24 md:pb-32">
        <div className="container-x grid gap-6 lg:grid-cols-[1.45fr_1fr] lg:items-start">
          <div id="quote" className="relative z-10 -mt-10 scroll-mt-28 rounded-card bg-white p-6 shadow-[0_30px_80px_-40px_rgb(20_20_20/0.45)] sm:p-10 md:-mt-16 lg:p-12">
            <h2 className="font-display text-h3 font-bold">Your enquiry</h2>
            <p className="mt-2 text-charcoal/75">Fields marked with * are required.</p>
            <div className="mt-8">
              <Suspense fallback={<QuoteForm />}>
                <QuoteFormFromParams />
              </Suspense>
            </div>
          </div>

          <aside aria-label="Contact details" className="grid gap-6 lg:sticky lg:top-28 lg:mt-0">
            <div className="on-dark relative isolate overflow-hidden rounded-card bg-charcoal p-8 text-white md:p-10 lg:-mt-16">
              <h2 className="font-display text-h4 font-bold">Talk to us directly</h2>
              <ul className="mt-6 grid gap-3">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      {...(channel.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-4 rounded-control border border-white/10 p-4 transition-colors hover:border-white/40 hover:bg-white/[0.05]"
                    >
                      <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-white/10">
                        <Icon name={channel.icon} className="size-5" />
                      </span>
                      <span>
                        <span className="block text-label font-semibold tracking-[0.14em] text-white/70 uppercase">{channel.label}</span>
                        <span className="block font-semibold">{channel.value}</span>
                      </span>
                      <Icon name="arrow-right" className="ml-auto size-5 text-white/60 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-card bg-white p-8 md:p-10">
              <div className="flex items-start gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-scarlet text-white">
                  <Icon name="pin" className="size-5" />
                </span>
                <address className="not-italic">
                  <span className="block font-display text-h4 font-bold">{site.contact.address.label}</span>
                  <span className="mt-1 block text-charcoal/80">{site.legalName}</span>
                  {site.contact.address.lines.map((line) => (
                    <span key={line} className="block text-charcoal/80">
                      {line}
                    </span>
                  ))}
                </address>
              </div>
              <a
                href={site.contact.address.mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-scarlet underline-offset-4 hover:underline"
              >
                Open in Google Maps
                <Icon name="arrow-right" className="size-4" />
              </a>

              <div className="mt-8 border-t border-charcoal/10 pt-8">
                <div className="flex items-center gap-3">
                  <Icon name="clock" className="size-5 text-scarlet" />
                  <h3 className="font-display text-h4 font-bold">Working hours</h3>
                </div>
                <dl className="mt-4 grid gap-2">
                  {site.contact.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-6">
                      <dt className="text-charcoal/75">{row.days}</dt>
                      <dd className="font-semibold">{row.time}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <ul className="mt-8 grid gap-3 border-t border-charcoal/10 pt-8" aria-label="Certifications">
                {certifications.map((cert) => (
                  <li key={cert.standard}>
                    <IsoBadge cert={cert} size="sm" />
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  );
}
