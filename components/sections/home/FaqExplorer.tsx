"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon, type IconName } from "@/components/ui/Icon";
import { faqCategories, type FaqCategory, type FaqItem } from "@/data/faq";
import { quoteHref } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

type Filter = "all" | FaqCategory;

const TABS: { id: Filter; label: string }[] = [{ id: "all", label: "All" }, ...faqCategories];

/** Small icon per filter tab; "All" has none. */
const TAB_ICONS: Record<Filter, IconName | null> = {
  all: null,
  ordering: "cart",
  products: "package",
  quality: "shield",
  shipping: "truck",
};

function filterFaqs(items: FaqItem[], category: Filter, query: string) {
  const q = query.trim().toLowerCase();
  return items.filter(
    (item) =>
      (category === "all" || item.category === category) &&
      (!q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q)),
  );
}

type RowProps = {
  item: FaqItem;
  number: string;
  index: number;
  open: boolean;
  baseId: string;
  onToggle: () => void;
};

function FaqRow({ item, number, index, open, baseId, onToggle }: RowProps) {
  const buttonId = `${baseId}-q-${item.id}`;
  const panelId = `${baseId}-a-${item.id}`;
  const external = item.link?.href.startsWith("http");
  const rowRef = useRef<HTMLLIElement>(null);

  /** Scroll-scrubbed "pyramid" entrance: later cards start smaller and lower. */
  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Gentle pyramid: small steps per card, and every card is fully revealed by the time
      // it reaches ~92% of the viewport, so the whole list reads clearly in a single view.
      const i = Math.min(index, 4);
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      gsap.fromTo(
        el,
        // Opacity + y only on mobile (no scale — scale was inflating scroll width).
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
    <li ref={rowRef} className="border-b border-charcoal/10 will-change-transform">
      <div className={`relative rounded-tile transition-colors duration-200 ${open ? "bg-tint" : "hover:bg-tint"}`}>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-3 bottom-3 left-0 w-[3px] origin-top rounded-full bg-scarlet transition-transform duration-300 ease-precise ${
            open ? "scale-y-100" : "scale-y-0"
          }`}
        />
        <h3 className="m-0">
          <button
            type="button"
            id={buttonId}
            aria-expanded={open}
            aria-controls={open ? panelId : undefined}
            data-faq-trigger=""
            onClick={onToggle}
            className="group/q grid min-h-11 w-full grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-x-2.5 rounded-tile px-2.5 py-3 text-left sm:min-h-14 sm:grid-cols-[2.25rem_minmax(0,1fr)_auto] sm:gap-x-4 sm:px-4 sm:py-5 md:px-5 md:py-6"
          >
            <span
              className={`grid size-7 place-items-center rounded-md font-sans text-[11px] font-semibold tabular-nums transition-colors duration-200 sm:size-9 sm:rounded-lg sm:text-[13px] ${
                open ? "bg-scarlet text-white" : "bg-scarlet/10 text-scarlet"
              }`}
            >
              {number}
            </span>
            <span className="min-w-0 font-display text-[15px] leading-snug font-medium text-charcoal transition-transform duration-150 ease-precise group-hover/q:translate-x-1 sm:text-[20px] md:text-[22px]">
              {item.question}
            </span>
            <Icon
              name="chevron-down"
              className={`size-5 shrink-0 transition-[transform,color] duration-300 ease-precise sm:size-6 ${
                open ? "rotate-180 text-scarlet" : "text-charcoal/60 group-hover/q:text-charcoal"
              }`}
              strokeWidth={1.8}
            />
          </button>
        </h3>
        <AnimatePresence initial={false}>
          {open ? (
            <motion.div
              key="answer"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              onAnimationComplete={() => ScrollTrigger.refresh()}
              className="overflow-hidden"
            >
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="pr-4 pb-4 pl-11 sm:pr-5 sm:pb-7 sm:pl-[4.5rem]"
              >
                <p className="max-w-[62ch] text-[14px] leading-[1.6] text-charcoal/75 sm:text-[16px] sm:leading-[1.7] md:text-[17px]">{item.answer}</p>
                {item.link ? (
                  <Link
                    href={item.link.href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group/link mt-4 inline-flex items-center gap-2 font-semibold text-scarlet underline-offset-4 decoration-2 hover:underline"
                  >
                    {item.link.label}
                    <Icon
                      name="arrow-right"
                      className="size-4 transition-transform duration-200 group-hover/link:translate-x-1"
                      strokeWidth={1.8}
                    />
                  </Link>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function FaqExplorer({ items }: { items: FaqItem[] }) {
  const uid = useId();
  // Update ScrollTrigger on every Lenis frame so GSAP and the smooth scroll share one clock (no one-frame lag).
  useLenis(() => ScrollTrigger.update());
  const [category, setCategory] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const visible = useMemo(() => filterFaqs(items, category, query), [items, category, query]);

  const searchId = `${uid}-search`;
  const panelId = `${uid}-panel`;
  const tabId = (id: Filter) => `${uid}-tab-${id}`;

  /** Changing the filter keeps exactly one open item: the first visible one. */
  const applyFilter = (nextCategory: Filter, nextQuery: string) => {
    setCategory(nextCategory);
    setQuery(nextQuery);
    setOpenId(filterFaqs(items, nextCategory, nextQuery)[0]?.id ?? null);
  };

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const current = TABS.findIndex((tab) => tab.id === category);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % TABS.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    else return;
    event.preventDefault();
    applyFilter(TABS[next].id, query);
    tabsRef.current?.querySelectorAll<HTMLElement>('[role="tab"]')[next]?.focus();
  };

  const onListKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (!(event.target as HTMLElement).closest("[data-faq-trigger]")) return;
    const triggers = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-faq-trigger]") ?? []);
    const current = triggers.indexOf((event.target as HTMLElement).closest("[data-faq-trigger]") as HTMLElement);
    let next = current;
    if (event.key === "ArrowDown") next = (current + 1) % triggers.length;
    else if (event.key === "ArrowUp") next = (current - 1 + triggers.length) % triggers.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = triggers.length - 1;
    else return;
    event.preventDefault();
    triggers[next]?.focus();
  };

  return (
    <div className="relative">
      <div
        ref={tabsRef}
        role="tablist"
        aria-label="FAQ categories"
        onKeyDown={onTabKeyDown}
        className="-mx-[var(--pad)] -my-1.5 flex gap-2 overflow-x-auto px-[var(--pad)] py-1.5 [--pad:clamp(20px,4vw,48px)] [mask-image:linear-gradient(90deg,#000_calc(100%-40px),transparent)] [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:[mask-image:none] [&::-webkit-scrollbar]:hidden"
      >
        {TABS.map((tab) => {
          const active = tab.id === category;
          const icon = TAB_ICONS[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={tabId(tab.id)}
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onClick={() => applyFilter(tab.id, query)}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[12px] font-semibold whitespace-nowrap transition-colors duration-200 sm:h-11 sm:gap-2 sm:px-5 sm:text-[15px] ${
                active
                  ? "border-charcoal bg-charcoal text-white"
                  : "border-charcoal/15 bg-white text-charcoal hover:border-charcoal/40"
              }`}
            >
              {icon ? <Icon name={icon} className="size-3.5 sm:size-[18px]" strokeWidth={1.7} /> : null}
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="relative mt-3 sm:mt-4">
        <label htmlFor={searchId} className="sr-only">
          Search questions
        </label>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-charcoal/65 sm:left-4 sm:size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.8}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          id={searchId}
          type="search"
          value={query}
          onChange={(event) => applyFilter(category, event.target.value)}
          placeholder="Search questions"
          autoComplete="off"
          className="h-10 w-full rounded-full border border-charcoal/15 bg-white pr-10 pl-9 text-[14px] text-charcoal transition-colors duration-200 placeholder:text-charcoal/65 hover:border-charcoal/40 focus:border-charcoal sm:h-14 sm:pr-12 sm:pl-12 sm:text-base [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => applyFilter(category, "")}
            className="absolute top-1/2 right-1 grid size-8 -translate-y-1/2 place-items-center rounded-full text-charcoal/70 transition-colors hover:bg-tint hover:text-charcoal sm:right-1.5 sm:size-9"
          >
            <Icon name="close" className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </button>
        ) : null}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={tabId(category)} className="mt-4 min-h-0 sm:mt-6 md:min-h-[30rem]">
        {visible.length ? (
          <ul ref={listRef} onKeyDown={onListKeyDown} className="rounded-card border border-charcoal/10 bg-white p-1.5 shadow-[0_24px_60px_-34px_rgb(20_20_20/0.3)] sm:p-2 md:p-3">
            {visible.map((item, index) => (
              <FaqRow
                key={item.id}
                item={item}
                index={index}
                number={String(index + 1).padStart(2, "0")}
                open={openId === item.id}
                baseId={uid}
                onToggle={() => setOpenId(openId === item.id ? null : item.id)}
              />
            ))}
          </ul>
        ) : (
          <div className="rounded-card bg-tint p-8 md:p-10">
            <p className="font-display text-h4 font-bold">No match.</p>
            <p className="mt-2 max-w-[44ch] text-charcoal/75">
              Try another word, or{" "}
              <Link href={quoteHref} className="font-semibold text-scarlet underline underline-offset-4">
                ask our team
              </Link>
              .
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
