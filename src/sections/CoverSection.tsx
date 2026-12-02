"use client";

import React from "react";
import { PROFILE } from "@/data/publication";
import { ParticlePortraitHero } from "@/components/ParticlePortraitHero";

export function CoverSection() {
  return (
    <section
      id="cover"
      aria-labelledby="cover-heading"
      className="relative overflow-hidden border-b border-[#242424] bg-[#080808] text-[#FFFFFF]"
    >
      {/* Top Publication Metadata Strip */}
      <div className="relative z-20 mx-auto max-w-[1360px] px-5 pt-6 sm:px-10 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#242424] pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
          <span>
            00 — COVER · {PROFILE.publicationTitle} VOL. {PROFILE.issueYear}
          </span>
          <span>
            {PROFILE.shortName.toUpperCase()} / {PROFILE.field.toUpperCase()}
          </span>
        </div>
      </div>

      {/* Giant Editorial Wordmark + Interactive Depth-Mapped Particle Portrait */}
      <div className="relative mx-auto flex min-h-[74dvh] max-w-[1360px] flex-col items-center justify-center px-5 py-8 sm:min-h-[78dvh] sm:px-10">
        {/* Giant Background Wordmark */}
        <h1
          id="cover-heading"
          className="pointer-events-none select-none text-center font-serif text-[clamp(4.5rem,18vw,15rem)] leading-[0.82] tracking-[-0.03em] text-[#FFFFFF]/92"
        >
          {PROFILE.shortName.toUpperCase()}
        </h1>

        {/* Depth-Mapped WebGL2 Particle Portrait layered in front of wordmark */}
        <div className="relative z-10 -mt-12 h-[420px] w-full max-w-[680px] sm:-mt-20 sm:h-[520px]">
          <ParticlePortraitHero
            imageSrc={PROFILE.portraitUrl}
            alt={`Interactive depth-mapped particle portrait of ${PROFILE.name}`}
          />
        </div>

        {/* Whispered Corner Relief / Editorial Statements */}
        <div className="pointer-events-none relative z-20 mt-2 flex w-full flex-col justify-between gap-4 border-t border-[#242424] pt-5 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
              {PROFILE.publicationSubtitle}
            </p>
            <p className="font-serif text-xl tracking-wide text-[#FFFFFF] sm:text-2xl">
              {PROFILE.coverStatement}
            </p>
          </div>

          <div className="pointer-events-auto flex flex-wrap items-center gap-6 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="hidden text-[#A0A0A0] md:inline">
              Move cursor to turn · Click for ripple
            </span>
            <a
              href="#subject"
              className="editorial-link text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
            >
              Scroll to Chapter 01 ↓
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
