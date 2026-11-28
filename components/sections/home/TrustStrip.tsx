import Image from "next/image";
import { Marquee } from "@/components/ui/Marquee";
import { clients } from "@/data/clients";
import { certifications } from "@/data/certifications";

/** Scale factor for client logos, applied to their displayHeight. */
const LOGO_SCALE = 1.3;

/** Every logo sits in the same 224 × 80 box and shares one monochrome treatment; hover restores colour. */
const ITEM =
  "flex h-20 w-56 items-center justify-center opacity-60 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0";

/** The logo set is repeated so a single copy is always wider than the screen and the loop never shows a gap. */
const REPEATS = 3;

/** Clean client strip: a small caption, one row of drifting logos with faded edges, and the certifications underneath. */
export function TrustStrip() {
  return (
    <section aria-labelledby="trust-title" className="on-light relative z-10 bg-white pt-12 pb-14 md:pt-16 md:pb-20">
      <div className="container-x">
        <h2
          id="trust-title"
          className="text-center text-[13px] leading-none font-semibold tracking-[0.14em] text-charcoal/60 uppercase"
        >
          Trusted by steelmakers and foundries
        </h2>
      </div>

      <Marquee label="Our clients" className="mt-8 md:mt-10">
        {Array.from({ length: REPEATS }).flatMap((_, copy) =>
          clients.map((client) => (
            <li key={`${copy}-${client.name}`} className="px-6 md:px-10" aria-hidden={copy > 0 ? true : undefined}>
              <div className={ITEM}>
                <Image
                  src={client.logo}
                  alt={copy > 0 ? "" : client.name}
                  width={client.width}
                  height={client.height}
                  sizes="160px"
                  className="w-auto max-w-full object-contain"
                  style={{ height: client.displayHeight * LOGO_SCALE }}
                />
              </div>
            </li>
          )),
        )}
      </Marquee>

      <div className="container-x">
        <ul
          aria-label="Certifications"
          className="mx-auto mt-8 flex max-w-[760px] flex-col items-center gap-6 border-t border-charcoal/10 pt-8 sm:flex-row sm:justify-between sm:gap-8 md:mt-10"
        >
          {certifications.map((cert) => (
            <li key={cert.standard} className="text-center">
              <p className="font-display text-[18px] leading-tight font-semibold text-charcoal">
                {cert.standard}:{cert.year}
              </p>
              <p className="mt-1 text-[13px] leading-snug text-charcoal/60">{cert.scope}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
