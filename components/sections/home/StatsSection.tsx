import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/data/site";

export function StatsSection() {
  return (
    <section aria-labelledby="stats-title" className="on-light relative isolate overflow-hidden bg-white pt-4 pb-12 sm:py-20 md:py-28">
      <div className="container-x">
        <h2 id="stats-title" className="sr-only">
          NORTECH production capacity
        </h2>
        <dl className="mx-auto grid w-full max-w-4xl grid-cols-2 items-start gap-x-4 gap-y-6 md:gap-x-4 md:gap-y-0 lg:gap-x-0 lg:divide-x-2 lg:divide-scarlet/35">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} index={index} variant="scale" className="min-w-0">
              <div className="flex flex-col items-center px-2 text-center md:px-10">
                <dd className="font-display leading-none font-bold text-scarlet">
                  {stat.type === "text" ? (
                    <span className="inline-flex items-baseline justify-center gap-x-2 whitespace-nowrap">
                      <span className="text-[clamp(22px,5.2vw,64px)] tracking-[-0.02em]">{stat.value}</span>
                      {stat.unit ? (
                        <span className="text-[clamp(16px,2.8vw,28px)] font-semibold tracking-[0.02em]">
                          {stat.unit}
                        </span>
                      ) : null}
                    </span>
                  ) : (
                    <span className="text-[32px] whitespace-nowrap md:text-[84px]">
                      <Counter value={stat.value} suffix={stat.suffix} />
                    </span>
                  )}
                </dd>
                <dt className="mt-1.5 flex items-start justify-center text-[12px] leading-[1.25] font-semibold tracking-[0.03em] text-charcoal/75 uppercase md:mt-3 md:text-base md:leading-normal md:tracking-[0.04em]">
                  {stat.label}
                </dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
