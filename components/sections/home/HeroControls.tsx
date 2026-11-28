"use client";

import { Icon } from "@/components/ui/Icon";
import type { HeroSlide } from "@/data/hero";

export const SLIDE_MS = 7000;

type HeroControlsProps = {
  slides: HeroSlide[];
  index: number;
  /** False under reduced motion: no autoplay, the active bar is simply full. */
  animated: boolean;
  /** True while the progress bar is actually advancing. */
  running: boolean;
  userPaused: boolean;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onTogglePause: () => void;
};

/** 3px progress bar: white 20% track, white fill that runs for the autoplay duration. */
function ProgressBar({
  active,
  animated,
  running,
  onEnd,
}: {
  active: boolean;
  animated: boolean;
  running: boolean;
  onEnd: () => void;
}) {
  return (
    <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-white/20">
      {active ? (
        <span
          className="absolute inset-0 origin-left bg-white"
          style={
            animated
              ? { animation: `hero-progress ${SLIDE_MS}ms linear forwards`, animationPlayState: running ? "running" : "paused" }
              : undefined
          }
          onAnimationEnd={animated ? onEnd : undefined}
        />
      ) : null}
    </span>
  );
}

const roundButton =
  "grid size-11 place-items-center rounded-full border border-white/30 text-white transition-colors duration-300 hover:bg-white hover:text-charcoal focus-visible:bg-white focus-visible:text-charcoal";

/**
 * Product tabs with progress bars, previous/next and pause.
 * md and up: three labelled tabs + 44px circle buttons. Below md: three bars, the current product name and a pause button.
 */
export function HeroControls({ slides, index, animated, running, userPaused, onSelect, onPrev, onNext, onTogglePause }: HeroControlsProps) {
  const count = slides.length;
  const onEnd = () => onSelect((index + 1) % count);
  const pauseButton = animated ? (
    <button
      type="button"
      onClick={onTogglePause}
      aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
      className={roundButton}
    >
      <Icon name={userPaused ? "play" : "pause"} className="size-[18px]" strokeWidth={2} />
    </button>
  ) : null;

  return (
    <>
      {/* md and up */}
      <div className="hidden items-end justify-center gap-8 md:flex">
        <div className="flex items-end gap-6 lg:gap-8" role="group" aria-label="Choose product slide">
          {slides.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={i === index ? "true" : undefined}
              aria-label={`Show slide ${i + 1}: ${slide.tab}`}
              className="group/tab flex flex-col gap-3 pt-3 text-left"
            >
              <ProgressBar active={i === index} animated={animated} running={running} onEnd={onEnd} />
              <span
                className={`text-[14px] leading-none font-semibold whitespace-nowrap transition-colors duration-300 group-hover/tab:text-white ${
                  i === index ? "text-white" : "text-white/70"
                }`}
              >
                <span className="tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                <span className="ml-2">{slide.tab}</span>
              </span>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={onPrev} aria-label="Previous slide" className={roundButton}>
            <Icon name="chevron-left" className="size-5" />
          </button>
          <button type="button" onClick={onNext} aria-label="Next slide" className={roundButton}>
            <Icon name="chevron-right" className="size-5" />
          </button>
          {pauseButton}
        </div>
      </div>

      {/* Below md: compact. No controls on the right, so the floating WhatsApp button never covers them. */}
      <div className="md:hidden">
        <div className="flex gap-2" role="group" aria-label="Choose product slide">
          {slides.map((slide, i) => (
            <button
              key={slide.key}
              type="button"
              onClick={() => onSelect(i)}
              aria-current={i === index ? "true" : undefined}
              aria-label={`Show slide ${i + 1}: ${slide.tab}`}
              className="flex h-8 flex-1 items-center"
            >
              <ProgressBar active={i === index} animated={animated} running={running} onEnd={onEnd} />
            </button>
          ))}
        </div>
        <div className="mt-2 flex items-center justify-center gap-3">
          {pauseButton}
          <p className="text-[14px] font-semibold text-white" aria-hidden="true">
            <span className="tabular-nums text-white/70">{String(index + 1).padStart(2, "0")}</span>
            <span className="ml-2">{slides[index].tab}</span>
          </p>
        </div>
      </div>
    </>
  );
}
