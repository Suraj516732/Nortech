import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/data/site";

export function StatsSection() {
  return (
    <section aria-labelledby="stats-title" className="on-light relative isolate overflow-hidden bg-white pt-4 pb-12 sm:py-20 md:py-28">
      <div className="container-x">
        <h2 id="stats-title" className="sr-only">
          NORTECH in numbers
        </h2>
        {/* One Reveal for the whole row so mobile scrub can’t drop items onto different baselines. */}
        <Reveal>
          <dl className="mx-auto grid w-full max-w-3xl grid-cols-2 items-start gap-x-4 gap-y-6 md:gap-x-4 md:gap-y-0 lg:gap-x-0 lg:divide-x-2 lg:divide-scarlet/35">
            {stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col items-center px-2 text-center md:px-10">
                <dd className="font-display text-[32px] leading-none font-bold whitespace-nowrap text-scarlet md:text-[84px]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1.5 flex items-start justify-center text-[12px] leading-[1.25] font-semibold tracking-[0.03em] text-charcoal/75 uppercase md:mt-3 md:text-base md:leading-normal md:tracking-[0.04em]">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
