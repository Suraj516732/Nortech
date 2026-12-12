import Image from "next/image";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { BrandElement } from "@/components/brand/BrandElement";
import { Parallax } from "@/components/brand/Parallax";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { QuickQuoteForm } from "@/components/form/QuickQuoteForm";
import { quoteHref } from "@/data/site";

type CtaBandProps = {
  withForm?: boolean;
  lead?: string;
};

/** The one large scarlet area on any page (guideline billboard, page 26). */
export function CtaBand({
  withForm = true,
  lead = "NORTECH is a ferro molybdenum manufacturer in Kanpur. Tell us the product, grade and quantity you need.",
}: CtaBandProps) {
  return (
    <section
      id={withForm ? "quote-band" : undefined}
      aria-labelledby="cta-title"
      className="on-scarlet relative isolate overflow-x-clip bg-scarlet text-white"
      style={{ backgroundColor: "#A21A1A" }}
    >
      {/* Keep pattern quiet — higher opacity washes #A21A1A toward pink. */}
      <BrandPattern tone="light" opacity={0.025} className="-z-20" />

      {/* Smaller brand N behind the worker — desktop only so tablet form stays clear */}
      <div className="pointer-events-none absolute top-1/2 -right-[8%] z-0 hidden w-[420px] -translate-y-[42%] lg:block lg:right-[-2%] lg:w-[460px] xl:right-[4%] xl:w-[500px]">
        <Parallax distance={40}>
          <BrandElement className="w-full" colorClass="text-white" style={{ opacity: 0.95 }} />
        </Parallax>
      </div>

      {/* User cutout — larger, shifted down to meet the footer */}
      <div className="pointer-events-none absolute right-0 bottom-0 z-[1] hidden w-[360px] translate-y-5 xl:block xl:right-[4%] xl:w-[440px] xl:translate-y-6">
        <Image
          src="/images/brand/worker-mould-final.webp"
          alt=""
          width={703}
          height={945}
          sizes="440px"
          className="block h-auto w-full origin-bottom object-contain object-bottom"
          loading="lazy"
        />
      </div>

      <div className="container-x relative z-[2] py-10 max-md:py-10 sm:py-20 md:py-28 lg:py-32">
        <div className="max-w-[720px] lg:max-w-[560px] xl:max-w-[640px]">
          <Reveal>
            <p className="eyebrow text-white/90">Request a quote</p>
          </Reveal>
          <Reveal index={1}>
            {/* All-white on scarlet — charcoal accents muddy the brand red. Break the line for punch. */}
            <h2
              id="cta-title"
              className="mt-4 text-h2 font-bold text-white max-md:mt-3 max-md:text-[28px] max-md:leading-[1.12] sm:mt-5"
            >
              We Manufacture,
              <br />
              <span className="text-white/70">Not Just </span>
              Supply.
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.55] text-white/80 max-md:mt-3 max-md:text-[14px] sm:mt-6 sm:text-lead sm:text-white/90">
              {lead}
            </p>
          </Reveal>
          {!withForm ? (
            <Reveal index={3} className="mt-5 max-md:mt-5 sm:mt-10">
              <ButtonLink
                href={quoteHref}
                variant="white"
                className="max-md:!h-10 max-md:!gap-1.5 max-md:!px-4 max-md:!text-[13px] max-md:[&_svg]:!size-3.5 !h-11 !gap-2 !px-5 !text-[14px] sm:!h-12 sm:!px-6 sm:!text-[15px] md:!h-14 md:!px-8 md:!text-base [&_svg]:!size-4 sm:[&_svg]:!size-[18px]"
              >
                Request a Quote
              </ButtonLink>
            </Reveal>
          ) : null}
        </div>
        {withForm ? (
          <Reveal index={3} className="mt-7 w-full max-w-[720px] sm:mt-10 lg:max-w-[640px] xl:max-w-[720px]">
            <QuickQuoteForm />
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
