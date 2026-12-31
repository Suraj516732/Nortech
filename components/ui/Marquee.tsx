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
  /** Pause while hovered/focused. Default true. */
  pauseOnHover?: boolean;
  /** Mobile tap-to-pause. Default true. */
  pauseOnTap?: boolean;
};

/**
 * Infinite horizontal marquee (CSS transform only). Content is rendered twice for a seamless loop;
 * the copy is hidden from assistive tech. Edges fade so nothing is cut abruptly.
 * Mobile: optional tap once to pause, tap again to run. Desktop: optional hover pause.
 * Reduced motion: no animation, a static row that wraps.
 */
export function Marquee({
  children,
  label,
  className = "",
  duration,
  mobileDuration,
  pauseOnHover = true,
  pauseOnTap = true,
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [inView, setInView] = useState(true);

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
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "80px" });
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const holdStill = paused || !inView;
  const style = {
    ...(duration ? { ["--marquee-duration" as string]: `${duration}s` } : null),
    ...(mobileDuration ? { ["--marquee-duration-sm" as string]: `${mobileDuration}s` } : null),
    // Explicit running state so sticky mobile :hover/:focus cannot keep it paused after resume.
    ...(isMobile ? { animationPlayState: holdStill ? ("paused" as const) : ("running" as const) } : null),
    ...(!isMobile && holdStill ? { animationPlayState: "paused" as const } : null),
  } as React.CSSProperties;

  const canTapPause = isMobile && pauseOnTap;

  const toggle = () => {
    if (!canTapPause) return;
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
        canTapPause ? "cursor-pointer select-none" : ""
      } ${className}`}
      role="region"
      aria-label={
        canTapPause
          ? paused
            ? `${label}. Paused. Tap to run.`
            : `${label}. Tap to pause.`
          : label
      }
      data-marquee-paused={holdStill ? "true" : "false"}
      onClick={canTapPause ? toggle : undefined}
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
