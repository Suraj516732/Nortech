import type Lenis from "lenis";

/** Nested-safe page scroll lock (Lenis + body overflow). */
let locks = 0;
let activeLenis: Lenis | null | undefined;

function setScrollbarCompensation() {
  const gutter = Math.max(0, window.innerWidth - document.documentElement.clientWidth);
  document.documentElement.style.setProperty("--scrollbar-compensation", `${gutter}px`);
}

function clearScrollbarCompensation() {
  document.documentElement.style.removeProperty("--scrollbar-compensation");
}

export function acquireScrollLock(lenis?: Lenis | null) {
  if (lenis) activeLenis = lenis;
  locks += 1;
  if (locks === 1) {
    // Reserve the scrollbar width before overflow:hidden so the page doesn’t jump sideways.
    setScrollbarCompensation();
    activeLenis?.stop();
    document.body.classList.add("is-locked");
  }
  return () => {
    locks = Math.max(0, locks - 1);
    if (locks === 0) {
      activeLenis?.start();
      document.body.classList.remove("is-locked");
      clearScrollbarCompensation();
      activeLenis = undefined;
    }
  };
}
