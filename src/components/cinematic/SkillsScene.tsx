"use client";

import React, { useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TOOLKIT_CATEGORIES } from "@/data/publication";

interface SkillsSceneProps {
  selectedId: string;
  onSelectId: (id: string) => void;
}

export function SkillsScene({ selectedId, onSelectId }: SkillsSceneProps) {
  const reducedMotion = useReducedMotion();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active =
    TOOLKIT_CATEGORIES.find((c) => c.id === selectedId) ??
    TOOLKIT_CATEGORIES[0];

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    const count = TOOLKIT_CATEGORIES.length;
    let nextIndex = -1;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      nextIndex = (index + 1) % count;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      nextIndex = (index - 1 + count) % count;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = count - 1;
    }
    if (nextIndex >= 0) {
      e.preventDefault();
      onSelectId(TOOLKIT_CATEGORIES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative bg-[#EFECE4] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#0F766E]">
              03 {"//"} TECHNICAL ARSENAL
            </p>
            <h2
              id="skills-heading"
              className="font-display text-4xl font-bold uppercase tracking-tight text-[#141820] sm:text-6xl"
            >
              Skills &amp; Technologies
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5563]">
            Interactive capability index—focused on real usage and ongoing
            learning, never arbitrary percentage bars.
          </p>
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="grid gap-8 lg:grid-cols-12"
        >
          <div
            role="tablist"
            aria-label="Skill categories"
            className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {TOOLKIT_CATEGORIES.map((cat, index) => {
              const isSelected = cat.id === active.id;
              return (
                <button
                  key={cat.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  id={`skill-tab-${cat.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`skill-panel-${cat.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => onSelectId(cat.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`flex items-center justify-between rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#0F766E] bg-white shadow-[0_14px_30px_-14px_rgba(15,118,110,0.28)]"
                      : "border-black/8 bg-white/65 hover:border-black/20 hover:bg-white"
                  }`}
                >
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#0F766E]">
                      CATEGORY {cat.number}
                    </p>
                    <p className="mt-0.5 font-display text-xl font-semibold text-[#141820]">
                      {cat.title}
                    </p>
                  </div>
                  <span className="rounded-full border border-black/10 bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] text-[#525866]">
                    {cat.technologies.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`skill-panel-${active.id}`}
            role="tabpanel"
            aria-labelledby={`skill-tab-${active.id}`}
            tabIndex={0}
            className="flex flex-col justify-between rounded-3xl border border-black/10 bg-white p-6 shadow-[0_24px_60px_-24px_rgba(20,24,32,0.14)] sm:p-10 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-black/10 pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#C2410C]">
                    {active.number} {"//"} {active.title}
                  </span>
                  <span className="font-mono text-[11px] text-[#525866]">
                    Active Study
                  </span>
                </div>

                <p className="font-display text-2xl leading-snug text-[#141820]">
                  {active.summary}
                </p>

                <div className="flex flex-wrap gap-2.5">
                  {active.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#0F766E]/25 bg-[#F7F5F0] px-4 py-1.5 font-mono text-xs font-medium text-[#141820]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="grid gap-6 border-t border-black/10 pt-6 sm:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F766E]">
                      Applied For
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {active.usedFor}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C2410C]">
                      Current Learning Focus
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                      {active.currentLearningFocus}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
