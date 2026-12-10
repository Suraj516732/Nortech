"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = "rgba(162, 26, 26, 0.35)";
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 22%, ${LINE} 78%, transparent 100%)`;
const H_FADE = `linear-gradient(90deg, transparent 0%, ${LINE} 12%, ${LINE} 88%, transparent 100%)`;

export type ProofItem = {
  value: string;
  label: string;
};

type WhyProofsProps = {
  items: readonly ProofItem[];
};

/** “In practice” facts — mobile cards; desktop keeps the editorial scarlet-rail row. */
export function WhyProofs({ items }: WhyProofsProps) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.35 });

  return (
    <div ref={rootRef}>
      {/* Mobile: compact 2-up cards */}
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:hidden">
        {items.map((item) => (
          <li key={item.label}>
            <article className="flex h-full flex-col rounded-[14px] border border-charcoal/[0.08] bg-white px-3.5 py-4">
              <p className="font-display text-[22px] leading-none font-bold tracking-[-0.03em] text-charcoal">
                {item.value}
              </p>
              <span aria-hidden="true" className="mt-3 block h-0.5 w-8 bg-scarlet/50" />
              <p className="mt-2.5 text-[11px] leading-snug font-medium tracking-[0.02em] text-charcoal/60">
                {item.label}
              </p>
            </article>
          </li>
        ))}
      </ul>

      {/* Tablet / laptop: original layout */}
      <div className="mt-14 hidden sm:block">
        <div className="relative h-[1.5px] w-full overflow-hidden">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-center"
            style={{ backgroundImage: H_FADE }}
            initial={false}
            animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, ease: EASE }}
          />
        </div>

        <ul className="relative grid sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, i) => (
            <motion.li
              key={item.label}
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.12 + i * 0.1 }}
              className="group relative px-0 py-10 sm:px-8 lg:px-10 lg:py-12 lg:first:pl-0 lg:last:pr-0"
            >
              {i < items.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 right-0 bottom-10 hidden w-px overflow-hidden lg:block"
                >
                  <motion.span
                    className="absolute inset-0 origin-center"
                    style={{ backgroundImage: V_FADE }}
                    initial={false}
                    animate={reduce || inView ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.9, ease: EASE, delay: reduce ? 0 : 0.2 + i * 0.08 }}
                  />
                </span>
              ) : null}

              <p className="font-display text-[clamp(32px,3.4vw,44px)] leading-none font-bold tracking-[-0.03em] text-charcoal">
                {item.value}
              </p>
              <motion.span
                aria-hidden="true"
                className="mt-5 block h-0.5 w-10 origin-left bg-scarlet/50"
                initial={false}
                animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.28 + i * 0.1 }}
              />
              <p className="mt-4 max-w-[28ch] text-[14px] leading-snug font-medium tracking-[0.02em] text-charcoal/60">
                {item.label}
              </p>
            </motion.li>
          ))}
        </ul>

        <div className="relative h-[1.5px] w-full overflow-hidden">
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 origin-center"
            style={{ backgroundImage: H_FADE }}
            initial={false}
            animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.15 }}
          />
        </div>
      </div>
    </div>
  );
}
