"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { ExternalLink, Sliders, X } from "lucide-react";
import { FieldNoteEntry, ProjectCaseStudy } from "@/data/publication";

interface CinematicModalProps {
  open: boolean;
  onClose: () => void;
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
}

export function CinematicDialog({
  open,
  onClose,
  eyebrow,
  title,
  children,
}: CinematicModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[calc(100%-1.5rem)] max-w-4xl max-h-[88dvh] rounded-3xl border border-black/10 bg-[#F7F5F0] p-0 text-[#141820] shadow-[0_32px_90px_-16px_rgba(20,24,32,0.35)] open:flex open:flex-col"
    >
      <div className="flex items-start justify-between gap-4 border-b border-black/10 bg-white px-6 py-5 sm:px-8">
        <div>
          {eyebrow && (
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0F766E]">
              {eyebrow}
            </p>
          )}
          <h2
            id={titleId}
            className="mt-1 font-display text-2xl font-bold uppercase tracking-tight text-[#141820] sm:text-3xl"
          >
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={`Close ${title}`}
          className="inline-flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-full border border-black/15 bg-[#F7F5F0] text-[#141820] transition-colors hover:border-[#0F766E]"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
        {children}
      </div>
    </dialog>
  );
}

function DarkwaveSimulator() {
  const [lux, setLux] = useState(85);
  const [battery, setBattery] = useState(72);

  let modeLabel = "STANDBY · NATURAL LIGHT SUFFICIENT";
  let modeClass = "border-[#0F766E]/35 bg-[#0F766E]/10 text-[#0F766E]";
  let ledState = "OFF (Conserving Solar Reserve)";
  let loraPacket = "Nominal Heartbeat";

  if (battery < 20) {
    modeLabel = "CRITICAL RESERVE · POWER-SAVE LOCK";
    modeClass = "border-[#C2410C]/40 bg-[#C2410C]/10 text-[#C2410C]";
    ledState = "DISABLED (Protecting Li-Ion Cell)";
    loraPacket = "Low-Battery Alert Packet";
  } else if (lux < 120) {
    modeLabel = "LOW-LIGHT DEFICIT · EMERGENCY ILLUMINATION";
    modeClass = "border-[#0F766E]/50 bg-[#0F766E]/15 text-[#141820]";
    ledState = "ACTIVE (Underwater LEDs Engaged)";
    loraPacket = "Illumination Active Telemetry";
  }

  return (
    <div className="rounded-2xl border border-[#0F766E]/25 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#0F766E]">
          <Sliders className="h-3.5 w-3.5" aria-hidden="true" />
          Interactive Threshold Logic Simulator
        </p>
        <span className="font-mono text-[10px] text-[#525866]">
          Conceptual Model (Not Field Data)
        </span>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-[#141820]">BH1750 Ambient Lux</span>
            <span className="font-semibold text-[#0F766E]">{lux} lx</span>
          </div>
          <input
            type="range"
            min={0}
            max={400}
            value={lux}
            onChange={(e) => setLux(Number(e.target.value))}
            className="w-full accent-[#0F766E]"
          />
        </label>

        <label className="block space-y-1.5">
          <div className="flex justify-between font-mono text-xs">
            <span className="text-[#141820]">Li-Ion Battery Reserve</span>
            <span className="font-semibold text-[#C2410C]">{battery}%</span>
          </div>
          <input
            type="range"
            min={5}
            max={100}
            value={battery}
            onChange={(e) => setBattery(Number(e.target.value))}
            className="w-full accent-[#C2410C]"
          />
        </label>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-black/10 bg-[#F7F5F0] p-3">
        <span className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium ${modeClass}`}>
          {modeLabel}
        </span>
        <div className="flex flex-wrap gap-4 font-mono text-[11px] text-[#4B5563]">
          <span>LEDs: {ledState}</span>
          <span>LoRa: {loraPacket}</span>
        </div>
      </div>
    </div>
  );
}

export function CaseStudyDialog({
  project,
  open,
  onClose,
}: {
  project: ProjectCaseStudy | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!project) return null;

  return (
    <CinematicDialog
      open={open}
      onClose={onClose}
      eyebrow={`PRODUCTION ${project.number} · ${project.year} · ${project.status}`}
      title={project.title}
    >
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-display text-xl font-medium text-[#C2410C]">
            {project.subtitle}
          </p>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2 font-mono text-xs font-medium text-[#141820] transition-colors hover:border-[#0F766E]"
            >
              <span>GitHub Repo</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="rounded-2xl border border-black/10 bg-white p-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F766E]">
              01 — Overview &amp; Motivation
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
              {project.overview}
            </p>
          </section>

          <section className="rounded-2xl border border-black/10 bg-white p-5">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C2410C]">
              02 — Problem &amp; Proposed Solution
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
              {project.problemMotivation} {project.proposedSolution}
            </p>
          </section>
        </div>

        <section className="space-y-4 rounded-2xl border border-black/10 bg-[#EFECE4]/70 p-5">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F766E]">
              03 — System Architecture
            </h3>
            <p className="mt-1.5 text-sm text-[#4B5563]">
              {project.architecture.summary}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {project.architecture.subsystems.map((sub) => (
              <div
                key={sub.code}
                className="rounded-xl border border-black/10 bg-white p-3.5"
              >
                <p className="font-mono text-[10px] font-semibold text-[#0F766E]">
                  {sub.code}
                </p>
                <h4 className="mt-0.5 text-sm font-semibold text-[#141820]">
                  {sub.name}
                </h4>
                <p className="mt-1 text-xs text-[#4B5563]">{sub.role}</p>
              </div>
            ))}
          </div>
          {project.id === "darkwave" && <DarkwaveSimulator />}
        </section>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F766E]">
              04 — Technical Workflow
            </h3>
            <ol className="space-y-2 text-xs text-[#4B5563]">
              {project.technicalWorkflow.map((step, idx) => (
                <li
                  key={step}
                  className="flex gap-2.5 rounded-xl border border-black/10 bg-white p-3"
                >
                  <span className="font-mono text-[10px] font-semibold text-[#0F766E]">
                    0{idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C2410C]">
              05 — Technologies Used
            </h3>
            <div className="space-y-2">
              {project.technologiesUsed.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-xl border border-black/10 bg-white p-3"
                >
                  <p className="text-xs font-semibold text-[#141820]">
                    {tech.name}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4B5563]">
                    {tech.purpose}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#0F766E]">
              06 — Design Decisions
            </h3>
            <dl className="space-y-3">
              {project.designDecisions.map((d) => (
                <div
                  key={d.decision}
                  className="rounded-xl border border-black/10 bg-white p-3.5"
                >
                  <dt className="text-xs font-semibold text-[#141820]">
                    {d.decision}
                  </dt>
                  <dd className="mt-1 text-xs text-[#4B5563]">{d.rationale}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#C2410C]">
              07 — Contribution, Limitations &amp; Next
            </h3>
            <p className="text-sm leading-relaxed text-[#141820]">
              {project.actualContribution}
            </p>
            <ul className="space-y-2 text-xs text-[#4B5563]">
              {project.limitations.map((item) => (
                <li key={item}>• {item}</li>
              ))}
              {project.futureImprovements.map((item) => (
                <li key={item} className="font-medium text-[#C2410C]">
                  → {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </CinematicDialog>
  );
}

export function FieldNoteDialog({
  note,
  open,
  onClose,
}: {
  note: FieldNoteEntry | null;
  open: boolean;
  onClose: () => void;
}) {
  if (!note) return null;

  return (
    <CinematicDialog
      open={open}
      onClose={onClose}
      eyebrow={`${note.entryNumber} · ${note.category} · ${note.date}`}
      title={note.title}
    >
      <div className="space-y-4">
        {note.content.map((para, idx) => (
          <p key={idx} className="text-base leading-relaxed text-[#4B5563]">
            {para}
          </p>
        ))}
      </div>
    </CinematicDialog>
  );
}
