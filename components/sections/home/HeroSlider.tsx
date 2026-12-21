"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { BrandPattern } from "@/components/brand/BrandPattern";
import { useBrandIntro } from "@/components/layout/BrandIntroContext";
import { ButtonLink } from "@/components/ui/Button";
import { heroSlides } from "@/data/hero";
import { HeroArrows, HeroPause, SLIDE_MS } from "./HeroControls";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Reads prefers-reduced-motion without causing a hydration mismatch (the server snapshot is always "no"). */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(prefers-reduced-motion: reduce)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Desktop-only video — mobile keeps the poster still to avoid a 2MB download on cellular. */
function useAllowHeroVideo() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia("(min-width: 768px)");
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(min-width: 768px)").matches,
    () => false,
  );
}

/** Masked word reveal: each word rises out of its own clip box, 70ms apart. */
function RevealWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className="inline-block overflow-hidden pb-[0.14em] align-top">
        <motion.span
          className="inline-block"
          initial={{ y: "105%" }}
          animate={{ y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.08 + i * 0.07 }}
        >
          {word}
        </motion.span>
      </span>{" "}
    </span>
  ));
}

export function HeroSlider() {
  const slides = heroSlides;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [heroVisible, setHeroVisible] = useState(true);
  const reduce = usePrefersReducedMotion();
  const allowVideo = useAllowHeroVideo();
  const { active: introActive, revealHero } = useBrandIntro();
  const sectionRef = useRef<HTMLElement>(null);
  const touchX = useRef<number | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [mountedSlides, setMountedSlides] = useState(() => new Set([0]));

  const animated = !reduce;
  const running = animated && !userPaused && !hovered && !tabHidden && revealHero && !introActive;
  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count]);
  const slide = slides[index];

  // Mount slide media only when visited — first paint only loads slide 0.
  useEffect(() => {
    setMountedSlides((prev) => {
      if (prev.has(index)) return prev;
      const next = new Set(prev);
      next.add(index);
      return next;
    });
  }, [index]);

  // Autoplay: advance after SLIDE_MS. Restarts on every slide change and whenever it resumes from a pause.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % count), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [running, index, count]);

  // Autoplay stops while the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Pause the hero loop once it has scrolled off screen, so decoding does not compete with page scroll.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Keep background videos in sync with the active slide and pause control (desktop only).
  // mountedSlides is a dependency because a visited slide's <video> mounts one render later.
  useEffect(() => {
    if (!allowVideo) return;
    const cleanups: Array<() => void> = [];
    slides.forEach((item, i) => {
      const video = videoRefs.current[item.key];
      if (!video) return;
      const shouldPlay = animated && !userPaused && !tabHidden && heroVisible && i === index;
      if (shouldPlay) {
        // Browsers may reject play() until enough data is buffered.
        const tryPlay = () => {
          video.muted = true;
          video.play().catch(() => {});
        };
        if (video.readyState >= 2) tryPlay();
        else {
          video.addEventListener("loadeddata", tryPlay);
          video.addEventListener("canplay", tryPlay);
          cleanups.push(() => {
            video.removeEventListener("loadeddata", tryPlay);
            video.removeEventListener("canplay", tryPlay);
          });
        }
      } else {
        video.pause();
      }
    });
    return () => cleanups.forEach((fn) => fn());
  }, [allowVideo, animated, userPaused, tabHidden, heroVisible, index, slides, mountedSlides]);

  return (
    <motion.section
      ref={sectionRef}
      aria-roledescription="carousel"
      aria-label="NORTECH highlights"
      className="home-hero on-dark relative isolate flex flex-col overflow-x-clip overflow-y-hidden bg-charcoal text-white"
      initial={false}
      animate={
        reduce || revealHero
          ? { opacity: 1, scale: 1 }
          : { opacity: 0.001, scale: 1.04 }
      }
      transition={{ duration: 0.95, ease: EASE }}
      style={{ transformOrigin: "center center" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setHovered(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setHovered(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(index + 1);
        if (event.key === "ArrowLeft") go(index - 1);
      }}
      onTouchStart={(event) => {
        touchX.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchX.current === null) return;
        const delta = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(delta) > 50) go(index + (delta < 0 ? 1 : -1));
      }}
    >
      <h1 className="sr-only">
        NORTECH Ferro Alloys — ferro molybdenum manufacturer in Kanpur since 1990. Also FeSiMg and NORMESH inoculants.
      </h1>

      {/* Media: crossfade 800ms. Only visited slides mount — first paint is slide 0 only. */}
      <div className="absolute inset-0 -z-30" aria-hidden="true">
        {slides.map((item, i) => {
          const active = i === index;
          if (!mountedSlides.has(i)) return null;
          const showVideo = Boolean(item.video) && animated && allowVideo && active;
          return (
            <div key={item.key} className={`absolute inset-0 transition-opacity duration-[800ms] ease-precise ${active ? "opacity-100" : "opacity-0"}`}>
              <motion.div
                className="absolute inset-0"
                initial={reduce || item.video ? false : { scale: 1.08 }}
                animate={{ scale: reduce || item.video || active ? 1 : 1.08 }}
                transition={active && !item.video ? { duration: 8, ease: "easeOut" } : { duration: 0, delay: 0.9 }}
              >
                {item.mobileImage ? (
                  <>
                    {/* Art-directed stills: lazy loading keeps the hidden crop from downloading. */}
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      fetchPriority={i === 0 ? "high" : undefined}
                      placeholder="blur"
                      sizes="100vw"
                      className="object-cover max-md:hidden"
                      style={{ objectPosition: item.position }}
                    />
                    <Image
                      src={item.mobileImage}
                      alt=""
                      fill
                      fetchPriority={i === 0 ? "high" : undefined}
                      placeholder="blur"
                      sizes="100vw"
                      className="object-cover md:hidden"
                      style={{ objectPosition: item.mobilePosition ?? item.position }}
                    />
                  </>
                ) : (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    priority={i === 0}
                    loading={i === 0 ? "eager" : "lazy"}
                    placeholder="blur"
                    sizes="100vw"
                    className="object-cover"
                    style={{ objectPosition: item.position }}
                  />
                )}
                {item.video && allowVideo ? (
                  <video
                    ref={(node) => {
                      videoRefs.current[item.key] = node;
                    }}
                    className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${showVideo ? "opacity-100" : "opacity-0"}`}
                    style={{ objectPosition: item.position }}
                    poster={item.image.src}
                    muted
                    autoPlay={showVideo}
                    playsInline
                    loop
                    preload={active ? "auto" : "metadata"}
                    aria-hidden="true"
                  >
                    <source src={item.video} type="video/mp4" />
                  </video>
                ) : null}
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* Overlays: even centre scrim, bottom fade into the page, soft top fade for the header, stronger vertical scrim on mobile */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden md:block"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 48%, rgb(20 20 20 / 0.78) 0%, rgb(20 20 20 / 0.55) 60%, rgb(20 20 20 / 0.45) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 md:hidden"
        style={{ background: "linear-gradient(180deg, rgb(20 20 20 / 0.6) 0%, rgb(20 20 20 / 0.78) 40%, rgb(20 20 20 / 0.94) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 hidden md:block lg:hidden"
        style={{ background: "linear-gradient(180deg, rgb(20 20 20 / 0.4) 0%, rgb(20 20 20 / 0.58) 45%, rgb(20 20 20 / 0.9) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-20 h-1/4"
        style={{ background: "linear-gradient(to top, #141414 0%, rgb(20 20 20 / 0) 100%)" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-20 h-[220px]"
        style={{ background: "linear-gradient(to bottom, rgb(20 20 20 / 0.7) 0%, rgb(20 20 20 / 0) 100%)" }}
      />

      {/* Brand pattern: faint white texture on the left, fading out toward the photo */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 -z-10 w-1/2 [mask-image:linear-gradient(90deg,#000_20%,transparent_100%)]"
      >
        <BrandPattern tone="light" opacity={0.028} />
      </div>

      {/* Text */}
      <div className="container-x relative flex flex-1 items-end justify-center pt-[104px] pb-16 max-md:pb-20 md:items-center md:pt-[150px] md:pb-14">
        <div
          className="mx-auto w-full max-w-[960px] text-center max-md:mb-10"
          role="group"
          aria-roledescription="slide"
          aria-label={`${index + 1} of ${count}`}
          aria-live={running ? "off" : "polite"}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={slide.key}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <p className="eyebrow mx-auto mb-4 justify-center text-white/75 sm:mb-5">{slide.eyebrow}</p>
              <h2 className="text-[clamp(32px,8.4vw,40px)] leading-[1.08] font-bold tracking-[-0.02em] text-white md:text-[length:clamp(40px,5.2vw,72px)] md:leading-[var(--text-h2--line-height)] md:tracking-[var(--text-h2--letter-spacing)]">
                {revealHero || reduce ? <RevealWords text={slide.headline} /> : slide.headline}
              </h2>
              <motion.p
                className="mx-auto mt-3.5 max-w-[36ch] text-[13px] leading-[1.5] text-white/75 sm:mt-5 sm:max-w-[52ch] sm:text-[15px] sm:leading-[1.55] sm:text-white/80 md:mt-6 md:text-[clamp(17px,1.4vw,20px)] md:leading-[1.6]"
                initial={false}
                animate={revealHero || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                transition={{ duration: 0.6, ease: EASE, delay: revealHero ? 0.2 : 0 }}
              >
                {slide.support}
              </motion.p>
            </motion.div>
          </AnimatePresence>
          <motion.div
            className="mx-auto mt-5 flex w-full max-w-[280px] flex-col gap-2 sm:mt-8 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4 md:mt-10"
            initial={false}
            animate={revealHero || reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.55, ease: EASE, delay: revealHero ? 0.32 : 0 }}
          >
            <ButtonLink
              href={slide.quoteHref}
              className="h-10! w-full gap-1.5 px-4 text-[13px] sm:h-[52px]! sm:w-auto sm:gap-3 sm:px-7 sm:text-[15px] [&_svg]:size-4 sm:[&_svg]:size-[18px]"
            >
              Request a Quote
            </ButtonLink>
            <ButtonLink
              href="/products"
              variant="outlineLight"
              icon={null}
              className="h-10! w-full border-white/40 px-4 text-[13px] sm:h-[52px]! sm:w-auto sm:px-7 sm:text-[15px]"
            >
              Explore Products
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* Previous / next on the left and right edges (md and up) */}
      <HeroArrows onPrev={() => go(index - 1)} onNext={() => go(index + 1)} />

      {/* Bottom: just the pause control, centred */}
      <div className="container-x relative flex justify-center pb-4 md:pb-8">
        <HeroPause animated={animated} userPaused={userPaused} onToggle={() => setUserPaused((value) => !value)} />
      </div>
    </motion.section>
  );
}
