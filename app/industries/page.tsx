import { PageTransition } from "@/components/layout/PageTransition";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/CtaBand";
import { IndustriesTrail } from "@/components/sections/industries/IndustriesTrail";
import { industries } from "@/data/industries";
import { quoteHref } from "@/data/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Ferro alloys for steel, foundry & engineering",
  keywords: ["ferro molybdenum for steel", "FeSiMg for foundries", "NORMESH inoculants industries"],
  description:
    "NORTECH ferro alloys for steel plants, iron and foundries, automotive and heavy engineering — which product fits each industry, from FeMo to NORMESH.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <PageTransition>
      <PageHero
        eyebrow="Industries"
        title={
          <>
            Steel, iron and the parts
            <br />
            made from them.
          </>
        }
        titleClassName="max-w-[26ch]"
        lead="Alloys for steel plants and foundries — and from there into automotive and engineering."
        image={{ src: "/images/industries/industries-hero.webp", alt: "Steel slabs and machined rings in a dark plant hall" }}
        crumbs={[{ label: "Industries" }]}
      >
        <ButtonLink href={quoteHref} className="!h-10 !gap-2 !px-4 !text-[13px] sm:!h-12 sm:!px-6 sm:!text-[15px] [&_svg]:!size-3.5 sm:[&_svg]:!size-[18px]">
          Request a Quote
        </ButtonLink>
      </PageHero>

      <div className="on-light bg-white">
        <IndustriesTrail items={industries} />
      </div>

      <CtaBand />
    </PageTransition>
  );
}
