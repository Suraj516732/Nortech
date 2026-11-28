"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { processStages } from "@/data/process";

/** Same grade for every stage photo: slightly desaturated so the molten orange does not turn the set muddy. */
const GRADE = "[filter:saturate(0.88)_contrast(1.05)]";

/**
 * Sticky scroll story: stages on the left with a scarlet progress rail that fills as you scroll,
 * the matching photograph pinned on the right. Stacks into cards below lg.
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
    <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-20">
      <div className="relative">
        {/* Rail: track + scarlet fill, runs from the first node to the last. Decorative. */}
        <div className="absolute top-5 bottom-5 left-5 hidden w-0.5 overflow-hidden rounded-full bg-charcoal/12 lg:block" aria-hidden="true">
          <motion.div
            className="absolute inset-0 origin-top bg-scarlet"
            style={reduce ? { scaleY: (active + 1) / processStages.length } : { scaleY: scrollYProgress }}
          />
        </div>

        <ol ref={listRef} className="grid gap-12 lg:gap-0">
          {processStages.map((stage, i) => {
            const isActive = i === active;
            const reached = i <= active;
            return (
              <li key={stage.step} className="relative lg:flex lg:min-h-[44vh] lg:items-center lg:pl-20">
                {/* Node: outlined until the rail reaches it, then scarlet. The active node gets a soft ring. */}
                <span
                  aria-hidden="true"
                  className={`absolute top-1/2 left-0 hidden size-10 -translate-y-1/2 place-items-center rounded-full border-2 font-display text-sm font-bold tabular-nums transition-all duration-500 lg:grid ${
                    reached ? "border-scarlet bg-scarlet text-white" : "border-charcoal/20 bg-white text-charcoal/60"
                  } ${isActive ? "ring-[6px] ring-scarlet/15" : ""}`}
                >
                  {stage.step}
                </span>

                <div>
                  {/* Mobile and tablet: photo card, stage number, then copy */}
                  <div className="relative mb-6 aspect-[16/10] overflow-hidden rounded-card bg-charcoal lg:hidden">
                    <Image src={stage.image} alt={stage.alt} fill sizes="100vw" className={`object-cover ${GRADE}`} />
                    <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
                  </div>
                  <p className="font-display text-lg font-medium text-scarlet lg:hidden">{stage.step}</p>

                  <h3
                    className={`mt-1 text-h3 font-bold transition-colors duration-500 lg:mt-0 ${
                      isActive ? "text-charcoal" : "text-charcoal/40"
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p
                    className={`mt-4 max-w-[46ch] text-lead transition-colors duration-500 ${
                      isActive ? "text-charcoal/80" : "text-charcoal/60"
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

      {/* Desktop: pinned photo that swaps with the active stage */}
      <div className="hidden lg:block">
        <div className="sticky top-[120px]">
          <div className="relative aspect-[4/5] max-h-[min(640px,calc(100svh-180px))] w-full overflow-hidden rounded-card bg-charcoal">
            {processStages.map((stage, i) => (
              <div
                key={stage.step}
                className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-precise ${
                  i === active ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
                }`}
                aria-hidden={i !== active}
              >
                <Image src={stage.image} alt={stage.alt} fill sizes="45vw" className={`object-cover ${GRADE}`} />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
              </div>
            ))}
            <div
              className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between bg-gradient-to-t from-charcoal/85 to-transparent p-7 pt-24 text-white"
            >
              <p className="font-display text-[88px] leading-none font-bold tabular-nums">{processStages[active].step}</p>
              <p className="max-w-[18ch] pb-2 text-right font-display text-h4 font-medium">{processStages[active].title}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
