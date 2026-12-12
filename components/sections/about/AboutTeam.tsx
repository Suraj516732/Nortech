"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { SocialBrandIcon } from "@/components/ui/SocialBrandIcon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Leader } from "@/data/site";
import { LIGHT_IMAGE_BLUR } from "@/lib/image-blur";

const EASE = [0.22, 1, 0.36, 1] as const;

type AboutTeamProps = {
  leaders: readonly Leader[];
};

/**
 * Talk to our team — staggered card entrance, photo clip-up, scarlet rule draw,
 * desktop hover lift + soft image zoom. Mobile stays fully opaque (no blank cards).
 */
export function AboutTeam({ leaders }: AboutTeamProps) {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.28 });
  // Mobile: never start at opacity 0 — photos must paint as soon as bytes arrive.
  const [desktopMotion, setDesktopMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktopMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const animateIn = reduce || !desktopMotion || inView;

  return (
    <section ref={rootRef} aria-labelledby="team-title" className="on-light bg-tint py-10 sm:py-20 lg:py-[120px]">
      <div className="container-x">
        <motion.div
          initial={false}
          animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <SectionHeading
            id="team-title"
            eyebrow="Talk to our team"
            title="The people you will speak to."
            titleClassName="text-[clamp(24px,6.2vw,56px)] leading-[1.08] tracking-[-0.015em] sm:text-h2"
          />
        </motion.div>

        <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:max-w-[960px] xl:grid-cols-4 xl:max-w-none">
          {leaders.map((leader, i) => (
            <motion.li
              key={leader.name}
              initial={false}
              animate={animateIn ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.75, ease: EASE, delay: reduce || !desktopMotion ? 0 : 0.16 + i * 0.14 }}
              whileHover={reduce || !desktopMotion ? undefined : { y: -6 }}
              className="group overflow-hidden rounded-card bg-white shadow-[0_16px_40px_-32px_rgb(20_20_20/0.45)]"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#f3f3f3] md:aspect-[4/5]">
                <motion.div
                  className="absolute inset-0"
                  initial={false}
                  animate={
                    animateIn
                      ? { scale: 1, y: 0 }
                      : { scale: 1.06, y: 16 }
                  }
                  transition={{
                    duration: 1.05,
                    ease: EASE,
                    delay: reduce || !desktopMotion ? 0 : 0.22 + i * 0.14,
                  }}
                >
                  <Image
                    src={leader.photo!}
                    alt={leader.name}
                    fill
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 40vw, 50vw"
                    quality={65}
                    placeholder="blur"
                    blurDataURL={LIGHT_IMAGE_BLUR}
                    className="object-cover object-[center_15%] transition-transform duration-700 ease-precise group-hover:scale-[1.04] max-md:group-hover:scale-100"
                  />
                </motion.div>
              </div>

              <div className="relative px-3 pt-1 pb-3 md:px-6 md:pb-6">
                <motion.span
                  aria-hidden="true"
                  className="mb-2 block h-0.5 origin-left bg-scarlet/55 md:mb-4"
                  initial={false}
                  animate={animateIn ? { scaleX: 1, width: 40 } : { scaleX: 0, width: 40 }}
                  transition={{
                    duration: 0.6,
                    ease: EASE,
                    delay: reduce || !desktopMotion ? 0 : 0.42 + i * 0.14,
                  }}
                />
                <div className="flex flex-col items-start gap-2 md:flex-row md:items-start md:justify-between md:gap-3">
                  <div className="min-w-0">
                    <p className="font-display text-[15px] font-bold transition-colors duration-300 group-hover:text-scarlet md:text-h4">
                      {leader.name}
                    </p>
                    <p className="mt-0.5 text-[12px] text-charcoal/75 md:mt-1 md:text-[16px]">{leader.role}</p>
                    {leader.responsibility ? (
                      <p className="mt-2 text-[13px] leading-snug text-charcoal/65 max-md:hidden md:text-[14px]">
                        {leader.responsibility}
                      </p>
                    ) : (
                      <p className="mt-2 border border-dashed border-charcoal/15 px-2 py-1.5 text-[12px] leading-snug text-charcoal/40 max-md:hidden md:text-[13px]">
                        Responsibility — to confirm
                      </p>
                    )}
                    {leader.email ? (
                      <a
                        href={`mailto:${leader.email}`}
                        className="mt-2 inline-block text-[13px] font-semibold text-scarlet underline-offset-4 hover:underline max-md:hidden md:text-[14px]"
                      >
                        {leader.email}
                      </a>
                    ) : (
                      <p className="mt-2 border border-dashed border-charcoal/15 px-2 py-1.5 text-[12px] leading-snug text-charcoal/40 max-md:hidden md:text-[13px]">
                        Email — to confirm
                      </p>
                    )}
                  </div>
                  {leader.linkedin ? (
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="grid size-7 shrink-0 place-items-center rounded-[6px] border border-charcoal/12 bg-white transition-colors hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/[0.06] md:size-10 md:rounded-[8px]"
                    >
                      <SocialBrandIcon name="linkedin" className="size-3.5 md:size-5" tone="onLight" />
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
