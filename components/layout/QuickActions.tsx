"use client";

import { Icon } from "@/components/ui/Icon";
import { BackToTop } from "@/components/layout/BackToTop";
import { site } from "@/data/site";

/** Floating WhatsApp (all screens) + back-to-top (desktop only). */
export function QuickActions() {
  return (
    <div
      data-scroll-lock-compensate="end"
      className="fixed right-2.5 bottom-[max(0.85rem,env(safe-area-inset-bottom,0px))] z-40 flex transform-gpu flex-col items-center gap-2 md:right-6 md:bottom-6 md:gap-3"
    >
      <BackToTop />
      <a
        href={site.contact.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NORTECH on WhatsApp"
        className="tap-press on-dark grid size-11 place-items-center rounded-full bg-charcoal text-white shadow-[0_10px_24px_-8px_rgb(20_20_20/0.5)] ring-1 ring-white/15 transition-transform duration-300 ease-precise touch-manipulation hover:-translate-y-1 md:size-14 md:shadow-[0_12px_32px_-8px_rgb(20_20_20/0.55)]"
      >
        <Icon name="whatsapp" className="size-5 text-[#25D366] md:size-7" strokeWidth={1.5} />
      </a>
    </div>
  );
}
