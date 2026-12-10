"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * One Lenis ↔ ScrollTrigger clock for the whole app (scrub stays in sync).
 * Do not put useLenis(ScrollTrigger.update) inside every Reveal — that multiplies listeners.
 */
export function ScrollTriggerBridge() {
  useLenis(() => ScrollTrigger.update());

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    refresh();
    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, []);

  return null;
}
