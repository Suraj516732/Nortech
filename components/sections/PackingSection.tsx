import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/data/site";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

const labelFields = ["Batch no.", "Lot no.", "Date of packing", "Net weight"];

/** Branded packing and labelling (guidelines page 37). */
export function PackingSection() {
  return (
    <section aria-labelledby="packing-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <Reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded-card bg-tint">
            <Image
              src="/images/products/packaging-range.webp"
              alt="NORTECH branded steel drum and product bags with batch labels"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              quality={65}
              placeholder="blur"
              blurDataURL={DARK_IMAGE_BLUR}
              className="object-cover"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            id="packing-title"
            tone="dark"
            eyebrow="Packing"
            title="Packed, labelled and traceable."
            lead="Drums, bags or jumbo bags, packed as ordered. Every pack carries the details your stores team needs."
          />
          <Reveal index={3}>
            <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-card border border-white/10 bg-white/10">
              {labelFields.map((field) => (
                <li key={field} className="flex items-center gap-3 bg-charcoal p-5 font-semibold">
                  <Icon name="check" className="size-5 text-white" strokeWidth={2} />
                  {field}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal index={4}>
            <dl className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="border-l-2 border-scarlet pl-5">
                <dt className="text-sm text-white/70">Minimum order</dt>
                <dd className="mt-1 font-display text-h4 font-bold">{site.moq.label}</dd>
              </div>
              <div className="border-l-2 border-scarlet pl-5">
                <dt className="text-sm text-white/70">Usual lead time</dt>
                <dd className="mt-1 font-display text-h4 font-bold">{site.leadTime}</dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
