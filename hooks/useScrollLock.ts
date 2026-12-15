"use client";

import { useLenis } from "lenis/react";
import { useEffect } from "react";
import { acquireScrollLock } from "@/lib/scrollLock";

/** Lock page scroll (Lenis + body) while `locked` is true. */
export function useScrollLock(locked: boolean) {
  const lenis = useLenis();
  useEffect(() => {
    if (!locked) return;
    return acquireScrollLock(lenis);
  }, [locked, lenis]);
}
