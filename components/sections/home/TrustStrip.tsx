import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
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
export function TrustStrip({ showCertifications = true }: { showCertifications?: boolean }) {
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

      {showCertifications ? (
        <div className="container-x">
          <ul
            aria-label="Certifications"
            className="mx-auto mt-10 flex w-fit flex-col gap-6 border-t border-charcoal/10 pt-10 sm:w-full sm:max-w-[1100px] sm:flex-row sm:justify-center sm:gap-0 sm:divide-x sm:divide-charcoal/10 md:mt-12"
          >
            {certifications.map((cert) => (
              <li key={cert.standard} className="flex items-center gap-4 sm:px-6 lg:px-8 xl:px-12 xl:whitespace-nowrap">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-scarlet text-white" aria-hidden="true">
                  <Icon name="check" className="size-5" strokeWidth={2.2} />
                </span>
                <span>
                  <span className="block font-display text-[20px] leading-tight font-semibold text-charcoal">
                    {cert.standard}
                    <span className="font-medium text-charcoal/55">:{cert.year}</span>
                  </span>
                  <span className="mt-1.5 block text-[14px] leading-snug text-charcoal/70">{cert.scope}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}
