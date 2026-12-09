import Image from "next/image";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BrandElement } from "@/components/brand/BrandElement";
import { Parallax } from "@/components/brand/Parallax";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { leadership, quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About us",
  description:
    "Founded in 1990 under the S.P. Group and headquartered in Kanpur, NORTECH manufactures noble ferro alloys for steel, iron, automotive and engineering industries worldwide.",
  path: "/about",
});

const values = [
  { title: "Reliable", text: "The grade, size and packing you order is what arrives at your plant." },
  { title: "Precise", text: "Chemistry is checked against the ordered grade before any consignment is released." },
  { title: "Progressive", text: "We keep improving our process and products for the steelmakers and foundries we supply." },
  { title: "Approachable", text: "You talk to the people who make your material, directly, by phone, email or WhatsApp." },
];

const timeline = [
  { year: String(site.foundedYear), text: `NORTECH Ferro Alloys founded under the ${site.parentGroup}, headquartered in Kanpur.` },
  { year: "30+ years", text: "Serving the iron and steel industry with noble ferro alloys." },
  { year: "Today", text: "Ferro molybdenum, ferro silicon magnesium and NORMESH inoculants, supplied in India and worldwide." },
];

export default function AboutPage() {
  const showTeam = leadership.every((leader) => Boolean(leader.photo));
  return (
    <PageTransition>
      <PageHero
        eyebrow="About NORTECH"
        title="Local roots. Global reach."
        lead={`Founded in ${site.foundedYear} under the ${site.parentGroup}. We manufacture noble ferro alloys in Kanpur for steel, iron, automotive and engineering — in India and worldwide.`}
        image={{ src: "/images/about/foundry.jpg", alt: "Foundry worker pouring molten metal into moulds" }}
        crumbs={[{ label: "About" }]}
      >
        <ButtonLink href={quoteHref} size="lg">
          Request a Quote
        </ButtonLink>
        <ButtonLink href="/why-us" variant="outlineLight" icon={null} size="lg">
          Why NORTECH
        </ButtonLink>
      </PageHero>

      <section aria-labelledby="story-title" className="on-light section-y bg-white">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading id="story-title" eyebrow="Our story" title={site.tagline} />
            <Reveal index={2}>
              <p className="mt-7 max-w-[52ch] text-lead text-charcoal/80">
                Part of the {site.parentGroup}. For more than 30 years we have made noble ferro alloys in Kanpur for the iron and steel industry.
              </p>
            </Reveal>
            <Reveal index={3}>
              <p className="mt-5 max-w-[52ch] text-charcoal/75">
                Consistent grades, process discipline and a direct line to the plant team — built for repeat supply, not one-off trades.
              </p>
            </Reveal>
            <ol className="mt-12 border-l border-charcoal/15">
              {timeline.map((item, i) => (
                <Reveal as="li" key={item.year} index={4 + i} className="relative pb-8 pl-8 last:pb-0">
                  <span className="absolute top-1.5 -left-[7px] size-3.5 rounded-full border-2 border-white bg-scarlet" aria-hidden="true" />
                  <p className="font-display text-h4 font-bold">{item.year}</p>
                  <p className="mt-1 text-charcoal/75">{item.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
          <div className="relative">
            <BrandElement className="pointer-events-none absolute -top-10 -right-10 w-3/4" colorClass="text-scarlet" style={{ opacity: 0.08 }} />
            <Reveal className="photo-overlay relative aspect-[4/5] overflow-hidden rounded-card">
              <Parallax distance={30} className="absolute -inset-y-10 inset-x-0">
                <Image src="/images/process/crushing-sizing.jpg" alt="Foundry worker in protective gear beside a furnace" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
              </Parallax>
            </Reveal>
          </div>
        </div>
      </section>

      <section aria-labelledby="purpose-title" className="on-dark section-y relative isolate overflow-hidden bg-charcoal text-white">
        <div className="container-x">
          <h2 id="purpose-title" className="sr-only">
            Mission and vision
          </h2>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {[
              { label: "Mission", text: site.mission },
              { label: "Vision", text: site.vision },
            ].map((card, i) => (
              <Reveal key={card.label} index={i} className={i === 1 ? "lg:border-l lg:border-white/15 lg:pl-16" : ""}>
                <p className="text-[12px] font-semibold tracking-[0.14em] text-scarlet uppercase">{card.label}</p>
                <p className="mt-5 max-w-[36ch] font-display text-h3 font-medium">{card.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="on-light section-y bg-white">
        <div className="container-x">
          <SectionHeading id="values-title" eyebrow="How we work" title="Four habits on every order." />
          <ul className="mt-14 grid gap-10 border-t border-charcoal/10 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {values.map((value, i) => (
              <Reveal as="li" key={value.title} index={i}>
                <span className="block h-0.5 w-8 bg-scarlet" aria-hidden="true" />
                <h3 className="mt-5 font-display text-h4 font-bold">{value.title}</h3>
                <p className="mt-3 max-w-[32ch] text-charcoal/75">{value.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CertificationsSection />
      <StatsSection />
      <TrustStrip />

      {showTeam ? (
        <section aria-labelledby="team-title" className="on-light section-y bg-tint">
          <div className="container-x">
            <SectionHeading id="team-title" eyebrow="Talk to our team" title="The people you will speak to." />
            <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:max-w-[880px]">
              {leadership.map((leader) => (
                <li key={leader.name} className="overflow-hidden rounded-card bg-white">
                  <div className="relative aspect-[4/5]">
                    <Image src={leader.photo!} alt={leader.name} fill sizes="(min-width: 640px) 40vw, 100vw" className="object-cover" />
                  </div>
                  <div className="p-6">
                    <p className="font-display text-h4 font-bold">{leader.name}</p>
                    <p className="text-charcoal/75">{leader.role}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBand withForm={false} />
    </PageTransition>
  );
}
