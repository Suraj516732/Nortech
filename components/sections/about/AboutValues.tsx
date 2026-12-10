"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;
const LINE = "rgba(162, 26, 26, 0.4)";
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 20%, ${LINE} 80%, transparent 100%)`;
const H_FADE = `linear-gradient(90deg, transparent 0%, ${LINE} 14%, ${LINE} 86%, transparent 100%)`;

type Value = { title: string; text: string };

/** How we work — numbered habits; mobile zig-zags L/R, tablet 2-col, desktop 4-col. */
export function AboutValues({ values }: { values: readonly Value[] }) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.3 });

  return (
    <section ref={rootRef} aria-labelledby="values-title" className="on-light bg-white py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <motion.div
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <SectionHeading
            id="values-title"
            eyebrow="How we work"
            title="Four habits on every order."
            titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
          />
        </motion.div>

        <div className="mt-8 sm:mt-14">
          <div className="relative hidden h-[1.5px] w-full overflow-hidden sm:block">
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 origin-center"
              style={{ backgroundImage: H_FADE }}
              initial={false}
              animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 1, ease: EASE, delay: reduce ? 0 : 0.08 }}
            />
          </div>

          <ul className="relative flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:gap-0 lg:grid-cols-4">
            {values.map((value, i) => {
              const opposite = i % 2 === 1;
              return (
                <motion.li
                  key={value.title}
                  initial={false}
                  animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
                  transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.18 + i * 0.12 }}
                  whileHover={reduce ? undefined : { y: -4 }}
                  className={`group relative py-0 sm:px-7 sm:py-10 lg:px-8 lg:py-12 lg:first:pl-0 lg:last:pr-0 ${
                    opposite ? "self-end text-right sm:self-auto sm:text-left" : "self-start sm:self-auto"
                  }`}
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

                  <div className={`max-w-[18ch] sm:max-w-none ${opposite ? "ml-auto sm:ml-0" : ""}`}>
                    <p className="font-display text-[11px] font-bold tracking-[0.14em] text-scarlet uppercase sm:text-[12px]">
                      {String(i + 1).padStart(2, "0")}
                    </p>

                    <span
                      className={`relative mt-2 block h-0.5 w-8 overflow-hidden sm:mt-4 sm:w-11 ${
                        opposite ? "ml-auto sm:ml-0" : ""
                      }`}
                    >
                      <motion.span
                        className="absolute inset-0 origin-center bg-scarlet"
                        initial={false}
                        animate={reduce || inView ? { scaleX: 1 } : { scaleX: 0 }}
                        transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.32 + i * 0.12 }}
                      />
                    </span>

                    <h3 className="mt-2.5 font-display text-[18px] font-bold transition-colors duration-300 group-hover:text-scarlet sm:mt-5 sm:text-h4">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-snug text-charcoal/70 sm:mt-3 sm:max-w-[32ch] sm:text-[15px] sm:leading-relaxed">
                      {value.text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ul>

          <div className="relative mt-5 hidden h-[1.5px] w-full overflow-hidden sm:mt-0 sm:block">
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
