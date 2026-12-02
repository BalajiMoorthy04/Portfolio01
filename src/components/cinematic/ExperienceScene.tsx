"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, ProjectCaseStudy, THE_RECORD } from "@/data/publication";

interface ExperienceSceneProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

export function ExperienceScene({ onOpenProject }: ExperienceSceneProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative bg-[#F7F5F0] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#0F766E]">
              04 {"//"} EXPERIENCE &amp; JOURNEY
            </p>
            <h2
              id="experience-heading"
              className="font-display text-4xl font-bold uppercase tracking-tight text-[#141820] sm:text-6xl"
            >
              The Timeline
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5563]">
            An honest chronological record distinguishing completed milestones
            from in-progress and expected academic targets.
          </p>
        </div>

        <div className="space-y-4">
          {THE_RECORD.map((entry, idx) => {
            const linkedProject = entry.relatedProjectId
              ? PROJECTS.find((p) => p.id === entry.relatedProjectId)
              : undefined;

            const badgeStyle =
              entry.status === "Completed"
                ? "border-[#0F766E]/35 bg-[#0F766E]/10 text-[#0F766E]"
                : entry.status === "In Progress"
                ? "border-[#C2410C]/35 bg-[#C2410C]/10 text-[#C2410C]"
                : "border-black/15 bg-[#F7F5F0] text-[#525866]";

            return (
              <motion.article
                key={entry.id}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : idx * 0.05,
                }}
                className="group relative grid gap-4 rounded-2xl border border-black/10 bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#0F766E]/40 hover:shadow-md sm:grid-cols-12 sm:items-center sm:gap-6"
              >
                <div className="flex items-baseline gap-4 sm:col-span-3">
                  <span className="font-display text-4xl font-bold text-[#141820]">
                    {entry.year}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#0F766E]">
                    {entry.category}
                  </span>
                </div>

                <div className="space-y-1.5 sm:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-lg font-semibold text-[#141820]">
                      {entry.event}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${badgeStyle}`}
                    >
                      {entry.status}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#4B5563]">
                    {entry.description}
                  </p>
                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="mt-3 space-y-2 border-l-2 border-[#0F766E]/30 pl-3.5 text-xs text-[#4B5563]">
                      {entry.highlights.map((h) => (
                        <li key={h.label}>
                          <span className="font-semibold text-[#141820]">
                            {h.label}:
                          </span>{" "}
                          {h.detail}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="sm:col-span-3 sm:text-right">
                  {linkedProject && (
                    <button
                      type="button"
                      onClick={() => onOpenProject(linkedProject)}
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-black/15 bg-[#F7F5F0] px-4 py-1.5 font-mono text-xs font-medium text-[#141820] transition-colors hover:border-[#0F766E] hover:text-[#0F766E]"
                    >
                      <span>{linkedProject.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
