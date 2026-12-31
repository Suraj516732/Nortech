import { BrandPattern } from "@/components/brand/BrandPattern";
import { CredentialsCard } from "@/components/sections/CredentialsCard";
import { GlobalReachMap } from "@/components/sections/home/GlobalReachMap";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { EXPORT_MARKETS, PLANT_CITIES } from "@/data/exportMarkets";
import { whyCredentials } from "@/data/whyUs";

/** The names are repeated so one copy is always wider than the screen and the loop never shows a gap. */
const REPEATS = 2;

/** Home: map left, scarlet credentials card on the side. */
export function GlobalReachSection() {
  const { claims, stats } = whyCredentials;

  return (
    <section aria-labelledby="reach-title" className="on-light relative isolate overflow-hidden bg-white pt-14 pb-8 sm:py-20 lg:py-[120px]">
      <BrandPattern tone="dark" opacity={0.035} className="-z-10" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-charcoal/70">Global value chain</p>
        </Reveal>
        <Reveal index={1}>
          <h2 id="reach-title" className="mt-5 max-w-[18ch] text-h2 font-bold">
            Manufactured in India.
            <span className="block text-scarlet">Trusted worldwide.</span>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-5 max-w-[48ch] text-[16px] leading-[1.55] text-charcoal/80 sm:mt-6 sm:text-[18px] sm:leading-[1.6] md:text-[19px]">
            From our plants across India we supply steel, iron, automotive and engineering buyers at home and overseas.
          </p>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10 xl:gap-14">
          <Reveal index={3} className="min-w-0">
            <div className="mx-auto w-full max-w-[760px] lg:mx-0 lg:max-w-none">
              <GlobalReachMap />
            </div>

            <div className="mt-6 border-t border-charcoal/10 pt-5 text-center sm:mt-8 sm:pt-6">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-scarlet uppercase sm:text-[12px]">
                Corporate and branch offices
              </p>
              <ul className="mt-3 flex flex-wrap items-center justify-center gap-x-1 gap-y-2 sm:mt-3.5 sm:gap-x-0">
                {PLANT_CITIES.map((city, i) => (
                  <li key={city} className="flex items-center text-[14px] font-semibold text-charcoal sm:text-[15px]">
                    {i > 0 ? <span className="mx-2.5 text-charcoal/25 sm:mx-3" aria-hidden="true">·</span> : null}
                    {city}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 sm:mt-7">
              <Marquee label="Export markets" className="py-0" mobileDuration={90}>
                {Array.from({ length: REPEATS }).flatMap((_, copy) =>
                  EXPORT_MARKETS.map((market) => (
                    <li
                      key={`${copy}-${market.name}`}
                      aria-hidden={copy > 0 ? true : undefined}
                      className="px-3 font-sans text-[12px] leading-none font-semibold tracking-[0.02em] whitespace-nowrap text-charcoal/65 sm:px-5 sm:text-[15px] md:px-7"
                    >
                      {market.name}
                    </li>
                  )),
                )}
              </Marquee>
            </div>
          </Reveal>

          <Reveal index={4} className="mx-auto w-fit max-md:mt-2 lg:mx-0 lg:justify-self-end">
            <CredentialsCard claims={claims} stats={stats} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
