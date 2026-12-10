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
          <dl className="grid w-full grid-cols-4 items-start gap-x-1 sm:gap-x-4 lg:gap-x-0 lg:divide-x-2 lg:divide-scarlet/35">
            {stats.map((stat) => (
              <div key={stat.label} className="flex min-w-0 flex-col items-center px-0.5 text-center sm:px-4 md:px-6">
                <dd className="font-display text-[26px] leading-none font-bold whitespace-nowrap text-scarlet sm:text-[56px] md:text-[84px]">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </dd>
                <dt className="mt-1.5 flex min-h-[2.4em] items-start justify-center text-[8px] leading-[1.2] font-semibold tracking-[0.03em] text-charcoal/75 uppercase sm:mt-3 sm:min-h-0 sm:text-[15px] sm:leading-normal sm:tracking-[0.04em] md:text-base">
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
