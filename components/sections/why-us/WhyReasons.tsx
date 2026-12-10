"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { whyReasons } from "@/data/whyUs";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Soft scarlet — lighter than solid brand fill */
const LINE = "rgba(162, 26, 26, 0.4)";
const H_FADE = `linear-gradient(90deg, transparent 0%, ${LINE} 18%, ${LINE} 82%, transparent 100%)`;
const V_FADE = `linear-gradient(180deg, transparent 0%, ${LINE} 18%, ${LINE} 82%, transparent 100%)`;

function FadeRule({
  active,
  delay = 0,
  vertical = false,
  className = "",
}: {
  active: boolean;
  delay?: number;
  vertical?: boolean;
  className?: string;
}) {
  const reduce = Boolean(useReducedMotion());
  const shown = reduce || active;

  return (
    <span aria-hidden="true" className={`pointer-events-none absolute overflow-hidden ${className}`}>
      {/* Left / top half — draws toward centre */}
      <motion.span
        className="absolute"
        style={
          vertical
            ? {
                left: 0,
                right: 0,
                top: 0,
                height: "50%",
                backgroundImage: V_FADE,
                backgroundSize: "100% 200%",
                backgroundPosition: "top",
                transformOrigin: "top",
              }
            : {
                top: 0,
                bottom: 0,
                left: 0,
                width: "50%",
                backgroundImage: H_FADE,
                backgroundSize: "200% 100%",
                backgroundPosition: "left",
                transformOrigin: "left",
              }
        }
        initial={false}
        animate={shown ? (vertical ? { scaleY: 1 } : { scaleX: 1 }) : vertical ? { scaleY: 0 } : { scaleX: 0 }}
        transition={{ duration: reduce ? 0 : 1.1, ease: EASE, delay: reduce ? 0 : delay }}
      />
      {/* Right / bottom half — draws toward centre */}
      <motion.span
        className="absolute"
        style={
          vertical
            ? {
                left: 0,
                right: 0,
                bottom: 0,
                height: "50%",
                backgroundImage: V_FADE,
                backgroundSize: "100% 200%",
                backgroundPosition: "bottom",
                transformOrigin: "bottom",
              }
            : {
                top: 0,
                bottom: 0,
                right: 0,
                width: "50%",
                backgroundImage: H_FADE,
                backgroundSize: "200% 100%",
                backgroundPosition: "right",
                transformOrigin: "right",
              }
        }
        initial={false}
        animate={shown ? (vertical ? { scaleY: 1 } : { scaleX: 1 }) : vertical ? { scaleY: 0 } : { scaleX: 0 }}
        transition={{ duration: reduce ? 0 : 1.1, ease: EASE, delay: reduce ? 0 : delay }}
      />
    </span>
  );
}

/** Five reasons — mobile cards; desktop keeps the scarlet fade-rail grid. */
export function WhyReasons() {
  const reduce = Boolean(useReducedMotion());
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.25 });
  const top = whyReasons.slice(0, 3);
  const bottom = whyReasons.slice(3);

  return (
    <div ref={rootRef}>
      {/* Mobile: compact cards */}
      <ol className="mt-8 grid gap-3 md:hidden">
        {whyReasons.map((reason) => (
          <li key={reason.number}>
            <article className="rounded-[14px] border border-charcoal/[0.08] bg-tint px-4 py-4">
              <p className="font-display text-[12px] font-bold tracking-[0.14em] text-scarlet uppercase">{reason.number}</p>
              <span aria-hidden="true" className="mt-2.5 block h-0.5 w-9 bg-scarlet/45" />
              <h3 className="mt-3 font-display text-[18px] leading-snug font-bold tracking-[-0.02em] text-charcoal">
                {reason.title}
              </h3>
              <p className="mt-2 text-[13px] leading-[1.5] text-charcoal/70">{reason.text}</p>
            </article>
          </li>
        ))}
      </ol>

      {/* Tablet / laptop: original rail layout */}
      <div className="mt-14 hidden md:block">
        <div className="relative h-[1.5px] w-full">
          <FadeRule active={inView} delay={0} className="inset-0" />
        </div>

        <ol className="relative grid md:grid-cols-2 lg:grid-cols-3">
          {top.map((reason, i) => (
            <ReasonItem
              key={reason.number}
              reason={reason}
              index={i}
              reduce={reduce}
              active={inView}
              showRightRule={i < top.length - 1}
            />
          ))}
        </ol>

        <div className="relative h-[1.5px] w-full">
          <FadeRule active={inView} delay={0.12} className="inset-0" />
        </div>

        <ol className="relative mx-auto grid md:grid-cols-2 lg:max-w-[66.666%]">
          {bottom.map((reason, i) => (
            <ReasonItem
              key={reason.number}
              reason={reason}
              index={i + 3}
              reduce={reduce}
              active={inView}
              showRightRule={i === 0}
            />
          ))}
        </ol>

        <div className="relative h-[1.5px] w-full">
          <FadeRule active={inView} delay={0.22} className="inset-0" />
        </div>
      </div>
    </div>
  );
}

function ReasonItem({
  reason,
  index,
  reduce,
  active,
  showRightRule,
}: {
  reason: (typeof whyReasons)[number];
  index: number;
  reduce: boolean;
  active: boolean;
  showRightRule?: boolean;
}) {
  return (
    <motion.li
      initial={false}
      animate={reduce || active ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      transition={{ duration: 0.65, ease: EASE, delay: reduce ? 0 : 0.2 + index * 0.08 }}
      whileHover={reduce ? undefined : { y: -2 }}
      className="group relative px-0 py-10 md:px-8 lg:px-10"
    >
      {showRightRule ? (
        <FadeRule
          active={active}
          vertical
          delay={0.18 + index * 0.05}
          className="top-8 right-0 bottom-8 hidden w-[1.5px] md:block"
        />
      ) : null}

      <p className="font-display text-[13px] font-bold tracking-[0.14em] text-scarlet uppercase">{reason.number}</p>

      <span className="relative mt-4 block h-0.5 w-12 overflow-hidden">
        <motion.span
          className="absolute inset-0 origin-left"
          style={{ backgroundColor: LINE }}
          initial={false}
          animate={reduce || active ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: reduce ? 0 : 0.35 + index * 0.08 }}
        />
      </span>

      <h3 className="mt-4 font-display text-h3 font-bold transition-colors duration-300 group-hover:text-scarlet">
        {reason.title}
      </h3>
      <p className="mt-3 max-w-[42ch] text-charcoal/75">{reason.text}</p>
    </motion.li>
  );
}
