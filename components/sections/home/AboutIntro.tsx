import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { capacity, site } from "@/data/site";
import { IsoSeal } from "@/components/ui/IsoSeal";
import { certificationHref, certifications } from "@/data/certifications";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

const facts: { icon: IconName; label: string; value: string }[] = [
  { icon: "clock", label: "Established", value: `Since ${site.foundedYear}` },
  { icon: "pin", label: "Head office", value: "Kanpur, India" },
  {
    icon: "package",
    label: "Capacity",
    value: `${capacity.monthly.display} ${capacity.monthly.unit} / month`,
  },
];

const statements = [
  { label: "Mission", text: site.mission },
  { label: "Vision", text: site.vision },
];

/**
 * About (home): text column on the left, one large photo on the right with a slanted top-left edge.
 * Facts sit in a row with icons and dividers; two actions below. Mission and vision run full width underneath.
 */
export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="on-light relative overflow-hidden bg-white pt-10 pb-20 lg:pt-[56px] lg:pb-[120px]">
      <div className="container-x">
        <div className="grid grid-cols-12 items-center gap-y-14 lg:gap-x-16 lg:gap-y-0">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-charcoal/70">About NORTECH</p>
            </Reveal>
            <Reveal index={1}>
              <h2 id="about-title" className="mt-4 text-h2 font-bold sm:mt-5">
                Ferro molybdenum
                <br />
                manufacturer
                <span className="mt-2 block text-[1.28em] leading-[1.02] tracking-[-0.02em] text-scarlet sm:mt-3 sm:text-[1.7em] sm:leading-[1]">
                  in Kanpur since {site.foundedYear}.
                </span>
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-5 max-w-[46ch] text-[16px] leading-[1.55] text-charcoal/80 sm:mt-7 sm:text-[18px] sm:leading-[1.6] md:text-[20px]">
                Founded in {site.foundedYear} under the {site.parentGroup}. NORTECH is a ferro molybdenum manufacturer —
                also producing FeSiMg and NORMESH inoculants for steel, iron, automotive and engineering, shipped worldwide.
              </p>
            </Reveal>

            <Reveal index={3}>
              {/* Mobile: stacked rows so values don’t crush. sm+: original 3-column strip. */}
              <dl className="mt-8 grid grid-cols-1 gap-0 border-y border-charcoal/12 sm:mt-10 sm:grid-cols-3 sm:gap-y-6 sm:border-0">
                {facts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={`flex items-center gap-3.5 py-3.5 sm:flex-col sm:items-start sm:gap-3 sm:py-0 ${
                      i === 0
                        ? "sm:pr-5"
                        : "border-t border-charcoal/10 sm:border-t-0 sm:border-l sm:border-charcoal/12 sm:px-5"
                    }`}
                  >
                    <Icon name={fact.icon} className="size-5 shrink-0 text-scarlet sm:size-6" strokeWidth={1.6} aria-hidden="true" />
                    <div className="min-w-0">
                      <dt className="text-[11px] leading-none font-semibold tracking-[0.1em] text-charcoal/60 uppercase sm:text-[12px]">
                        {fact.label}
                      </dt>
                      <dd className="mt-1.5 font-display text-[15px] leading-snug font-semibold text-charcoal sm:mt-0 sm:text-[18px]">
                        {fact.value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal index={4} className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <ButtonLink href="/about" size="lg" className="h-12! w-full px-7 sm:h-[52px]! sm:w-auto">
                More about NORTECH
              </ButtonLink>
              <Link
                href="/why-us"
                className={buttonClasses(
                  "outlineDark",
                  "lg",
                  "h-12! w-full justify-center border-charcoal/25! px-7 hover:border-charcoal! sm:h-[52px]! sm:w-auto",
                )}
              >
                Why buyers choose us
              </Link>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <Reveal index={1} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-charcoal lg:aspect-[6/5] lg:[clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
                <Image
                  src="/images/about/foundry.webp"
                  alt="NORTECH plant workers in hard hats reviewing paperwork beside ferroalloy bags on the plant floor"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  quality={65}
                  placeholder="blur"
                  blurDataURL={DARK_IMAGE_BLUR}
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mission and vision: side-by-side (including mobile), full width under the split */}
        <Reveal index={5} className="mt-14 grid grid-cols-2 gap-x-5 border-t border-charcoal/12 pt-10 sm:mt-20 sm:gap-x-10 sm:pt-12 md:gap-x-16 lg:mt-28">
          {statements.map((item, i) => (
            <div key={item.label} className={i === 1 ? "border-l border-charcoal/12 pl-5 sm:pl-10 md:pl-16" : "pr-1"}>
              <h3 className="text-[11px] leading-none font-semibold tracking-[0.14em] text-scarlet uppercase sm:text-[12px]">
                {item.label}
              </h3>
              <span aria-hidden="true" className="mt-2.5 block h-0.5 w-5 bg-scarlet sm:mt-3 sm:w-6" />
              <p className="mt-3.5 max-w-[52ch] text-[14px] leading-[1.55] text-charcoal/75 sm:mt-5 sm:text-[17px] sm:leading-[1.65]">
                {item.text}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Certifications: plain row of seals under the About text */}
        <Reveal index={6} className="mt-10 border-t border-charcoal/12 pt-8 sm:mt-14 sm:pt-12 lg:mt-16">
          <ul
            aria-label="Certifications"
            className="grid w-full grid-cols-3 divide-x divide-charcoal/12 lg:flex lg:flex-row lg:justify-center lg:divide-x-0"
          >
            {certifications.map((cert) => (
              <li
                key={cert.standard}
                className="flex flex-col items-center px-1.5 text-center sm:px-3 lg:px-7 lg:text-left xl:px-14"
              >
                <Link
                  href={certificationHref(cert)}
                  className="group flex flex-col items-center gap-2 rounded-control outline-none transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-scarlet sm:gap-3 lg:flex-row lg:gap-4"
                  aria-label={`View ${cert.standard}:${cert.year} on About`}
                >
                  <span className="text-charcoal">
                    <IsoSeal className="size-11 sm:size-[68px] lg:size-[76px]" />
                  </span>
                  <span className="block font-display text-[12px] leading-tight font-semibold text-charcoal sm:text-[18px] sm:whitespace-nowrap lg:text-[20px]">
                    {cert.standard}
                    <span className="font-medium text-charcoal/55">:{cert.year}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
