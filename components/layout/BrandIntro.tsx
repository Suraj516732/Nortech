"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useLenis } from "lenis/react";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { Logo } from "@/components/brand/Logo";
import { BrandIntroProvider } from "@/components/layout/BrandIntroContext";
import { acquireScrollLock } from "@/lib/scrollLock";

export const BRAND_INTRO_KEY = "nortech-intro-seen";
export const BRAND_BOOT_ID = "nortech-brand-boot";

const EASE = [0.22, 1, 0.36, 1] as const;
const EASE_SOFT = [0.16, 1, 0.3, 1] as const;

/** Desktop ~2.6s. Mobile is shorter so the hero is usable sooner on cellular. */
const LOGO_IN = 0.55;
const LINE_DELAY = 0.28;
const LINE_IN = 0.5;
const HOLD_MS = 950;
const HOLD_MS_MOBILE = 380;
const LOGO_OUT = 0.38;
const CURTAIN = 0.9;
const CURTAIN_MOBILE = 0.55;
const SAFETY_MS = 4200;

type Phase = "idle" | "show" | "leave" | "done";

function isMobileViewport() {
  return window.matchMedia("(max-width: 767px)").matches;
}

function shouldPlayIntro(): boolean {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    // Save-Data / slow network: skip splash so content paints immediately.
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return false;
    if (sessionStorage.getItem(BRAND_INTRO_KEY)) return false;
  } catch {
    return false;
  }
  return window.location.pathname === "/";
}

function removeBootCover() {
  document.getElementById(BRAND_BOOT_ID)?.remove();
}

function markSeen() {
  try {
    sessionStorage.setItem(BRAND_INTRO_KEY, "1");
  } catch {
    /* private mode */
  }
  removeBootCover();
}

/**
 * First-visit brand splash on cold load of `/` only (desktop + mobile).
 * Boot cover lives as a body DOM node (layout script) so hydration cannot strip it.
 */
export function BrandIntro({ children }: { children: React.ReactNode }) {
  const reduce = Boolean(useReducedMotion());
  const [phase, setPhase] = useState<Phase>("idle");
  const [revealHero, setRevealHero] = useState(true);
  const [curtainsDone, setCurtainsDone] = useState(0);
  const [curtainDuration, setCurtainDuration] = useState(CURTAIN);
  const lenis = useLenis();

  useEffect(() => {
    if (reduce || !shouldPlayIntro()) {
      markSeen();
      setPhase("done");
      setRevealHero(true);
      return;
    }

    removeBootCover();
    const mobile = isMobileViewport();
    setCurtainDuration(mobile ? CURTAIN_MOBILE : CURTAIN);
    // Mobile: keep hero under the curtains (no near-zero opacity) so LCP isn't delayed.
    setRevealHero(mobile);
    setPhase("show");
    const releaseScroll = acquireScrollLock(lenis);
    window.scrollTo(0, 0);
    lenis?.scrollTo(0, { immediate: true, force: true });

    const hold = mobile ? HOLD_MS_MOBILE : HOLD_MS;
    const curtain = mobile ? CURTAIN_MOBILE : CURTAIN;
    const leaveAt = LOGO_IN * 1000 + hold;
    const doneAt = leaveAt + curtain * 1000 + 80;

    const tLeave = window.setTimeout(() => {
      setPhase("leave");
      setRevealHero(true);
    }, leaveAt);

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      markSeen();
      releaseScroll();
      setPhase("done");
      setRevealHero(true);
    };

    const tDone = window.setTimeout(finish, doneAt);
    const tSafety = window.setTimeout(finish, SAFETY_MS);

    return () => {
      window.clearTimeout(tLeave);
      window.clearTimeout(tDone);
      window.clearTimeout(tSafety);
      if (!finished) {
        finished = true;
        releaseScroll();
      }
    };
    // Intentional: run once on mount for cold-load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== "leave" || curtainsDone < 2) return;
    removeBootCover();
  }, [phase, curtainsDone]);

  const playing = phase === "show" || phase === "leave";
  const leaving = phase === "leave";

  return (
    <BrandIntroProvider value={{ active: playing, revealHero }}>
      {children}
      {playing ? (
        <div
          className="pointer-events-auto fixed inset-x-0 top-0 z-[200] overflow-hidden"
          style={{ height: "100dvh", minHeight: "100dvh" }}
          role="presentation"
          aria-hidden="true"
        >
          {/* Split curtains — peel open to reveal the hero underneath. */}
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-charcoal"
            initial={{ y: 0 }}
            animate={{ y: leaving ? "-101%" : 0 }}
            transition={{ duration: curtainDuration, ease: EASE_SOFT }}
            onAnimationComplete={() => {
              if (leaving) setCurtainsDone((n) => n + 1);
            }}
          >
            <BrandPattern
              tone="light"
              opacity={0.045}
              className="pointer-events-none absolute inset-0 scale-110"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 90% at 50% 100%, transparent 30%, rgba(20,20,20,0.55) 100%)",
              }}
            />
          </motion.div>

          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-charcoal"
            initial={{ y: 0 }}
            animate={{ y: leaving ? "101%" : 0 }}
            transition={{ duration: curtainDuration, ease: EASE_SOFT }}
            onAnimationComplete={() => {
              if (leaving) setCurtainsDone((n) => n + 1);
            }}
          >
            <BrandPattern
              tone="light"
              opacity={0.045}
              className="pointer-events-none absolute inset-0 -translate-y-1/2 scale-110"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 70% 90% at 50% 0%, transparent 30%, rgba(20,20,20,0.55) 100%)",
              }}
            />
          </motion.div>

          {/* Logo + scarlet rule — centered across the seam. */}
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <motion.div
              className="flex flex-col items-center gap-5 sm:gap-6"
              initial={{ opacity: 0, y: 18, scale: 0.94, filter: "blur(10px)" }}
              animate={
                leaving
                  ? { opacity: 0, y: -12, scale: 1.02, filter: "blur(6px)" }
                  : { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
              }
              transition={{
                duration: leaving ? LOGO_OUT : LOGO_IN,
                ease: EASE,
              }}
            >
              <span className="md:hidden">
                <Logo variant="primary" tone="onDarkAccent" height={128} priority />
              </span>
              <span className="hidden md:block">
                <Logo variant="primary" tone="onDarkAccent" height={168} priority />
              </span>

              <motion.span
                className="block h-px w-[4.5rem] origin-center bg-scarlet sm:w-[5.5rem]"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={
                  leaving
                    ? { scaleX: 0.6, opacity: 0 }
                    : { scaleX: 1, opacity: 1 }
                }
                transition={{
                  duration: leaving ? 0.28 : LINE_IN,
                  ease: EASE,
                  delay: leaving ? 0 : LINE_DELAY,
                }}
              />
            </motion.div>
          </div>
        </div>
      ) : null}
    </BrandIntroProvider>
  );
}
