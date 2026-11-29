"use client";

import React from "react";
import {
  PROJECTS,
  ProjectCaseStudy,
  THE_RECORD,
} from "@/data/publication";

interface RecordSectionProps {
  onOpenProject: (project: ProjectCaseStudy) => void;
}

export function RecordSection({ onOpenProject }: RecordSectionProps) {
  return (
    <section
      id="record"
      aria-labelledby="record-heading"
      className="border-b border-[#D8D8D8] px-5 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Chapter Header */}
        <div className="grid gap-4 border-b border-[#0A0A0A] pb-6 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#303030]">
              05 — THE RECORD
            </p>
          </div>
          <div className="sm:col-span-8">
            <h2
              id="record-heading"
              className="font-serif text-4xl leading-none tracking-tight text-[#0A0A0A] sm:text-5xl"
            >
              Chronological ledger of study &amp; growth.
            </h2>
          </div>
        </div>

        {/* Archival Chronological Ledger */}
        <div className="mt-8 divide-y divide-[#D8D8D8] border-b border-[#D8D8D8]">
          {THE_RECORD.map((entry) => {
            const linkedProject = entry.relatedProjectId
              ? PROJECTS.find((p) => p.id === entry.relatedProjectId)
              : undefined;

            return (
              <div
                key={entry.id}
                className="grid gap-4 py-7 sm:grid-cols-12 sm:items-baseline sm:gap-8"
              >
                <div className="flex flex-wrap items-baseline gap-3 sm:col-span-3">
                  <span className="font-serif text-3xl text-[#0A0A0A]">
                    {entry.year}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A0A0A0]">
                    {entry.category}
                  </span>
                </div>

                <div className="space-y-1.5 sm:col-span-6">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-base font-medium text-[#0A0A0A]">
                      {entry.event}
                    </h3>
                    <span
                      className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        entry.status === "Completed"
                          ? "border-[#0A0A0A] bg-[#0A0A0A] text-[#FFFFFF]"
                          : entry.status === "In Progress"
                          ? "border-[#0A0A0A] text-[#0A0A0A]"
                          : "border-[#D8D8D8] text-[#303030]"
                      }`}
                    >
                      {entry.status}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#303030]">
                    {entry.description}
                  </p>
                </div>

                <div className="sm:col-span-3 sm:text-right">
                  {linkedProject ? (
                    <button
                      type="button"
                      onClick={() => onOpenProject(linkedProject)}
                      className="editorial-link inline-flex min-h-10 items-center font-mono text-xs uppercase tracking-[0.14em] text-[#0A0A0A]"
                    >
                      {linkedProject.title} →
                    </button>
                  ) : (
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A0A0A0]">
                      {entry.isPlaceholder ? "Editable Slot" : "Recorded"}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
