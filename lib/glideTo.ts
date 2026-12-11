import type Lenis from "lenis";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

export type GlideOptions = {
  /**
   * Always one continuous eased scroll — no View Transition “dissolve”.
   * Use for back-to-top and other controls that should feel smooth on mobile.
   */
  continuous?: boolean;
};

/**
 * Scrolls the page to `top` (document Y in px).
 *
 * - Mobile / touch / `continuous`: one eased Lenis glide (no flash jump).
 * - Desktop long trip: dissolve to near-target via View Transitions, then glide the last stretch.
 * - Reduced motion: instant jump.
 */
export function glideTo(lenis: Lenis | undefined, top: number, options: GlideOptions = {}) {
  const target = Math.max(0, Math.round(top));
  const from = window.scrollY;
  const distance = Math.abs(target - from);
  const vh = window.innerHeight;

  const jump = (to: number) => {
    if (lenis) lenis.scrollTo(to, { immediate: true, force: true });
    else window.scrollTo({ top: to, behavior: "auto" });
  };

  const glide = (to: number) => {
    const travel = Math.abs(to - window.scrollY);
    // Mobile needs a touch longer ease so long trips don’t feel snappy or stalled.
    const isMobile = window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
    const duration = isMobile
      ? Math.min(1.85, Math.max(0.55, travel / 2000))
      : Math.min(1.5, Math.max(0.7, travel / 1400));
    if (lenis) lenis.scrollTo(to, { duration, easing: easeInOutCubic, force: true });
    else window.scrollTo({ top: to, behavior: "smooth" });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump(target);
    return;
  }

  const preferContinuous =
    options.continuous ||
    window.matchMedia("(max-width: 1023px)").matches ||
    window.matchMedia("(pointer: coarse)").matches;

  if (preferContinuous || distance <= vh * 1.6) {
    glide(target);
    return;
  }

  const direction = target > from ? 1 : -1;
  const approach = Math.max(0, target - direction * vh * 0.9);
  const doc = document as ViewTransitionDocument;
  if (doc.startViewTransition) {
    const root = document.documentElement;
    root.classList.add("is-gliding");
    const transition = doc.startViewTransition(() => jump(approach));
    transition.finished.finally(() => {
      root.classList.remove("is-gliding");
      glide(target);
    });
  } else {
    jump(approach);
    requestAnimationFrame(() => glide(target));
  }
}
