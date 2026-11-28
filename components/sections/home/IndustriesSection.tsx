import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { industries } from "@/data/industries";
import { IndustryCards } from "./IndustryCards";
import { IndustryPanels } from "./IndustryPanels";

/** Charcoal on purpose: the sections before (Stats) and after (FAQ) are white. */
export function IndustriesSection() {
  return (
    <section aria-labelledby="industries-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">

      <div className="container-x">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow text-white/75">Industries</p>
            </Reveal>
            <Reveal index={1}>
              <h2 id="industries-title" className="mt-5 max-w-[16ch] text-h2 font-bold text-white sm:max-w-[20ch] lg:max-w-none">
                Built into steel, iron and the parts made from them.
              </h2>
            </Reveal>
          </div>
          <Reveal index={2} className="lg:col-span-5 lg:pb-2">
            <p className="max-w-[40ch] text-[clamp(17px,1.2vw,18px)] leading-[1.6] text-white/70">
              From steelmakers to foundries, NORTECH alloys go into the materials industry builds with.
            </p>
            <Link
              href="/industries"
              className="group/link mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-white underline-offset-[6px] hover:underline"
            >
              <span>View all industries</span>
              <Icon
                name="arrow-right"
                className="size-[18px] text-scarlet transition-transform duration-300 ease-precise group-hover/link:translate-x-1"
                strokeWidth={1.8}
              />
            </Link>
          </Reveal>
        </div>

        <Reveal index={3} className="mt-12 md:mt-14">
          {/* Wrappers carry the breakpoint display so a component's own display class can't win */}
          <div className="hidden lg:block">
            <IndustryPanels items={industries} />
          </div>
          <div className="lg:hidden">
            <IndustryCards items={industries} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
