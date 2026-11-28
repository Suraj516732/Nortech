"use client";

import { useId, useState } from "react";
import { Icon } from "./Icon";

type AccordionItem = { question: string; answer: string };

type AccordionProps = {
  items: AccordionItem[];
  tone?: "light" | "dark";
  /** Heading level used for each question button wrapper. */
  headingLevel?: "h3" | "h4";
};

/** WAI-ARIA accordion: buttons with aria-expanded/aria-controls and labelled regions. */
export function Accordion({ items, tone = "light", headingLevel = "h3" }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const Heading = headingLevel;
  const border = tone === "light" ? "border-charcoal/12" : "border-white/15";

  return (
    <div className={`border-t ${border}`}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const buttonId = `${baseId}-q${index}`;
        const panelId = `${baseId}-a${index}`;
        return (
          <div key={item.question} className={`border-b ${border}`}>
            <Heading className="m-0 font-sans">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-h4 font-medium">{item.question}</span>
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300 ${
                    isOpen
                      ? "border-scarlet bg-scarlet text-white"
                      : tone === "light"
                        ? "border-charcoal/20 text-charcoal group-hover:border-charcoal"
                        : "border-white/30 text-white group-hover:border-white"
                  }`}
                  aria-hidden="true"
                >
                  <Icon
                    name="plus"
                    className={`size-[18px] transition-transform duration-300 ease-precise ${isOpen ? "rotate-45" : ""}`}
                    strokeWidth={1.8}
                  />
                </span>
              </button>
            </Heading>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen}>
              <p className={`animate-fade-in max-w-[68ch] pb-7 pr-16 ${tone === "light" ? "text-charcoal/75" : "text-white/75"}`}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
