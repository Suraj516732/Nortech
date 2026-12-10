"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { quoteHref } from "@/data/site";
import { QualityMedia } from "./QualityMedia";
import { QualityStepper } from "./QualityStepper";

export function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [desktopParallax, setDesktopParallax] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktopParallax(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const elementY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="quality-title"
      className="on-light relative isolate overflow-x-clip bg-tint py-14 text-charcoal sm:py-20 lg:py-[120px]"
    >
      <BrandPattern tone="dark" opacity={0.03} className="-z-10" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-[18%] -right-[14%] hidden w-[min(720px,70vw)] sm:block"
          style={!reduce && desktopParallax ? { y: elementY } : undefined}
        >
          <BrandElement outline colorClass="text-scarlet" className="w-full [&>path]:fill-none [&>path]:[stroke-opacity:0.18]" />
        </motion.div>
      </div>

      <div className="container-x relative grid grid-cols-12 items-center gap-y-8 lg:gap-x-16 lg:gap-y-0">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <Reveal>
            <p className="eyebrow">Quality</p>
          </Reveal>
          <Reveal index={1}>
            <h2 id="quality-title" className="mt-4 text-h2 font-bold text-charcoal sm:mt-5">
              Checked against your order before it ships.
            </h2>
          </Reveal>
          <QualityStepper onHover={setActiveStep} />

          <Reveal className="mt-7 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
            <ButtonLink href="/quality" className="h-12! w-full px-7 sm:h-[52px]! sm:w-auto">
              How we control quality
            </ButtonLink>
            <ButtonLink
              href={quoteHref}
              variant="outlineDark"
              icon={null}
              className="h-12! w-full px-7 sm:h-[52px]! sm:w-auto"
            >
              Request a Quote
            </ButtonLink>
          </Reveal>
        </div>

        <div className="col-span-12 min-w-0 lg:col-span-6">
          <QualityMedia activeStep={activeStep} />
        </div>
      </div>
    </section>
  );
}
