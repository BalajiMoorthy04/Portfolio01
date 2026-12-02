"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";

export interface NavSectionItem {
  id: string;
  label: string;
}

export const NAV_ITEMS: NavSectionItem[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

interface FloatingNavProps {
  activeId: string;
  scrollProgress: number;
  onOpenCommand: () => void;
}

export function FloatingNav({
  activeId,
  scrollProgress,
  onOpenCommand,
}: FloatingNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ block: "start" });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-40 px-4 sm:px-8">
      <div className="pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-black/10 bg-white/85 px-4 py-2.5 shadow-[0_12px_40px_-12px_rgba(20,24,32,0.12)] backdrop-blur-xl sm:px-6">
        <a
          href="#home"
          className="inline-flex min-h-9 items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#141820]"
        >
          <span
            aria-hidden="true"
            className="h-2.5 w-2.5 rounded-full bg-gradient-to-tr from-[#0F766E] to-[#C2410C]"
          />
          <span>BALAJI M</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={active ? "location" : undefined}
                    className={`relative inline-flex min-h-9 items-center rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors ${
                      active
                        ? "text-[#0F766E]"
                        : "text-[#525866] hover:text-[#141820]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#0F766E]/25 bg-[#0F766E]/8"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCommand}
            aria-label="Open quick navigation command bar"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-black/10 bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] text-[#525866] transition-colors hover:border-[#0F766E]/45 hover:text-[#141820]"
          >
            <Search className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
            <span className="hidden sm:inline">Jump</span>
            <kbd className="hidden rounded border border-black/10 bg-white px-1 text-[10px] text-[#525866] lg:inline">
              ⌘K
            </kbd>
          </button>

          <span className="hidden font-mono text-[10px] tracking-[0.2em] text-[#525866] sm:inline">
            {String(Math.round(scrollProgress * 100)).padStart(2, "0")}%
          </span>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="cinematic-mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-black/10 bg-[#F7F5F0] text-[#141820] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="cinematic-mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mx-auto mt-2 max-w-6xl rounded-3xl border border-black/10 bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const active = item.id === activeId;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      aria-current={active ? "location" : undefined}
                      onClick={() => jumpTo(item.id)}
                      className={`flex min-h-11 w-full items-center justify-between rounded-2xl px-4 py-2.5 text-left text-sm font-medium transition-all active:scale-[0.98] ${
                        active
                          ? "border border-[#0F766E]/35 bg-[#0F766E]/10 text-[#0F766E]"
                          : "text-[#525866] hover:bg-[#F7F5F0] hover:text-[#141820]"
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
