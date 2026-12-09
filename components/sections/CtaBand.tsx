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
      className="on-scarlet relative isolate overflow-hidden bg-scarlet text-white"
      style={{ backgroundColor: "#A21A1A" }}
    >
      {/* Keep pattern quiet — higher opacity washes #A21A1A toward pink. */}
      <BrandPattern tone="light" opacity={0.025} className="-z-20" />
      <div className="pointer-events-none absolute top-1/2 -right-[14%] -z-10 hidden w-[620px] -translate-y-1/2 md:block lg:right-[-4%] xl:right-[2%]">
        <Parallax distance={50}>
          <BrandElement className="w-full" colorClass="text-white" style={{ opacity: 0.95 }} />
        </Parallax>
      </div>
      <div className="pointer-events-none absolute right-[6%] bottom-0 -z-10 hidden w-[300px] lg:block xl:right-[12%] xl:w-[340px]">
        <Image
          src="/images/brand/worker-red.webp"
          alt=""
          width={387}
          height={635}
          sizes="340px"
          className="h-auto w-full"
        />
      </div>

      <div className="container-x py-20 md:py-28 lg:py-32">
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
