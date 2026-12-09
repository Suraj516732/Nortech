import Image from "next/image";
import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AboutPurpose } from "@/components/sections/about/AboutPurpose";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { AboutValues } from "@/components/sections/about/AboutValues";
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

      <AboutStory timeline={timeline} />

      <AboutPurpose />

      <AboutValues values={values} />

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
