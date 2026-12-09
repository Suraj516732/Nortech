import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { whyReasons } from "@/data/whyUs";
import { site } from "@/data/site";

/** Compact home strip: four reasons + link to the full Why NORTECH page. */
export function WhyStrip() {
  const items = whyReasons.slice(0, 4);
  return (
    <section aria-labelledby="why-title" className="on-light section-y bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <Reveal>
              <p className="eyebrow text-charcoal/70">Why NORTECH</p>
            </Reveal>
            <Reveal index={1}>
              <h2 id="why-title" className="mt-5 text-h2 font-bold">
                {site.tagline}
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-5 max-w-[48ch] text-lead text-charcoal/75">
                Manufacturer control, order checks and a direct line to the plant team.
              </p>
            </Reveal>
          </div>
          <Reveal index={2} className="shrink-0">
            <ButtonLink href="/why-us" variant="outlineDark" className="h-[52px]! px-7">
              Why buyers choose us
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="mt-14 grid gap-10 border-t border-charcoal/10 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {items.map((reason, i) => (
            <Reveal as="li" key={reason.number} index={i}>
              <p className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase">{reason.number}</p>
              <h3 className="mt-3 font-display text-[22px] leading-tight font-bold">{reason.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-charcoal/70">{reason.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal index={4} className="mt-10 lg:hidden">
          <Link href="/why-us" className="font-semibold text-scarlet underline-offset-4 hover:underline">
            Read why NORTECH →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
