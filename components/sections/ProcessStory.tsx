"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { processStages } from "@/data/process";

/**
 * Sticky scroll story: stages on the left with a scarlet progress line,
 * the matching photograph pinned on the right. Stacks into cards on small screens.
 */
export function ProcessStory() {
  const listRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 60%", "end 60%"] });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = Math.min(processStages.length - 1, Math.max(0, Math.floor(value * processStages.length)));
    setActive((current) => (current === next ? current : next));
  });

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div className="relative">
        {/* progress line */}
        <div className="absolute top-0 bottom-0 left-[19px] hidden w-0.5 bg-charcoal/10 lg:block" aria-hidden="true">
          <motion.div
            className="absolute inset-0 origin-top bg-scarlet"
            style={reduce ? { scaleY: (active + 1) / processStages.length } : { scaleY: scrollYProgress }}
          />
        </div>
        <ol ref={listRef} className="grid gap-12 lg:gap-0">
          {processStages.map((stage, i) => {
            const isActive = i === active;
            return (
              <li key={stage.step} className="relative lg:flex lg:min-h-[58vh] lg:items-center lg:pl-20">
                <span
                  className={`absolute top-1/2 left-0 hidden size-10 -translate-y-1/2 place-items-center rounded-full border-2 font-display text-sm font-bold transition-colors duration-500 lg:grid ${
                    i <= active ? "border-scarlet bg-scarlet text-white" : "border-charcoal/15 bg-white text-charcoal/70"
                  }`}
                  aria-hidden="true"
                >
                  {stage.step}
                </span>
                <div>
                  <div className="photo-overlay relative mb-6 aspect-[16/10] overflow-hidden rounded-card lg:hidden">
                    <Image src={stage.image} alt={stage.alt} fill sizes="100vw" className="object-cover" />
                  </div>
                  <p className="font-display text-lg font-medium text-scarlet lg:hidden">{stage.step}</p>
                  <h3
                    className={`mt-1 text-h3 font-bold transition-opacity duration-500 lg:mt-0 ${
                      isActive ? "lg:opacity-100" : "lg:opacity-35"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-[46ch] text-lead text-charcoal/75 transition-opacity duration-500 ${
                      isActive ? "lg:opacity-100" : "lg:opacity-35"
                    }`}
                  >
                    {stage.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="hidden lg:block">
        <div className="sticky top-[128px]">
          <div className="relative aspect-[4/5] max-h-[calc(100svh-168px)] w-full overflow-hidden rounded-card bg-charcoal">
            {processStages.map((stage, i) => (
              <div
                key={stage.step}
                className={`photo-overlay absolute inset-0 transition-[opacity,transform] duration-700 ease-precise ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
                aria-hidden={i !== active}
              >
                <Image src={stage.image} alt={stage.alt} fill sizes="45vw" className="object-cover" />
              </div>
            ))}
            <div className="on-dark absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-7 text-white">
              <p className="font-display text-[88px] leading-none font-bold tabular-nums">{processStages[active].step}</p>
              <p className="max-w-[18ch] pb-2 text-right font-display text-h4 font-medium">{processStages[active].title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
