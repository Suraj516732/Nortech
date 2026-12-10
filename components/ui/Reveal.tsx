"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  /** Position in a staggered group; each step adds delay. */
  index?: number;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "header";
  /** Entrance style. Default rise; scale adds a soft zoom. Mobile never animates. */
  variant?: "up" | "scale" | "fade";
};

const EASE = [0.22, 1, 0.36, 1] as const;

const INITIAL_DESKTOP = {
  up: { opacity: 0, y: 20 },
  scale: { opacity: 0, y: 14, scale: 0.98 },
  fade: { opacity: 0 },
} as const;

const VISIBLE_DESKTOP = {
  up: { opacity: 1, y: 0 },
  scale: { opacity: 1, y: 0, scale: 1 },
  fade: { opacity: 1 },
} as const;

const tags = {
  div: "div",
  li: "li",
  article: "article",
  section: "section",
  header: "header",
} as const;

/**
 * Desktop: fade + rise once in view (Framer).
 * Mobile: plain `[data-reveal]` shell — MobileSiteScrub owns the scroll scrub
 * (opacity + y only). Reduced-motion: static, always visible.
 * FAQ keeps its own isolated scrub in FaqExplorer.
 */
export function Reveal({
  children,
  index = 0,
  delay = 0,
  className,
  as = "div",
  variant = "up",
}: RevealProps) {
  const reduce = Boolean(useReducedMotion());
  // Assume mobile until proven otherwise so Framer never paints opacity 0 on phones.
  const [desktopMotion, setDesktopMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const sync = () => setDesktopMotion(mq.matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    sync();
    mq.addEventListener("change", sync);
    const reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      reduceMq.removeEventListener("change", sync);
    };
  }, []);

  if (reduce || !desktopMotion) {
    const Tag = tags[as];
    return (
      <Tag data-reveal="" className={className}>
        {children}
      </Tag>
    );
  }

  const Component = motion[as];
  return (
    <Component
      data-reveal=""
      className={className}
      initial={INITIAL_DESKTOP[variant]}
      whileInView={VISIBLE_DESKTOP[variant]}
      viewport={{ once: true, amount: 0.2, margin: "0px 0px -6% 0px" }}
      transition={{ duration: 0.55, ease: EASE, delay: delay + index * 0.08 }}
    >
      {children}
    </Component>
  );
}
