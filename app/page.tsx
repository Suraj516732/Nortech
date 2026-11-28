import { PageTransition } from "@/components/layout/PageTransition";
import { HeroSlider } from "@/components/sections/home/HeroSlider";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { AboutIntro } from "@/components/sections/home/AboutIntro";
import { ProductsBento } from "@/components/sections/home/ProductsBento";
import { ManufacturingSection } from "@/components/sections/home/ManufacturingSection";
import { QualitySection } from "@/components/sections/home/QualitySection";
import { GlobalReachSection } from "@/components/sections/home/GlobalReachSection";
import { StatsSection } from "@/components/sections/home/StatsSection";
import { IndustriesSection } from "@/components/sections/home/IndustriesSection";
import { FaqSection } from "@/components/sections/home/FaqSection";
import { CtaBand } from "@/components/sections/CtaBand";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSlider />
      <TrustStrip />
      <AboutIntro />
      <ProductsBento />
      <ManufacturingSection />
      <QualitySection />
      <GlobalReachSection />
      <StatsSection />
      <IndustriesSection />
      <FaqSection />
      <CtaBand />
    </PageTransition>
  );
}
