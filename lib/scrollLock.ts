import type Lenis from "lenis";

/** Nested-safe page scroll lock (Lenis + body overflow). */
let locks = 0;
let activeLenis: Lenis | null | undefined;

export function acquireScrollLock(lenis?: Lenis | null) {
  if (lenis) activeLenis = lenis;
  locks += 1;
  if (locks === 1) {
    activeLenis?.stop();
    document.body.classList.add("is-locked");
  }
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      activeLenis?.start();
      document.body.classList.remove("is-locked");
      activeLenis = undefined;
    }
  };
}
