"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { whyReasons } from "@/data/whyUs";
import { site } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = "rgba(162, 26, 26, 0.4)";
const H_FADE = `linear-gradient(90deg, transparent 0%, ${LINE} 12%, ${LINE} 88%, transparent 100%)`;
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 18%, ${LINE} 82%, transparent 100%)`;

/** Home Why NORTECH strip — four reasons with draw-in rails and stagger. */
export function WhyStrip() {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.28 });
  const items = whyReasons.slice(0, 4);

  return (
    <section
      ref={rootRef}
      aria-labelledby="why-title"
      className="on-light section-y relative isolate overflow-hidden bg-tint"
    >
      <BrandPattern tone="dark" opacity={0.035} className="-z-10" />
      <div className="container-x">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-[640px]">
            <motion.p
              className="eyebrow text-charcoal/70"
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              Why NORTECH
            </motion.p>
            <motion.h2
              id="why-title"
              className="mt-5 text-h2 font-bold"
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
              transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.08 }}
            >
              {site.tagline}
            </motion.h2>
            <motion.p
              className="mt-5 max-w-[48ch] text-lead text-charcoal/75"
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
              transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.14 }}
            >
              Manufacturer control, order checks and a direct line to the plant team.
            </motion.p>
          </div>
          <motion.div
            className="hidden shrink-0 lg:block"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.18 }}
          >
            <ButtonLink href="/why-us" variant="outlineDark" className="h-[52px]! px-7">
              Why buyers choose us
            </ButtonLink>
          </motion.div>
        </div>

        <div className="mt-14">
          <div className="relative h-[1.5px] w-full overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-center"
              style={{ backgroundImage: H_FADE }}
              initial={false}
              animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.1 }}
            />
          </div>

          <ol className="relative grid sm:grid-cols-2 lg:grid-cols-4">
            {items.map((reason, i) => (
              <motion.li
                key={reason.number}
                initial={false}
                animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.2 + i * 0.11 }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="group relative px-0 py-10 sm:px-6 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:pr-0"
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
                      transition={{ duration: 0.9, ease: EASE, delay: reduce ? 0 : 0.28 + i * 0.1 }}
                    />
                  </span>
                ) : null}

                <p className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase">
                  {reason.number}
                </p>
                <span className="relative mt-4 block h-0.5 w-11 overflow-hidden">
                  <motion.span
                    className="absolute inset-0 origin-center bg-scarlet"
                    initial={false}
                    animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: reduce ? 0 : 0.34 + i * 0.11 }}
                  />
                </span>
                <h3 className="mt-5 font-display text-[22px] leading-tight font-bold transition-colors duration-300 group-hover:text-scarlet lg:text-[24px]">
                  {reason.title}
                </h3>
                <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-charcoal/70">{reason.text}</p>
              </motion.li>
            ))}
          </ol>

          <div className="relative h-[1.5px] w-full overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-center"
              style={{ backgroundImage: H_FADE }}
              initial={false}
              animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.2 }}
            />
          </div>
        </div>

        <motion.div
          className="mt-10 lg:hidden"
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.45 }}
        >
          <Link href="/why-us" className="font-semibold text-scarlet underline-offset-4 hover:underline">
            Read why NORTECH →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
