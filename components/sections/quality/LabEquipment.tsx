import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { labInstruments } from "@/data/quality";
import { LIGHT_IMAGE_BLUR } from "@/lib/image-blur";

/**
 * Quality page — lab / QC instruments grid.
 * Mobile: 2-up compact tiles. Laptop: 3-up with more air.
 */
export function LabEquipment() {
  return (
    <section aria-labelledby="lab-title" className="on-light relative isolate overflow-hidden bg-white section-y">
      <div className="container-x">
        <SectionHeading
          id="lab-title"
          eyebrow="Lab equipment"
          title="Instruments behind every check."
          lead="Chemistry and size verified with dedicated lab instruments before a consignment is released."
          titleClassName="text-[26px] leading-tight sm:text-h2"
          leadClassName="text-[14px] leading-[1.5] sm:text-lead"
        />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {labInstruments.map((item, i) => (
            <Reveal as="li" key={item.id} index={i % 3}>
              <figure className="flex h-full flex-col overflow-hidden rounded-[14px] border border-charcoal/[0.06] bg-tint sm:rounded-card">
                <div className="relative aspect-[4/3] bg-white sm:aspect-[5/4]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw"
                    quality={65}
                    placeholder="blur"
                    blurDataURL={LIGHT_IMAGE_BLUR}
                    className="object-contain object-center p-3 sm:p-5"
                  />
                </div>
                <figcaption className="border-t border-charcoal/[0.06] bg-tint px-3 py-3 sm:px-5 sm:py-4">
                  <p className="text-[12px] leading-snug font-semibold text-charcoal sm:text-[15px]">{item.name}</p>
                  <p className="mt-0.5 text-[11px] leading-snug text-charcoal/65 sm:mt-1 sm:text-[13px]">{item.role}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
