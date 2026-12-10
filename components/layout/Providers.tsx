"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ScrollTriggerBridge } from "@/components/motion/ScrollTriggerBridge";

/**
 * Smooth scroll (Lenis) and global motion settings.
 * - Wheel and trackpad are smoothed; touch stays native (the browser's own momentum is smoother than any JS emulation).
 * - `lerp` 0.09: soft glide that still settles quickly. Lenis drives one requestAnimationFrame loop for the whole site.
 * - Respects prefers-reduced-motion (Lenis turns itself off).
 * - ScrollTriggerBridge: FAQ scrub only (sitewide MobileSiteScrub disabled — broke mobile layout).
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.09,
        wheelMultiplier: 1,
        smoothWheel: true,
        syncTouch: false,
        autoRaf: true,
        anchors: { offset: -100 },
        stopInertiaOnNavigate: true,
        respectReducedMotion: true,
      }}
    >
      <MotionConfig reducedMotion="user">
        <ScrollTriggerBridge />
        {children}
        <CookieConsent />
      </MotionConfig>
    </ReactLenis>
  );
}
