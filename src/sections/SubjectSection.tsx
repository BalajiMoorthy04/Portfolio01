"use client";

import React, { useState } from "react";
import { PROFILE, SUBJECT_INTERVIEW } from "@/data/publication";
import { PortraitFrame } from "@/components/PortraitFrame";
import { RevealWrapper } from "@/components/RevealWrapper";
import { EditorialTooltip } from "@/components/uiverse/EditorialTooltip";

export function SubjectSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="subject"
      aria-labelledby="subject-heading"
      className="border-b border-[#D8D8D8] px-5 py-16 sm:px-10 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Editorial Page Header */}
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#D8D8D8] pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
          <span>01. THE SUBJECT — Who I am</span>
          <span className="text-[#A0A0A0]">FOLIO 01 / INTERVIEW</span>
        </div>

        <div className="mt-8 grid gap-4 border-b border-[#0A0A0A] pb-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2
              id="subject-heading"
              className="font-serif text-4xl leading-[1.02] tracking-tight text-[#0A0A0A] sm:text-5xl lg:text-6xl"
            >
              A profile that feels like an editorial interview.
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#303030]">
              {PROFILE.name} · {PROFILE.field}
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Interview Spread */}
        <RevealWrapper className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left 5 Columns: Prominent Portrait Plate & Subject Ledger */}
          <div className="space-y-8 lg:col-span-5">
            <PortraitFrame
              src={PROFILE.subjectPortraitUrl}
              alt={`${PROFILE.name} — ${PROFILE.field}`}
              caption={`${PROFILE.name} · Field Study`}
              figureCode="FIG. 02"
              aspectClass="aspect-[3/4]"
              objectPositionClass="object-[45%_58%]"
            />

            <dl className="divide-y divide-[#D8D8D8] border-y border-[#D8D8D8] font-mono text-xs">
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-wider text-[#A0A0A0]">Name</dt>
                <dd className="text-right text-[#0A0A0A]">{PROFILE.name}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-wider text-[#A0A0A0]">Role</dt>
                <dd className="text-right text-[#0A0A0A]">Student</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-wider text-[#A0A0A0]">Field</dt>
                <dd className="text-right text-[#0A0A0A]">{PROFILE.field}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-wider text-[#A0A0A0]">
                  Institution
                </dt>
                <dd className="text-right text-[#0A0A0A]">{PROFILE.college}</dd>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <dt className="uppercase tracking-wider text-[#A0A0A0]">
                  Graduation
                </dt>
                <dd className="text-right text-[#0A0A0A]">
                  {PROFILE.graduationYear}
                </dd>
              </div>
            </dl>

            {/* Direct Channels */}
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
                Subject Coordinates
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.14em]">
                <EditorialTooltip
                  text={copied ? "Copied to clipboard" : "Click to copy"}
                >
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                  >
                    {copied ? "Copied Email" : `Email — ${PROFILE.links.email}`}
                  </button>
                </EditorialTooltip>
                {PROFILE.links.github ? (
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                  >
                    GitHub ↗
                  </a>
                ) : (
                  <span className="text-[#A0A0A0]">GitHub (Placeholder)</span>
                )}
                {PROFILE.links.linkedin ? (
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                  >
                    LinkedIn ↗
                  </a>
                ) : (
                  <span className="text-[#A0A0A0]">LinkedIn (Placeholder)</span>
                )}
                {PROFILE.links.resume ? (
                  <a
                    href={PROFILE.links.resume}
                    download
                    className="editorial-link inline-flex min-h-10 items-center text-[#0A0A0A]"
                  >
                    Resume ↓
                  </a>
                ) : (
                  <span className="text-[#A0A0A0]">Resume (Placeholder)</span>
                )}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Pull Quote + Interview Q&A */}
          <div className="space-y-10 lg:col-span-7">
            <blockquote className="border-l-2 border-[#0A0A0A] py-1 pl-6">
              <p className="font-serif text-2xl italic leading-snug text-[#0A0A0A] sm:text-3xl">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </p>
            </blockquote>

            <div className="divide-y divide-[#D8D8D8] border-y border-[#D8D8D8]">
              {SUBJECT_INTERVIEW.map((item) => (
                <article
                  key={item.number}
                  className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="sm:col-span-5">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A0A0A0]">
                      {item.number}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl leading-snug text-[#0A0A0A]">
                      {item.question}
                    </h3>
                  </div>
                  <div className="sm:col-span-7">
                    <p className="text-sm leading-[1.75] text-[#242424] sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Interests & Focus Summary */}
            <div className="grid gap-8 pt-2 sm:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                  Areas of Interest
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#242424]">
                  {PROFILE.interests.map((interest) => (
                    <li key={interest}>{interest}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
                  Current Learning Focus
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#242424]">
                  {PROFILE.currentFocus.map((focus) => (
                    <li key={focus}>{focus}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}
