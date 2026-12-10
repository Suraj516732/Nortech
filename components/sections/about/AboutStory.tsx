"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

export type TimelineItem = {
  year: string;
  text: string;
};

type AboutStoryProps = {
  timeline: readonly TimelineItem[];
};

/** Our story — copy + animated timeline rail + parallax photo. */
export function AboutStory({ timeline }: AboutStoryProps) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.2 });

  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-28, 28]);
  const brandOpacity = useTransform(scrollYProgress, [0, 0.4, 1], reduce ? [0.08, 0.08, 0.08] : [0.04, 0.1, 0.06]);

  return (
    <section ref={rootRef} aria-labelledby="story-title" className="on-light bg-white py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x grid items-center gap-10 sm:gap-16 lg:grid-cols-2 lg:gap-20">
        <div>
          <motion.div
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <SectionHeading
              id="story-title"
              eyebrow="Our story"
              title={site.tagline}
              titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
            />
          </motion.div>

          <motion.p
            className="mt-5 max-w-[52ch] text-[15px] leading-[1.55] text-charcoal/80 sm:mt-7 sm:text-lead"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.12 }}
          >
            Part of the {site.parentGroup}. For more than 30 years we have made noble ferro alloys in Kanpur for the iron and steel industry.
          </motion.p>
          <motion.p
            className="mt-3.5 max-w-[52ch] text-[14px] leading-[1.55] text-charcoal/75 sm:mt-5 sm:text-[16px]"
            initial={false}
            animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.7, ease: EASE, delay: reduce ? 0 : 0.2 }}
          >
            Consistent grades, process discipline and a direct line to the plant team — built for repeat supply, not one-off trades.
          </motion.p>

          <ol className="relative mt-8 pl-7 sm:mt-12 sm:pl-8">
            {/* Rail draws top → bottom */}
            <span aria-hidden="true" className="absolute top-2 bottom-2 left-0 w-[2px] overflow-hidden">
              <motion.span
                className="absolute inset-0 origin-top bg-scarlet/40"
                initial={false}
                animate={reduce || inView ? { scaleY: 1 } : { scaleY: 0 }}
                transition={{ duration: 1.1, ease: EASE, delay: reduce ? 0 : 0.28 }}
              />
            </span>

            {timeline.map((item, i) => (
              <motion.li
                key={item.year}
                className="relative pb-6 last:pb-0 sm:pb-9"
                initial={false}
                animate={reduce || inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.4 + i * 0.14 }}
              >
                <motion.span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[19px] size-3 rounded-full border-2 border-white bg-scarlet shadow-[0_0_0_3px_rgb(162_26_26/0.15)] sm:-left-[21px] sm:size-3.5"
                  initial={false}
                  animate={reduce || inView ? { scale: 1, opacity: 1 } : { scale: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE, delay: reduce ? 0 : 0.48 + i * 0.14 }}
                />
                <p className="font-display text-[18px] font-bold sm:text-h4">{item.year}</p>
                <p className="mt-1 max-w-[46ch] text-[14px] leading-snug text-charcoal/75 sm:mt-1.5 sm:text-[16px]">
                  {item.text}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div ref={photoRef} className="relative">
          <motion.div style={{ opacity: brandOpacity }} className="pointer-events-none absolute -top-10 -right-10 w-3/4">
            <BrandElement className="w-full" colorClass="text-scarlet" />
          </motion.div>

          <motion.div
            className="photo-overlay relative aspect-[4/5] max-h-[min(420px,70vw)] overflow-hidden rounded-card sm:max-h-none"
            initial={false}
            animate={
              reduce || inView
                ? { opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }
                : { opacity: 0.4, clipPath: "inset(12% 8% 12% 8%)" }
            }
            transition={{ duration: 1.05, ease: EASE, delay: reduce ? 0 : 0.15 }}
          >
            <motion.div className="absolute -inset-y-12 inset-x-0" style={{ y: photoY }}>
              <Image
                src="/images/about/story-foundry-pour.jpg"
                alt="Foundry worker pouring molten metal in full protective gear"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[center_20%]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
