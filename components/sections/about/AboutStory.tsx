"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Same slant as homepage AboutIntro: top inset 18%, bottom flush (polygon 18%_0 → 0_100%). */
const SLANT = 18;

export type TimelineItem = {
  year: string;
  text: string;
};

type AboutStoryProps = {
  timeline: readonly TimelineItem[];
};

/** Left→right wipe whose leading edge matches the homepage About slant. Ends as a full rect. */
function slantClip(progress: number) {
  const t = Math.min(1, Math.max(0, progress));
  if (t <= 0) return `polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)`;
  if (t >= 1) return `polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)`;
  const tip = t * 100;
  const top = Math.min(100, tip + SLANT * (1 - t));
  return `polygon(0% 0%, ${top}% 0%, ${tip}% 100%, 0% 100%)`;
}

/**
 * Our story — original two-column layout.
 * Once: slanted image wipe (900ms) + timeline line draw (1.2s). No pin/scrub.
 */
export function AboutStory({ timeline }: AboutStoryProps) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const shown = useInView(rootRef, { once: true, amount: 0.4 });

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-28, 28]);
  const brandOpacity = useTransform(scrollYProgress, [0, 0.4, 1], reduce ? [0.08, 0.08, 0.08] : [0.04, 0.1, 0.06]);

  const go = shown || reduce;
  const n = timeline.length;

  return (
    <section ref={rootRef} aria-labelledby="story-title" className="on-light bg-white py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x grid items-center gap-8 sm:gap-16 lg:grid-cols-2 lg:gap-20 max-md:gap-8">
        {/* Copy + timeline — below image on mobile */}
        <div className="order-2 md:order-1">
          <SectionHeading
            id="story-title"
            eyebrow="Our story"
            title={`Making ferro alloys in Kanpur since ${site.foundedYear}.`}
            titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
          />

          <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.55] text-charcoal/80 sm:mt-7 sm:text-lead">
            Part of the {site.parentGroup}. For more than 30 years NORTECH has been a ferro molybdenum manufacturer in
            Kanpur — also supplying FeSiMg and NORMESH inoculants to the iron and steel industry.
          </p>
          <p className="mt-3.5 max-w-[52ch] text-[14px] leading-[1.55] text-charcoal/75 max-md:hidden sm:mt-5 sm:text-[16px]">
            Consistent grades, process discipline and a direct line to the plant team — built for repeat supply, not
            one-off trades.
          </p>

          {/* Mobile timeline — 24px rail, line through dot centres, grey cards */}
          <ol className="mt-6 grid gap-3 md:hidden" aria-label="Company timeline">
            {timeline.map((item, i) => {
              const delay = reduce || n <= 1 ? 0 : (i / Math.max(n - 1, 1)) * 1.2;
              return (
                <motion.li
                  key={item.year}
                  className="grid grid-cols-[24px_1fr] gap-3"
                  initial={false}
                  animate={{ opacity: go ? 1 : 0.35 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: EASE, delay }}
                >
                  <div className="relative flex justify-center pt-[19px]" aria-hidden="true">
                    {/* Dot centre = 19px + 6px = 25px (matches 18px title centre in 16px-padded card) */}
                    {i !== 0 ? (
                      <span className="absolute top-0 left-1/2 h-[25px] w-[2px] -translate-x-1/2 bg-[#E8A8A8]" />
                    ) : null}
                    {i !== n - 1 ? (
                      <span className="absolute top-[25px] bottom-[-12px] left-1/2 w-[2px] -translate-x-1/2 bg-[#E8A8A8]" />
                    ) : null}
                    <span
                      className="relative z-[1] size-3 shrink-0 rounded-full bg-scarlet"
                      style={{ boxShadow: "0 0 0 4px #F9D0D0" }}
                    />
                  </div>
                  <div className="rounded-[12px] bg-[#F4F4F4] p-4">
                    <p className="font-display text-[18px] leading-none font-bold text-charcoal">{item.year}</p>
                    <p className="mt-2.5 w-full text-[14px] leading-[1.55] text-charcoal/75">{item.text}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>

          {/* Tablet / desktop timeline — unchanged */}
          <ol className="relative mt-12 hidden pl-8 md:block">
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-[2px] overflow-hidden bg-charcoal/12">
              <motion.span
                className="absolute inset-0 origin-top bg-scarlet"
                initial={false}
                animate={{ scaleY: go ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 1.2, ease: EASE }}
              />
            </span>

            {timeline.map((item, i) => {
              const delay = reduce || n <= 1 ? 0 : (i / Math.max(n - 1, 1)) * 1.2;
              return (
                <motion.li
                  key={item.year}
                  className="relative pb-9 last:pb-0"
                  initial={false}
                  animate={{ opacity: go ? 1 : 0.35 }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: EASE, delay }}
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute top-1.5 -left-[21px] z-[1] size-3.5 rounded-full border-2 border-white"
                    initial={false}
                    animate={{
                      backgroundColor: go ? "#A21A1A" : "rgb(20 20 20 / 0.2)",
                      boxShadow: go ? "0 0 0 3px rgb(162 26 26 / 0.15)" : "0 0 0 0 transparent",
                    }}
                    transition={{ duration: reduce ? 0 : 0.35, ease: EASE, delay }}
                  />
                  <p className="font-display text-h4 font-bold text-charcoal">{item.year}</p>
                  <p className="mt-1.5 max-w-[46ch] text-[16px] leading-snug text-charcoal/75">{item.text}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>

        {/* Photo — full-width 4:3 above timeline on mobile */}
        <div ref={photoRef} className="relative order-1 md:order-2">
          <motion.div
            style={{ opacity: brandOpacity }}
            className="pointer-events-none absolute -top-10 -right-10 w-3/4 max-md:hidden"
          >
            <BrandElement className="w-full" colorClass="text-scarlet" />
          </motion.div>

          <div className="photo-overlay relative aspect-[4/3] overflow-hidden rounded-card md:aspect-[4/5]">
            <motion.div
              className="absolute inset-0"
              initial={false}
              animate={
                reduce
                  ? { clipPath: slantClip(1) }
                  : go
                    ? {
                        // Keyframes keep the 18° homepage slant on the leading edge while wiping L→R
                        clipPath: [slantClip(0), slantClip(0.28), slantClip(0.55), slantClip(0.82), slantClip(1)],
                      }
                    : { clipPath: slantClip(0) }
              }
              transition={{ duration: reduce ? 0 : 0.9, ease: "easeOut" }}
            >
              <motion.div className="absolute -inset-y-12 inset-x-0" style={{ y: photoY }}>
                <Image
                  src="/images/about/story-foundry-pour.webp"
                  alt="Foundry worker pouring molten metal in full protective gear"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover object-[center_20%]"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
