"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { site } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = "rgba(162, 26, 26, 0.55)";
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 18%, ${LINE} 82%, transparent 100%)`;

const items = [
  { number: "01", label: "Mission", text: site.mission },
  { number: "02", label: "Vision", text: site.vision },
] as const;

/** Mission + vision — charcoal band with drawing scarlet rail and staggered copy. */
export function AboutPurpose() {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.35 });

  return (
    <section
      ref={rootRef}
      aria-labelledby="purpose-title"
      className="on-dark relative isolate overflow-hidden bg-charcoal py-8 text-white max-md:py-8 sm:py-20 lg:py-[120px]"
    >
      <BrandPattern tone="light" opacity={0.04} className="-z-10" />
      <h2 id="purpose-title" className="sr-only">
        Mission and vision
      </h2>

      <div className="container-x relative grid gap-6 max-md:gap-5 sm:gap-14 lg:grid-cols-2 lg:gap-0">
        {/* Vertical fade rail between columns — draws top → bottom */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-4 bottom-4 left-1/2 hidden w-[1.5px] -translate-x-1/2 overflow-hidden lg:block"
        >
          <motion.span
            className="absolute inset-0 origin-top"
            style={{ backgroundImage: V_FADE }}
            initial={false}
            animate={reduce || inView ? { scaleY: 1 } : { scaleY: 0 }}
            transition={{ duration: 1.05, ease: EASE, delay: reduce ? 0 : 0.15 }}
          />
        </span>

        {items.map((item, i) => (
          <motion.article
            key={item.label}
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
            transition={{ duration: 0.75, ease: EASE, delay: reduce ? 0 : 0.1 + i * 0.16 }}
            className={`relative max-w-[56ch] ${i === 1 ? "lg:pl-12 xl:pl-16" : "lg:pr-12 xl:pr-16"}`}
          >
            <div className="flex items-center gap-3 sm:gap-4">
              <span className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase sm:text-[13px]">
                {item.number}
              </span>
              <span className="relative h-px max-w-[56px] flex-1 overflow-hidden sm:max-w-[72px]">
                <motion.span
                  className="absolute inset-0 origin-left bg-scarlet/70"
                  initial={false}
                  animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.28 + i * 0.16 }}
                />
              </span>
            </div>

            <p className="mt-2.5 text-[11px] font-semibold tracking-[0.16em] text-white/55 uppercase max-md:mt-2 sm:mt-5 sm:text-[12px]">
              {item.label}
            </p>
            <p className="mt-2 font-display text-[17px] leading-[1.3] font-medium tracking-[-0.015em] text-white max-md:text-[17px] sm:mt-4 md:text-[clamp(26px,2.8vw,36px)] md:leading-[1.2]">
              {item.text}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
