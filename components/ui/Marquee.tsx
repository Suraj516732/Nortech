type MarqueeProps = {
  children: React.ReactNode;
  label: string;
  className?: string;
  /** Seconds for one full loop. Raise it when the content gets wider, so the speed stays the same. */
  duration?: number;
};

/**
 * Infinite horizontal marquee (CSS transform only). Content is rendered twice for a seamless loop;
 * the copy is hidden from assistive tech. Pauses on hover/focus. Edges fade over 80px so nothing is cut abruptly.
 * Reduced motion: no animation, a static row that wraps.
 */
export function Marquee({ children, label, className = "", duration }: MarqueeProps) {
  return (
    <div
      className={`pause-on-hover relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_80px,#000_calc(100%-80px),transparent)] motion-reduce:[mask-image:none] ${className}`}
      role="region"
      aria-label={label}
    >
      <div
        className="animate-marquee flex w-max motion-reduce:w-full"
        style={duration ? { animationDuration: `${duration}s` } : undefined}
      >
        <ul className="flex shrink-0 items-center motion-reduce:flex-wrap motion-reduce:justify-start">{children}</ul>
        <ul className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}
