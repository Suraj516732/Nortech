"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "@/components/ui/Icon";
import { BackToTop } from "@/components/layout/BackToTop";
import { quoteHref, site } from "@/data/site";

/** Floating WhatsApp button (all screens) and sticky "Get a Quote" bar (mobile). */
export function QuickActions() {
  const pathname = usePathname();
  const onContact = pathname === "/contact";

  return (
    <>
      <div
        className={`fixed right-4 z-40 flex transform-gpu flex-col items-center gap-3 md:right-6 md:bottom-6 ${
          onContact ? "bottom-6" : "bottom-24"
        }`}
      >
        <BackToTop />
        <a
          href={site.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with NORTECH on WhatsApp"
          className="on-dark grid size-14 place-items-center rounded-full bg-charcoal text-white shadow-[0_12px_32px_-8px_rgb(20_20_20/0.55)] ring-1 ring-white/15 transition-transform duration-300 ease-precise hover:-translate-y-1"
        >
          <Icon name="whatsapp" className="size-7 text-[#25D366]" strokeWidth={1.5} />
        </a>
      </div>

      {!onContact ? (
        <div className="on-dark fixed inset-x-0 bottom-0 z-40 transform-gpu border-t border-white/10 bg-charcoal md:hidden">
          <div className="grid grid-cols-[auto_1fr] gap-3 px-4 py-3">
            <a
              href={site.contact.phoneHref}
              aria-label={`Call ${site.contact.phone}`}
              className="grid size-12 place-items-center rounded-control border border-white/25 text-white"
            >
              <Icon name="phone" className="size-5" />
            </a>
            <Link
              href={quoteHref}
              className="inline-flex h-12 items-center justify-center gap-3 rounded-control bg-scarlet font-semibold text-white"
            >
              Get a Quote
              <Icon name="arrow-right" className="size-[18px]" strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      ) : null}
    </>
  );
}
