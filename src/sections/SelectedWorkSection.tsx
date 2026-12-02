"use client";

import React from "react";
import { PROJECTS, ProjectCaseStudy } from "@/data/publication";
import { RevealWrapper } from "@/components/RevealWrapper";
import { BracketButton } from "@/components/uiverse/BracketButton";
import { ScrollParallax } from "@/components/ScrollParallax";

interface SelectedWorkSectionProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

export function SelectedWorkSection({
  onOpenProject,
}: SelectedWorkSectionProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-b border-[#D8D8D8] px-5 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Chapter Header */}
        <div className="grid gap-4 border-b border-[#0A0A0A] pb-6 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#303030]">
              02 — SELECTED WORK
            </p>
          </div>
          <div className="sm:col-span-8">
            <h2
              id="work-heading"
              className="font-serif text-4xl leading-none tracking-tight text-[#0A0A0A] sm:text-5xl"
            >
              Curated systems &amp; engineering studies.
            </h2>
          </div>
        </div>

        {/* Project Archive Entries */}
        <RevealWrapper className="divide-y divide-[#D8D8D8]">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group grid gap-8 py-12 transition-colors duration-200 hover:bg-[#FAFAFA]/60 lg:grid-cols-12 lg:items-center lg:gap-12"
            >
              {/* Left: Editorial Metadata & Title */}
              <div className="space-y-6 lg:col-span-6">
                <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                  <span>NO. {project.number}</span>
                  <span className="text-[#D8D8D8]">/</span>
                  <span>{project.year}</span>
                  <span className="text-[#D8D8D8]">/</span>
                  <span>{project.category}</span>
                </div>

                <div>
                  <h3 className="font-serif text-5xl tracking-tight text-[#0A0A0A] sm:text-6xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#303030]">
                    {project.subtitle}
                  </p>
                </div>

                <p className="max-w-xl text-base leading-relaxed text-[#242424]">
                  {project.shortIntro}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.components.slice(0, 5).map((comp) => (
                    <span
                      key={comp}
                      className="border border-[#D8D8D8] px-2.5 py-1 font-mono text-[11px] text-[#303030]"
                    >
                      {comp}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-6 pt-2">
                  <BracketButton onClick={() => onOpenProject(project)}>
                    <span>Open Case Study</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </BracketButton>

                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex min-h-10 items-center font-mono text-xs uppercase tracking-[0.16em] text-[#0A0A0A]"
                    >
                      GitHub Repository ↗
                    </a>
                  )}
                </div>
              </div>

              {/* Right: Monochromatic Architectural Schematic Plate */}
              <div className="lg:col-span-6">
                <ScrollParallax depth={14} jiggle>
                  <div className="border border-[#D8D8D8] bg-[#FAFAFA] p-6 sm:p-8">
                  <div className="mb-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                    <span>FIG. 02 — SYSTEM SCHEMATIC</span>
                    <span>{project.status}</span>
                  </div>

                  <svg
                    role="img"
                    aria-label={`${project.title} monochromatic system schematic`}
                    viewBox="0 0 560 220"
                    className="h-auto w-full"
                  >
                    <defs>
                      <marker
                        id="mono-arrow"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="5"
                        markerHeight="5"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0A0A0A" />
                      </marker>
                    </defs>

                    <line x1="150" y1="55" x2="215" y2="95" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#mono-arrow)" />
                    <line x1="150" y1="165" x2="215" y2="125" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#mono-arrow)" />
                    <line x1="345" y1="110" x2="405" y2="55" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#mono-arrow)" />
                    <line x1="345" y1="110" x2="405" y2="165" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#mono-arrow)" />

                    <rect x="10" y="25" width="140" height="58" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                    <text x="80" y="50" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace">BH1750 SENSOR</text>
                    <text x="80" y="68" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Ambient Lux (I2C)</text>

                    <rect x="10" y="137" width="140" height="58" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                    <text x="80" y="162" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace">SOLAR + LI-ION</text>
                    <text x="80" y="180" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Autonomous Supply</text>

                    <rect x="218" y="72" width="126" height="76" fill="#0A0A0A" />
                    <text x="281" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="monospace">ESP32 CORE</text>
                    <text x="281" y="124" textAnchor="middle" fill="#A0A0A0" fontSize="9" fontFamily="monospace">Decision Logic</text>

                    <rect x="408" y="25" width="142" height="58" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                    <text x="479" y="50" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace">LED MODULES</text>
                    <text x="479" y="68" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Underwater Light</text>

                    <rect x="408" y="137" width="142" height="58" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                    <text x="479" y="162" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace">LORA LINK</text>
                    <text x="479" y="180" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Remote Telemetry</text>
                  </svg>
                </div>
                </ScrollParallax>
              </div>
            </article>
          ))}
        </RevealWrapper>
      </div>
    </section>
  );
}
