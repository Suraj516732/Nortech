import { Counter } from "@/components/ui/Counter";
import { Reveal } from "@/components/ui/Reveal";
import { stats } from "@/data/site";

export function StatsSection() {
  return (
    <section aria-labelledby="stats-title" className="on-light relative isolate overflow-hidden bg-white py-20 md:py-28">
      <div className="container-x">
        <h2 id="stats-title" className="sr-only">
          NORTECH in numbers
        </h2>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-0 lg:divide-x-2 lg:divide-scarlet/35">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} index={i} className="flex flex-col-reverse items-center px-4 text-center md:px-6">
              <dt className="mt-3 text-[15px] font-semibold tracking-[0.04em] text-charcoal/75 uppercase md:text-base">{stat.label}</dt>
              <dd className="font-display text-[56px] leading-none font-bold text-scarlet md:text-[84px]">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
