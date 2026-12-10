import Image from "next/image";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { BrandElement } from "@/components/brand/BrandElement";
import { Parallax } from "@/components/brand/Parallax";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { QuickQuoteForm } from "@/components/form/QuickQuoteForm";
import { quoteHref, site } from "@/data/site";

type CtaBandProps = {
  withForm?: boolean;
  lead?: string;
};

/** The one large scarlet area on any page (guideline billboard, page 26). */
export function CtaBand({ withForm = true, lead = "Tell us the product, grade and quantity you need. We manufacture to your order." }: CtaBandProps) {
  return (
    <section
      id={withForm ? "quote-band" : undefined}
      aria-labelledby="cta-title"
      className="on-scarlet relative isolate overflow-x-hidden bg-scarlet text-white"
      style={{ backgroundColor: "#A21A1A" }}
    >
      {/* Keep pattern quiet — higher opacity washes #A21A1A toward pink. */}
      <BrandPattern tone="light" opacity={0.025} className="-z-20" />

      {/* Smaller brand N behind the worker */}
      <div className="pointer-events-none absolute top-1/2 -right-[8%] z-0 hidden w-[420px] -translate-y-[42%] md:block lg:right-[-2%] lg:w-[460px] xl:right-[4%] xl:w-[500px]">
        <Parallax distance={40}>
          <BrandElement className="w-full" colorClass="text-white" style={{ opacity: 0.95 }} />
        </Parallax>
      </div>

      {/* User cutout — larger, shifted down to meet the footer */}
      <div className="pointer-events-none absolute right-0 bottom-0 z-[1] hidden w-[360px] translate-y-5 lg:block xl:right-[4%] xl:w-[440px] xl:translate-y-6">
        <Image
          src="/images/brand/worker-mould.png"
          alt=""
          width={703}
          height={945}
          sizes="440px"
          className="block h-auto w-full origin-bottom object-contain object-bottom"
          priority
          unoptimized
        />
      </div>

      <div className="container-x relative z-[2] py-20 md:py-28 lg:py-32">
        <div className="max-w-[720px] md:max-w-[56%] lg:max-w-[640px]">
          <Reveal>
            <p className="eyebrow text-white">Request a quote</p>
          </Reveal>
          <Reveal index={1}>
            <h2 id="cta-title" className="mt-5 text-h2 font-bold">
              {site.tagline}
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-[48ch] text-lead text-white/90">{lead}</p>
          </Reveal>
          {!withForm ? (
            <Reveal index={3} className="mt-10">
              <ButtonLink href={quoteHref} variant="white" size="lg">
                Request a Quote
              </ButtonLink>
            </Reveal>
          ) : null}
        </div>
        {withForm ? (
          <Reveal index={3} className="mt-10 max-w-[1000px] lg:max-w-[64%]">
            <QuickQuoteForm />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
