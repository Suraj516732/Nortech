"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { qualityChecks } from "@/data/quality";

type StepProps = {
  index: number;
  last: boolean;
  onHover: (index: number | null) => void;
};

/**
 * One step of the timeline. On desktop the node turns scarlet as it crosses
 * mid-viewport; on mobile every node is active — no scroll-linked transforms
 * (those were clipping the list and leaving ghost gaps under Lenis).
 */
function Step({ index, last, onHover }: StepProps) {
  const check = qualityChecks[index];
  const ref = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(false);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (mobile) {
      setReached(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setReached(true);
      },
      { rootMargin: "-38% 0px -38% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mobile]);

  const on = mobile || reached;

  return (
    <li className="min-w-0">
      <div
        ref={ref}
        className="group grid min-w-0 grid-cols-[40px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[56px_1fr] sm:gap-x-6"
        onMouseEnter={() => onHover(index)}
        onMouseLeave={() => onHover(null)}
        onFocus={() => onHover(index)}
        onBlur={() => onHover(null)}
      >
        <div aria-hidden="true" className="relative">
          <span
            className={`relative z-[1] grid size-9 place-items-center rounded-[10px] border transition-[background-color,border-color,box-shadow] duration-500 ease-precise group-hover:ring-2 group-hover:ring-scarlet group-hover:ring-offset-2 group-hover:ring-offset-tint sm:size-12 sm:rounded-[12px] ${
              on ? "border-scarlet bg-scarlet text-white" : "border-charcoal/20 bg-white text-charcoal"
            }`}
          >
            <Icon name={check.icon} className="size-4 sm:size-6" strokeWidth={1.5} />
          </span>
          {!last ? (
            <span className="absolute top-9 bottom-0 left-[18px] w-0.5 -translate-x-1/2 bg-charcoal/12 sm:top-12 sm:left-6">
              <span
                className={`absolute inset-0 origin-top bg-scarlet transition-transform duration-500 ease-precise ${
                  on ? "scale-y-100" : "scale-y-0"
                }`}
              />
            </span>
          ) : null}
        </div>

        <div className={`min-w-0 ${last ? "" : "pb-5 sm:pb-8"}`}>
          <p className="text-[12px] leading-none font-semibold tracking-[0.14em] text-charcoal/50 uppercase sm:text-[13px]">
            Check {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-2 font-display text-[17px] leading-snug font-medium text-charcoal sm:mt-3 sm:text-[24px] sm:transition-transform sm:duration-300 sm:ease-precise sm:group-hover:translate-x-1">
            {check.title}
          </h3>
        </div>
      </div>
    </li>
  );
}

/** Vertical timeline (ordered list) of the three consignment checks. */
export function QualityStepper({ onHover }: { onHover: (index: number | null) => void }) {
  return (
    <Reveal>
      <ol className="mt-6 min-w-0 sm:mt-10">
        {qualityChecks.map((check, i) => (
          <Step key={check.title} index={i} last={i === qualityChecks.length - 1} onHover={onHover} />
        ))}
      </ol>
    </Reveal>
  );
}
