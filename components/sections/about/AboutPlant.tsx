import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { plantSlots } from "@/data/plant";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

/** About — Our plant photo grid. Empty slots stay clearly marked until real photos are supplied. */
export function AboutPlant() {
  return (
    <section aria-labelledby="plant-title" className="on-light bg-tint py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <SectionHeading
          id="plant-title"
          eyebrow="Our plant"
          title="Furnace, lab, testing and packing."
          lead="From the furnace floor to lab checks, testing and packing — how material moves through the plant."
          titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
          leadClassName="text-[15px] leading-[1.5] sm:text-lead"
        />

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:mt-14 lg:grid-cols-4 lg:gap-6">
          {plantSlots.map((slot, i) => (
            <Reveal as="li" key={slot.id} index={i % 4}>
              <figure className="flex h-full flex-col overflow-hidden rounded-[14px] border border-charcoal/[0.08] bg-white sm:rounded-card">
                <div className="relative aspect-[4/3] bg-charcoal/[0.03]">
                  {slot.image ? (
                    <Image
                      src={slot.image}
                      alt={slot.alt ?? `${slot.label} at the NORTECH plant`}
                      fill
                      sizes="(min-width: 1024px) 22vw, 50vw"
                      quality={65}
                      placeholder="blur"
                      blurDataURL={DARK_IMAGE_BLUR}
                      className="object-cover object-center"
                    />
                  ) : (
                    <div
                      className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-charcoal/15 bg-[repeating-linear-gradient(-45deg,transparent,transparent_10px,rgb(20_20_20/0.03)_10px,rgb(20_20_20/0.03)_20px)] px-3 text-center"
                      aria-label={`${slot.label} photo placeholder`}
                    >
                      <span className="rounded-full border border-charcoal/15 bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-charcoal/55 uppercase sm:text-[11px]">
                        Placeholder
                      </span>
                      <span className="font-display text-[18px] font-bold text-charcoal/40 sm:text-[22px]">{slot.label}</span>
                      <span className="max-w-[16ch] text-[11px] leading-snug text-charcoal/45 sm:text-[12px]">
                        Drop file in <span className="font-semibold text-charcoal/60">/public/images/plant/</span>
                      </span>
                    </div>
                  )}
                </div>
                <figcaption className="border-t border-charcoal/[0.06] px-3 py-3 sm:px-4 sm:py-3.5">
                  <p className="text-[13px] font-semibold text-charcoal sm:text-[15px]">{slot.label}</p>
                  <p className="mt-0.5 text-[11px] text-charcoal/55 max-md:hidden sm:text-[13px]">{slot.hint}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
