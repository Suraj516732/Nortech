"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Industry } from "@/data/industries";
import { IndustryMedia } from "./IndustryMedia";
import { LearnMore, NumberTag, ProductChips } from "./IndustryParts";

const GAP = 12;

/**
 * Below lg: no hover needed, everything is visible.
 * - md: 2-column grid (the 5th card spans the row).
 * - below md: horizontal scroll-snap carousel, next card peeking, with a dot indicator.
 */
export function IndustryCards({ items }: { items: Industry[] }) {
  const listRef = useRef<HTMLUListElement>(null);
  const frame = useRef(0);
  const [current, setCurrent] = useState(0);

  const update = useCallback(() => {
    frame.current = 0;
    const list = listRef.current;
    const first = list?.firstElementChild as HTMLElement | null;
    if (!list || !first) return;
    const atEnd = list.scrollLeft + list.clientWidth >= list.scrollWidth - 4;
    const index = atEnd ? items.length - 1 : Math.round(list.scrollLeft / (first.offsetWidth + GAP));
    setCurrent(Math.max(0, Math.min(items.length - 1, index)));
  }, [items.length]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  const onScroll = () => {
    if (!frame.current) frame.current = requestAnimationFrame(update);
  };

  const goTo = (index: number) => {
    const list = listRef.current;
    const card = list?.children[index] as HTMLElement | undefined;
    if (!list || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pad = parseFloat(getComputedStyle(list).paddingLeft) || 0;
    list.scrollTo({ left: card.offsetLeft - pad, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Industries we serve">
      <ul
        ref={listRef}
        onScroll={onScroll}
        className="-mx-[var(--pad)] flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-[var(--pad)] [--pad:clamp(20px,4vw,48px)] [scrollbar-width:none] scroll-px-[var(--pad)] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:snap-none md:grid-cols-2 md:overflow-visible md:px-0"
      >
        {items.map((industry) => (
          <li
            key={industry.id}
            className="relative isolate flex min-h-[400px] w-[82vw] max-w-[380px] shrink-0 snap-start overflow-hidden rounded-card bg-charcoal sm:min-h-[420px] md:min-h-[360px] md:w-auto md:max-w-none md:last:col-span-2"
          >
            <IndustryMedia industry={industry} sizes="(min-width: 768px) 50vw, 82vw" />
            <article aria-labelledby={`card-title-${industry.id}`} className="relative z-10 flex w-full flex-col p-5 md:p-7">
              <NumberTag className="self-start">{industry.number}</NumberTag>
              {/* Fixed offset: every title starts at the same height, whatever the description length */}
              <span aria-hidden="true" className="h-14 shrink-0 sm:h-20 md:h-28" />
              <h3 id={`card-title-${industry.id}`} className="font-display text-[28px] leading-[1.05] font-bold text-white sm:text-[32px]">
                {industry.title}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[16px] leading-[1.6] text-white/85">{industry.description}</p>
              {/* Chips and link sit at the bottom of every card */}
              <div className="mt-auto flex flex-col items-start gap-4 pt-5">
                <ProductChips items={industry.products} />
                <LearnMore href={industry.href} title={industry.title} />
              </div>
            </article>
          </li>
        ))}
      </ul>

      {/* Progress dots, carousel only */}
      <div className="mt-5 flex items-center gap-1 md:hidden" role="group" aria-label="Choose industry">
        {items.map((industry, index) => (
          <button
            key={industry.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${industry.title}`}
            aria-current={index === current ? "true" : undefined}
            className="grid min-h-11 min-w-11 place-items-center"
          >
            <span
              aria-hidden="true"
              className={`block h-2 rounded-full transition-[width,background-color] duration-300 ${index === current ? "w-8 bg-white" : "w-2 bg-white/35"}`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
