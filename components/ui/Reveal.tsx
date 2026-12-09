"use client";

import { motion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  /** Position in a staggered group; each step adds 100ms. */
  index?: number;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "header";
  /** Entrance style. Default rise; scale adds a soft zoom. */
  variant?: "up" | "scale" | "fade";
};

const EASE = [0.22, 1, 0.36, 1] as const;

const INITIAL = {
  up: { opacity: 0, y: 28 },
  scale: { opacity: 0, y: 20, scale: 0.96 },
  fade: { opacity: 0 },
} as const;

const VISIBLE = {
  up: { opacity: 1, y: 0 },
  scale: { opacity: 1, y: 0, scale: 1 },
  fade: { opacity: 1 },
} as const;

/** Fade + rise on first entry. Reduced motion is handled globally by MotionConfig. */
export function Reveal({
  children,
  index = 0,
  delay = 0,
  className,
  as = "div",
  variant = "up",
}: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      data-reveal=""
      className={className}
      initial={INITIAL[variant]}
      whileInView={VISIBLE[variant]}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.75, ease: EASE, delay: delay + index * 0.1 }}
    >
      {children}
    </Component>
  );
}
