"use client";

import { AnimatePresence, m } from "framer-motion";
import { useEffect, useState } from "react";
import { useActiveSection, useIsMac, useScrolled } from "@/lib/hooks";
import { sections } from "@/lib/site";
import { cn } from "@/lib/utils";
import { usePalette } from "../command/palette-context";
import { CloseIcon, MenuIcon, SearchIcon } from "../ui/icons";
import { SunMark } from "../ui/sun-mark";
import { ThemeToggle } from "./theme-toggle";

const sectionIds = sections.map((s) => s.id);

const hireMeClass =
  "inline-flex h-9 items-center rounded-md bg-sun px-3.5 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90";

export function Navbar() {
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const isMac = useIsMac();
  const palette = usePalette();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    // The full-screen phone menu shouldn't let the page scroll underneath it
    const lockScroll = window.matchMedia("(max-width: 767.98px)").matches;
    if (lockScroll) document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      if (lockScroll) document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-200",
        // On phones the open menu covers the screen, so the header goes solid too
        // (and without backdrop-blur, which would trap the fixed menu inside it)
        menuOpen
          ? "border-border bg-bg md:bg-bg/80 md:backdrop-blur-md"
          : scrolled
            ? "border-border bg-bg/80 backdrop-blur-md"
            : "border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4 px-4 sm:px-8"
      >
        <a
          href="#top"
          className="text-fg inline-flex items-center gap-2 font-mono text-base font-semibold tracking-tight"
          aria-label="dielli.dev — back to top"
        >
          <SunMark className="text-sun" width={18} height={18} />
          <span>
            dielli<span className="text-subtle">.dev</span>
          </span>
        </a>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <ul className="mr-2 hidden items-center xl:flex">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  aria-current={active === s.id ? "location" : undefined}
                  className={cn(
                    "hover:text-fg rounded-md px-2.5 py-2 text-sm transition-colors",
                    active === s.id ? "text-accent" : "text-muted",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={palette.open}
            aria-label="Open command palette"
            aria-keyshortcuts={isMac ? "Meta+K" : "Control+K"}
            className="border-border text-muted hover:border-accent hover:text-accent inline-flex h-9 items-center gap-2 rounded-md border px-2.5 font-mono text-xs transition-colors"
          >
            <SearchIcon width={14} height={14} />
            <span className="hidden sm:inline">{isMac ? "⌘K" : "Ctrl K"}</span>
          </button>

          <ThemeToggle />

          <a href="#contact" className={cn(hireMeClass, "hidden sm:inline-flex")}>
            Hire me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="border-border text-muted hover:text-accent inline-flex size-9 items-center justify-center rounded-md border transition-colors xl:hidden"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <m.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-border bg-bg overflow-hidden border-t max-md:fixed max-md:inset-x-0 max-md:top-16 max-md:!h-[calc(100dvh-4rem)] max-md:overflow-y-auto xl:hidden"
          >
            <ul className="mx-auto max-w-[1100px] px-4 py-3 sm:px-8">
              {sections.map((s, i) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "hover:text-accent flex items-center gap-3 rounded-md px-2 py-3 text-sm transition-colors",
                      active === s.id ? "text-accent" : "text-fg",
                    )}
                  >
                    <span className="text-subtle font-mono text-xs">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {s.label}
                  </a>
                </li>
              ))}
              <li className="px-2 pt-2 pb-1 sm:hidden">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className={cn(hireMeClass, "w-full justify-center")}
                >
                  Hire me
                </a>
              </li>
            </ul>
          </m.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
