"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Leader } from "@/data/site";

const EASE = [0.22, 1, 0.36, 1] as const;

type AboutTeamProps = {
  leaders: readonly Leader[];
};

/**
 * Talk to our team — staggered card entrance, photo clip-up, scarlet rule draw,
 * desktop hover lift + soft image zoom. Mobile stays light (opacity/y only).
 */
export function AboutTeam({ leaders }: AboutTeamProps) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.28 });

  return (
    <section ref={rootRef} aria-labelledby="team-title" className="on-light bg-tint py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <motion.div
          initial={false}
          animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <SectionHeading
            id="team-title"
            eyebrow="Talk to our team"
            title="The people you will speak to."
            titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
          />
        </motion.div>

        <ul className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2 lg:max-w-[960px] xl:grid-cols-4 xl:max-w-none">
          {leaders.map((leader, i) => (
            <motion.li
              key={leader.name}
              initial={false}
              animate={reduce || inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.75, ease: EASE, delay: reduce ? 0 : 0.16 + i * 0.14 }}
              whileHover={reduce ? undefined : { y: -6 }}
              className="group overflow-hidden rounded-card bg-white shadow-[0_16px_40px_-32px_rgb(20_20_20/0.45)]"
            >
              <div className="relative aspect-[4/5] max-h-[320px] overflow-hidden sm:max-h-none">
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={reduce || inView ? { scale: 1, y: 0 } : { scale: 1.06, y: 16 }}
                  transition={{ duration: 1.05, ease: EASE, delay: reduce ? 0 : 0.22 + i * 0.14 }}
                >
                  <Image
                    src={leader.photo!}
                    alt={leader.name}
                    fill
                    sizes="(min-width: 640px) 40vw, 100vw"
                    className="object-cover object-[center_15%] transition-transform duration-700 ease-precise group-hover:scale-[1.04] max-md:group-hover:scale-100"
                  />
                </motion.div>
              </div>

              <div className="relative px-4 pt-1 pb-4 sm:px-6 sm:pb-6">
                <motion.span
                  aria-hidden="true"
                  className="mb-3 block h-0.5 origin-left bg-scarlet/55 sm:mb-4"
                  initial={false}
                  animate={reduce || inView ? { scaleX: 1, width: 40 } : { scaleX: 0, width: 40 }}
                  transition={{ duration: 0.6, ease: EASE, delay: reduce ? 0 : 0.42 + i * 0.14 }}
                />
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-[20px] font-bold transition-colors duration-300 group-hover:text-scarlet sm:text-h4">
                      {leader.name}
                    </p>
                    <p className="mt-1 text-[14px] text-charcoal/75 sm:text-[16px]">{leader.role}</p>
                  </div>
                  {leader.linkedin ? (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-charcoal/12 bg-white transition-colors hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/[0.06] sm:size-10"
                    >
                      <SocialBrandIcon name="linkedin" className="size-[18px] sm:size-5" tone="onLight" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
