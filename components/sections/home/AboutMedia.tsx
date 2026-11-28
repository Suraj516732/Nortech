"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { Counter } from "@/components/ui/Counter";

const EASE = [0.22, 1, 0.36, 1] as const;

/** One grade for both photos: slight contrast lift, a touch less saturation, a faint warm tone. */
const GRADE = "[filter:contrast(1.05)_saturate(0.95)_sepia(0.08)]";

type WipeProps = {
  shown: boolean;
  delay: number;
  radius: number;
  reduce: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Top-to-bottom clip-path wipe, 600ms. Radius is baked into the clip so rounded corners survive the animation. */
function Wipe({ shown, delay, radius, reduce, className, children }: WipeProps) {
  const hidden = `inset(0% 0% 100% 0% round ${radius}px)`;
  const visible = `inset(0% 0% 0% 0% round ${radius}px)`;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: reduce ? visible : hidden }}
      animate={{ clipPath: shown || reduce ? visible : hidden }}
      transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: reduce ? 0 : delay }}
    >
      {children}
    </motion.div>
  );
}

/** "About NORTECH" image cluster: main photo flush to the right edge, secondary photo, scarlet badge, outline brand element. */
export function AboutMedia() {
  const boxRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const reduce = Boolean(reducedMotion);
  const shown = useInView(boxRef, { once: true, margin: "0px 0px -12% 0px" });

  const { scrollYProgress } = useScroll({ target: boxRef, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [-10, 10]);
  const brandY = useTransform(scrollYProgress, [0, 1], [-8, 8]);

  return (
    <div ref={boxRef} className="relative isolate aspect-[4/4.6] w-full">
      {/* Faint pattern, edge-faded */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 [mask-image:radial-gradient(closest-side,#000_35%,transparent_100%)]"
      >
        <BrandPattern tone="dark" opacity={0.04} />
      </div>

      {/* Brand element: 2px scarlet outline, no fill, behind the main photo, bleeding up and left */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[5%] -left-[5%] z-[1] h-[70%]"
        style={reduce ? undefined : { y: brandY }}
      >
        <BrandElement
          outline
          colorClass="text-scarlet"
          className="h-full w-auto [&>path]:fill-none [&>path]:[stroke-opacity:0.35]"
        />
      </motion.div>

      {/* Main photo: ends exactly at the column (and container) right edge */}
      <motion.div
        className="absolute top-[6%] right-0 z-[2] w-[86%] lg:top-[8%] lg:w-[82%]"
        style={reduce ? undefined : { y: mainY }}
      >
        <Wipe shown={shown} delay={0} radius={16} reduce={reduce}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[16px] bg-charcoal">
            <Image
              src="/images/about/foundry.jpg"
              alt="Foundry worker pouring molten metal into moulds at the NORTECH plant"
              fill
              sizes="(min-width: 1024px) 40vw, 86vw"
              className={`object-cover transition-transform duration-700 ease-precise group-hover:scale-[1.03] ${GRADE}`}
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
          </div>
        </Wipe>
      </motion.div>

      {/* Secondary photo: opaque 8px white frame; the shadow is a drop-shadow so the wipe clip does not cut it off */}
      <motion.div
        className="absolute bottom-0 left-0 z-[3] w-1/2 lg:w-[46%]"
        style={reduce ? undefined : { y: secondaryY }}
      >
        <div className="[filter:drop-shadow(0_24px_48px_rgb(20_20_20/0.18))]">
          <Wipe shown={shown} delay={0.15} radius={16} reduce={reduce}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border-[8px] border-white bg-white">
              <Image
                src="/images/about/team-floor.jpg"
                alt="Engineers in hard hats and safety gear reviewing work on the NORTECH plant floor"
                fill
                sizes="(min-width: 1024px) 24vw, 50vw"
                className={`object-cover ${GRADE}`}
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
            </div>
          </Wipe>
        </div>
      </motion.div>

      {/* Badge: solid scarlet, ~40% outside the main photo's top-left corner */}
      <div className="absolute top-[6%] left-[14%] z-[4] -translate-x-[40%] -translate-y-[40%] lg:top-[8%] lg:left-[18%]">
        <Wipe shown={shown} delay={0.3} radius={14} reduce={reduce} className="bg-scarlet">
          <div className="on-scarlet px-3.5 py-3 text-white sm:px-6 sm:py-5">
            <span className="sr-only">30 plus years</span>
            <div aria-hidden="true">
              <p className="font-display text-[32px] leading-none font-bold sm:text-[56px]">
                <Counter value={30} duration={1.2} />+
              </p>
              <p className="mt-1.5 text-[11px] leading-none font-semibold tracking-[0.14em] text-white/90 uppercase sm:mt-2 sm:text-[13px]">
                Years
              </p>
            </div>
          </div>
        </Wipe>
      </div>
    </div>
  );
}
