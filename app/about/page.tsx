import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { AboutPlant } from "@/components/sections/about/AboutPlant";
import { AboutPurpose } from "@/components/sections/about/AboutPurpose";
import { AboutStory } from "@/components/sections/about/AboutStory";
import { AboutTeam } from "@/components/sections/about/AboutTeam";
import { AboutValues } from "@/components/sections/about/AboutValues";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { CertificationsSection } from "@/components/sections/CertificationsSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { CtaBand } from "@/components/sections/CtaBand";
import { leadership, quoteHref, site } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About NORTECH — ferro molybdenum manufacturer since 1990",
  keywords: ["NORTECH Ferro Alloys", "ferro molybdenum manufacturer Kanpur", "S.P. Group"],
  description:
    "Founded in 1990 under the S.P. Group in Kanpur, NORTECH is a ferro molybdenum manufacturer — also producing FeSiMg and NORMESH inoculants for steel, iron, automotive and engineering industries worldwide.",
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
  { year: "30+ years", text: "Ferro molybdenum manufacturer serving the iron and steel industry." },
  { year: "Today", text: "Ferro molybdenum manufacturer — also FeSiMg and NORMESH inoculants, supplied in India and worldwide." },
];

export default function AboutPage() {
  const showTeam = leadership.every((leader) => Boolean(leader.photo));
  return (
    <PageTransition>
      <PageHero
        eyebrow="About NORTECH"
        title="Local roots. Global reach."
        titleClassName="max-md:!text-[36px] max-md:leading-[1.08]"
        lead={
          <>
            <span className="md:hidden">
              Ferro molybdenum manufacturer in Kanpur since {site.foundedYear}.
            </span>
            <span className="max-md:hidden">
              Founded in {site.foundedYear} under the {site.parentGroup}. NORTECH is a ferro molybdenum manufacturer
              in Kanpur — also FeSiMg and NORMESH for steel, iron, automotive and engineering, in India and worldwide.
            </span>
          </>
        }
        image={{
          src: "/images/about/team-plant-hero-v4.webp",
          alt: "NORTECH leadership with plant team on the shop floor",
        }}
        overlay="split"
        crumbs={[{ label: "About" }]}
      >
        <ButtonLink
          href={quoteHref}
          className="max-md:!h-10 max-md:!gap-1.5 max-md:!px-4 max-md:!text-[13px] max-md:[&_svg]:!size-3.5 !h-11 !gap-2 !px-5 !text-[14px] sm:!h-12 sm:!px-6 sm:!text-[15px] [&_svg]:!size-4"
        >
          Request a Quote
        </ButtonLink>
        <ButtonLink
          href="/why-us"
          variant="outlineLight"
          icon={null}
          className="max-md:!h-10 max-md:!px-4 max-md:!text-[13px] !h-11 !px-5 !text-[14px] sm:!h-12 sm:!px-6 sm:!text-[15px]"
        >
          Why NORTECH
        </ButtonLink>
      </PageHero>

      <AboutStory timeline={timeline} />

      <CertificationsSection />
      {showTeam ? <AboutTeam leaders={leadership} /> : null}

      <AboutPlant />

      <AboutPurpose />

      <AboutValues values={values} />

      <StatsSection />
      <TrustStrip />

      <CtaBand withForm={false} />
    </PageTransition>
  );
}
