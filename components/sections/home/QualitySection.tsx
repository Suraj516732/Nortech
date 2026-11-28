"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { quoteHref } from "@/data/site";
import { QualityMedia } from "./QualityMedia";
import { QualityStepper } from "./QualityStepper";

export function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [activeStep, setActiveStep] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const elementY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="quality-title"
      className="on-dark relative isolate overflow-x-clip bg-charcoal py-20 text-white lg:py-[120px]"
    >
      {/* Background: large outline brand element cropped at the top-right */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          className="absolute -top-[18%] -right-[14%] w-[min(720px,70vw)]"
          style={reduce ? undefined : { y: elementY }}
        >
          <BrandElement outline colorClass="text-scarlet" className="w-full [&>path]:fill-none [&>path]:[stroke-opacity:0.25]" />
        </motion.div>
      </div>

      <div className="container-x relative grid grid-cols-12 items-center gap-y-14 lg:gap-x-16 lg:gap-y-0">
        <div className="col-span-12 lg:col-span-6">
          <Reveal>
            <p className="eyebrow text-white/80">Quality</p>
          </Reveal>
          <Reveal index={1}>
            <h2
              id="quality-title"
              className="mt-5 text-h2 font-bold text-white lg:text-[length:clamp(36px,3.5vw,52px)]!"
            >
              Checked against your order before it ships.
            </h2>
          </Reveal>
          <Reveal index={2}>
            <p className="mt-6 max-w-[50ch] text-[17px] leading-[1.6] text-white/80 sm:text-[20px]">
              Three checks on every consignment, under ISO 9001, 14001 and 45001 certified systems.
            </p>
          </Reveal>

          <QualityStepper onHover={setActiveStep} />

          <Reveal className="mt-12 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/quality" className="h-[52px]! w-full px-7 sm:w-auto">
              How we control quality
            </ButtonLink>
            <ButtonLink
              href={quoteHref}
              variant="outlineLight"
              icon={null}
              className="h-[52px]! w-full border-white/40! px-7 sm:w-auto"
            >
              Request a Quote
            </ButtonLink>
          </Reveal>
        </div>

        <div className="col-span-12 lg:col-span-6">
          <QualityMedia activeStep={activeStep} />
        </div>
      </div>
    </section>
  );
}
