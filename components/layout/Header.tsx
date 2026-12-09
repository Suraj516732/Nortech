"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLenis } from "lenis/react";
import { glideTo } from "@/lib/glideTo";
import { useCallback, useEffect, useId, useRef, useState } from "react";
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
  const lenis = useLenis();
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

  // Close menus on navigation (state adjusted during render, not in an effect).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setMegaOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SOLID_AFTER);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = useCallback((returnFocus: boolean) => {
    setMenuOpen(false);
    if (returnFocus) menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, trap focus, close on Escape or when resized to desktop.
  useEffect(() => {
    if (!menuOpen) return;
    lenis?.stop();
    document.body.classList.add("is-locked");
    menuRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();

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
    const mq = window.matchMedia("(min-width: 80rem)");
    const onChange = () => mq.matches && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      lenis?.start();
      document.body.classList.remove("is-locked");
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

  /** On the home page the logo link is a same-route navigation, which does not scroll; glide back to the hero instead. */
  const onLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    glideTo(lenis, 0);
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

  /** 15-16px SemiBold, 2px scarlet underline that grows from the left. White 90% over the hero, charcoal on white. */
  const navLink =
    "relative whitespace-nowrap py-3 text-[15px] font-semibold transition-colors duration-300 xl:text-base after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-left after:bg-scarlet after:transition-transform after:duration-300 hover:after:scale-x-100";
  const navTone = (active: boolean) =>
    solid ? (active ? "text-scarlet hover:text-scarlet" : "text-charcoal hover:text-scarlet") : "text-white/90 hover:text-white";

  const chrome = (
    <header
      className={`${solid ? "on-light" : "on-dark"} z-50 transition-[background-color,box-shadow] duration-300 ${
        "relative"
      } ${
        menuOpen
          ? "bg-white shadow-[0_1px_0_rgb(20_20_20/0.08)]"
          : solid && scrolled
            ? "bg-white shadow-[0_1px_0_rgb(20_20_20/0.08),0_12px_28px_-20px_rgb(20_20_20/0.3)]"
            : solid
              ? "bg-white"
              : "bg-transparent"
      }`}
      style={{ viewTransitionName: "site-header" }}
      ref={headerRef}
    >
      <div className="container-x flex items-center justify-between">
        <Link href="/" aria-label="NORTECH Ferro Alloys, home" className="py-5 pr-5 xl:pr-6" onClick={onLogoClick}>
          <span className="flex xl:hidden">
            <HeaderLogo height={40} overHero={!solid} withDark />
          </span>
          <span className="hidden xl:flex">
            <HeaderLogo height={44} overHero={!solid} withDark />
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {mainNav.map((item) =>
              item.mega ? (
                <li key={item.href} onMouseEnter={openMegaSoon} onMouseLeave={closeMegaSoon}>
                  <button
                    ref={megaButtonRef}
                    type="button"
                    aria-expanded={megaOpen}
                    aria-controls={megaId}
                    onClick={toggleMega}
                    className={`${navLink} inline-flex items-center gap-1.5 ${
                      megaOpen || isActive(pathname, item.href) ? "after:scale-x-100" : "after:scale-x-0"
                    } ${navTone(isActive(pathname, item.href))}`}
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
                    className={`${navLink} ${isActive(pathname, item.href) ? "after:scale-x-100" : "after:scale-x-0"} ${navTone(
                      isActive(pathname, item.href),
                    )}`}
                  >
                    {item.label}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href={quoteHref} className="h-11! px-6" onClick={onQuoteClick}>
              Get a Quote
            </ButtonLink>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => {
              setMenuTop(Math.round(headerRef.current?.getBoundingClientRect().bottom ?? 88));
              setMenuOpen((value) => !value);
            }}
            className={`grid size-12 place-items-center rounded-control border transition-colors duration-300 xl:hidden ${
              solid ? "border-charcoal/15 text-charcoal" : "border-white/30 text-white"
            }`}
          >
            <Icon name={menuOpen ? "close" : "menu"} className="size-6" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        inert={!menuOpen}
        // The fixed header wrapper has transform-gpu, which makes it the containing block: `bottom-0` would stop at the header, so the height is explicit.
        style={{ top: menuTop, height: `calc(100dvh - ${menuTop}px)` }}
        className={`fixed inset-x-0 overflow-y-auto border-t border-charcoal/10 bg-white transition-[opacity,transform] duration-300 ease-precise xl:hidden ${
          menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
        data-lenis-prevent=""
      >
        <nav aria-label="Mobile" className="container-x flex min-h-full flex-col pt-6 pb-28">
          <ul className="border-t border-charcoal/10">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-charcoal/10">
                <Link
                  href={item.href}
                  onClick={() => closeMenu(false)}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  className={`flex items-center justify-between py-4 font-display text-[26px] font-bold ${
                    isActive(pathname, item.href) ? "text-scarlet" : "text-charcoal"
                  }`}
                >
                  {item.label}
                  <Icon name="arrow-right" className="size-5 text-scarlet" />
                </Link>
                {item.mega ? (
                  <ul className="-mt-1 grid gap-1 pb-4">
                    {products.map((product) => (
                      <li key={product.key}>
                        <Link
                          href={productHref(product)}
                          onClick={() => closeMenu(false)}
                          className="flex items-center gap-3 py-1.5 text-charcoal/80"
                        >
                          <span className="h-0.5 w-4 bg-scarlet" aria-hidden="true" />
                          {product.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3">
            <ButtonLink
              href={quoteHref}
              size="lg"
              onClick={(event) => {
                closeMenu(false);
                onQuoteClick(event);
              }}
            >
              Get a Quote
            </ButtonLink>
            <a href={site.contact.phoneHref} className="inline-flex items-center gap-3 py-2 font-semibold">
              <Icon name="phone" className="size-5 text-scarlet" />
              {site.contact.phone}
            </a>
            <a href={site.contact.emailHref} className="inline-flex items-center gap-3 py-2 font-semibold">
              <Icon name="mail" className="size-5 text-scarlet" />
              {site.contact.email}
            </a>
          </div>
        </nav>
      </div>
    </header>
  );

  // Every page opens with a dark hero, so the top bar + header float over it (out of flow, so nothing shifts when they change state).
  return (
    <div className="fixed inset-x-0 top-0 z-50 transform-gpu">
      <div
        aria-hidden={collapsed}
        inert={collapsed}
        className={`overflow-hidden transition-[height] duration-[250ms] ease-precise ${collapsed ? "h-0" : "md:h-9"}`}
      >
        <TopBar overlay />
      </div>
      {chrome}
    </div>
  );
}

/** Both logo variants stay mounted and cross-fade, so the state change never swaps an image mid-scroll. */
function HeaderLogo({ height, overHero, withDark }: { height: number; overHero: boolean; withDark: boolean }) {
  return (
    <span className="relative inline-flex">
      <span className={`inline-flex transition-opacity duration-300 ${overHero ? "opacity-0" : "opacity-100"}`}>
        <Logo height={height} priority={!withDark} />
      </span>
      {withDark ? (
        <span aria-hidden="true" className={`absolute inset-0 inline-flex transition-opacity duration-300 ${overHero ? "opacity-100" : "opacity-0"}`}>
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
            className="group/mega flex items-center gap-4 rounded-tile bg-white/[0.05] p-4 text-white transition-colors duration-300 hover:bg-white/[0.12] focus-visible:bg-white/[0.12] focus-visible:outline-white"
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
