"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

import { NavbarCta } from "./NavbarCta";
import { NavbarLinks } from "./NavbarLinks";
import { NavbarLogo } from "./NavbarLogo";
import { NavbarMegaMenu, type MegaMenuKey } from "./NavbarMegaMenu";
import { NavbarMobileMenu } from "./NavbarMobileMenu";
import { NavbarTopBar } from "./NavbarTopBar";

// Slanted left edge of the blue band (matches the reference design)
const slant = "[clip-path:polygon(2.5rem_0,100%_0,100%_100%,0_100%)]";
const stripe = "[clip-path:polygon(2.5rem_0,3.1rem_0,0.6rem_100%,0_100%)]";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<MegaMenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearCloseTimer() {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function openMegaMenu(menu: MegaMenuKey) {
    clearCloseTimer();
    setActiveMegaMenu(menu);
  }

  function scheduleCloseMegaMenu() {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setActiveMegaMenu(null), 120);
  }

  function closeMegaMenu() {
    clearCloseTimer();
    setActiveMegaMenu(null);
  }

  useEffect(() => () => clearCloseTimer(), []);

  // Collapse the top info bar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape closes the mobile menu or mega menu
  useEffect(() => {
    if (!isMenuOpen && !activeMegaMenu) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (activeMegaMenu) setActiveMegaMenu(null);
        if (isMenuOpen) {
          setIsMenuOpen(false);
          menuButtonRef.current?.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen, activeMegaMenu]);

  return (
    <header className="sticky top-0 z-50 overflow-x-clip bg-background shadow-md shadow-black/5">
      {/* Top info bar — collapses smoothly on scroll (md and up) */}
      <div
        inert={scrolled || undefined}
        className={`hidden grid-rows-[1fr] transition-[grid-template-rows] duration-300 motion-reduce:transition-none md:grid ${scrolled ? "!grid-rows-[0fr]" : ""
          }`}
      >
        <div className="overflow-hidden">
          <NavbarTopBar />
        </div>
      </div>

      {/* Main bar: white logo block + blue band with a slanted edge */}
      <div className="mx-auto flex h-16 max-w-7xl items-stretch px-4 sm:px-6 md:px-8 lg:h-[4.5rem]">
        <NavbarLogo />

        <div className="relative flex flex-1 items-center justify-end gap-3 ps-10 sm:ps-14 lg:justify-between lg:gap-6 lg:ps-20">
          {/* Blue band — runs to the right edge of the screen */}
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 start-0 w-screen bg-primary ${slant}`}
          />
          {/* Light accent stripe along the slant */}
          <span
            aria-hidden="true"
            className={`absolute inset-y-0 start-0 w-16 bg-white/25 ${stripe}`}
          />

          <NavbarLinks
            className="relative z-10"
            activeMenu={activeMegaMenu}
            onOpenMenu={openMegaMenu}
            onScheduleClose={scheduleCloseMegaMenu}
            onCloseMenu={closeMegaMenu}
          />

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            <NavbarCta />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex size-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary lg:hidden"
            >
              {isMenuOpen ? (
                <X aria-hidden="true" className="size-5" />
              ) : (
                <Menu aria-hidden="true" className="size-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      <NavbarMegaMenu
        activeMenu={activeMegaMenu}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleCloseMegaMenu}
        onClose={closeMegaMenu}
      />

      <NavbarMobileMenu open={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </header>
  );
}
