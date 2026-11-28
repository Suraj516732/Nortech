"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { qualityChecks } from "@/data/quality";

type StepProps = {
  index: number;
  last: boolean;
  onHover: (index: number | null) => void;
};

/**
 * One step of the timeline. The scarlet segment under the node fills as the viewport "pointer"
 * (62% down the screen) travels through the step; the node turns scarlet once the pointer has reached it.
 */
function Step({ index, last, onHover }: StepProps) {
  const check = qualityChecks[index];
  const ref = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [reached, setReached] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 62%", "end 62%"] });
  useMotionValueEvent(scrollYProgress, "change", (value) => setReached(value > 0));

  const on = reduce || reached;

  return (
    <Reveal as="li" index={index}>
      <div
        ref={ref}
        className="group grid grid-cols-[48px_1fr] gap-x-5 sm:grid-cols-[56px_1fr] sm:gap-x-6"
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(index)}
        onBlur={() => onHover(null)}
      >
        {/* Rail: decorative */}
        <div aria-hidden="true" className="relative">
          <span
            className={`relative z-[1] grid size-10 place-items-center rounded-[12px] border transition-[background-color,border-color,box-shadow] duration-500 ease-precise group-hover:ring-2 group-hover:ring-scarlet group-hover:ring-offset-2 group-hover:ring-offset-charcoal sm:size-12 ${
              on ? "border-scarlet bg-scarlet" : "border-white/25 bg-charcoal"
            }`}
          >
            <Icon name={check.icon} className="size-5 text-white sm:size-6" strokeWidth={1.5} />
          </span>
          {!last ? (
            <span className="absolute top-10 bottom-0 left-5 w-0.5 -translate-x-1/2 bg-white/15 sm:top-12 sm:left-6">
              <motion.span
                className="absolute inset-0 origin-top bg-scarlet"
                style={{ scaleY: reduce ? 1 : scrollYProgress }}
              />
            </span>
          ) : null}
        </div>

        <div className={last ? "" : "pb-10"}>
          <p className="text-[13px] leading-none font-semibold tracking-[0.14em] text-white/65 uppercase">
            Check {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 font-display text-[20px] leading-snug font-medium text-white transition-transform duration-300 ease-precise group-hover:translate-x-1 sm:text-[24px]">
            {check.title}
          </h3>
          <p className="mt-2.5 max-w-[52ch] text-[16px] leading-[1.65] text-white/75 sm:text-[17px]">{check.text}</p>
        </div>
      </div>
    </Reveal>
  );
}

/** Vertical timeline (ordered list) of the three consignment checks. */
export function QualityStepper({ onHover }: { onHover: (index: number | null) => void }) {
  return (
    <ol className="mt-12">
      {qualityChecks.map((check, i) => (
        <Step key={check.title} index={i} last={i === qualityChecks.length - 1} onHover={onHover} />
      ))}
    </ol>
  );
}
