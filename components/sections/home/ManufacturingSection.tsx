import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { ProcessStory } from "@/components/sections/ProcessStory";

export function ManufacturingSection() {
  return (
    <section aria-labelledby="manufacturing-title" className="on-light section-y bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="manufacturing-title"
            eyebrow="Manufacturing"
            title="How our ferro molybdenum is made."
            lead="Four controlled stages in Kanpur, from reduction to dispatch."
          />
          <Reveal className="shrink-0 lg:pb-3">
            <TextLink href="/manufacturing">Our manufacturing</TextLink>
          </Reveal>
        </div>
        <div className="mt-14 lg:mt-8">
          <ProcessStory />
        </div>
      </div>
    </section>
  );
}
