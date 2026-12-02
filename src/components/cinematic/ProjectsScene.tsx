"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import {
  FIELD_NOTES,
  FieldNoteEntry,
  PROJECTS,
  ProjectCaseStudy,
} from "@/data/publication";

interface ProjectsSceneProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
  onOpenNote: (note: FieldNoteEntry) => void;
}

export function ProjectsScene({
  onOpenProject,
  onOpenNote,
}: ProjectsSceneProps) {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative bg-[#F7F5F0] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/10 pb-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#0F766E]">
              02 {"//"} FEATURED PRODUCTIONS
            </p>
            <h2
              id="projects-heading"
              className="font-display text-4xl font-bold uppercase tracking-tight text-[#141820] sm:text-6xl"
            >
              Selected Work
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4B5563]">
            Systems and engineering explorations built from first principles—never
            fabricated, always documented honestly.
          </p>
        </div>

        <div className="space-y-10">
          {PROJECTS.map((project, idx) => {
            const isFlagship = idx === 0;
            return isFlagship ? (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_60px_-24px_rgba(20,24,32,0.16)] transition-all duration-300 hover:border-[#0F766E]/40"
              >
                <div
                  onClick={() => onOpenProject(project)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden sm:aspect-[21/9]"
                >
                  <Image
                    src={project.coverImage ?? "/images/darkwave-scene.jpg"}
                    alt={`${project.title} — ${project.subtitle}`}
                    fill
                    sizes="(min-width: 1280px) 1152px, 95vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/30 to-transparent" />

                  <div className="absolute left-5 right-5 top-5 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full border border-black/10 bg-white/90 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#141820] shadow-sm backdrop-blur-md">
                      NO. {project.number} · {project.year} · {project.category}
                    </span>
                    <span className="rounded-full border border-[#C2410C]/30 bg-white/90 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C2410C] shadow-sm backdrop-blur-md">
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="relative z-10 -mt-10 space-y-6 px-6 pb-8 sm:-mt-14 sm:px-10 sm:pb-10">
                  <div>
                    <h3 className="font-display text-4xl font-bold uppercase tracking-tight text-[#141820] transition-transform duration-300 group-hover:translate-x-1 sm:text-6xl">
                      {project.title}
                    </h3>
                    <p className="mt-1 font-display text-lg font-medium text-[#0F766E] sm:text-xl">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="max-w-3xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
                    {project.shortIntro}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.components.map((comp) => (
                      <span
                        key={comp}
                        className="rounded-full border border-black/10 bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] text-[#374151]"
                      >
                        {comp}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="group/btn inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(15,118,110,0.45)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#0D9488] active:scale-[0.98]"
                    >
                      <span>
                        {project.id === "darkwave"
                          ? "Inspect Case Study & Simulator"
                          : "Inspect Case Study"}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>

                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/15 bg-white px-6 py-3 text-sm font-medium text-[#141820] transition-all duration-200 hover:border-[#C2410C]/60 active:scale-[0.98]"
                      >
                        <span>GitHub Repository</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ) : (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="group grid overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_60px_-24px_rgba(20,24,32,0.16)] transition-all duration-300 hover:border-[#0F766E]/40 lg:grid-cols-12"
              >
                <div
                  onClick={() => onOpenProject(project)}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
                >
                  <Image
                    src={project.coverImage ?? "/images/smart-irrigation.jpg"}
                    alt={`${project.title} — ${project.subtitle}`}
                    fill
                    sizes="(min-width: 1024px) 576px, 95vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-black/10 bg-white/90 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#141820] shadow-sm backdrop-blur-md">
                      NO. {project.number} · {project.year}
                    </span>
                    <span className="rounded-full border border-[#0F766E]/30 bg-white/90 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0F766E] shadow-sm backdrop-blur-md">
                      {project.status}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-between space-y-6 p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div className="space-y-4">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C2410C]">
                      {project.category}
                    </p>
                    <div>
                      <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-[#141820] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-display text-base font-medium text-[#0F766E] sm:text-lg">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {project.shortIntro}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.components.map((comp) => (
                        <span
                          key={comp}
                          className="rounded-full border border-black/10 bg-[#F7F5F0] px-3 py-1 font-mono text-[11px] text-[#374151]"
                        >
                          {comp}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenProject(project)}
                      className="group/btn inline-flex min-h-12 items-center gap-2 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(15,118,110,0.45)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#0D9488] active:scale-[0.98]"
                    >
                      <span>Inspect Case Study</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309]">
              Research Dispatches {"//"} Field Notes
            </p>
            <span className="font-mono text-[11px] text-[#525866]">
              Click any entry to read
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {FIELD_NOTES.map((note, idx) => (
              <motion.button
                key={note.id}
                type="button"
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.06,
                }}
                onClick={() => onOpenNote(note)}
                className="group flex flex-col justify-between rounded-2xl border border-black/10 bg-white p-5 text-left shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#0F766E]/45 hover:shadow-md"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#525866]">
                    <span className="font-semibold text-[#0F766E]">{note.entryNumber}</span>
                    <span>{note.category}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold leading-snug text-[#141820]">
                    {note.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#4B5563]">
                    {note.preview}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C2410C]">
                  Read Note
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
