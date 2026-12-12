import { BrandPattern } from "@/components/brand/BrandPattern";
import { CredentialsCard } from "@/components/sections/CredentialsCard";
import { GlobalReachMap } from "@/components/sections/home/GlobalReachMap";
import { Reveal } from "@/components/ui/Reveal";
import { whyCredentials } from "@/data/whyUs";

/** Full /why-us section: heading + map + editorial credentials rail. */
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

        <div className="mt-14 grid items-center gap-10 lg:mt-16 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10 xl:gap-14">
          <Reveal className="min-w-0">
            <div className="mx-auto w-full max-w-[760px] lg:mx-0 lg:max-w-none">
              <GlobalReachMap />
            </div>
          </Reveal>

          <div className="mx-auto w-fit lg:mx-0 lg:justify-self-end">
            <CredentialsCard claims={claims} stats={stats} />
          </div>
        </div>
      </div>
    </section>
  );
}
