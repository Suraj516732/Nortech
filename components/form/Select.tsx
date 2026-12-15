"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Children, forwardRef, isValidElement, useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { useScrollLock } from "@/hooks/useScrollLock";
import { controlClasses } from "./fields";

type Tone = "light" | "scarlet";
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean; tone?: Tone };
type Choice = { value: string; label: string; disabled: boolean };
type Placement = { left: number; width: number; top?: number; bottom?: number };

const PANEL_MAX_HEIGHT = 280;
const GAP = 8;

const noopSubscribe = () => () => {};

function readChoices(children: React.ReactNode): Choice[] {
  const choices: Choice[] = [];
  Children.forEach(children, (child) => {
    if (!isValidElement<React.OptionHTMLAttributes<HTMLOptionElement>>(child) || child.type !== "option") return;
    const label = Children.toArray(child.props.children).join("");
    choices.push({ value: String(child.props.value ?? label), label, disabled: !!child.props.disabled });
  });
  return choices;
}

/**
 * Custom listbox dropdown. A visually hidden native `<select>` stays in the DOM as the real form
 * control, so react-hook-form's `register()` works unchanged: it reads and writes the native value,
 * and picking an option dispatches a real `change` event on it.
 */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    invalid = false,
    tone = "light",
    className = "",
    children,
    id,
    disabled,
    onBlur,
    "aria-label": ariaLabel,
    "aria-describedby": describedBy,
    ...rest
  },
  ref,
) {
  const uid = useId();
  const listId = `${uid}-list`;
  const optionId = (index: number) => `${uid}-opt-${index}`;

  const choices = readChoices(children);
  const canPortal = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const nativeRef = useRef<HTMLSelectElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const typeahead = useRef({ text: "", timer: 0 });

  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [placement, setPlacement] = useState<Placement | null>(null);
  const [above, setAbove] = useState(false);

  useScrollLock(open);

  const setNativeRef = useCallback(
    (node: HTMLSelectElement | null) => {
      nativeRef.current = node;
      if (node) {
        // Mirror programmatic value writes (react-hook-form's defaults and reset) into the custom UI.
        if (!Object.prototype.hasOwnProperty.call(node, "value")) {
          const native = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!;
          Object.defineProperty(node, "value", {
            configurable: true,
            get(this: HTMLSelectElement) {
              return native.get!.call(this) as string;
            },
            set(this: HTMLSelectElement, next: string) {
              native.set!.call(this, next);
              setValue(String(next));
            },
          });
          node.focus = () => triggerRef.current?.focus();
        }
        setValue(node.value);
      }
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  const place = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const needed = Math.min(choices.length * 44 + 12, PANEL_MAX_HEIGHT);
    const spaceBelow = window.innerHeight - rect.bottom;
    const flip = spaceBelow < needed + GAP + 8 && rect.top > spaceBelow;
    // Wide enough for the longest label, never narrower than the trigger, and always on screen.
    const longest = choices.reduce((max, choice) => Math.max(max, choice.label.length), 0);
    const width = Math.min(Math.max(rect.width, longest * 8.5 + 64), window.innerWidth - 24);
    const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
    setAbove(flip);
    setPlacement(
      flip ? { left, width, bottom: window.innerHeight - rect.top + GAP } : { left, width, top: rect.bottom + GAP },
    );
  }, [choices]);

  const selectedIndex = Math.max(0, choices.findIndex((choice) => choice.value === value));
  const selected = choices[selectedIndex];

  const openMenu = () => {
    if (disabled) return;
    place();
    setActive(selectedIndex);
    setOpen(true);
  };
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target) || panelRef.current?.contains(target)) return;
      setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, place]);

  useEffect(() => {
    if (open) document.getElementById(optionId(active))?.scrollIntoView({ block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, active]);

  const commit = (index: number) => {
    const choice = choices[index];
    if (!choice || choice.disabled) return;
    const node = nativeRef.current;
    if (node && node.value !== choice.value) {
      node.value = choice.value;
      node.dispatchEvent(new Event("change", { bubbles: true }));
    }
    setOpen(false);
    triggerRef.current?.focus();
  };

  const step = (from: number, direction: 1 | -1) => {
    for (let i = from + direction; i >= 0 && i < choices.length; i += direction) {
      if (!choices[i].disabled) return i;
    }
    return from;
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    const { key } = event;
    if (!open) {
      if (key === "ArrowDown" || key === "ArrowUp" || key === "Enter" || key === " ") {
        event.preventDefault();
        openMenu();
      }
      return;
    }
    switch (key) {
      case "ArrowDown":
        event.preventDefault();
        setActive((index) => step(index, 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setActive((index) => step(index, -1));
        break;
      case "Home":
        event.preventDefault();
        setActive(step(-1, 1));
        break;
      case "End":
        event.preventDefault();
        setActive(step(choices.length, -1));
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        commit(active);
        break;
      case "Escape":
        event.preventDefault();
        closeMenu();
        break;
      case "Tab":
        closeMenu();
        break;
      default:
        if (key.length === 1 && !event.metaKey && !event.ctrlKey && !event.altKey) {
          window.clearTimeout(typeahead.current.timer);
          typeahead.current.text += key.toLowerCase();
          typeahead.current.timer = window.setTimeout(() => (typeahead.current.text = ""), 600);
          const match = choices.findIndex((choice) => !choice.disabled && choice.label.toLowerCase().startsWith(typeahead.current.text));
          if (match >= 0) setActive(match);
        }
    }
  };

  const handleBlur = () => {
    setOpen(false);
    onBlur?.({ target: nativeRef.current, type: "blur" } as unknown as React.FocusEvent<HTMLSelectElement>);
  };

  const triggerClasses = controlClasses(invalid, tone).replace("block", "flex items-center justify-between gap-3");

  return (
    <div className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? optionId(active) : undefined}
        aria-label={ariaLabel}
        aria-describedby={describedBy}
        aria-invalid={invalid || undefined}
        disabled={disabled}
        onClick={() => (open ? closeMenu() : openMenu())}
        onKeyDown={onKeyDown}
        onBlur={handleBlur}
        className={`${triggerClasses} cursor-pointer text-left ${open && tone === "light" ? "border-charcoal" : ""} ${className}`}
      >
        <span className="truncate">{selected?.label ?? ""}</span>
        <Icon
          name="chevron-down"
          className={`size-5 shrink-0 text-charcoal/70 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={1.8}
        />
      </button>

      <select ref={setNativeRef} tabIndex={-1} aria-hidden="true" disabled={disabled} className="sr-only" {...rest}>
        {children}
      </select>

      {canPortal
        ? createPortal(
            <AnimatePresence>
              {open && placement ? (
                <motion.div
                  ref={panelRef}
                  key="panel"
                  data-lenis-prevent=""
                  initial={{ opacity: 0, y: above ? 6 : -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: above ? 4 : -4, scale: 0.98, transition: { duration: 0.12 } }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  onMouseDown={(event) => event.preventDefault()}
                  style={{ position: "fixed", zIndex: 70, transformOrigin: above ? "bottom" : "top", ...placement, maxHeight: PANEL_MAX_HEIGHT }}
                  className="overflow-y-auto rounded-[14px] border border-charcoal/10 bg-white p-1.5 font-sans text-charcoal shadow-[0_18px_44px_-14px_rgba(20,20,20,0.4)]"
                >
                  <ul id={listId} role="listbox" aria-label={ariaLabel}>
                    {choices.map((choice, index) => {
                      const isSelected = index === selectedIndex;
                      return (
                        <li
                          key={choice.value}
                          id={optionId(index)}
                          role="option"
                          aria-selected={isSelected}
                          aria-disabled={choice.disabled || undefined}
                          onMouseEnter={() => !choice.disabled && setActive(index)}
                          onClick={() => commit(index)}
                          className={`flex cursor-pointer items-center justify-between gap-3 rounded-[9px] px-3.5 py-2.5 text-[15px] leading-snug transition-colors ${
                            index === active ? "bg-tint" : ""
                          } ${isSelected ? "font-semibold text-charcoal" : "text-charcoal/80"} ${choice.disabled ? "cursor-not-allowed opacity-40" : ""}`}
                        >
                          <span className="truncate">{choice.label}</span>
                          {isSelected ? <Icon name="check" className="size-4 shrink-0 text-scarlet" strokeWidth={2.2} /> : null}
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </div>
  );
});
