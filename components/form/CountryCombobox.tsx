"use client";

import { forwardRef, useId, useMemo, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { countries, findCountry, flagOf } from "@/data/countries";
import { useScrollLock } from "@/hooks/useScrollLock";
import { controlClasses } from "./fields";

type CountryComboboxProps = {
  id: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  "aria-describedby"?: string;
};

/**
 * Searchable country picker. Typing filters the list; choosing a row writes the country name.
 * Free text that is not on the list is kept as typed.
 */
export const CountryCombobox = forwardRef<HTMLInputElement, CountryComboboxProps>(function CountryCombobox(
  { id, value, onChange, onBlur, invalid = false, "aria-describedby": describedBy },
  ref,
) {
  const uid = useId();
  const listId = `${uid}-list`;
  const optionId = (index: number) => `${uid}-opt-${index}`;
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState(false);
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement | null>(null);

  useScrollLock(open);

  const match = findCountry(value);
  const results = useMemo(() => {
    const needle = value.trim().toLowerCase();
    if (!typed || !needle) return countries;
    const starts = countries.filter((c) => c.name.toLowerCase().startsWith(needle));
    const rest = countries.filter(
      (c) =>
        !c.name.toLowerCase().startsWith(needle) &&
        (c.name.toLowerCase().includes(needle) || c.dial.replace("+", "").startsWith(needle.replace("+", ""))),
    );
    return [...starts, ...rest];
  }, [value, typed]);

  const scrollTo = (index: number) => {
    const node = listRef.current?.children[index] as HTMLElement | undefined;
    node?.scrollIntoView({ block: "nearest" });
  };

  const openList = () => {
    if (open) return;
    const start = match ? countries.findIndex((c) => c.code === match.code) : 0;
    setActive(Math.max(start, 0));
    setOpen(true);
    requestAnimationFrame(() => scrollTo(Math.max(start, 0)));
  };

  const choose = (index: number) => {
    const country = results[index];
    if (country) onChange(country.name);
    setOpen(false);
    setTyped(false);
  };

  const move = (next: number) => {
    const bounded = Math.min(Math.max(next, 0), results.length - 1);
    setActive(bounded);
    scrollTo(bounded);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!open) openList();
        else move(active + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        if (!open) openList();
        else move(active - 1);
        break;
      case "Enter":
        if (open && results[active]) {
          event.preventDefault();
          choose(active);
        }
        break;
      case "Escape":
        if (open) {
          event.preventDefault();
          setOpen(false);
          setTyped(false);
        }
        break;
      case "Tab":
        setOpen(false);
        setTyped(false);
        break;
    }
  };

  return (
    <div className="relative">
      <span aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 grid size-6 -translate-y-1/2 place-items-center text-xl leading-none">
        {match ? flagOf(match.code) : <Icon name="globe" className="size-5 text-charcoal/50" />}
      </span>
      <input
        ref={ref}
        id={id}
        type="text"
        role="combobox"
        aria-expanded={open}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={open && results[active] ? optionId(active) : undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        autoComplete="country-name"
        autoCapitalize="words"
        spellCheck={false}
        placeholder="Search or select country"
        value={value}
        onChange={(event) => {
          onChange(event.target.value);
          setTyped(true);
          setActive(0);
          setOpen(true);
        }}
        onFocus={openList}
        onClick={openList}
        onBlur={() => {
          setOpen(false);
          setTyped(false);
          onBlur?.();
        }}
        onKeyDown={onKeyDown}
        className={`${controlClasses(invalid).replace(/\b(?:sm:)?px-\S+/g, "")} pr-11 pl-12 sm:pr-12 sm:pl-14`}
      />
      <Icon
        name="chevron-down"
        className={`pointer-events-none absolute top-1/2 right-3.5 size-5 -translate-y-1/2 text-charcoal/70 transition-transform duration-200 sm:right-4 ${open ? "rotate-180" : ""}`}
      />

      {open ? (
        <div className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-[14px] border border-charcoal/10 bg-white font-sans text-charcoal shadow-[0_18px_44px_-14px_rgba(20,20,20,0.4)]">
          <ul
            ref={listRef}
            id={listId}
            role="listbox"
            aria-label="Countries"
            data-lenis-prevent=""
            className="max-h-72 overflow-y-auto overscroll-contain p-1.5"
          >
            {results.map((country, index) => {
              const isActive = index === active;
              const isSelected = match?.code === country.code;
              return (
                <li
                  key={country.code}
                  id={optionId(index)}
                  role="option"
                  aria-selected={isSelected}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(index)}
                  onMouseMove={() => (isActive ? undefined : setActive(index))}
                  className={`flex cursor-pointer items-center gap-3 rounded-[9px] px-3.5 py-2.5 text-[15px] leading-snug ${isActive ? "bg-tint" : ""} ${isSelected ? "font-semibold" : ""}`}
                >
                  <span aria-hidden="true" className="w-6 shrink-0 text-xl leading-none">
                    {flagOf(country.code)}
                  </span>
                  <span className="min-w-0 flex-1 truncate">{country.name}</span>
                  <span className="shrink-0 text-sm text-charcoal/60">{country.dial}</span>
                </li>
              );
            })}
          </ul>
          {results.length === 0 ? (
            <p className="px-4 py-3.5 text-[15px] text-charcoal/70">No match in the list. We will use “{value.trim()}” as you typed it.</p>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
