import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Map artwork: CC BY 4.0, from @svg-maps/world (viewBox 0 0 1010 666).
 * Positions below are in the same viewBox units.
 */
const MAP_W = 1010;
const MAP_H = 666;
const HUB = { x: 708, y: 392 }; // Kanpur, India

/**
 * PLACEHOLDER export markets. Replace with the confirmed list of countries
 * (name and the x/y position inside the map viewBox).
 */
const EXPORT_MARKETS: { name: string; x: number; y: number }[] = [
  { name: "Germany", x: 505, y: 296 },
  { name: "United States", x: 144, y: 306 },
  { name: "Brazil", x: 323, y: 505 },
  { name: "South Africa", x: 550, y: 562 },
  { name: "UAE", x: 627, y: 394 },
  { name: "Saudi Arabia", x: 602, y: 392 },
  { name: "Turkey", x: 574, y: 345 },
  { name: "Vietnam", x: 775, y: 415 },
  { name: "Japan", x: 854, y: 357 },
  { name: "Indonesia", x: 810, y: 470 },
];

/** The names are repeated so one copy is always wider than the screen and the loop never shows a gap. */
const REPEATS = 2;

const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(2)}%`;

/** Curved line from the hub to a market, bowing upward. */
function arc(to: { x: number; y: number }) {
  const mx = (HUB.x + to.x) / 2;
  const my = Math.min(HUB.y, to.y) - 70;
  return `M${HUB.x} ${HUB.y} Q${mx} ${my} ${to.x} ${to.y}`;
}

export function GlobalReachSection() {
  return (
    <section aria-labelledby="reach-title" className="on-light relative isolate overflow-hidden bg-white py-20 lg:py-[120px]">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow text-charcoal/70">Global supply</p>
        </Reveal>
        <Reveal index={1}>
          <h2 id="reach-title" className="mt-5 text-h2 font-bold">
            Manufactured in India.
            <span className="block text-scarlet">Trusted worldwide.</span>
          </h2>
        </Reveal>
        <Reveal index={2}>
          <p className="mt-6 max-w-[56ch] text-[18px] leading-[1.6] text-charcoal/80 sm:text-[20px]">
            Our head office in Kanpur manufactures noble ferro alloys for the steel, iron, automotive and engineering industries,
            in India and worldwide.
          </p>
        </Reveal>

        {/* Map, centred, with the hub and the export markets */}
        <Reveal index={3} className="mx-auto mt-14 w-full max-w-[960px] lg:mt-16">
          <div className="relative">
            <Image
              src="/images/map/world.svg"
              alt="World map with India highlighted. NORTECH manufactures in Kanpur, India."
              width={MAP_W}
              height={MAP_H}
              unoptimized
              className="h-auto w-full"
            />

            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox={`0 0 ${MAP_W} ${MAP_H}`}
              aria-hidden="true"
            >
              {EXPORT_MARKETS.map((market) => (
                <path
                  key={market.name}
                  d={arc(market)}
                  fill="none"
                  stroke="#A21A1A"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                  strokeDasharray="4 5"
                />
              ))}
            </svg>

            {EXPORT_MARKETS.map((market) => (
              <span
                key={market.name}
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-scarlet"
                style={{ left: pct(market.x, MAP_W), top: pct(market.y, MAP_H) }}
                aria-hidden="true"
              />
            ))}

            <div className="absolute" style={{ left: pct(HUB.x, MAP_W), top: pct(HUB.y, MAP_H) }}>
              <span className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-scarlet/40 motion-reduce:hidden" aria-hidden="true" />
              <span className="absolute top-1/2 left-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-charcoal" aria-hidden="true" />
              <span className="absolute bottom-[calc(50%+14px)] left-1/2 -translate-x-1/2 rounded-full bg-charcoal px-3 py-1.5 text-[13px] leading-none font-semibold whitespace-nowrap text-white">
                Kanpur
              </span>
            </div>
          </div>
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
