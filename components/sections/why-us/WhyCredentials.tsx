import { BrandPattern } from "@/components/brand/BrandPattern";
import { GlobalReachMap } from "@/components/sections/home/GlobalReachMap";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { whyCredentials } from "@/data/whyUs";

/**
 * Map + tall scarlet credentials panel (Bansal-style layout, NORTECH palette and copy).
 * Solid #A21A1A — no orange/pink gradients outside the brand.
 */
export function WhyCredentials() {
  const { lead, claims, stats } = whyCredentials;

  return (
    <section aria-labelledby="credentials-title" className="on-light section-y relative isolate overflow-hidden bg-tint">
      <BrandPattern tone="dark" opacity={0.04} className="-z-10" />
      <div className="container-x">
        <Reveal className="max-w-[52ch]">
          <p className="eyebrow text-charcoal/70">At a glance</p>
          <h2 id="credentials-title" className="mt-5 text-h2 font-bold">
            Kanpur plant. Global supply.
          </h2>
          <p className="mt-5 text-lead text-charcoal/75">{lead}</p>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[1.35fr_0.85fr] lg:gap-14 xl:gap-16">
          <Reveal className="min-w-0">
            <div className="mx-auto w-full max-w-[720px] lg:mx-0 lg:max-w-none">
              <GlobalReachMap />
            </div>
          </Reveal>

          <Reveal index={1}>
            <aside
              aria-label="NORTECH credentials"
              className="on-scarlet relative isolate overflow-hidden rounded-card bg-scarlet text-white shadow-[0_28px_60px_-36px_rgb(20_20_20/0.55)]"
              style={{ backgroundColor: "#A21A1A" }}
            >
              <BrandPattern tone="light" opacity={0.06} className="-z-10" />

              <ul className="divide-y divide-white/20">
                {claims.map((claim) => (
                  <li key={claim.title} className="flex gap-5 px-7 py-8 sm:px-8 sm:py-9">
                    <span className="grid size-12 shrink-0 place-items-center rounded-tile bg-white/15">
                      <Icon name={claim.icon} className="size-6 text-white" strokeWidth={1.5} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-bold tracking-[0.08em] uppercase">{claim.title}</p>
                      <p className="mt-2 text-[15px] leading-relaxed text-white/85">{claim.text}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-2 divide-x divide-white/20 border-t border-white/20">
                {stats.map((stat) => (
                  <div key={stat.label} className="flex flex-col items-center px-5 py-8 text-center sm:px-6 sm:py-9">
                    <span className="grid size-10 place-items-center rounded-tile bg-white/15">
                      <Icon name={stat.icon} className="size-5 text-white" strokeWidth={1.6} />
                    </span>
                    <p className="mt-4 font-display text-[clamp(36px,4vw,44px)] leading-none font-bold tracking-[-0.02em]">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-[11px] font-semibold tracking-[0.14em] text-white/80 uppercase">{stat.label}</p>
                  </div>
                ))}
              </div>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
