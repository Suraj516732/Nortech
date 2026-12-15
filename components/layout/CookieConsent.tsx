"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";

const STORAGE_KEY = "nortech-cookie-consent";

export type CookieChoice = "accepted" | "essential";

function readChoice(): CookieChoice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "essential") return value;
  } catch {
    /* private mode / blocked storage */
  }
  return null;
}

function writeChoice(choice: CookieChoice) {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent("nortech:cookie-consent", { detail: choice }));
}

/** Bottom cookie banner — sits above the mobile sticky quote bar. */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readChoice() === null);
  }, []);

  const choose = (choice: CookieChoice) => {
    writeChoice(choice);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      aria-live="polite"
      data-scroll-lock-compensate=""
      className="fixed inset-x-0 bottom-0 z-[90] p-3 pb-[max(0.75rem,env(safe-area-inset-bottom,0px))] md:p-6 md:pb-[max(1.5rem,env(safe-area-inset-bottom,0px))]"
    >
      <div className="on-dark mx-auto flex max-w-[920px] flex-col gap-4 rounded-[16px] border border-white/10 bg-charcoal p-4 text-white shadow-[0_28px_80px_-36px_rgb(20_20_20/0.85)] sm:gap-5 sm:rounded-[18px] sm:p-5 md:flex-row md:items-end md:justify-between md:gap-8 md:p-6">
        <div className="min-w-0 max-w-[56ch]">
          <p className="font-display text-[17px] font-bold tracking-[-0.01em] sm:text-[18px]">Cookies on this site</p>
          <p className="mt-1.5 text-[13px] leading-relaxed text-white/75 sm:mt-2 sm:text-[14px]">
            We use essential storage so the site and forms work, and to remember this choice. We do not use advertising
            cookies. See our{" "}
            <Link href="/privacy" className="font-semibold text-white underline underline-offset-4 hover:text-white">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
          <button
            type="button"
            onClick={() => choose("essential")}
            className={buttonClasses("outlineLight", "md", "h-11! w-full px-5 sm:w-auto")}
          >
            Essential only
          </button>
          <button type="button" onClick={() => choose("accepted")} className={buttonClasses("white", "md", "h-11! w-full px-5 sm:w-auto")}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
