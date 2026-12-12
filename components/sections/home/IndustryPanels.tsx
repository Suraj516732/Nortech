"use client";

import Link from "next/link";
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
 * - Mobile / tablet: vertical image accordion (grid-rows) — same look as before, smooth open/close.
 * - xl+: horizontal expanding panels (hover / focus / click).
 */
export function IndustryPanels({ items, initial = 0 }: { items: Industry[]; initial?: number }) {
  const [active, setActive] = useState(initial);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const panelRefs = useRef<(HTMLLIElement | null)[]>([]);
  const desktopButtons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const activate = (index: number, scrollMobile = false) => {
    clearTimeout(timer.current);
    setActive(index);
    if (scrollMobile) {
      window.requestAnimationFrame(() => {
        panelRefs.current[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    }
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
    desktopButtons.current[next]?.focus();
    activate(next);
  };

  return (
    <>
      {/* —— Mobile / tablet: image strips that expand —— */}
      <ul aria-label="Industries we serve" className="flex flex-col gap-2 xl:hidden">
        {items.map((industry, index) => {
          const isActive = index === active;
          const detailsId = `industry-details-m-${industry.id}`;
          const titleId = `industry-title-m-${industry.id}`;
          const linkTab = isActive ? 0 : -1;

          return (
            <li
              key={industry.id}
              ref={(node) => {
                panelRefs.current[index] = node;
              }}
              data-active={isActive}
              className="group/panel relative overflow-hidden rounded-[14px] bg-charcoal"
            >
              <IndustryMedia
                industry={industry}
                sizes="(max-width: 1279px) 100vw, 40vw"
                priority={isActive && index === 0}
                imageClassName={`scale-105 brightness-[.7] saturate-[.6] transition-[transform,filter] duration-700 ${EASE} motion-reduce:transition-none group-data-[active=true]/panel:scale-100 group-data-[active=true]/panel:brightness-100 group-data-[active=true]/panel:saturate-100`}
              />

              <span
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 z-20 h-[3px] origin-left scale-x-0 bg-scarlet transition-transform duration-700 ${EASE} group-data-[active=true]/panel:scale-x-100 group-data-[active=true]/panel:delay-150 motion-reduce:group-data-[active=true]/panel:delay-0`}
              />

              {/* Collapsed strip — fully hidden when open so NumberTag doesn’t double up */}
              <div
                className={`relative z-20 h-[4.5rem] items-center gap-3 px-4 ${
                  isActive ? "hidden" : "flex"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isActive}
                  aria-controls={detailsId}
                  aria-label={`${industry.title}, industry ${index + 1} of ${items.length}`}
                  onClick={() => activate(index, true)}
                  className="flex min-h-[4.5rem] flex-1 items-center gap-3 text-left"
                >
                  <NumberTag>{industry.number}</NumberTag>
                  <span className="min-w-0 flex-1 truncate font-display text-[20px] font-bold text-white">
                    {industry.title}
                  </span>
                </button>
                <Link
                  href={industry.href}
                  aria-label={`Open ${industry.title} industry`}
                  className="grid size-8 shrink-0 place-items-center rounded-full border border-white/30 text-white transition-colors hover:border-scarlet hover:bg-scarlet"
                >
                  <Icon name="arrow-up-right" className="size-3.5" strokeWidth={1.8} />
                </Link>
              </div>

              {/* grid-rows accordion — reliable on iOS / Android (no min-height jank) */}
              <div
                id={detailsId}
                role="group"
                aria-labelledby={titleId}
                className={`grid transition-[grid-template-rows] duration-500 ${EASE} motion-reduce:transition-none ${
                  isActive ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="relative flex min-h-[22rem] flex-col justify-end p-4 pb-5 sm:min-h-[24rem] sm:p-5">
                    {/* Full-panel tap target while open */}
                    <button
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      aria-expanded={isActive}
                      aria-controls={detailsId}
                      aria-label={`${industry.title}, industry ${index + 1} of ${items.length}`}
                      onClick={() => activate(index, true)}
                      className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-none"
                    />

                    <div className="relative z-20">
                      <div className={reveal("group-data-[active=true]/panel:delay-[120ms]")}>
                        <NumberTag>{industry.number}</NumberTag>
                      </div>
                      <h3
                        id={titleId}
                        className={`mt-3 font-display text-[28px] leading-[1.05] font-bold text-white sm:text-[32px] ${reveal("group-data-[active=true]/panel:delay-[180ms]")}`}
                      >
                        {industry.title}
                      </h3>
                      <p
                        className={`mt-2.5 max-w-[46ch] text-[14px] leading-[1.55] text-white/85 sm:mt-3 sm:text-[16px] sm:leading-[1.65] ${reveal("group-data-[active=true]/panel:delay-[260ms]")}`}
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

                    <Link
                      href={industry.href}
                      tabIndex={linkTab}
                      aria-label={`Open ${industry.title} industry`}
                      className="absolute top-4 right-4 z-30 grid size-9 place-items-center rounded-full border border-scarlet bg-scarlet text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      <Icon name="arrow-up-right" className="size-4" strokeWidth={1.8} />
                    </Link>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {/* —— Desktop horizontal panels —— */}
      <ul aria-label="Industries we serve" className="hidden h-[520px] gap-3 xl:flex">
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
              className={`group/panel relative min-h-0 min-w-0 flex-[1_1_0%] overflow-hidden rounded-card bg-charcoal transition-[flex-grow] duration-[550ms] ${EASE} motion-reduce:transition-none data-[active=true]:flex-[4.2_1_0%] has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-[3px] has-[button:focus-visible]:outline-white`}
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
                  desktopButtons.current[index] = node;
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

              <span className="pointer-events-none absolute top-5 left-6 z-20">
                <NumberTag>{industry.number}</NumberTag>
              </span>

              <Link
                href={industry.href}
                aria-label={`Open ${industry.title} industry`}
                className={`absolute top-4 right-5 z-30 grid size-10 place-items-center rounded-full border text-white transition-[background-color,border-color] duration-500 ${EASE} ${
                  isActive
                    ? "border-scarlet bg-scarlet"
                    : "border-white/45 bg-charcoal/35 backdrop-blur-sm hover:border-scarlet hover:bg-scarlet"
                } focus-visible:border-scarlet focus-visible:bg-scarlet focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                onClick={(event) => event.stopPropagation()}
              >
                <Icon name="arrow-up-right" className="size-4" strokeWidth={1.8} />
              </Link>

              <span
                aria-hidden="true"
                className={`pointer-events-none absolute bottom-6 left-6 z-20 rotate-180 font-display text-[28px] leading-none font-bold text-white [writing-mode:vertical-rl] transition-opacity duration-300 group-data-[active=true]/panel:opacity-0`}
              >
                {industry.title}
              </span>

              <div
                id={detailsId}
                role="group"
                aria-labelledby={titleId}
                className="pointer-events-none absolute bottom-8 left-8 z-20 w-[clamp(340px,30vw,480px)] group-data-[active=true]/panel:pointer-events-auto"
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
    </>
  );
}
