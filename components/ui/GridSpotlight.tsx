"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

type GridSpotlightProps = {
  /** Visibility of the static base grid (white lines). */
  baseOpacity?: number;
  /** Peak visibility of the brightened grid under the cursor. */
  spotOpacity?: number;
  /** Adds a very soft scarlet glow under the cursor. */
  glow?: boolean;
  className?: string;
};

const TILE = "56px 112px";
const PATTERN = 'url("/brand/pattern-light.svg")';
const PATTERN_BRIGHT = 'url("/brand/pattern-bright.svg")';

/** Soft fade: dissolves at the top and bottom, with a gentle vignette toward the left and right edges. */
const BASE_MASK =
  "linear-gradient(to bottom, transparent 0%, #000 22%, #000 70%, transparent 100%), radial-gradient(ellipse 115% 125% at 50% 50%, #000 58%, transparent 100%)";

const SPOT_MASK =
  "radial-gradient(circle 240px at var(--mx) var(--my), #000 0%, rgba(0,0,0,0.55) 35%, transparent 75%)";

const LERP = 0.15;

/**
 * Decorative brand-pattern grid for dark sections. Place it as the first child of a `relative isolate` parent.
 * - Base layer: the brand pattern in white, softly masked.
 * - Spotlight layers: a brighter copy of the pattern (and an optional scarlet glow) revealed around the pointer.
 * The pointer position is written straight to CSS variables (no React state), smoothed with rAF, and only
 * tracked while the parent is in the viewport. Touch and reduced-motion users get the static grid; touch users
 * also get one slow ambient sweep the first time the section appears.
 */
export function GridSpotlight({ baseOpacity = 0.11, spotOpacity = 0.5, glow = true, className = "" }: GridSpotlightProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const spot = spotRef.current;
    const host = root?.parentElement;
    if (!root || !spot || !host) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");

    let rect = root.getBoundingClientRect();
    let rectDirty = true;
    let attached = false;
    let hovering = false;
    let raf = 0;
    let sweepRaf = 0;
    let swept = false;
    let last = 0;
    let px = 0;
    let py = 0;
    let cx = 0;
    let cy = 0;

    const write = () => {
      root.style.setProperty("--mx", `${cx.toFixed(1)}px`);
      root.style.setProperty("--my", `${cy.toFixed(1)}px`);
    };
    const setSpot = (value: number, ms: number) => {
      spot.style.transitionDuration = `${ms}ms`;
      spot.style.opacity = String(value);
    };

    const tick = (now: number) => {
      raf = 0;
      if (rectDirty) {
        rect = root.getBoundingClientRect();
        rectDirty = false;
      }
      const tx = px - rect.left;
      const ty = py - rect.top;
      const dt = Math.min(now - last, 64);
      last = now;
      const k = 1 - Math.pow(1 - LERP, dt / 16.667);
      cx += (tx - cx) * k;
      cy += (ty - cy) * k;
      write();
      if (hovering || Math.abs(tx - cx) > 0.5 || Math.abs(ty - cy) > 0.5) raf = requestAnimationFrame(tick);
    };
    const kick = () => {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const enter = (event: PointerEvent) => {
      rect = root.getBoundingClientRect();
      rectDirty = false;
      px = event.clientX;
      py = event.clientY;
      cx = px - rect.left;
      cy = py - rect.top;
      write();
      hovering = true;
      setSpot(1, 250);
      kick();
    };
    const usable = (event: PointerEvent) => event.pointerType !== "touch" && !reduce.matches;
    const onEnter = (event: PointerEvent) => {
      if (usable(event)) enter(event);
    };
    const onMove = (event: PointerEvent) => {
      if (!usable(event)) return;
      if (!hovering) return enter(event);
      px = event.clientX;
      py = event.clientY;
      kick();
    };
    const onLeave = () => {
      hovering = false;
      setSpot(0, 400);
    };
    const onViewChange = () => {
      rectDirty = true;
      if (hovering) kick();
    };

    const attach = () => {
      if (attached) return;
      attached = true;
      host.addEventListener("pointerenter", onEnter);
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
      window.addEventListener("scroll", onViewChange, { passive: true });
      window.addEventListener("resize", onViewChange);
    };
    const detach = () => {
      if (!attached) return;
      attached = false;
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onViewChange);
      window.removeEventListener("resize", onViewChange);
      hovering = false;
      cancelAnimationFrame(raf);
      raf = 0;
      setSpot(0, 0);
    };

    /** One slow light sweep across the grid, 1.5s, for touch devices. */
    const sweep = () => {
      swept = true;
      rect = root.getBoundingClientRect();
      const start = performance.now();
      const duration = 1500;
      const step = (now: number) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        cx = -240 + (rect.width + 480) * eased;
        cy = rect.height * 0.45;
        write();
        setSpot(Math.sin(Math.PI * t), 0);
        if (t < 1) sweepRaf = requestAnimationFrame(step);
        else setSpot(0, 0);
      };
      sweepRaf = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          attach();
          if (!swept && coarse.matches && !reduce.matches) sweep();
        } else {
          detach();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(host);

    return () => {
      observer.disconnect();
      detach();
      cancelAnimationFrame(sweepRaf);
    };
  }, []);

  const layer: CSSProperties = { position: "absolute", inset: 0 };

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ "--mx": "50%", "--my": "50%" } as CSSProperties}
    >
      {/* A: static base grid */}
      <div
        style={{
          ...layer,
          backgroundImage: PATTERN,
          backgroundSize: TILE,
          opacity: baseOpacity,
          WebkitMaskImage: BASE_MASK,
          maskImage: BASE_MASK,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />
      {/* B + C: spotlight, faded in and out with the pointer */}
      <div ref={spotRef} style={{ ...layer, opacity: 0, transitionProperty: "opacity", transitionTimingFunction: "ease-out", willChange: "opacity" }}>
        <div
          style={{
            ...layer,
            backgroundImage: PATTERN_BRIGHT,
            backgroundSize: TILE,
            opacity: spotOpacity,
            WebkitMaskImage: SPOT_MASK,
            maskImage: SPOT_MASK,
          }}
        />
        {glow ? (
          <div
            style={{
              ...layer,
              background: "radial-gradient(circle 280px at var(--mx) var(--my), rgba(162,26,26,0.14), transparent 70%)",
            }}
          />
        ) : null}
      </div>
    </div>
  );
}
