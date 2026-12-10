"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_MQ = "(max-width: 767px)";
const MOTION_MQ = "(prefers-reduced-motion: no-preference)";

/**
 * Mobile-only FAQ-style scrub for every `[data-reveal]`.
 * Opacity + slight y only — no scale (scale inflated scroll width and clipped Quality).
 * Lenis kills CSS view-timeline, so this always uses GSAP soft scrub.
 */
export function MobileSiteScrub() {
  const pathname = usePathname();

  useEffect(() => {
    const mobile = window.matchMedia(MOBILE_MQ);
    const motionOk = window.matchMedia(MOTION_MQ);

    let ctx: gsap.Context | null = null;
    let retryTimer: ReturnType<typeof setTimeout> | null = null;

    const kill = () => {
      ctx?.revert();
      ctx = null;
    };

    const setup = () => {
      kill();
      if (!mobile.matches || !motionOk.matches) return;

      const els = gsap.utils
        .toArray<HTMLElement>("[data-reveal]")
        .filter((el) => !el.closest("[data-no-site-scrub]"));

      if (els.length === 0) {
        retryTimer = setTimeout(setup, 120);
        return;
      }

      ctx = gsap.context(() => {
        els.forEach((el, index) => {
          const i = Math.min(index % 5, 4);
          gsap.fromTo(
            el,
            { autoAlpha: 0.18, y: 16 + i * 3 },
            {
              autoAlpha: 1,
              y: 0,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "top 108%",
                end: "top 88%",
                scrub: 0.45,
                fastScrollEnd: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });
      });

      ScrollTrigger.refresh();
    };

    const id = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(setup);
    });

    const onChange = () => setup();
    mobile.addEventListener("change", onChange);
    motionOk.addEventListener("change", onChange);

    return () => {
      window.cancelAnimationFrame(id);
      if (retryTimer) clearTimeout(retryTimer);
      mobile.removeEventListener("change", onChange);
      motionOk.removeEventListener("change", onChange);
      kill();
    };
  }, [pathname]);

  return null;
}
