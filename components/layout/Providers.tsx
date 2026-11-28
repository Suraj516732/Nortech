"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";

/** Smooth scroll (Lenis honours prefers-reduced-motion) and global motion settings. */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.11, autoRaf: true, anchors: { offset: -100 }, stopInertiaOnNavigate: true }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  );
}
