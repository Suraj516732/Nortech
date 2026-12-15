"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { BrandElement } from "@/components/brand/BrandElement";
import { certificationHref, certifications } from "@/data/certifications";
import { DARK_IMAGE_BLUR } from "@/lib/image-blur";

const EASE = [0.22, 1, 0.36, 1] as const;

type IconProps = { className?: string };

/** Local line icons (24px grid, 1.5 stroke) for the three management systems. */
function CheckBadgeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <circle cx="12" cy="9" r="5.5" />
      <path d="m9.7 9 1.7 1.7 3-3.2" />
      <path d="M8.6 13.4 7.5 21l4.5-2.3 4.5 2.3-1.1-7.6" />
    </svg>
  );
}
function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M5 19c0-8.5 4-13.5 14.5-14.5C19.5 14 15 19 7 19" />
      <path d="M5 19 13 11" />
    </svg>
  );
}
function HardHatIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true" focusable="false">
      <path d="M3.5 17.5h17" />
      <path d="M5.5 17.5V16a6.5 6.5 0 0 1 13 0v1.5" />
      <path d="M10 9.7V6.5h4v3.2" />
    </svg>
  );
}

const certIcons = [CheckBadgeIcon, LeafIcon, HardHatIcon];

/** Pins on the photo, tied to steps 01 and 02 of the stepper. Percentages are of the 4:5 photo box. */
const tags = [
  { label: "Chemistry", step: 0, x: "72%", y: "68%" },
  { label: "Size", step: 1, x: "58%", y: "74%" },
];

type MediaProps = { activeStep: number | null };

export function QualityMedia({ activeStep }: MediaProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const reduce = Boolean(useReducedMotion());
  const [desktopMotion, setDesktopMotion] = useState(false);
  const shown = useInView(boxRef, { once: true, margin: "0px 0px -12% 0px" });
  const { scrollYProgress } = useScroll({ target: boxRef, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], [8, -8]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktopMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const hidden = "inset(0% 0% 100% 0% round 16px)";
  const visible = "inset(0% 0% 0% 0% round 16px)";
  const go = shown || reduce || !desktopMotion;
  const parallax = desktopMotion && !reduce;

  return (
    <div ref={boxRef} className="relative w-full min-w-0">
      {/* Corner bracket peeking out from behind the photo's top-right (mirrored so the corner points up-right) */}
      <BrandElement
        outline
        colorClass="text-scarlet"
        className="pointer-events-none absolute -top-3 -right-3 z-0 hidden w-[44%] -scale-x-100 [&>path]:fill-none [&>path]:[stroke-opacity:0.6] sm:block sm:-top-6 sm:-right-6"
      />

      <motion.div className="relative z-[1] min-w-0" style={parallax ? { y: photoY } : undefined}>
        <motion.div
          initial={{ clipPath: reduce || !desktopMotion ? visible : hidden }}
          animate={{ clipPath: go ? visible : hidden }}
          transition={{ duration: reduce || !desktopMotion ? 0 : 0.7, ease: EASE }}
        >
          <div className="relative aspect-[4/5.6] w-full overflow-hidden rounded-[16px] bg-charcoal sm:aspect-[4/5]">
            <Image
              src="/images/about/quality-check-dispatch.webp"
              alt="Indian quality inspector checking dispatch records on a clipboard beside ferroalloy bags at the plant"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              quality={65}
              placeholder="blur"
              blurDataURL={DARK_IMAGE_BLUR}
              className="object-cover [filter:saturate(0.92)_contrast(1.05)]"
              style={{ objectPosition: "40% 25%" }}
            />
            {/* Bottom charcoal gradient, then a faint scarlet wash from the bottom-left corner */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(to top, rgb(20 20 20 / 0.75) 0%, rgb(20 20 20 / 0) 40%)" }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "radial-gradient(ellipse 80% 50% at 0% 100%, rgb(162 26 26 / 0.18) 0%, rgb(162 26 26 / 0) 100%)" }}
            />
          </div>
        </motion.div>

        {/* Tags: decorative, linked to the stepper hover state, pulse once after the reveal */}
        {tags.map((tag) => {
          const active = activeStep === tag.step;
          return (
            <motion.span
              key={tag.label}
              aria-hidden="true"
              className="pointer-events-none absolute z-[2] hidden items-center gap-2 sm:flex"
              style={{ left: tag.x, top: tag.y }}
              initial={{ opacity: reduce ? 1 : 0 }}
              animate={{ opacity: go ? 1 : 0 }}
              transition={{ duration: 0.4, delay: reduce ? 0 : 0.7 + tag.step * 0.12 }}
            >
              <span className="relative grid size-4 place-items-center">
                {reduce ? null : (
                  <motion.span
                    className="absolute inset-0 rounded-full bg-scarlet"
                    initial={{ scale: 1, opacity: 0 }}
                    animate={go ? { scale: [1, 2.6], opacity: [0.7, 0] } : undefined}
                    transition={{ duration: 1.1, ease: "easeOut", delay: 0.9 + tag.step * 0.12 }}
                  />
                )}
                <span className={`relative size-3 rounded-full border-2 border-white transition-colors duration-300 ${active ? "bg-white" : "bg-scarlet"}`} />
              </span>
              <span
                className={`rounded-full px-3 py-1.5 text-[13px] leading-none font-semibold text-white transition-colors duration-300 ${
                  active ? "bg-scarlet" : "bg-charcoal/85"
                }`}
              >
                {tag.label}
              </span>
            </motion.span>
          );
        })}

        {/* ISO panel: one row on mobile; glass card stays inside the photo bounds */}
        <motion.div
          className="absolute inset-x-3 bottom-3 z-[3] rounded-[12px] border border-white/15 bg-charcoal/70 px-2.5 py-3 backdrop-blur-[14px] sm:inset-x-6 sm:bottom-6 sm:rounded-[14px] sm:p-5"
          initial={parallax ? { opacity: 0, y: 24 } : false}
          animate={parallax ? (go ? { opacity: 1, y: 0 } : undefined) : undefined}
          transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
        >
          <ul className="grid grid-cols-3 gap-1.5 sm:gap-4">
            {certifications.map((cert, i) => {
              const CertIcon = certIcons[i];
              return (
                <motion.li
                  key={cert.standard}
                  className="min-w-0"
                  initial={parallax ? { opacity: 0, y: 8 } : false}
                  animate={parallax ? (go ? { opacity: 1, y: 0 } : undefined) : undefined}
                  transition={{ duration: 0.45, ease: EASE, delay: 0.55 + i * 0.08 }}
                >
                  <Link
                    href={certificationHref(cert)}
                    className="flex flex-col items-center gap-1.5 text-center outline-none transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:items-start sm:gap-2.5 sm:text-left"
                    aria-label={`View ${cert.standard}:${cert.year} on About`}
                  >
                    <span className="grid size-7 shrink-0 place-items-center rounded-[8px] bg-scarlet text-white sm:size-9 sm:rounded-[10px]">
                      <CertIcon className="size-3.5 sm:size-5" />
                    </span>
                    <span className="block min-w-0 font-display text-[10px] leading-tight font-medium tracking-tight text-white sm:text-[16px]">
                      {cert.standard}:{cert.year}
                    </span>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </motion.div>
      </motion.div>
    </div>
  );
}
