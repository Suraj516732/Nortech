"use client";

import { useEffect, useRef } from "react";
import { BlogCard } from "@/components/sections/BlogCard";
import type { BlogPost } from "@/data/blog";

type BlogMobileStripProps = {
  posts: BlogPost[];
};

/**
 * Mobile insights strip: CSS-like drift on its own (mouse cannot yank it).
 * Finger swipe temporarily takes over; after release, autoplay resumes.
 * The loop only runs on small screens while the strip is on screen, and it
 * measures width on resize instead of every animation frame.
 */
export function BlogMobileStrip({ posts }: BlogMobileStripProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const draggingRef = useRef(false);
  const startXRef = useRef(0);
  const startOffsetRef = useRef(0);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const mobile = window.matchMedia("(max-width: 767px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = performance.now();
    let loopWidth = 0;
    let inView = false;
    const SPEED = 32; // px/sec — steady, slow

    const measure = () => {
      loopWidth = track.scrollWidth / 2;
    };

    const apply = () => {
      if (loopWidth > 1) {
        offsetRef.current = ((offsetRef.current % loopWidth) + loopWidth) % loopWidth;
      }
      track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
    };

    const stop = () => {
      if (!raf) return;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!inView || !mobile.matches) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!draggingRef.current && !reduceMotion.matches) {
        offsetRef.current += SPEED * dt;
        apply();
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (raf || !inView || !mobile.matches) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    measure();
    apply();

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) start();
        else stop();
      },
      { rootMargin: "80px" },
    );
    observer.observe(root);

    const resize = new ResizeObserver(() => {
      measure();
      apply();
    });
    resize.observe(track);

    const onMedia = () => {
      if (mobile.matches && inView) start();
      else stop();
    };
    mobile.addEventListener("change", onMedia);

    const onTouchStart = (event: TouchEvent) => {
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      draggingRef.current = true;
      startXRef.current = event.touches[0]?.clientX ?? 0;
      startOffsetRef.current = offsetRef.current;
    };
    const onTouchMove = (event: TouchEvent) => {
      if (!draggingRef.current) return;
      const x = event.touches[0]?.clientX ?? 0;
      offsetRef.current = startOffsetRef.current - (x - startXRef.current);
      apply();
    };
    const onTouchEnd = () => {
      draggingRef.current = false;
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      resumeTimer.current = setTimeout(() => {
        last = performance.now();
      }, 900);
    };

    // Touch only — mouse move must never drive the strip.
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: true });
    root.addEventListener("touchend", onTouchEnd);
    root.addEventListener("touchcancel", onTouchEnd);

    return () => {
      stop();
      observer.disconnect();
      resize.disconnect();
      mobile.removeEventListener("change", onMedia);
      if (resumeTimer.current) clearTimeout(resumeTimer.current);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      root.removeEventListener("touchend", onTouchEnd);
      root.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [posts]);

  const row = (copy: number) =>
    posts.map((post) => (
      <li key={`${copy}-${post.slug}`} className="w-[220px] shrink-0" aria-hidden={copy > 0 ? true : undefined}>
        <BlogCard post={post} compact />
      </li>
    ));

  return (
    <div
      ref={rootRef}
      className="relative mt-10 overflow-hidden md:hidden [mask-image:linear-gradient(90deg,transparent,#000_24px,#000_calc(100%-24px),transparent)]"
      role="region"
      aria-label="Latest articles"
      data-lenis-prevent=""
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <ul className="flex shrink-0 gap-3.5 pr-3.5">{row(0)}</ul>
        <ul className="flex shrink-0 gap-3.5 pr-3.5" aria-hidden="true">
          {row(1)}
        </ul>
      </div>
    </div>
  );
}
