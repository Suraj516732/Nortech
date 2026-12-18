"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "./Icon";

gsap.registerPlugin(ScrollTrigger);

type AccordionItem = { question: string; answer: string };

type AccordionProps = {
  items: AccordionItem[];
  tone?: "light" | "dark";
  /** Heading level used for each question button wrapper. */
  headingLevel?: "h3" | "h4";
};

function AccordionRow({
  item,
  index,
  open,
  onToggle,
  baseId,
  tone,
  Heading,
  border,
}: {
  item: AccordionItem;
  index: number;
  open: boolean;
  onToggle: () => void;
  baseId: string;
  tone: "light" | "dark";
  Heading: "h3" | "h4";
  border: string;
}) {
  const rowRef = useRef<HTMLDivElement>(null);
  const buttonId = `${baseId}-q${index}`;
  const panelId = `${baseId}-a${index}`;

  /** Same scroll-scrubbed entrance as home FAQ rows. */
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const i = Math.min(index, 4);
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      gsap.fromTo(
        el,
        mobile
          ? { opacity: 0.2, y: 14 + i * 3 }
          : { scale: 0.96 - i * 0.01, opacity: 0.15, y: 24 + i * 6 },
        {
          ...(mobile ? { opacity: 1, y: 0 } : { scale: 1, opacity: 1, y: 0 }),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 108%",
            end: "top 90%",
            scrub: mobile ? 0.5 : true,
            fastScrollEnd: true,
          },
        },
      );
    });
    return () => mm.revert();
  }, [index]);

  return (
    <div ref={rowRef} className={`border-b ${border} will-change-transform`}>
      <Heading className="m-0 font-sans">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left max-md:gap-4 max-md:py-4"
        >
          <span className="font-display text-h4 font-medium max-md:text-[16px] max-md:leading-snug">{item.question}</span>
          <Icon
            name="chevron-down"
            className={`size-6 shrink-0 transition-[transform,color] duration-300 ease-precise motion-reduce:transition-none max-md:size-5 ${
              open
                ? "rotate-180 text-scarlet"
                : tone === "light"
                  ? "text-charcoal/45 group-hover:text-charcoal"
                  : "text-white/50 group-hover:text-white"
            }`}
            strokeWidth={1.8}
          />
        </button>
      </Heading>
      {/* Keep answers in the HTML for AEO; collapse with CSS instead of removing from the DOM. */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-precise motion-reduce:transition-none ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div id={panelId} role="region" aria-labelledby={buttonId} aria-hidden={!open}>
            <p
              className={`max-w-[68ch] pb-7 pr-16 max-md:pb-5 max-md:pr-8 max-md:text-[15px] max-md:leading-[1.55] ${
                tone === "light" ? "text-charcoal/75 max-md:text-charcoal/85" : "text-white/75"
              }`}
            >
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/** WAI-ARIA accordion: buttons with aria-expanded/aria-controls and labelled regions. */
export function Accordion({ items, tone = "light", headingLevel = "h3" }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const Heading = headingLevel;
  const border = tone === "light" ? "border-charcoal/12" : "border-white/15";
  useLenis(() => ScrollTrigger.update());

  return (
    <div className={`border-t ${border}`}>
      {items.map((item, index) => (
        <AccordionRow
          key={item.question}
          item={item}
          index={index}
          open={open === index}
          onToggle={() => setOpen(open === index ? null : index)}
          baseId={baseId}
          tone={tone}
          Heading={Heading}
          border={border}
        />
      ))}
    </div>
  );
}
