"use client";

import React, { useState } from "react";
import {
  PROJECTS,
  ProjectCaseStudy,
  TOOLKIT_CATEGORIES,
} from "@/data/publication";

interface ToolkitSectionProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

export function ToolkitSection({ onOpenProject }: ToolkitSectionProps) {
  const [selectedId, setSelectedId] = useState(TOOLKIT_CATEGORIES[0].id);

  const activeCategory =
    TOOLKIT_CATEGORIES.find((c) => c.id === selectedId) ??
    TOOLKIT_CATEGORIES[0];

  const relatedProjects = PROJECTS.filter((p) =>
    activeCategory.relatedProjectIds.includes(p.id)
  );

  return (
    <section
      id="toolkit"
      aria-labelledby="toolkit-heading"
      className="border-b border-[#D8D8D8] px-5 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Chapter Header */}
        <div className="grid gap-4 border-b border-[#0A0A0A] pb-6 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#303030]">
              03 — THE TOOLKIT
            </p>
          </div>
          <div className="sm:col-span-8">
            <h2
              id="toolkit-heading"
              className="font-serif text-4xl leading-none tracking-tight text-[#0A0A0A] sm:text-5xl"
            >
              Technical index &amp; instruments in practice.
            </h2>
          </div>
        </div>

        {/* Interactive Index Grid */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left 5 Columns: Category Selector */}
          <div
            role="tablist"
            aria-label="Toolkit categories"
            onKeyDown={(e) => {
              const idx = TOOLKIT_CATEGORIES.findIndex(
                (c) => c.id === activeCategory.id
              );
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedId(
                  TOOLKIT_CATEGORIES[(idx + 1) % TOOLKIT_CATEGORIES.length].id
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedId(
                  TOOLKIT_CATEGORIES[
                    (idx - 1 + TOOLKIT_CATEGORIES.length) %
                      TOOLKIT_CATEGORIES.length
                  ].id
                );
              }
            }}
            className="divide-y divide-[#D8D8D8] border-y border-[#D8D8D8] lg:col-span-5"
          >
            {TOOLKIT_CATEGORIES.map((cat) => {
              const isSelected = cat.id === activeCategory.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(cat.id)}
                  className={`flex w-full items-baseline justify-between gap-4 px-3 py-5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#0A0A0A] text-[#FFFFFF]"
                      : "bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F7F7F7]"
                  }`}
                >
                  <div className="flex items-baseline gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-[#A0A0A0]" : "text-[#A0A0A0]"
                      }`}
                    >
                      {cat.number}
                    </span>
                    <span className="font-serif text-2xl tracking-tight sm:text-3xl">
                      {cat.title}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] opacity-75">
                    {cat.technologies.length} items
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right 7 Columns: Category Dossier */}
          <div
            role="tabpanel"
            aria-label={activeCategory.title}
            className="flex flex-col justify-between border border-[#D8D8D8] bg-[#FAFAFA] p-6 sm:p-10 lg:col-span-7"
          >
            <div className="space-y-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D8D8D8] pb-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
                  Category {activeCategory.number} — {activeCategory.title}
                </p>
                <span className="font-mono text-[11px] text-[#A0A0A0]">
                  No percentage claims
                </span>
              </div>

              <p className="font-serif text-2xl leading-snug text-[#0A0A0A]">
                {activeCategory.summary}
              </p>

              {/* Technologies */}
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                  Technologies &amp; Concepts
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {activeCategory.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="border border-[#0A0A0A] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#0A0A0A]"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actual Usage & Learning Focus */}
              <div className="grid gap-6 border-t border-[#D8D8D8] pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                    Applied For
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#242424]">
                    {activeCategory.usedFor}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                    Current Learning Focus
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#242424]">
                    {activeCategory.currentLearningFocus}
                  </p>
                </div>
              </div>
            </div>

            {/* Related Projects */}
            <div className="mt-8 border-t border-[#D8D8D8] pt-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                Related Projects
              </p>
              {relatedProjects.length > 0 ? (
                <div className="mt-2.5 flex flex-wrap gap-3">
                  {relatedProjects.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      onClick={() => onOpenProject(proj)}
                      className="editorial-link font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]"
                    >
                      {proj.number} · {proj.title} →
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-2 font-mono text-xs text-[#A0A0A0]">
                  No linked archive entries yet for this category.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
