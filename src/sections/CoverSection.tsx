"use client";

import React from "react";
import { PROFILE } from "@/data/publication";
import { PortraitFrame } from "@/components/PortraitFrame";
import { ScrollParallax } from "@/components/ScrollParallax";

export function CoverSection() {
  return (
    <section
      id="cover"
      aria-labelledby="cover-heading"
      className="border-b border-[#D8D8D8] px-5 pb-16 pt-10 sm:px-10 sm:pb-24 sm:pt-14"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Publication Top Metadata Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D8D8D8] pb-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#303030]">
          <span>
            00 — COVER · {PROFILE.publicationTitle} VOL. {PROFILE.issueYear}
          </span>
          <span>
            {PROFILE.shortName.toUpperCase()} / {PROFILE.field.toUpperCase()}
          </span>
        </div>

        {/* Asymmetric Editorial Cover Grid */}
        <div className="mt-10 grid items-end gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Left 7 Columns: Editorial Display Typography & Statement */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#303030]">
                {PROFILE.publicationSubtitle}
              </p>

              <ScrollParallax depth={16} jiggle>
                <h1
                  id="cover-heading"
                  className="mt-4 font-serif text-[clamp(4rem,11vw,8.75rem)] leading-[0.88] tracking-[-0.03em] text-[#0A0A0A]"
                >
                  {PROFILE.publicationTitle}
                </h1>
              </ScrollParallax>

              <div className="mt-8 border-t border-[#0A0A0A] pt-5 sm:mt-12">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0A0A0A]">
                  {PROFILE.shortName.toUpperCase()} — {PROFILE.field.toUpperCase()}
                </p>
                <p className="mt-3 max-w-xl font-serif text-2xl leading-[1.2] text-[#242424] sm:text-3xl">
                  {PROFILE.coverStatement}
                </p>
              </div>
            </div>

            {/* Bottom Cover Metadata & Scroll Cue */}
            <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-[#D8D8D8] pt-5 lg:mt-20">
              <dl className="grid grid-cols-2 gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.14em]">
                <div>
                  <dt className="text-[#A0A0A0]">Institution</dt>
                  <dd className="mt-0.5 text-[#0A0A0A]">MKCE · Class of {PROFILE.graduationYear}</dd>
                </div>
                <div>
                  <dt className="text-[#A0A0A0]">Edition</dt>
                  <dd className="mt-0.5 text-[#0A0A0A]">{PROFILE.issueYear} — Ongoing</dd>
                </div>
              </dl>

              <a
                href="#subject"
                className="editorial-link font-mono text-[11px] uppercase tracking-[0.2em] text-[#0A0A0A]"
              >
                Scroll to Chapter 01 ↓
              </a>
            </div>
          </div>

          {/* Right 5 Columns: Integral Editorial Portrait */}
          <div className="lg:col-span-5">
            <PortraitFrame
              src={PROFILE.portraitUrl}
              alt={`Portrait of ${PROFILE.name}`}
              caption={`${PROFILE.name} · ${PROFILE.college}`}
              aspectClass="aspect-[4/5]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
