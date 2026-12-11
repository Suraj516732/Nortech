"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Value = { title: string; text: string };

/**
 * Callout anchors on the FeMo bag image (percent of the image box).
 * Reliable → product name band, Precise → Batch/Lot block,
 * Progressive → logo, Approachable → Client Name box.
 */
const CALLOUTS = [
  // Reliable → red product name band
  { label: "Grade, size, packing", x: 82, y: 49, line: 48 },
  // Precise → Batch / Lot block
  { label: "Chemistry checked", x: 80, y: 81, line: 44 },
  // Progressive → NORTECH logo
  { label: "Process improvement", x: 78, y: 29, line: 44 },
  // Approachable → Client Name box
  { label: "Talk to us", x: 82, y: 59, line: 48 },
] as const;

type AboutValuesProps = {
  values: readonly Value[];
};

/**
 * Four habits — dark bag panel + single-open accordion.
 * No scroll-linked motion. Respects prefers-reduced-motion.
 */
export function AboutValues({ values }: AboutValuesProps) {
  const reduce = Boolean(useReducedMotion());
  const uid = useId();
  const [active, setActive] = useState(0);
  const callout = CALLOUTS[active] ?? CALLOUTS[0];
  const spring = reduce
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 320, damping: 32, mass: 0.7 };
  const soft = reduce ? { duration: 0 } : { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <section aria-labelledby="values-title" className="on-light bg-white py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <SectionHeading
          id="values-title"
          eyebrow="How we work"
          title="Four habits on every order."
          titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
        />

        <div className="mt-8 grid items-stretch gap-8 sm:mt-12 lg:mt-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-12 xl:gap-16">
          {/* Left: dark patterned panel + bag + moving callout */}
          <div className="relative order-1 mx-auto w-full max-w-[440px] lg:order-none lg:mx-0 lg:max-w-none">
            <div className="relative max-md:h-[280px] md:aspect-[5/6]">
              <div className="absolute inset-0 overflow-hidden rounded-card" style={{ backgroundColor: "#1C1C1C" }}>
                <BrandPattern tone="light" opacity={0.045} className="absolute inset-0" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[45%]"
                  style={{
                    background:
                      "radial-gradient(ellipse 80% 70% at 50% 100%, rgb(162 26 26 / 0.38) 0%, rgb(162 26 26 / 0) 70%)",
                  }}
                />
              </div>

              {/* Bag box — callout % is relative to this image frame */}
              <div className="absolute top-1/2 left-1/2 z-[1] h-[90%] max-md:h-[92%] w-auto aspect-[370/537] -translate-x-1/2 -translate-y-1/2 md:h-[85%]">
                <Image
                  src="/images/products/bag-femo-v2.webp"
                  alt="NORTECH ferro molybdenum product bag"
                  fill
                  sizes="(min-width: 1024px) 32vw, 70vw"
                  className="object-contain object-center drop-shadow-[0_28px_36px_rgb(0_0_0/0.55)]"
                />
                {/* Soft floor shadow under the bag */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[2%] left-1/2 h-3 w-[70%] -translate-x-1/2 rounded-[100%] bg-black/50 blur-md"
                />

                <motion.div
                  className="pointer-events-none absolute z-[2] flex -translate-y-1/2 items-center max-md:hidden"
                  initial={false}
                  animate={{ left: `${callout.x}%`, top: `${callout.y}%` }}
                  transition={spring}
                  role="status"
                  aria-live="polite"
                >
                  <span className="size-2.5 shrink-0 rounded-full bg-scarlet shadow-[0_0_0_3px_rgb(162_26_26/0.25)]" />
                  <motion.span
                    aria-hidden="true"
                    className="h-px origin-left bg-white/75"
                    initial={false}
                    animate={{ width: callout.line }}
                    transition={spring}
                  />
                  <motion.span
                    key={callout.label}
                    initial={reduce ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={soft}
                    className="ml-0 inline-flex whitespace-nowrap rounded-full bg-[#141414] px-3 py-1.5 text-[12px] leading-none font-semibold text-white sm:px-3.5 sm:text-[13px]"
                  >
                    {callout.label}
                  </motion.span>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Right: equal-share rows; active grows + light grey. Mobile: auto height, never clip. */}
          <ul className="order-2 flex min-h-0 flex-col border-y border-charcoal/10 max-md:min-h-0 lg:order-none lg:h-full lg:min-h-[min(100%,560px)]">
            {values.map((value, i) => {
              const open = active === i;
              const panelId = `${uid}-panel-${i}`;
              const buttonId = `${uid}-btn-${i}`;
              return (
                <li
                  key={value.title}
                  className={`relative flex min-h-0 flex-col border-b border-charcoal/10 last:border-b-0 transition-[flex-grow] duration-500 ease-precise max-md:min-h-0 max-md:flex-none ${
                    open ? "flex-[1.85] max-md:flex-none" : "flex-1 max-md:flex-none"
                  }`}
                >
                  {open ? (
                    <motion.div
                      layoutId={`${uid}-habits-highlight`}
                      className="pointer-events-none absolute inset-0 z-0 bg-charcoal/[0.035]"
                      transition={spring}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-scarlet sm:top-4 sm:bottom-4"
                      />
                    </motion.div>
                  ) : null}

                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="relative z-[1] flex h-full w-full flex-col justify-center px-4 py-3.5 text-left outline-none max-md:h-auto max-md:py-3 sm:px-5 sm:py-5"
                  >
                    <motion.span
                      className="flex items-center gap-3"
                      initial={false}
                      animate={{ x: open ? 6 : 0 }}
                      transition={spring}
                    >
                      <span aria-hidden="true" className="h-0.5 w-5 shrink-0 rounded-full bg-scarlet" />
                      <span
                        className={`font-display text-[22px] leading-none font-bold tracking-[-0.02em] transition-colors duration-500 max-md:text-[22px] sm:text-[34px] md:text-[38px] ${
                          open ? "text-scarlet" : "text-charcoal"
                        }`}
                      >
                        {value.title}
                      </span>
                    </motion.span>

                    {/* Mobile: plain auto-height copy (never clipped). Desktop: spring height. */}
                    {open ? (
                      <p
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="max-w-[44ch] pt-2.5 pl-8 text-[14px] leading-[1.5] text-charcoal/80 md:hidden"
                      >
                        {value.text}
                      </p>
                    ) : null}
                    <motion.div
                      id={`${panelId}-desktop`}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={false}
                      animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
                      transition={spring}
                      className="overflow-hidden max-md:hidden"
                    >
                      <p className="max-w-[44ch] pt-3 pl-8 text-[17px] leading-[1.55] text-charcoal/85">
                        {value.text}
                      </p>
                    </motion.div>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
