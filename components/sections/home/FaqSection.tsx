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
        <Reveal className="mx-auto max-w-[760px] text-center">
          <p className="eyebrow inline-flex items-center gap-3 text-scarlet">
            <span aria-hidden="true" className="h-px w-6 bg-scarlet" />
            FAQ
            <span aria-hidden="true" className="h-px w-6 bg-scarlet" />
          </p>
          <h2
            id="faq-title"
            className="mt-5 font-display text-[clamp(34px,4.2vw,56px)] leading-[1.06] font-bold tracking-[-0.015em] text-charcoal"
          >
            Answers before you <span className="text-scarlet">ask.</span>
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-charcoal/75 sm:text-[19px]">
            Quick answers about ordering, quality, shipping and more.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 xl:gap-x-14">
          {/* Left: dark contact card */}
          <div className="lg:col-span-5">
            <Reveal className="h-full">
              <article className="on-dark relative isolate flex h-full flex-col overflow-hidden rounded-card bg-charcoal p-7 text-white sm:p-8 lg:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-14 -bottom-16 -z-10 h-64 w-80 opacity-40 [mask-image:radial-gradient(closest-side,#000,transparent)]"
                >
                  <Image src="/images/products/coal-texture.jpg" alt="" fill sizes="320px" className="object-cover" />
                </span>

                <span className="grid size-12 place-items-center rounded-tile bg-scarlet text-white">
                  <Icon name="phone" className="size-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-6 font-display text-[26px] leading-tight font-bold text-white">Still have a question?</h3>
                <p className="mt-3 max-w-[36ch] text-[16px] leading-relaxed text-white/70">
                  Talk to our team for product details, quotations or custom requirements.
                </p>

                <ul className="mt-8 flex flex-1 flex-col gap-3" aria-label="Contact options">
                  {channels.map((channel) => (
                    <li key={channel.label} className="flex flex-1">
                      <a
                        href={channel.href}
                        {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="group/row flex flex-1 items-center gap-4 rounded-tile border border-white/10 bg-white/[0.03] p-4 transition-colors duration-200 hover:bg-white/[0.07] focus-visible:bg-white/[0.07]"
                      >
                        <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-white/10">
                          <Icon name={channel.icon} className="size-5" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[12px] font-semibold tracking-[0.14em] text-white/60 uppercase">{channel.label}</span>
                          <span className="block truncate font-semibold">{channel.value}</span>
                        </span>
                      </a>
                    </li>
                  ))}
                  <li className="flex flex-1">
                    <div className="flex flex-1 items-center gap-4 rounded-tile border border-white/10 bg-white/[0.03] p-4">
                      <span className="grid size-11 shrink-0 place-items-center rounded-tile bg-white/10">
                        <Icon name="pin" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[12px] font-semibold tracking-[0.14em] text-white/60 uppercase">Head office</span>
                        {site.contact.address.lines.map((line) => (
                          <span key={line} className="block font-semibold">
                            {line}
                          </span>
                        ))}
                      </span>
                    </div>
                  </li>
                </ul>

                <ButtonLink href={quoteHref} className="mt-8 w-full">
                  Request a Quote
                </ButtonLink>

                <p className="mt-auto flex items-center gap-2 pt-7 text-[14px] text-white/60">
                  <Icon name="clock" className="size-4" />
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

        <Reveal className="mt-10 lg:mt-14">
          <div className="flex flex-col gap-3 rounded-card bg-tint px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-8">
            <p className="font-semibold">Can’t find your answer?</p>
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
