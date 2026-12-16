import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { clients } from "@/data/clients";

/** Scale factor for client logos, applied to their displayHeight (desktop). */
const LOGO_SCALE = 1.3;
/** Mobile scale — small enough that ~4 logos read in one viewport. */
const LOGO_SCALE_MOBILE = 0.78;

/** Desktop: monochrome strip, colour on hover. Mobile: full colour, tighter row. */
const ITEM =
  "flex h-14 items-center justify-center opacity-100 transition duration-300 md:h-20 md:opacity-60 md:grayscale md:hover:opacity-100 md:hover:grayscale-0";

/** The logo set is repeated so a single copy is always wider than the screen and the loop never shows a gap. */
const REPEATS = 2;

/**
 * Clean client strip: a small caption and one row of drifting logos with faded edges.
 * It leaves the same space below as above. On the home page the About section that follows brings its own top padding,
 * so it passes `spaceBelow={false}` and the strip keeps only a short pad under the logos.
 */
export function TrustStrip({ spaceBelow = true }: { spaceBelow?: boolean }) {
  return (
    <section
      aria-labelledby="trust-title"
      className={`on-light relative z-10 bg-white pt-14 lg:pt-20 ${spaceBelow ? "pb-14 lg:pb-20" : "pb-4"}`}
    >
      <div className="container-x">
        <h2
          id="trust-title"
          className="text-center text-[11px] leading-none font-semibold tracking-[0.12em] text-charcoal/60 uppercase md:text-[13px] md:tracking-[0.14em]"
        >
          Trusted by steelmakers and foundries
        </h2>
      </div>

      <Marquee label="Our clients" className="mt-8 md:mt-10" duration={80} mobileDuration={55}>
        {Array.from({ length: REPEATS }).flatMap((_, copy) =>
          clients.map((client) => (
            <li key={`${copy}-${client.name}`} className="px-3 md:px-8" aria-hidden={copy > 0 ? true : undefined}>
              <div className={ITEM}>
                <Image
                  src={client.logo}
                  alt={copy > 0 ? "" : client.name}
                  width={client.width}
                  height={client.height}
                  sizes="(max-width: 767px) 96px, 160px"
                  className="h-[var(--logo-h-mobile)] w-auto max-w-full object-contain md:h-[var(--logo-h)]"
                  style={
                    {
                      ["--logo-h" as string]: `${client.displayHeight * LOGO_SCALE}px`,
                      ["--logo-h-mobile" as string]: `${client.displayHeight * LOGO_SCALE_MOBILE}px`,
                    } as React.CSSProperties
                  }
                />
              </div>
            </li>
          )),
        )}
      </Marquee>
    </section>
  );
}
