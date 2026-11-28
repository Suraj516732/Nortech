"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { Icon } from "@/components/ui/Icon";

/**
 * Icon-only "back to top" button, rendered inside QuickActions above the WhatsApp button.
 * Hidden until the visitor has scrolled past the first screen (the hero), so it never covers the hero.
 */
export function BackToTop() {
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.9);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`on-dark grid size-14 place-items-center rounded-full bg-charcoal text-white shadow-[0_12px_32px_-8px_rgb(20_20_20/0.55)] ring-1 ring-white/15 transition-[opacity,transform] duration-300 ease-precise hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-white ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <Icon name="arrow-right" className="size-6 -rotate-90" strokeWidth={1.8} />
    </button>
  );
}
