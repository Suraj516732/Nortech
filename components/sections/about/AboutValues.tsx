"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = "rgba(162, 26, 26, 0.4)";
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 20%, ${LINE} 80%, transparent 100%)`;
const H_FADE = `linear-gradient(90deg, transparent 0%, ${LINE} 14%, ${LINE} 86%, transparent 100%)`;

type Value = { title: string; text: string };

/** How we work — numbered habits with synced draw-in rails and stagger. */
export function AboutValues({ values }: { values: readonly Value[] }) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.3 });

  return (
    <section ref={rootRef} aria-labelledby="values-title" className="on-light section-y bg-white">
      <div className="container-x">
        <motion.div
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <SectionHeading id="values-title" eyebrow="How we work" title="Four habits on every order." />
        </motion.div>

        <div className="mt-14">
          <div className="relative h-[1.5px] w-full overflow-hidden">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-center"
              style={{ backgroundImage: H_FADE }}
              initial={false}
              animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.08 }}
            />
          </div>

          <ul className="relative grid sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value, i) => (
              <motion.li
                key={value.title}
                initial={false}
                animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.18 + i * 0.12 }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="group relative px-0 py-10 sm:px-7 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:pr-0"
              >
                {i < values.length - 1 ? (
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
                  {String(i + 1).padStart(2, "0")}
                </p>

                <span className="relative mt-4 block h-0.5 w-11 overflow-hidden">
                  <motion.span
                    className="absolute inset-0 origin-center bg-scarlet"
                    initial={false}
                    animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                    transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.32 + i * 0.12 }}
                  />
                </span>

                <h3 className="mt-5 font-display text-h4 font-bold transition-colors duration-300 group-hover:text-scarlet">
                  {value.title}
                </h3>
                <p className="mt-3 max-w-[32ch] text-[15px] leading-relaxed text-charcoal/70">{value.text}</p>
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
              transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.2 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
