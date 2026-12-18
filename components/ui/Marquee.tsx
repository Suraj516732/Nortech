"use client";

import { useEffect, useRef, useState } from "react";

type MarqueeProps = {
  children: React.ReactNode;
  label: string;
  className?: string;
  /** Seconds for one full loop. Raise it when the content gets wider, so the speed stays the same. */
  duration?: number;
  /** Optional slower/faster loop on small screens only. */
  mobileDuration?: number;
  /** Pause while hovered/focused. Default true (client logos). Blog strip turns this off. */
  pauseOnHover?: boolean;
};

/**
 * Infinite horizontal marquee (CSS transform only). Content is rendered twice for a seamless loop;
 * the copy is hidden from assistive tech. Edges fade so nothing is cut abruptly.
 * Mobile: tap once to pause, tap again to run. Desktop: optional hover pause.
 * Reduced motion: no animation, a static row that wraps.
 */
export function Marquee({
  children,
  label,
  className = "",
  duration,
  mobileDuration,
  pauseOnHover = true,
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  /** Pause CSS animation until the strip is near the viewport — helps mobile INP/LCP. */
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      const mobile = mq.matches;
      setIsMobile(mobile);
      if (!mobile) setPaused(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "120px 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playState = !inView || paused ? ("paused" as const) : ("running" as const);

  const style = {
    ...(duration ? { ["--marquee-duration" as string]: `${duration}s` } : null),
    ...(mobileDuration ? { ["--marquee-duration-sm" as string]: `${mobileDuration}s` } : null),
    animationPlayState: playState,
  } as React.CSSProperties;

  const toggle = () => {
    if (!isMobile) return;
    setPaused((value) => {
      const next = !value;
      // Clear sticky focus/hover from the tap so CSS pause rules never fight resume.
      if (!next) {
        queueMicrotask(() => {
          rootRef.current?.blur();
          (document.activeElement as HTMLElement | null)?.blur?.();
        });
      }
      return next;
    });
  };

  return (
    <div
      ref={rootRef}
      className={`${pauseOnHover && !isMobile ? "pause-on-hover" : ""} relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_40px,#000_calc(100%-40px),transparent)] md:[mask-image:linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)] motion-reduce:[mask-image:none] ${
        isMobile ? "cursor-pointer select-none" : ""
      } ${className}`}
      role="region"
      aria-label={
        isMobile
          ? paused
            ? `${label}. Paused. Tap to run.`
            : `${label}. Tap to pause.`
          : label
      }
      data-marquee-paused={paused ? "true" : "false"}
      onClick={toggle}
    >
      <div className="animate-marquee flex w-max motion-reduce:w-full" style={style}>
        <ul className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-start">{children}</ul>
        <ul className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}
