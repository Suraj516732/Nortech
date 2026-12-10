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

/** Bottom cookie banner — essential vs accept. Choice stored in localStorage. */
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
      className="fixed inset-x-0 bottom-0 z-[90] p-4 md:p-6"
    >
      <div className="on-dark mx-auto flex max-w-[920px] flex-col gap-5 rounded-[18px] border border-white/10 bg-charcoal p-5 text-white shadow-[0_28px_80px_-36px_rgb(20_20_20/0.85)] sm:p-6 md:flex-row md:items-end md:justify-between md:gap-8">
        <div className="min-w-0 max-w-[56ch]">
          <p className="font-display text-[18px] font-bold tracking-[-0.01em]">Cookies on this site</p>
          <p className="mt-2 text-[14px] leading-relaxed text-white/75">
            We use essential storage so the site and forms work, and to remember this choice. We do not use advertising
            cookies. See our{" "}
            <Link href="/privacy" className="font-semibold text-white underline underline-offset-4 hover:text-white">
              privacy policy
            </Link>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
          <button type="button" onClick={() => choose("essential")} className={buttonClasses("outlineLight", "md", "w-full sm:w-auto")}>
            Essential only
          </button>
          <button type="button" onClick={() => choose("accepted")} className={buttonClasses("white", "md", "w-full sm:w-auto")}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
