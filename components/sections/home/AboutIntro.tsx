import { Reveal } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/data/site";
import { AboutMedia } from "./AboutMedia";

const facts = [
  { label: "Established", value: `Since ${site.foundedYear}` },
  { label: "Head office", value: "Kanpur, India" },
  { label: "Reach", value: "Supplying worldwide" },
];

const statements = [
  { label: "Mission", text: site.mission },
  { label: "Vision", text: site.vision },
];

export function AboutIntro() {
  return (
    <section aria-labelledby="about-title" className="on-light relative overflow-hidden bg-white py-20 lg:py-[120px]">
      <div className="container-x grid grid-cols-12 items-center gap-y-14 lg:gap-x-16 lg:gap-y-0">
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <p className="eyebrow text-charcoal/70">About NORTECH</p>
          </Reveal>
          <Reveal index={1}>
            <h2
              id="about-title"
              className="mt-5 text-h2 font-bold lg:text-[length:clamp(36px,3.5vw,52px)]!"
            >
              Noble ferro alloys, made in Kanpur since {site.foundedYear}.
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-7 max-w-[52ch] text-[17px] leading-[1.6] text-charcoal/85 sm:text-[20px]">
              Founded in {site.foundedYear} under the {site.parentGroup}, NORTECH makes noble ferro alloys in Kanpur for the
              steel, iron, automotive and engineering industries, in India and worldwide.
            </p>
          </Reveal>
          <Reveal index={3}>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-[1.65] text-charcoal/65 sm:text-[17px]">
              We control the process from reduction to packing, so the grade, size and packing you order is what arrives at
              your plant.
            </p>
          </Reveal>

          {/* Facts: three compact items split by 1px dividers */}
          <Reveal index={4}>
            <dl className="mt-10 grid grid-cols-3">
              {facts.map((fact, i) => (
                <div key={fact.label} className={i === 0 ? "pr-3 sm:pr-5" : "border-l border-charcoal/12 px-3 sm:px-5"}>
                  <dt className="text-[12px] leading-none font-semibold tracking-[0.14em] text-charcoal/60 uppercase">
                    {fact.label}
                  </dt>
                  <dd className="mt-2.5 font-display text-[17px] leading-snug font-medium text-charcoal sm:text-[20px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Mission / Vision: plain two-column block, no cards */}
          <Reveal index={5}>
            <div className="mt-10 grid border-t border-charcoal/12 pt-8 md:grid-cols-2">
              {statements.map((item, i) => (
                <div
                  key={item.label}
                  className={
                    i === 0
                      ? "md:pr-8"
                      : "mt-8 border-t border-charcoal/12 pt-8 md:mt-0 md:border-t-0 md:border-l md:pt-0 md:pl-8"
                  }
                >
                  <h3 className="font-sans text-[12px] leading-none font-semibold tracking-[0.14em] text-scarlet uppercase">
                    {item.label}
                  </h3>
                  <span aria-hidden="true" className="mt-2.5 block h-0.5 w-6 bg-scarlet" />
                  <p className="mt-4 text-[16px] leading-[1.65] text-charcoal/75 md:text-[17px]">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal index={6} className="mt-10">
            <ButtonLink href="/about" variant="outlineDark" className="h-[52px]! w-full border-charcoal! px-7 sm:w-auto">
              More about NORTECH
            </ButtonLink>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <AboutMedia />
        </div>
      </div>
    </section>
  );
}
