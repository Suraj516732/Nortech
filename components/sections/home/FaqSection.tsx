import Link from "next/link";
import { BrandElement } from "@/components/brand/BrandElement";
import { Parallax } from "@/components/brand/Parallax";
import { ButtonLink } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/ui/JsonLd";
import { FaqExplorer } from "@/components/sections/home/FaqExplorer";
import { faqs } from "@/data/faq";
import { quoteHref, site } from "@/data/site";
import type { Faq } from "@/data/products";

export function faqJsonLd(items: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

const channels: { icon: IconName; label: string; value: string; href: string; external?: boolean }[] = [
  { icon: "phone", label: "Call", value: site.contact.phone, href: site.contact.phoneHref },
  { icon: "whatsapp", label: "WhatsApp", value: "Chat on WhatsApp", href: site.contact.whatsappHref, external: true },
  { icon: "mail", label: "Email", value: site.contact.email, href: site.contact.emailHref },
];

export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="on-light section-y bg-white">
      <div className="container-x">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-x-12 xl:gap-x-16">
          {/* Left: contact card. It stays in place and matches the height of the list on desktop; compact block on mobile. */}
          <div className="lg:col-span-5">
            <div className="lg:h-full">
              <Reveal className="lg:h-full">
                <article className="on-dark relative isolate overflow-hidden rounded-card bg-charcoal p-6 text-white sm:p-8 lg:h-full lg:p-9 lg:pb-[150px]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-28 -right-20 -z-10 hidden w-[300px] sm:block lg:top-auto lg:-right-[100px] lg:-bottom-[215px] lg:w-[340px]"
                  >
                    <Parallax distance={14}>
                      <BrandElement className="w-full" colorClass="text-scarlet" style={{ opacity: 0.9 }} />
                    </Parallax>
                  </div>

                  <p className="eyebrow text-white/70">FAQ</p>
                  <h2
                    id="faq-title"
                    className="mt-4 font-display text-[clamp(34px,3.6vw,52px)] leading-[1.06] font-bold tracking-[-0.015em] text-white"
                  >
                    Answers before you ask.
                  </h2>
                  <p className="mt-4 max-w-[32ch] text-[17px] leading-relaxed text-white/70">
                    Minimum order, lead time, packing and certification.
                  </p>

                  {/* Desktop: full contact stack */}
                  <ul className="mt-6 hidden gap-0.5 lg:grid" aria-label="Contact options">
                    {channels.map((channel) => (
                      <li key={channel.label}>
                        <a
                          href={channel.href}
                          {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group/row flex items-center gap-4 rounded-control p-2.5 transition-colors duration-200 hover:bg-white/[0.06] focus-visible:bg-white/[0.06]"
                        >
                          <span className="grid size-10 shrink-0 place-items-center rounded-tile bg-white/10">
                            <Icon name={channel.icon} className="size-5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block text-[13px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                              {channel.label}
                            </span>
                            <span className="block truncate font-semibold">{channel.value}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className="ml-auto grid size-8 shrink-0 -translate-x-2 place-items-center rounded-full bg-scarlet text-white opacity-0 transition-[opacity,transform] duration-200 ease-precise group-hover/row:translate-x-0 group-hover/row:opacity-100 group-focus-visible/row:translate-x-0 group-focus-visible/row:opacity-100"
                          >
                            <Icon name="arrow-right" className="size-4" strokeWidth={1.8} />
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 hidden lg:block">
                    <ButtonLink href={quoteHref} className="w-full">
                      Request a Quote
                    </ButtonLink>
                  </div>

                  {/* Mobile and tablet: one compact row */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 lg:hidden">
                    <a
                      href={site.contact.phoneHref}
                      aria-label={`Call ${site.contact.phone}`}
                      className="grid size-11 place-items-center rounded-control border border-white/25 text-white transition-colors hover:bg-white/10"
                    >
                      <Icon name="phone" className="size-5" />
                    </a>
                    <a
                      href={site.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat with NORTECH on WhatsApp"
                      className="grid size-11 place-items-center rounded-control border border-white/25 text-white transition-colors hover:bg-white/10"
                    >
                      <Icon name="whatsapp" className="size-5" />
                    </a>
                    <ButtonLink href={quoteHref} icon={null} className="min-w-[10rem] flex-1">
                      Request a Quote
                    </ButtonLink>
                  </div>

                  <p className="mt-4 text-[14px] text-white/60 [@media(max-height:760px)]:hidden">Mon – Sat, 10 am – 7 pm</p>
                </article>
              </Reveal>
            </div>
          </div>

          {/* Right: filters, search and accordion */}
          <div className="lg:col-span-7">
            <FaqExplorer items={faqs} />
          </div>
        </div>

        <Reveal className="mt-10 lg:mt-14">
          <div className="flex flex-col gap-3 rounded-card bg-tint px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <p className="font-semibold">Can’t find your answer?</p>
            <Link
              href={quoteHref}
              className="group/link inline-flex items-center gap-2 font-semibold text-scarlet underline-offset-4 decoration-2 hover:underline"
            >
              Send us your requirement
              <Icon
                name="arrow-right"
                className="size-4 transition-transform duration-200 group-hover/link:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </div>
        </Reveal>
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </section>
  );
}
