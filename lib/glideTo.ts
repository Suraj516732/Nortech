import type Lenis from "lenis";

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> };
};

/**
 * Scrolls the page to `top` (document Y in px) without the lag of dragging the whole page past the screen.
 *
 * - Short trip (up to ~1.6 screens): one eased Lenis glide.
 * - Long trip (e.g. top of the home page to the quote band): the screens in between are never painted. The page
 *   dissolves to a spot about one screen short of the target (View Transitions API, a quick crossfade with no
 *   scrolling work), then glides the last stretch into place. Browsers without the API jump, then glide.
 * - Reduced motion: an instant jump.
 */
export function glideTo(lenis: Lenis | undefined, top: number) {
  const target = Math.max(0, Math.round(top));
  const from = window.scrollY;
  const distance = Math.abs(target - from);
  const vh = window.innerHeight;

  const jump = (to: number) => {
    if (lenis) lenis.scrollTo(to, { immediate: true, force: true });
    else window.scrollTo({ top: to, behavior: "auto" });
  };
  const glide = (to: number) => {
    const duration = Math.min(1.5, Math.max(0.7, Math.abs(to - window.scrollY) / 1400));
    if (lenis) lenis.scrollTo(to, { duration, easing: easeInOutCubic, force: true });
    else window.scrollTo({ top: to, behavior: "smooth" });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    jump(target);
    return;
  }
  if (distance <= vh * 1.6) {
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
