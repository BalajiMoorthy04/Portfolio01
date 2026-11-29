"use client";

import React, { useState } from "react";
import { FIELD_NOTES, FieldNoteEntry } from "@/data/publication";
import { NativeModal } from "@/components/NativeModal";

export function FieldNotesSection() {
  const [activeNote, setActiveNote] = useState<FieldNoteEntry | null>(null);

  return (
    <section
      id="notes"
      aria-labelledby="notes-heading"
      className="border-b border-[#D8D8D8] px-5 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Chapter Header */}
        <div className="grid gap-4 border-b border-[#0A0A0A] pb-6 sm:grid-cols-12 sm:items-end">
          <div className="sm:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#303030]">
              04 — FIELD NOTES
            </p>
          </div>
          <div className="sm:col-span-8">
            <h2
              id="notes-heading"
              className="font-serif text-4xl leading-none tracking-tight text-[#0A0A0A] sm:text-5xl"
            >
              Research notebook, observations &amp; experiments.
            </h2>
          </div>
        </div>

        {/* Notebook Archive List */}
        <div className="divide-y divide-[#D8D8D8] border-b border-[#D8D8D8]">
          {FIELD_NOTES.map((note) => (
            <article
              key={note.id}
              className="grid gap-4 py-8 lg:grid-cols-12 lg:items-baseline lg:gap-8"
            >
              <div className="flex items-baseline gap-4 font-mono text-xs uppercase tracking-[0.14em] text-[#303030] lg:col-span-3">
                <span className="text-[#0A0A0A]">{note.entryNumber}</span>
                <span className="text-[#A0A0A0]">{note.category}</span>
              </div>

              <div className="space-y-2 lg:col-span-6">
                <h3 className="font-serif text-2xl tracking-tight text-[#0A0A0A] sm:text-3xl">
                  {note.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#303030]">
                  {note.preview}
                </p>
              </div>

              <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A0A0A0]">
                  {note.date}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveNote(note)}
                  className="editorial-link inline-flex min-h-10 items-center font-mono text-xs uppercase tracking-[0.16em] text-[#0A0A0A]"
                >
                  Read Note →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Clean Reading Layout Modal */}
      <NativeModal
        open={activeNote !== null}
        onClose={() => setActiveNote(null)}
        eyebrow={
          activeNote
            ? `${activeNote.entryNumber} · ${activeNote.category} · ${activeNote.date}`
            : ""
        }
        title={activeNote?.title ?? ""}
      >
        {activeNote && (
          <div className="mx-auto max-w-2xl space-y-6">
            <div className="space-y-5">
              {activeNote.content.map((para, idx) => (
                <p
                  key={idx}
                  className="text-base leading-[1.75] text-[#242424]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[#D8D8D8] pt-6 font-mono text-xs uppercase tracking-[0.14em]">
              {(() => {
                const idx = FIELD_NOTES.findIndex(
                  (n) => n.id === activeNote.id
                );
                const prev = idx > 0 ? FIELD_NOTES[idx - 1] : null;
                const next =
                  idx >= 0 && idx < FIELD_NOTES.length - 1
                    ? FIELD_NOTES[idx + 1]
                    : null;
                return (
                  <>
                    {prev ? (
                      <button
                        type="button"
                        onClick={() => setActiveNote(prev)}
                        className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                      >
                        ← {prev.entryNumber}
                      </button>
                    ) : (
                      <span className="text-[#A0A0A0]">Start of Archive</span>
                    )}
                    {next ? (
                      <button
                        type="button"
                        onClick={() => setActiveNote(next)}
                        className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                      >
                        {next.entryNumber} →
                      </button>
                    ) : (
                      <span className="text-[#A0A0A0]">End of Archive</span>
                    )}
                  </>
                );
              })()}
            </div>
          </div>
        )}
      </NativeModal>
    </section>
  );
}
