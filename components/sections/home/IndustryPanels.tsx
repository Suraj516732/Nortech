"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/data/industries";
import { IndustryMedia } from "./IndustryMedia";
import { LearnMore, NumberTag, ProductChips } from "./IndustryParts";

const HOVER_DELAY = 80;
const EASE = "ease-[cubic-bezier(.2,.8,.2,1)]";

/** Hidden until the panel is active; each step waits a little longer so the content follows the expanding width. */
const reveal = (delay: string) =>
  `translate-y-3 opacity-0 transition-[opacity,transform] duration-500 ${EASE} motion-reduce:translate-y-0 group-data-[active=true]/panel:translate-y-0 group-data-[active=true]/panel:opacity-100 ${delay} motion-reduce:group-data-[active=true]/panel:delay-0`;

/**
 * Desktop expanding-panel showcase (lg and up). One panel is active at a time: hover (debounced), focus or click.
 * Every panel keeps its text in the DOM; collapsed content is only faded out, never display:none.
 */
export function IndustryPanels({ items, initial = 2 }: { items: Industry[]; initial?: number }) {
  const [active, setActive] = useState(initial);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const activate = (index: number) => {
    clearTimeout(timer.current);
    setActive(index);
  };
  const schedule = (index: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setActive(index), HOVER_DELAY);
  };
  const cancel = () => clearTimeout(timer.current);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = items.length - 1;
    let next: number | null = null;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  };

  return (
    <ul aria-label="Industries we serve" className="flex h-[520px] gap-3">
      {items.map((industry, index) => {
        const isActive = index === active;
        const detailsId = `industry-details-${industry.id}`;
        const titleId = `industry-title-${industry.id}`;
        const linkTab = isActive ? 0 : -1;
        return (
          <li
            key={industry.id}
            data-active={isActive}
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") schedule(index);
            }}
            onPointerLeave={cancel}
            className={`group/panel relative min-w-0 flex-[1_1_0%] overflow-hidden rounded-card bg-charcoal transition-[flex-grow] duration-[600ms] ${EASE} motion-reduce:transition-none data-[active=true]:flex-[4.2_1_0%] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-[3px] has-[button:focus-visible]:outline-white`}
          >
            <IndustryMedia
              industry={industry}
              sizes="(min-width: 1920px) 760px, 55vw"
              imageClassName={`scale-105 brightness-[.7] saturate-[.6] transition-[transform,filter] duration-700 ${EASE} motion-reduce:transition-none group-data-[active=true]/panel:scale-100 group-data-[active=true]/panel:brightness-100 group-data-[active=true]/panel:saturate-100`}
            />

            {/* Scarlet line sweeping across the top edge of the active panel */}
            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-scarlet transition-transform duration-700 ${EASE} group-data-[active=true]/panel:scale-x-100 group-data-[active=true]/panel:delay-150 motion-reduce:group-data-[active=true]/panel:delay-0`}
            />

            {/* The whole panel is one button: Enter/Space/click activates, arrows move between panels */}
            <button
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              aria-expanded={isActive}
              aria-controls={detailsId}
              aria-label={`${industry.title}, industry ${index + 1} of ${items.length}`}
              onClick={() => activate(index)}
              onFocus={() => activate(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className="absolute inset-0 z-10 cursor-pointer rounded-card focus-visible:outline-none"
            />

            <NumberTag className="pointer-events-none absolute top-5 left-4 z-20 xl:left-6">{industry.number}</NumberTag>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-4 right-4 z-20 grid size-9 place-items-center rounded-full border border-white/30 text-white transition-[background-color,border-color] duration-500 ${EASE} group-data-[active=true]/panel:border-scarlet group-data-[active=true]/panel:bg-scarlet xl:right-5`}
            >
              <Icon name="arrow-up-right" className="size-4" strokeWidth={1.8} />
            </span>

            {/* Collapsed title: vertical, reads bottom to top, same baseline in every panel */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-5 left-5 z-20 rotate-180 font-display text-[28px] leading-none font-bold text-white [writing-mode:vertical-rl] transition-opacity duration-300 group-data-[active=true]/panel:opacity-0 xl:bottom-6 xl:left-6`}
            >
              {industry.title}
            </span>

            {/* Expanded content: fixed width so the text never re-wraps while the panel grows */}
            <div
              id={detailsId}
              role="group"
              aria-labelledby={titleId}
              className="pointer-events-none absolute bottom-6 left-5 z-20 w-[clamp(340px,30vw,480px)] group-data-[active=true]/panel:pointer-events-auto xl:left-8 xl:bottom-8"
            >
              <h3
                id={titleId}
                className={`font-display text-[clamp(32px,3vw,44px)] leading-[1.05] font-bold text-white ${reveal("group-data-[active=true]/panel:delay-[180ms]")}`}
              >
                {industry.title}
              </h3>
              <p
                className={`mt-4 max-w-[46ch] text-[clamp(16px,1.15vw,17px)] leading-[1.65] text-white/85 ${reveal("group-data-[active=true]/panel:delay-[260ms]")}`}
              >
                {industry.description}
              </p>
              <div className={`mt-5 ${reveal("group-data-[active=true]/panel:delay-[340ms]")}`}>
                <ProductChips items={industry.products} tabIndex={linkTab} />
              </div>
              <div className={`mt-5 ${reveal("group-data-[active=true]/panel:delay-[420ms]")}`}>
                <LearnMore href={industry.href} title={industry.title} tabIndex={linkTab} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
