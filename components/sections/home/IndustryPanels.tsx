"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Industry } from "@/data/industries";
import { IndustryMedia } from "./IndustryMedia";
import { LearnMore, NumberTag, ProductChips } from "./IndustryParts";

const HOVER_DELAY = 80;
const EASE = "ease-[cubic-bezier(.2,.8,.2,1)]";

/** Hidden until the panel is active; staggered so content follows the expand. */
const reveal = (delay: string) =>
  `translate-y-3 opacity-0 transition-[opacity,transform] duration-500 ${EASE} motion-reduce:translate-y-0 group-data-[active=true]/panel:translate-y-0 group-data-[active=true]/panel:opacity-100 ${delay} motion-reduce:group-data-[active=true]/panel:delay-0`;

/**
 * Expanding industries showcase.
 * - Mobile / tablet: vertical accordion (tap to expand) — readable, no badge pile-up.
 * - xl+: original horizontal expanding panels (hover / focus / click).
 */
export function IndustryPanels({ items, initial = 0 }: { items: Industry[]; initial?: number }) {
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
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = index === 0 ? last : index - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    if (next === null) return;
    event.preventDefault();
    buttons.current[next]?.focus();
  };

  return (
    <ul
      aria-label="Industries we serve"
      className="flex flex-col gap-2 xl:h-[520px] xl:flex-row xl:gap-3"
    >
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
            className={`group/panel relative min-h-[4.5rem] overflow-hidden rounded-[14px] bg-charcoal transition-[flex-grow,min-height,height] duration-[550ms] ${EASE} motion-reduce:transition-none data-[active=true]:min-h-[22rem] sm:data-[active=true]:min-h-[24rem] xl:min-h-0 xl:min-w-0 xl:flex-[1_1_0%] xl:rounded-card xl:data-[active=true]:min-h-0 xl:data-[active=true]:flex-[4.2_1_0%] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-[3px] has-[button:focus-visible]:outline-white`}
          >
            <IndustryMedia
              industry={industry}
              sizes="(min-width: 1280px) 55vw, 100vw"
              imageClassName={`scale-105 brightness-[.7] saturate-[.6] transition-[transform,filter] duration-700 ${EASE} motion-reduce:transition-none group-data-[active=true]/panel:scale-100 group-data-[active=true]/panel:brightness-100 group-data-[active=true]/panel:saturate-100`}
            />

            <span
              aria-hidden="true"
              className={`absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-scarlet transition-transform duration-700 ${EASE} group-data-[active=true]/panel:scale-x-100 group-data-[active=true]/panel:delay-150 motion-reduce:group-data-[active=true]/panel:delay-0`}
            />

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
              className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-none"
            />

            {/* Mobile / tablet collapsed bar — fully hidden when open so the expanded NumberTag doesn’t double up */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[4.5rem] items-center gap-3 px-4 xl:hidden ${
                isActive ? "hidden" : "flex"
              }`}
            >
              <NumberTag>{industry.number}</NumberTag>
              <span className="min-w-0 flex-1 truncate font-display text-[20px] font-bold text-white">{industry.title}</span>
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/30 text-white">
                <Icon name="arrow-up-right" className="size-3.5" strokeWidth={1.8} />
              </span>
            </div>

            {/* Desktop-only chrome — visibility on a wrapper so NumberTag’s inline-flex can’t override `hidden` */}
            <span className="pointer-events-none absolute top-5 left-4 z-20 hidden xl:left-6 xl:block">
              <NumberTag>{industry.number}</NumberTag>
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute top-4 right-4 z-20 hidden size-9 place-items-center rounded-full border border-white/30 text-white transition-[background-color,border-color] duration-500 ${EASE} group-data-[active=true]/panel:border-scarlet group-data-[active=true]/panel:bg-scarlet xl:grid xl:right-5`}
            >
              <Icon name="arrow-up-right" className="size-4" strokeWidth={1.8} />
            </span>
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-5 left-5 z-20 hidden rotate-180 font-display text-[28px] leading-none font-bold text-white [writing-mode:vertical-rl] transition-opacity duration-300 group-data-[active=true]/panel:opacity-0 xl:bottom-6 xl:left-6 xl:block`}
            >
              {industry.title}
            </span>

            {/* Expanded details */}
            <div
              id={detailsId}
              role="group"
              aria-labelledby={titleId}
              className="pointer-events-none absolute inset-x-4 bottom-4 z-20 group-data-[active=true]/panel:pointer-events-auto sm:inset-x-5 sm:bottom-5 xl:inset-x-auto xl:left-8 xl:bottom-8 xl:w-[clamp(340px,30vw,480px)]"
            >
              <div className={`mb-3 xl:hidden ${reveal("group-data-[active=true]/panel:delay-[120ms]")}`}>
                <NumberTag>{industry.number}</NumberTag>
              </div>
              <h3
                id={titleId}
                className={`font-display text-[28px] leading-[1.05] font-bold text-white sm:text-[32px] xl:text-[clamp(32px,3vw,44px)] ${reveal("group-data-[active=true]/panel:delay-[180ms]")}`}
              >
                {industry.title}
              </h3>
              <p
                className={`mt-2.5 max-w-[46ch] text-[14px] leading-[1.55] text-white/85 sm:mt-3 sm:text-[16px] sm:leading-[1.65] xl:mt-4 xl:text-[clamp(16px,1.15vw,17px)] ${reveal("group-data-[active=true]/panel:delay-[260ms]")}`}
              >
                {industry.description}
              </p>
              <div className={`mt-4 sm:mt-5 ${reveal("group-data-[active=true]/panel:delay-[340ms]")}`}>
                <ProductChips items={industry.products} tabIndex={linkTab} />
              </div>
              <div className={`mt-4 sm:mt-5 ${reveal("group-data-[active=true]/panel:delay-[420ms]")}`}>
                <LearnMore href={industry.href} title={industry.title} tabIndex={linkTab} />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
