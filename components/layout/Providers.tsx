"use client";

import { MotionConfig } from "framer-motion";
import { ReactLenis } from "lenis/react";
import { BrandIntro } from "@/components/layout/BrandIntro";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { MobileSiteScrub } from "@/components/motion/MobileSiteScrub";
import { ScrollTriggerBridge } from "@/components/motion/ScrollTriggerBridge";

/**
 * Smooth scroll (Lenis) and global motion settings.
 * - Wheel and trackpad are smoothed; touch stays native (the browser's own momentum is smoother than any JS emulation).
 * - `lerp` 0.09: soft glide that still settles quickly. Lenis drives one requestAnimationFrame loop for the whole site.
 * - Respects prefers-reduced-motion (Lenis turns itself off).
 * - MobileSiteScrub: FAQ-style opacity+y scrub on mobile [data-reveal] (no scale).
 * - ScrollTriggerBridge: keeps Lenis and ScrollTrigger on one clock.
 * - BrandIntro: first-visit home splash (cold load of `/` only).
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
        <BrandIntro>
          <ScrollTriggerBridge />
          <MobileSiteScrub />
          {children}
          <CookieConsent />
        </BrandIntro>
      </MotionConfig>
    </ReactLenis>
  );
}
