"use client";

import React, { useEffect, useState } from "react";
import { CHAPTERS } from "@/data/publication";

interface IndexNavProps {
  activeChapterId: string;
  scrollProgress: number;
}

export function IndexNav({ activeChapterId, scrollProgress }: IndexNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleJump = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ block: "start" });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#D8D8D8] bg-[#FFFFFF]/95 backdrop-blur-sm">
      {/* 2px Publication Reading Progress Bar */}
      <div aria-hidden="true" className="h-[2px] w-full bg-[#D8D8D8]/40">
        <div
          className="h-full bg-[#0A0A0A] transition-[width] duration-150 ease-out"
          style={{ width: `${Math.round(scrollProgress * 100)}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 px-5 py-3 sm:px-10">
        {/* Publication Identifier & Live Chapter Indicator */}
        <div className="flex items-baseline gap-3 sm:gap-4">
          <a
            href="#cover"
            className="inline-flex min-h-9 items-center font-mono text-xs font-medium tracking-[0.24em] text-[#0A0A0A]"
          >
            INDEX
          </a>
          <span className="text-[#D8D8D8]" aria-hidden="true">
            /
          </span>
          <span
            className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#303030]"
            aria-live="polite"
          >
            {activeChapter.number} — {activeChapter.title}
          </span>
        </div>

        {/* Desktop Minimal Index Links */}
        <nav aria-label="Publication chapters" className="hidden lg:block">
          <ul className="flex items-center gap-5">
            {CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <li key={chapter.id}>
                  <a
                    href={`#${chapter.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`group relative inline-flex min-h-9 items-center gap-1.5 py-1 font-mono text-[11px] tracking-[0.12em] transition-colors duration-200 ${
                      isActive
                        ? "font-medium text-[#0A0A0A]"
                        : "text-[#A0A0A0] hover:text-[#0A0A0A]"
                    }`}
                  >
                    <span>{chapter.number}</span>
                    <span className="uppercase">{chapter.title}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-[#0A0A0A] transition-transform duration-200 origin-left ${
                        isActive
                          ? "scale-x-100"
                          : "scale-x-0 group-hover:scale-x-50"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Chapter Drawer Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-index-menu"
          className="inline-flex min-h-10 items-center border border-[#0A0A0A] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0A0A0A] transition-colors hover:bg-[#0A0A0A] hover:text-[#FFFFFF] lg:hidden"
        >
          {mobileOpen ? "Close" : "Index"}
        </button>
      </div>

      {/* Mobile Index Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-index-menu"
          aria-label="Mobile publication chapters"
          className="border-t border-[#D8D8D8] bg-[#FFFFFF] px-5 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
            {CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapterId;
              return (
                <li key={chapter.id}>
                  <button
                    type="button"
                    onClick={() => handleJump(chapter.id)}
                    className={`flex min-h-11 w-full items-center justify-between border-b border-[#D8D8D8]/60 px-2 py-2.5 text-left font-mono text-xs transition-colors ${
                      isActive
                        ? "bg-[#0A0A0A] font-medium text-[#FFFFFF]"
                        : "text-[#303030] hover:bg-[#F5F5F5]"
                    }`}
                  >
                    <span>
                      {chapter.number} — {chapter.title}
                    </span>
                    {isActive && (
                      <span className="text-[10px] uppercase tracking-widest">
                        Active
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
