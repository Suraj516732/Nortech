"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { EXPORT_MARKETS, HUB, MAP_H, MAP_W } from "@/data/exportMarkets";

const N = EXPORT_MARKETS.length;
const pct = (value: number, total: number) => `${((value / total) * 100).toFixed(2)}%`;

const LABEL_SIDE_CLASS = {
  above: "bottom-[calc(50%+8px)] left-1/2 -translate-x-1/2 sm:bottom-[calc(50%+12px)]",
  below: "top-[calc(50%+8px)] left-1/2 -translate-x-1/2 sm:top-[calc(50%+12px)]",
  left: "right-[calc(50%+8px)] top-1/2 -translate-y-1/2 sm:right-[calc(50%+12px)]",
  right: "left-[calc(50%+8px)] top-1/2 -translate-y-1/2 sm:left-[calc(50%+12px)]",
} as const;

/** Curved line from the hub to a market, bowing upward. */
function arc(to: { x: number; y: number }) {
  const mx = (HUB.x + to.x) / 2;
  const my = Math.min(HUB.y, to.y) - 70;
  return `M${HUB.x} ${HUB.y} Q${mx} ${my} ${to.x} ${to.y}`;
}

const TRIP = 1800; // ms: every arrow flies from Kanpur to its country, all at the same time
const POP = 340; // ms: marker pop
const RING = 900; // ms: pulse ring after landing

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutBack = (t: number) => {
  const c1 = 1.9;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/**
 * World map with Kanpur as the hub. Once the map scrolls into view, an arrow leaves Kanpur for every country at the same
 * time and flies along its arc; a marker pops where each one lands. The routes then stay drawn. When the map scrolls out
 * of view it resets, so the flight plays again every time someone comes back to it.
 */
export function GlobalReachMap() {
  const rootRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const uid = useId().replace(/:/g, "");

  const pathRefs = useRef<(SVGPathElement | null)[]>([]);
  const maskRefs = useRef<(SVGPathElement | null)[]>([]);
  const dotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ringRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const arrowRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const lengths = pathRefs.current.map((path) => path?.getTotalLength() ?? 0);

    /** Draws everything for `elapsed` ms of animation time (0 = nothing yet, Infinity = finished/static). */
    const render = (elapsed: number) => {
      const done = !Number.isFinite(elapsed);
      const p = done ? 1 : clamp(elapsed / TRIP);
      const e = easeInOut(p);

      // Landing (the same moment for every country)
      const since = done ? Infinity : elapsed - TRIP;
      const landed = done || since >= 0;
      const dotScale = landed ? (since >= POP ? 1 : Math.max(0, easeOutBack(clamp(since / POP)))) : 0;
      const ringT = landed && since < RING ? since / RING : 1;

      for (let i = 0; i < N; i += 1) {
        // Route drawn so far: follows the arrow, then stays complete
        const mask = maskRefs.current[i];
        if (mask) mask.style.strokeDashoffset = String(1 - e);

        const dot = dotRefs.current[i];
        if (dot) dot.style.transform = `scale(${dotScale})`;
        const label = labelRefs.current[i];
        if (label) {
          label.style.opacity = String(dotScale > 0.15 ? 1 : 0);
          label.style.transform = `scale(${Math.max(dotScale, 0)})`;
        }
        const ring = ringRefs.current[i];
        if (ring) {
          ring.style.opacity = String(landed && since < RING ? 0.7 * (1 - ringT) : 0);
          ring.style.transform = `scale(${1 + 2.2 * ringT})`;
        }

        // The arrow itself: only while in flight
        const arrow = arrowRefs.current[i];
        const path = pathRefs.current[i];
        if (!arrow || !path) continue;
        if (done || p <= 0 || p >= 1) {
          arrow.style.opacity = "0";
        } else {
          const at = lengths[i] * e;
          const a = path.getPointAtLength(at);
          const b = path.getPointAtLength(Math.min(lengths[i], at + 2));
          const angle = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
          arrow.setAttribute("transform", `translate(${a.x.toFixed(2)} ${a.y.toFixed(2)}) rotate(${angle.toFixed(1)})`);
          arrow.style.opacity = String(Math.min(1, p / 0.08, (1 - p) / 0.08));
        }
      }
    };

    if (reduce) {
      render(Infinity);
      return;
    }

    render(0);
    let visible = false;
    let finished = false;
    let elapsed = 0;
    let last = 0;
    let frame = 0;

    const stopLoop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = last ? Math.min(64, now - last) : 0;
      last = now;
      if (visible && !finished) {
        elapsed += dt;
        if (elapsed >= TRIP + RING) {
          // Everything has landed: hold the final state until the map leaves the screen
          render(Infinity);
          finished = true;
        } else {
          render(elapsed);
        }
      }
      if (visible && !finished) frame = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (frame || !visible || finished) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    // Plays every time the map comes into view: once it has scrolled completely out, it resets and is ready to fly again
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio === 0) {
          visible = false;
          stopLoop();
          if (elapsed > 0 || finished) {
            elapsed = 0;
            finished = false;
            render(0);
          }
          return;
        }
        visible = entry.intersectionRatio >= 0.4;
        if (visible) startLoop();
      },
      { threshold: [0, 0.4] },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      stopLoop();
    };
  }, [reduce]);

  return (
    <div ref={rootRef} className="relative">
      <Image
        src="/images/map/world.svg"
        alt="World map with India highlighted. NORTECH manufactures from India, hub in Kanpur."
        width={MAP_W}
        height={MAP_H}
        unoptimized
        className="h-auto w-full"
      />

      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
        <defs>
          {EXPORT_MARKETS.map((market, index) => (
            <mask key={market.name} id={`${uid}-m${index}`} maskUnits="userSpaceOnUse" x="0" y="0" width={MAP_W} height={MAP_H}>
              {/* The dashed route only shows where the arrow has already flown (pathLength is normalised to 1) */}
              <path
                ref={(el) => {
                  maskRefs.current[index] = el;
                }}
                d={arc(market)}
                fill="none"
                stroke="#fff"
                strokeWidth={10}
                pathLength={1}
                strokeDasharray="1 1"
                style={{ strokeDashoffset: 1 }}
              />
            </mask>
          ))}
        </defs>

        {EXPORT_MARKETS.map((market, index) => (
          <g key={market.name} mask={`url(#${uid}-m${index})`}>
            <path
              ref={(el) => {
                pathRefs.current[index] = el;
              }}
              d={arc(market)}
              fill="none"
              stroke="#A21A1A"
              strokeOpacity="0.55"
              strokeWidth="1.6"
              strokeDasharray="4 5"
            />
          </g>
        ))}

        {/* One arrow per route, pointing along the direction of travel (drawn pointing at +x, rotated in code) */}
        {EXPORT_MARKETS.map((market, index) => (
          <g
            key={market.name}
            ref={(el) => {
              arrowRefs.current[index] = el;
            }}
            style={{ opacity: 0 }}
          >
            <path d="M8 0 L-6 -6 L-3 0 L-6 6 Z" fill="#A21A1A" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </g>
        ))}
      </svg>

      {EXPORT_MARKETS.map((market, index) => (
        <span
          key={market.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: pct(market.x, MAP_W), top: pct(market.y, MAP_H) }}
          aria-hidden="true"
        >
          <span
            ref={(el) => {
              ringRefs.current[index] = el;
            }}
            className="absolute -inset-0.5 rounded-full bg-scarlet/40 sm:-inset-1"
            style={{ opacity: 0 }}
          />
          <span
            ref={(el) => {
              dotRefs.current[index] = el;
            }}
            className="relative block size-1.5 rounded-full border border-white bg-scarlet sm:size-2.5 sm:border-2"
            style={{ transform: "scale(0)" }}
          />
          <span className={`absolute ${LABEL_SIDE_CLASS[market.label]}`}>
            <span
              ref={(el) => {
                labelRefs.current[index] = el;
              }}
              className="block origin-center rounded-full bg-charcoal px-1.5 py-0.5 text-[9px] leading-none font-semibold whitespace-nowrap text-white sm:px-2.5 sm:py-1 sm:text-[12px]"
              style={{ opacity: 0, transform: "scale(0)" }}
            >
              {market.name}
            </span>
          </span>
        </span>
      ))}

      <div className="absolute" style={{ left: pct(HUB.x, MAP_W), top: pct(HUB.y, MAP_H) }}>
        <span className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-scarlet/40 motion-reduce:hidden sm:size-8" aria-hidden="true" />
        <span className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white bg-charcoal sm:size-3.5 sm:border-2" aria-hidden="true" />
        <span className="absolute bottom-[calc(50%+10px)] left-1/2 -translate-x-1/2 rounded-full bg-charcoal px-2 py-1 text-[11px] leading-none font-semibold whitespace-nowrap text-white sm:bottom-[calc(50%+14px)] sm:px-3 sm:py-1.5 sm:text-[13px]">
          Kanpur
        </span>
      </div>
    </div>
  );
}
