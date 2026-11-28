"use client";

import { Icon } from "@/components/ui/Icon";

/** Time each slide stays on screen while autoplay runs. */
export const SLIDE_MS = 7000;

const arrowClasses =
  "absolute top-1/2 z-10 hidden size-14 -translate-y-1/2 place-items-center text-white/80 transition-[color,transform] duration-300 ease-precise hover:text-white focus-visible:text-white md:grid";

/** Previous / next: plain chevrons on the left and right edges of the hero, no circles. */
export function HeroArrows({ onPrev, onNext }: { onPrev: () => void; onNext: () => void }) {
  return (
    <>
      <button
        type="button"
        onClick={onPrev}
        aria-label="Previous slide"
        className={`${arrowClasses} left-2 hover:-translate-x-1 lg:left-6`}
      >
        <Icon name="chevron-left" className="size-10" strokeWidth={1.6} />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next slide"
        className={`${arrowClasses} right-2 hover:translate-x-1 lg:right-6`}
      >
        <Icon name="chevron-right" className="size-10" strokeWidth={1.6} />
      </button>
    </>
  );
}

/** Small pause / play control for autoplay. Hidden under reduced motion, where nothing autoplays. */
export function HeroPause({ animated, userPaused, onToggle }: { animated: boolean; userPaused: boolean; onToggle: () => void }) {
  if (!animated) return null;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
      className="grid size-11 place-items-center text-white/70 transition-colors duration-300 hover:text-white focus-visible:text-white"
    >
      <Icon name={userPaused ? "play" : "pause"} className="size-[18px]" strokeWidth={2} />
    </button>
  );
}
