import Image from "next/image";
import Link from "next/link";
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

/**
 * FAQ (home): centred intro, then a dark contact card on the left and the filterable accordion on the right.
 * Plain white background.
 */
export function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="on-light section-y relative isolate overflow-hidden bg-white">
      <div className="container-x">
        <Reveal className="max-w-[720px]">
          <p className="eyebrow text-charcoal/70">FAQ</p>
          <h2 id="faq-title" className="mt-5 text-h2 font-bold text-charcoal">
            Answers before you <span className="text-scarlet">ask.</span>
          </h2>
          <p className="mt-4 max-w-[48ch] text-lead text-charcoal/75 sm:mt-5">
            Ordering, quality, packing and shipping — the questions buyers ask first.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          {/* Left: dark contact card */}
          <div className="lg:col-span-5">
            <Reveal className="h-full">
              <article className="on-dark relative isolate flex h-full flex-col overflow-hidden rounded-card bg-charcoal p-5 text-white sm:p-8 lg:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-16 -z-10 h-64 w-80 opacity-40 [mask-image:radial-gradient(closest-side,#000,transparent)]"
                >
                  <Image src="/images/products/coal-texture.webp" alt="" fill sizes="320px" quality={65} className="object-cover" />
                </span>

                <span className="grid size-9 place-items-center rounded-tile bg-scarlet text-white sm:size-12">
                  <Icon name="phone" className="size-[18px] sm:size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-4 font-display text-[22px] leading-tight font-bold text-white sm:mt-6 sm:text-[26px]">
                  Still have a question?
                </h3>
                <p className="mt-2 max-w-[36ch] text-[14px] leading-snug text-white/70 sm:mt-3 sm:text-[16px] sm:leading-relaxed">
                  Talk to our team for product details, quotations or custom requirements.
                </p>

                <ul className="mt-5 flex flex-col gap-2 sm:mt-8 sm:flex-1 sm:gap-3" aria-label="Contact options">
                  {channels.map((channel) => (
                    <li key={channel.label} className="min-w-0">
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group/row flex min-w-0 items-center gap-3 rounded-tile border border-white/10 bg-white/[0.03] p-3 transition-colors duration-200 hover:bg-white/[0.07] focus-visible:bg-white/[0.07] sm:gap-4 sm:p-4"
                      >
                        <span className="grid size-9 shrink-0 place-items-center rounded-tile bg-white/10 sm:size-11">
                          <Icon name={channel.icon} className="size-4 sm:size-5" />
                        </span>
                        <span className="min-w-0 flex-1 overflow-hidden">
                          <span className="block text-[10px] font-semibold tracking-[0.12em] text-white/60 uppercase sm:text-[12px] sm:tracking-[0.14em]">
                            {channel.label}
                          </span>
                          <span className="block truncate text-[13px] font-semibold sm:text-base">{channel.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  {[site.contact.address, site.contact.regionalOffice].map((office) => (
                    <li key={office.label} className="min-w-0">
                      <div className="flex min-w-0 items-start gap-3 rounded-tile border border-white/10 bg-white/[0.03] p-3 sm:items-center sm:gap-4 sm:p-4">
                        <span className="grid size-9 shrink-0 place-items-center rounded-tile bg-white/10 sm:size-11">
                          <Icon name="pin" className="size-4 sm:size-5" />
                        </span>
                        <span className="min-w-0 flex-1 overflow-hidden">
                          <span className="block text-[10px] font-semibold tracking-[0.12em] text-white/60 uppercase sm:text-[12px] sm:tracking-[0.14em]">
                            {office.label}
                          </span>
                          <span className="mt-0.5 block text-[13px] leading-snug font-semibold sm:mt-0 sm:text-base sm:leading-normal">
                            {office.lines.join(", ")}
                          </span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>

                <ButtonLink href={quoteHref} className="mt-5 h-11! w-full text-[14px] sm:mt-8 sm:h-14! sm:text-base">
                  Request a Quote
                </ButtonLink>

                <p className="mt-4 flex items-center gap-2 text-[12px] text-white/60 sm:mt-auto sm:pt-7 sm:text-[14px]">
                  <Icon name="clock" className="size-3.5 sm:size-4" />
                  Mon – Sat, 10 am – 7 pm
                </p>
              </article>
            </Reveal>
          </div>

          {/* Right: filters, search and accordion */}
          <div className="lg:col-span-7">
            <FaqExplorer items={faqs} />
          </div>
        </div>

        <Reveal className="mt-8 sm:mt-10 lg:mt-14">
          <div className="flex flex-col gap-2 rounded-card bg-tint px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-6 sm:py-5 md:px-8">
            <p className="text-[14px] font-semibold sm:text-base">Can’t find your answer?</p>
            <Link
              href={quoteHref}
              className="group/link inline-flex items-center gap-2 font-semibold text-scarlet underline-offset-4 decoration-2 hover:underline"
            >
              Send us your requirement
              <Icon name="arrow-right" className="size-4 transition-transform duration-200 group-hover/link:translate-x-1" strokeWidth={1.8} />
            </Link>
          </div>
        </Reveal>
      </div>
      <JsonLd data={faqJsonLd(faqs)} />
    </section>
  );
}
