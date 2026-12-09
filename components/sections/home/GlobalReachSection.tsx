import { GlobalReachMap } from "@/components/sections/home/GlobalReachMap";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";
import { EXPORT_MARKETS } from "@/data/exportMarkets";

/** The names are repeated so one copy is always wider than the screen and the loop never shows a gap. */
const REPEATS = 2;

export function GlobalReachSection() {
  return (
    <section aria-labelledby="reach-title" className="on-light relative isolate overflow-hidden bg-white py-20 lg:py-[120px]">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-charcoal/70">Global supply</p>
        </Reveal>
        <Reveal index={1}>
          <h2 id="reach-title" className="mt-5 max-w-[18ch] text-[clamp(34px,6vw,72px)] leading-[1.05] font-bold tracking-[-0.015em]">
            Manufactured in India.
            <span className="block text-scarlet">Trusted worldwide.</span>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-6 max-w-[48ch] text-[18px] leading-[1.6] text-charcoal/80 sm:text-[19px]">
            From our Kanpur plant we supply steel, iron, automotive and engineering buyers in India and overseas.
          </p>
        </Reveal>

        {/* Map, centred, with the hub and the export markets */}
        <Reveal index={3} className="mx-auto mt-14 w-full max-w-[960px] lg:mt-16">
          <GlobalReachMap />
        </Reveal>

        {/* Export markets (placeholder data): plain names drifting like the client logos, same width as the map, edges faded */}
        <Reveal index={4} className="mx-auto mt-8 w-full max-w-[960px]">
          <Marquee label="Export markets">
            {Array.from({ length: REPEATS }).flatMap((_, copy) =>
              EXPORT_MARKETS.map((market) => (
                <li
                  key={`${copy}-${market.name}`}
                  aria-hidden={copy > 0 ? true : undefined}
                  className="px-5 font-sans text-[15px] leading-none font-semibold tracking-[0.02em] whitespace-nowrap text-charcoal/65 md:px-7"
                >
                  {market.name}
                </li>
              )),
            )}
          </Marquee>
        </Reveal>
      </div>
    </section>
  );
}
