"use client";

import React from "react";
import { ProjectCaseStudy } from "@/data/publication";
import { NativeModal } from "@/components/NativeModal";

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy | null;
  open: boolean;
  onClose: () => void;
}

export function ProjectCaseStudyModal({
  project,
  open,
  onClose,
}: ProjectCaseStudyModalProps) {
  if (!project) return null;

  return (
    <NativeModal
      open={open}
      onClose={onClose}
      eyebrow={`CASE STUDY ${project.number} · ${project.year} · ${project.category}`}
      title={project.title}
    >
      <div className="space-y-10">
        {/* Subtitle, Status & Links */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#D8D8D8] pb-5">
          <p className="font-serif text-2xl text-[#242424]">
            {project.subtitle}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="editorial-link inline-flex min-h-9 items-center font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]"
              >
                GitHub ↗
              </a>
            )}
            <span className="border border-[#0A0A0A] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0A0A0A]">
              {project.status}
            </span>
          </div>
        </div>

        {/* 01 Overview & 02 Problem / Motivation */}
        <div className="grid gap-8 md:grid-cols-2">
          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              01 — Project Overview
            </h2>
            <p className="text-sm leading-relaxed text-[#242424]">
              {project.overview}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              02 — Problem &amp; Motivation
            </h2>
            <p className="text-sm leading-relaxed text-[#242424]">
              {project.problemMotivation}
            </p>
          </section>
        </div>

        {/* 03 Concept & 04 Proposed Solution */}
        <div className="grid gap-8 border-t border-[#D8D8D8] pt-8 md:grid-cols-2">
          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              03 — Concept
            </h2>
            <p className="text-sm leading-relaxed text-[#242424]">
              {project.concept}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              04 — Proposed Solution
            </h2>
            <p className="text-sm leading-relaxed text-[#242424]">
              {project.proposedSolution}
            </p>
          </section>
        </div>

        {/* 05 Architecture */}
        <section className="space-y-5 border-t border-[#D8D8D8] pt-8">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              05 — System Architecture
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#242424]">
              {project.architecture.summary}
            </p>
          </div>

          {/* Two-Zone Monochromatic Architecture Illustration */}
          {project.id === "darkwave" && (
            <div className="overflow-x-auto border border-[#D8D8D8] bg-[#FAFAFA] p-4 sm:p-6">
              <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                <span>FIG. 03 — SURFACE BUOY &amp; SUBMERGED SYSTEM</span>
                <span>CONCEPTUAL ARCHITECTURE</span>
              </div>
              <svg
                role="img"
                aria-label="DARKWAVE two-zone architecture showing surface buoy solar, battery, and LoRa telemetry above the waterline, and submerged BH1750 sensor, ESP32 controller, and underwater lighting modules below the waterline"
                viewBox="0 0 720 310"
                className="mx-auto h-auto w-full min-w-[560px]"
              >
                <defs>
                  <marker
                    id="case-arrow"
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

                {/* Zone Labels */}
                <text x="14" y="22" fill="#A0A0A0" fontSize="10" fontFamily="monospace" letterSpacing="2">
                  ABOVE WATERLINE · SURFACE BUOY
                </text>
                <text x="14" y="176" fill="#A0A0A0" fontSize="10" fontFamily="monospace" letterSpacing="2">
                  BELOW WATERLINE · SUBMERGED MONITORING &amp; ILLUMINATION
                </text>

                {/* Waterline Divider */}
                <line
                  x1="10"
                  y1="150"
                  x2="710"
                  y2="150"
                  stroke="#0A0A0A"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />

                {/* Surface Nodes */}
                <rect x="24" y="42" width="160" height="68" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                <text x="104" y="70" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace" fontWeight="600">SOLAR + LI-ION</text>
                <text x="104" y="88" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Energy Harvest &amp; Reserve</text>

                <rect x="276" y="42" width="168" height="68" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                <text x="360" y="70" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace" fontWeight="600">LORA TRANSCEIVER</text>
                <text x="360" y="88" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Long-Range Telemetry</text>

                <rect x="528" y="42" width="168" height="68" fill="#0A0A0A" />
                <text x="612" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="600">SHORE MONITOR</text>
                <text x="612" y="88" textAnchor="middle" fill="#A0A0A0" fontSize="9" fontFamily="monospace">Status &amp; Alert Packets</text>

                {/* Submerged Nodes */}
                <rect x="24" y="198" width="160" height="72" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                <text x="104" y="228" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace" fontWeight="600">BH1750 SENSOR</text>
                <text x="104" y="246" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">I2C Ambient Lux</text>

                <rect x="276" y="194" width="168" height="80" fill="#0A0A0A" />
                <text x="360" y="226" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontFamily="monospace" fontWeight="600">ESP32 CORE</text>
                <text x="360" y="246" textAnchor="middle" fill="#A0A0A0" fontSize="9" fontFamily="monospace">Threshold &amp; Power Logic</text>

                <rect x="528" y="198" width="168" height="72" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth="1" />
                <text x="612" y="228" textAnchor="middle" fill="#0A0A0A" fontSize="11" fontFamily="monospace" fontWeight="600">LED MODULES</text>
                <text x="612" y="246" textAnchor="middle" fill="#666666" fontSize="9" fontFamily="monospace">Emergency Illumination</text>

                {/* Pathways */}
                <line x1="104" y1="110" x2="295" y2="192" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#case-arrow)" />
                <line x1="184" y1="234" x2="272" y2="234" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#case-arrow)" />
                <line x1="360" y1="194" x2="360" y2="114" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#case-arrow)" />
                <line x1="444" y1="76" x2="524" y2="76" stroke="#0A0A0A" strokeWidth="1" strokeDasharray="3 3" markerEnd="url(#case-arrow)" />
                <line x1="444" y1="234" x2="524" y2="234" stroke="#0A0A0A" strokeWidth="1" markerEnd="url(#case-arrow)" />
              </svg>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.architecture.subsystems.map((sub) => (
              <div
                key={sub.code}
                className="border border-[#D8D8D8] bg-[#FAFAFA] p-4"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
                  {sub.code}
                </p>
                <h3 className="mt-1 font-mono text-xs font-medium text-[#0A0A0A]">
                  {sub.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#303030]">
                  {sub.role}
                </p>
              </div>
            ))}
          </div>

          <div className="border border-[#D8D8D8] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A0A0A0]">
              Signal &amp; Power Pathways
            </p>
            <ul className="mt-2.5 space-y-1.5 font-mono text-xs text-[#242424]">
              {project.architecture.flows.map((flow) => (
                <li key={flow}>{flow}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 06 Technical Workflow & 07 Components */}
        <div className="grid gap-8 border-t border-[#D8D8D8] pt-8 md:grid-cols-2">
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              06 — Technical Workflow
            </h2>
            <ol className="space-y-2 text-sm text-[#242424]">
              {project.technicalWorkflow.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs text-[#A0A0A0]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              07 — Hardware &amp; System Components
            </h2>
            <ul className="divide-y divide-[#D8D8D8] border-y border-[#D8D8D8] font-mono text-xs text-[#0A0A0A]">
              {project.components.map((c) => (
                <li key={c} className="py-2">
                  {c}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 08 Technologies Used & 09 Development Process */}
        <div className="grid gap-8 border-t border-[#D8D8D8] pt-8 md:grid-cols-2">
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              08 — Technologies Used
            </h2>
            <dl className="space-y-3">
              {project.technologiesUsed.map((t) => (
                <div key={t.name} className="border-l border-[#0A0A0A] pl-3">
                  <dt className="font-mono text-xs font-medium text-[#0A0A0A]">
                    {t.name}
                  </dt>
                  <dd className="mt-0.5 text-xs text-[#303030]">
                    {t.purpose}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              09 — Development Process
            </h2>
            <ol className="space-y-2 text-sm text-[#242424]">
              {project.developmentProcess.map((step, idx) => (
                <li key={step} className="flex gap-3">
                  <span className="font-mono text-xs text-[#A0A0A0]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* 10 Design Decisions & 11 Limitations */}
        <div className="grid gap-8 border-t border-[#D8D8D8] pt-8 md:grid-cols-2">
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              10 — Design Decisions
            </h2>
            <dl className="space-y-3">
              {project.designDecisions.map((d) => (
                <div key={d.decision} className="border-l border-[#0A0A0A] pl-3">
                  <dt className="font-mono text-xs font-medium text-[#0A0A0A]">
                    {d.decision}
                  </dt>
                  <dd className="mt-1 text-xs leading-relaxed text-[#303030]">
                    {d.rationale}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              11 — Current Limitations
            </h2>
            <ul className="space-y-2.5 text-xs leading-relaxed text-[#242424]">
              {project.limitations.map((item) => (
                <li key={item} className="border-b border-[#D8D8D8] pb-2.5 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* 12 Actual Contribution, Challenges, Future Improvements */}
        <div className="space-y-6 border-t border-[#D8D8D8] pt-8">
          <section className="space-y-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
              12 — My Actual Contribution
            </h2>
            <p className="text-sm leading-relaxed text-[#242424]">
              {project.actualContribution}
            </p>
          </section>

          <div className="grid gap-8 md:grid-cols-3">
            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
                13 — Challenges (Editable)
              </h2>
              <ul className="space-y-2 text-xs leading-relaxed text-[#303030]">
                {project.challenges.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
                14 — Lessons Learned (Editable)
              </h2>
              <ul className="space-y-2 text-xs leading-relaxed text-[#303030]">
                {project.lessonsLearned.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-[#303030]">
                15 — Future Improvements (Planned)
              </h2>
              <ul className="space-y-2 text-xs leading-relaxed text-[#303030]">
                {project.futureImprovements.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </NativeModal>
  );
}
