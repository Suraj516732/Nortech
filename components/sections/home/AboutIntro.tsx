import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink, buttonClasses } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { IsoSeal } from "@/components/ui/IsoSeal";
import { certifications } from "@/data/certifications";

const facts: { icon: IconName; label: string; value: string }[] = [
  { icon: "clock", label: "Established", value: `Since ${site.foundedYear}` },
  { icon: "pin", label: "Head office", value: "Kanpur, India" },
  { icon: "globe", label: "Reach", value: "Supplying worldwide" },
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
    <section aria-labelledby="about-title" className="on-light relative overflow-hidden bg-white py-20 lg:py-[120px]">
      <div className="container-x">
        <div className="grid grid-cols-12 items-center gap-y-14 lg:gap-x-16 lg:gap-y-0">
          <div className="col-span-12 lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-charcoal/70">About NORTECH</p>
            </Reveal>
            <Reveal index={1}>
              <h2 id="about-title" className="mt-5 text-h2 font-bold lg:text-[length:clamp(36px,3.6vw,56px)]!">
                Noble ferro alloys,
                <br />
                made in Kanpur
                <span className="block text-scarlet">since {site.foundedYear}.</span>
              </h2>
            </Reveal>
            <Reveal index={2}>
              <p className="mt-7 max-w-[46ch] text-[18px] leading-[1.6] text-charcoal/80 sm:text-[20px]">
                Founded in {site.foundedYear} under the {site.parentGroup}, NORTECH makes noble ferro alloys in Kanpur for the
                steel, iron, automotive and engineering industries, in India and worldwide.
              </p>
            </Reveal>

            <Reveal index={3}>
              <dl className="mt-10 grid grid-cols-3 gap-y-6">
                {facts.map((fact, i) => (
                  <div
                    key={fact.label}
                    className={`flex flex-col gap-3 ${i === 0 ? "pr-2 sm:pr-5" : "border-l border-charcoal/12 px-2.5 sm:px-5"}`}
                  >
                    <Icon name={fact.icon} className="size-6 text-scarlet" strokeWidth={1.6} aria-hidden="true" />
                    <dt className="text-[11px] leading-none font-semibold tracking-[0.1em] whitespace-nowrap text-charcoal/60 uppercase sm:text-[12px]">
                      {fact.label}
                    </dt>
                    <dd className="font-display text-[16px] leading-snug font-semibold text-charcoal sm:text-[18px]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal index={4} className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/about" size="lg" className="h-[52px]! px-7">
                More about NORTECH
              </ButtonLink>
              <Link
                href="/about"
                className={buttonClasses("outlineDark", "lg", "h-[52px]! border-charcoal/25! px-7 hover:border-charcoal!")}
              >
                <Icon name="play" className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
                Company Overview
              </Link>
            </Reveal>
          </div>

          <div className="col-span-12 lg:col-span-6">
            <Reveal index={1} className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-charcoal [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)] lg:aspect-[6/5]">
                <Image
                  src="/images/about/foundry.jpg"
                  alt="Foundry worker pouring molten metal into moulds at the NORTECH plant"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>

        {/* Mission and vision: full-width row under the split, so the text does not stack on the left */}
        <Reveal index={5} className="mt-20 grid gap-10 border-t border-charcoal/12 pt-12 md:grid-cols-2 md:gap-x-16 lg:mt-28">
          {statements.map((item, i) => (
            <div key={item.label} className={i === 1 ? "md:border-l md:border-charcoal/12 md:pl-16" : ""}>
              <h3 className="text-[12px] leading-none font-semibold tracking-[0.14em] text-scarlet uppercase">{item.label}</h3>
              <span aria-hidden="true" className="mt-3 block h-0.5 w-6 bg-scarlet" />
              <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.65] text-charcoal/75">{item.text}</p>
            </div>
          ))}
        </Reveal>

        {/* Certifications: plain row of seals under the About text */}
        <Reveal index={6} className="mt-14 border-t border-charcoal/12 pt-12 lg:mt-16">
          <ul
            aria-label="Certifications"
            className="mx-auto flex w-fit flex-col gap-8 sm:grid sm:w-full sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-charcoal/12 lg:flex lg:flex-row lg:justify-center"
          >
            {certifications.map((cert) => (
              <li key={cert.standard} className="flex items-center gap-4 sm:flex-col sm:gap-3 sm:px-3 sm:text-center lg:flex-row lg:gap-4 lg:px-7 lg:text-left xl:px-14">
                <span className="text-charcoal">
                  <IsoSeal className="size-[68px] lg:size-[76px]" />
                </span>
                <span>
                  <span className="block font-display text-[20px] leading-tight font-semibold whitespace-nowrap text-charcoal">
                    {cert.standard}
                    <span className="font-medium text-charcoal/55">:{cert.year}</span>
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-snug text-charcoal/70">{cert.scope}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
