"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Counter } from "@/components/ui/Counter";
import { DARK_IMAGE_BLUR, LIGHT_IMAGE_BLUR } from "@/lib/image-blur";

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

/** Top-to-bottom clip-path wipe, 600ms. The radius is part of the clip so rounded corners survive the animation. */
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

/**
 * About image cluster: one large photo flush to the right edge, a smaller framed photo overlapping its
 * bottom-left, and a scarlet 30+ badge on the top-left corner. Nothing else sits in the composition.
 */
export function AboutMedia() {
  const boxRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const shown = useInView(boxRef, { once: true, margin: "0px 0px -12% 0px" });

  const { scrollYProgress } = useScroll({ target: boxRef, offset: ["start end", "end start"] });
  const mainY = useTransform(scrollYProgress, [0, 1], [10, -10]);
  const secondaryY = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div ref={boxRef} className="relative w-full pb-[18%] sm:pb-[14%]">
      {/* Main photo: right edge of the column, which is the right edge of the container */}
      <motion.div className="relative ml-auto w-[84%] lg:w-[86%]" style={reduce ? undefined : { y: mainY }}>
        <Wipe shown={shown} delay={0} radius={16} reduce={reduce}>
          <div className="group relative aspect-[4/5] overflow-hidden rounded-[16px] bg-charcoal">
            <Image
              src="/images/about/foundry.webp"
              alt="Foundry worker pouring molten metal into moulds at the NORTECH plant"
              fill
              sizes="(min-width: 1024px) 40vw, 84vw"
              quality={65}
              placeholder="blur"
              blurDataURL={DARK_IMAGE_BLUR}
              className={`object-cover transition-transform duration-700 ease-precise group-hover:scale-[1.03] ${GRADE}`}
            />
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
          </div>
        </Wipe>
      </motion.div>

      {/* Secondary photo: sits on the bottom-left of the main photo with an opaque white frame */}
      <motion.div
        className="absolute bottom-0 left-0 z-[3] w-[50%] lg:w-[46%]"
        style={reduce ? undefined : { y: secondaryY }}
      >
        <div className="[filter:drop-shadow(0_20px_40px_rgb(20_20_20/0.16))]">
          <Wipe shown={shown} delay={0.15} radius={16} reduce={reduce}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[16px] border-[8px] border-white bg-white">
              <Image
                src="/images/about/team-floor.webp"
                alt="Engineers in hard hats and safety gear reviewing work on the NORTECH plant floor"
                fill
                sizes="(min-width: 1024px) 24vw, 46vw"
                quality={65}
                placeholder="blur"
                blurDataURL={LIGHT_IMAGE_BLUR}
                className={`object-cover ${GRADE}`}
              />
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-charcoal/12" />
            </div>
          </Wipe>
        </div>
      </motion.div>

      {/* Badge: solid scarlet, straddling the top-left corner of the main photo */}
      <div className="absolute top-[6%] left-[16%] z-[4] -translate-x-1/2 -translate-y-1/2 lg:top-[8%] lg:left-[14%]">
        <Wipe shown={shown} delay={0.3} radius={14} reduce={reduce} className="bg-scarlet">
          <div className="on-scarlet px-4 py-3.5 text-white sm:px-6 sm:py-5">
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
