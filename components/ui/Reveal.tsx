"use client";

import { motion } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  /** Position in a staggered group; each step adds 80ms. */
  index?: number;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "header";
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + 24px rise on first entry. Reduced motion is handled globally by MotionConfig. */
export function Reveal({ children, index = 0, delay = 0, className, as = "div" }: RevealProps) {
  const Component = motion[as];
  return (
    <Component
      data-reveal=""
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, ease: EASE, delay: delay + index * 0.08 }}
    >
      {children}
    </Component>
  );
}
