"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";
import { useLenis } from "lenis/react";
import { glideTo } from "@/lib/glideTo";
import { acquireScrollLock } from "@/lib/scrollLock";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Logo } from "@/components/brand/Logo";
import { TopBar } from "@/components/layout/TopBar";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { mainNav, quoteHref, site } from "@/data/site";
import { productHref, products } from "@/data/products";

const FOCUSABLE = 'a[href], button:not([disabled])';

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Scroll distance after which the home-page header turns solid and the top bar collapses. */
const SOLID_AFTER = 40;

/**
 * Site header (80px). Logo is 40/44px tall (below the 60px guideline minimum; see docs/content-todo.md).
 * Every page: the top bar and header sit on top of the hero, transparent with the white logo. After 40px of scroll the
 * header turns solid white with the charcoal logo and the top bar collapses.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const megaButtonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const openedByHover = useRef(false);
  const megaId = useId();
  const headerRef = useRef<HTMLElement>(null);
  const [menuTop, setMenuTop] = useState(88);
  const reduceMotion = useReducedMotion();

  const syncScrolled = useCallback((y: number) => {
    const next = y > SOLID_AFTER;
    setScrolled((prev) => (prev === next ? prev : next));
  }, []);

  // Lenis drives scroll — keep the solid header in lockstep with smooth scrolling (no window.scrollY lag).
  const lenis = useLenis(
    useCallback(
      (instance: Lenis) => {
        syncScrolled(instance.scroll);
      },
      [syncScrolled],
    ),
  );

  // Close menus on navigation (state adjusted during render, not in an effect).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => syncScrolled(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [syncScrolled]);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, trap focus, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    const releaseScroll = acquireScrollLock(lenis);
    // Focus after the drawer starts sliding so the open doesn’t feel like a hard cut.
    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
    }, 180);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") return closeMenu(true);
      if (event.key !== "Tab") return;
      const items = [menuButtonRef.current, ...(menuRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])].filter(
        (el): el is HTMLElement => el !== null,
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.clearTimeout(focusTimer);
      releaseScroll();
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen, closeMenu, lenis]);

  // Mega menu: Escape returns focus to the trigger.
  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        megaButtonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const openMegaSoon = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      openedByHover.current = true;
      setMegaOpen(true);
    }, 90);
  };
  const closeMegaSoon = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => {
      openedByHover.current = false;
      setMegaOpen(false);
    }, 160);
  };
  /** A click right after the hover opened the menu must keep it open (toggling would close it again: a flicker). */
  const toggleMega = () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    if (megaOpen && openedByHover.current) {
      openedByHover.current = false;
      return;
    }
    setMegaOpen((value) => !value);
  };

  const solid = scrolled || menuOpen;
  const collapsed = scrolled;

  // Keep drawer top aligned to the header without measuring on the open click (that caused a hitch).
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const update = () => setMenuTop(Math.round(el.getBoundingClientRect().bottom));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [scrolled, menuOpen]);

  /** On the home page the logo link is a same-route navigation, which does not scroll; glide back to the hero instead. */
  const onLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    glideTo(lenis, 0, { continuous: true });
  };

  /** If this page has the scarlet quote band with the form, glide down to it; otherwise follow the link to the Contact page. */
  const onQuoteClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const band = document.getElementById("quote-band");
    if (!band) return;
    event.preventDefault();
    setMenuOpen(false);
    const top = band.getBoundingClientRect().top + window.scrollY - 80;
    // Deferred: Lenis resets any running scroll on clicks of links to another route (stopInertiaOnNavigate), which runs after this handler
    window.setTimeout(() => glideTo(lenis, top), 0);
  };

  /** Pill marks the current page, like a filled tab. White fill over the hero; charcoal fill on the solid header. */
  const navLink =
    "relative inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-semibold transition-[color,background-color] duration-300 xl:px-3.5 xl:text-[15px] 2xl:text-base";
  const navTone = (active: boolean) =>
    solid
      ? active
        ? "bg-charcoal text-white"
        : "text-charcoal hover:bg-charcoal/[0.08] hover:text-charcoal"
      : active
        ? "bg-white text-charcoal"
        : "text-white/90 hover:bg-white/12 hover:text-white";

  const chrome = (
    <header
      className={`${solid ? "on-light" : "on-dark"} relative z-50 transition-[background-color,box-shadow] duration-500 ease-out max-lg:duration-[420ms] max-lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:duration-300 lg:ease-precise ${
        menuOpen
          ? "bg-white shadow-[0_1px_0_rgb(20_20_20/0.08)]"
          : solid && scrolled
            ? "bg-white shadow-[0_1px_0_rgb(20_20_20/0.08),0_12px_28px_-20px_rgb(20_20_20/0.3)]"
            : solid
              ? "bg-white"
              : "bg-white/0"
      }`}
      style={{ viewTransitionName: "site-header" }}
      ref={headerRef}
    >
      <div className="container-x flex items-center justify-between gap-3 max-lg:px-5">
        <Link
          href="/"
          aria-label="NORTECH Ferro Alloys, home"
          className={`shrink-0 pr-2 py-3.5 sm:pr-5 xl:pr-6 lg:transition-[padding] lg:duration-300 lg:ease-precise ${scrolled ? "lg:py-3" : "lg:py-5"}`}
          onClick={onLogoClick}
        >
          {/* Mobile: fixed logo size — resizing mid-scroll caused the laggy header morph. */}
          <span className="flex lg:hidden">
            <HeaderLogo height={28} overHero={!solid} withDark />
          </span>
          <span className="hidden lg:flex">
            <HeaderLogo height={scrolled ? 38 : 44} overHero={!solid} withDark />
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-4 xl:gap-6 2xl:gap-8">
            {mainNav.map((item) =>
              item.mega ? (
                <li key={item.href} onMouseEnter={openMegaSoon} onMouseLeave={closeMegaSoon}>
                  <button
                    ref={megaButtonRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={toggleMega}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`${navLink} gap-1.5 ${navTone(isActive(pathname, item.href))}`}
                  >
                    {item.label}
                    <Icon
                      name="chevron-down"
                      className={`size-4 transition-transform duration-300 ${megaOpen ? "rotate-180" : ""}`}
                      strokeWidth={2}
                    />
                  </button>
                  <MegaMenu id={megaId} open={megaOpen} onNavigate={() => setMegaOpen(false)} />
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={`${navLink} ${navTone(isActive(pathname, item.href))}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {/* Desktop only — many phones are ≥420px CSS wide, so a 420px show-rule looked like "mobile" on device. */}
          <span className="hidden lg:block">
            <ButtonLink
              href={quoteHref}
              className={`px-4 text-[14px] sm:px-6 sm:text-[15px] h-11! lg:transition-[height] lg:duration-300 lg:ease-precise ${
                scrolled ? "lg:h-10!" : "lg:h-11!"
              }`}
              onClick={onQuoteClick}
            >
              Get a Quote
            </ButtonLink>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((value) => !value)}
            className={`grid size-11 place-items-center rounded-control border transition-colors duration-500 ease-out max-lg:duration-[420ms] lg:duration-300 lg:ease-precise lg:hidden ${
              solid ? "border-charcoal/15 text-charcoal" : "border-white/30 text-white"
            }`}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-5" strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </header>
  );

  // Soft iOS-style slide — avoid toggling `visibility` mid-transition (that made open/close feel instant).
  const drawerTransition = reduceMotion
    ? "duration-0"
    : "duration-[560ms] ease-[cubic-bezier(0.32,0.72,0,1)]";

  // Every page opens with a dark hero, so the top bar + header float over it (out of flow, so nothing shifts when they change state).
  // Mobile drawer sits outside `transform-gpu` so `position: fixed` + slide stay viewport-true and don't hitch.
  return (
    <>
      <div data-scroll-lock-compensate="" className="fixed inset-x-0 top-0 z-50 transform-gpu">
        <div
          aria-hidden={collapsed}
          inert={collapsed}
          className={`overflow-hidden transition-[height] duration-[250ms] ease-precise ${collapsed ? "h-0" : "md:h-9"}`}
        >
          <TopBar overlay />
        </div>
        {chrome}
      </div>

      <div
        role="presentation"
        aria-hidden="true"
        onClick={() => closeMenu(false)}
        className={`fixed inset-x-0 z-[48] bg-charcoal/45 lg:hidden ${drawerTransition} transition-opacity ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{ top: menuTop, height: `calc(100dvh - ${menuTop}px)` }}
      />

      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        style={{ top: menuTop, height: `calc(100dvh - ${menuTop}px)` }}
        className={`fixed inset-y-0 right-0 z-[49] w-full max-w-full overflow-y-auto border-t border-charcoal/10 bg-white will-change-transform lg:hidden ${drawerTransition} transition-[transform,box-shadow] ${
          menuOpen
            ? "translate-x-0 shadow-[-24px_0_48px_-28px_rgb(20_20_20/0.35)]"
            : "pointer-events-none translate-x-full shadow-none"
        }`}
        data-lenis-prevent=""
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-3 pb-8">
          <ul className="border-t border-charcoal/10">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-charcoal/[0.08]">
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between rounded-full px-3 py-2.5 font-sans text-[15px] font-semibold tracking-[0.01em] ${
                    isActive(pathname, item.href) ? "bg-charcoal text-white" : "text-black"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow-right" className="size-3.5 text-scarlet/80" strokeWidth={1.7} />
                </Link>
                {item.mega ? (
                  <ul className="grid gap-0 pb-2 pl-1">
                    {products.map((product) => (
                      <li key={product.key}>
                        <Link
                          href={productHref(product)}
                          onClick={() => closeMenu(false)}
                          aria-current={pathname === productHref(product) ? "page" : undefined}
                          className={`flex items-center gap-2.5 rounded-full py-1.5 pr-3 text-[13px] font-normal ${
                            pathname === productHref(product) ? "bg-charcoal/[0.08] font-semibold text-charcoal" : "text-charcoal/85"
                          }`}
                        >
                          <span className="h-px w-3 bg-scarlet/70" aria-hidden="true" />
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-5 grid gap-2.5">
            <ButtonLink
              href={quoteHref}
              className="h-11! w-full"
              onClick={(event) => {
                closeMenu(false);
                onQuoteClick(event);
              }}
            >
              Get a Quote
            </ButtonLink>
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-2.5 py-1.5 text-[14px] font-medium text-charcoal">
              <Icon name="phone" className="size-4 text-scarlet" />
              {site.contact.phone}
            </a>
            <a href={site.contact.emailHref} className="inline-flex items-center gap-2.5 py-1.5 text-[14px] font-medium text-charcoal">
              <Icon name="mail" className="size-4 text-scarlet" />
              {site.contact.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}

/** Both logo variants stay mounted and cross-fade, so the state change never swaps an image mid-scroll. */
function HeaderLogo({ height, overHero, withDark }: { height: number; overHero: boolean; withDark: boolean }) {
  const fade =
    "inline-flex transition-opacity duration-500 ease-out max-lg:duration-[420ms] max-lg:ease-[cubic-bezier(0.22,1,0.36,1)] lg:duration-300";
  return (
    <span className="relative inline-flex shrink-0">
      {/* Charcoal lockup — solid / scrolled header */}
      <span className={`${fade} ${overHero ? "pointer-events-none opacity-0" : "opacity-100"}`}>
        <Logo height={height} priority />
      </span>
      {withDark ? (
        /* White + scarlet — transparent header over the dark hero */
        <span
          aria-hidden="true"
          className={`absolute inset-0 ${fade} ${overHero ? "opacity-100" : "pointer-events-none opacity-0"}`}
        >
          <Logo tone="onDarkAccent" height={height} alt="" priority />
        </span>
      ) : null}
    </span>
  );
}

/**
 * Products dropdown: a floating charcoal card under the header (not a full-width white bar), so hovering Products
 * never flashes the header white over the hero. A transparent top padding bridges the gap so the hover never drops.
 */
function MegaMenu({ id, open, onNavigate }: { id: string; open: boolean; onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <div
      id={id}
      inert={!open}
      className={`absolute top-full left-1/2 w-[min(920px,calc(100%-3rem))] -translate-x-1/2 pt-3 transition-[opacity,transform] duration-300 ease-precise ${
        open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div className="grid grid-cols-3 gap-2 rounded-card bg-charcoal p-2.5 shadow-[0_28px_60px_-20px_rgb(20_20_20/0.55)] ring-1 ring-white/10">
        {products.map((product) => (
          <Link
            key={product.key}
            href={productHref(product)}
            onClick={onNavigate}
            aria-current={pathname === productHref(product) ? "page" : undefined}
            className={`group/mega flex items-center gap-4 rounded-tile p-4 text-white transition-colors duration-300 hover:bg-white/[0.12] focus-visible:bg-white/[0.12] focus-visible:outline-white ${
              pathname === productHref(product) ? "bg-white/[0.16] ring-1 ring-white/25" : "bg-white/[0.05]"
            }`}
          >
            <span className="grid h-20 w-16 shrink-0 place-items-center">
              <Image
                src={product.image.bag}
                alt=""
                width={120}
                height={174}
                className="h-20 w-auto drop-shadow-[0_10px_14px_rgb(0_0_0/0.5)] transition-transform duration-500 ease-precise group-hover/mega:scale-[1.08]"
              />
            </span>
            <span className="flex min-w-0 flex-1 items-center justify-between gap-2">
              <span className="font-display text-[17px] leading-snug font-medium">{product.name}</span>
              <Icon
                name="arrow-right"
                className="size-5 shrink-0 text-white/60 transition-[transform,color] duration-300 group-hover/mega:translate-x-1 group-hover/mega:text-white"
              />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
