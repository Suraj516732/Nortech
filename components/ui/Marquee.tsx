"use client";

import { useEffect, useState } from "react";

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
  const [paused, setPaused] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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

  const style =
    duration || mobileDuration
      ? ({
          ...(duration ? { ["--marquee-duration" as string]: `${duration}s` } : null),
          ...(mobileDuration ? { ["--marquee-duration-sm" as string]: `${mobileDuration}s` } : null),
          ...(paused ? { animationPlayState: "paused" } : null),
        } as React.CSSProperties)
      : paused
        ? ({ animationPlayState: "paused" } as React.CSSProperties)
        : undefined;

  const toggle = () => {
    if (!isMobile) return;
    setPaused((value) => !value);
  };

  return (
    <div
      className={`${pauseOnHover ? "pause-on-hover" : ""} relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_40px,#000_calc(100%-40px),transparent)] md:[mask-image:linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)] motion-reduce:[mask-image:none] ${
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
      aria-pressed={isMobile ? paused : undefined}
      tabIndex={isMobile ? 0 : undefined}
      onClick={toggle}
      onKeyDown={(event) => {
        if (!isMobile) return;
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          toggle();
        }
      }}
    >
      <div
        className={`animate-marquee flex w-max motion-reduce:w-full ${paused ? "marquee-paused" : ""}`}
        style={style}
      >
        <ul className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-start">{children}</ul>
        <ul className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}
