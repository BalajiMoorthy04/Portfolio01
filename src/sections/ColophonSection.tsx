"use client";

import React, { useState } from "react";
import { PROFILE } from "@/data/publication";
import { EditorialTooltip } from "@/components/uiverse/EditorialTooltip";

export function ColophonSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="colophon"
      aria-labelledby="colophon-heading"
      className="bg-[#0A0A0A] px-5 py-20 text-[#FFFFFF] sm:px-10 sm:py-28"
    >
      <div className="mx-auto max-w-[1360px]">
        {/* Page Header & Folio */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#303030] pb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A0A0A0]">
          <span>06. COLOPHON — Closing the publication</span>
          <span>
            FOLIO 06 / ENDNOTE · {PROFILE.publicationTitle} VOL.{" "}
            {PROFILE.issueYear}
          </span>
        </div>

        {/* Main Closing Spread */}
        <div className="mt-14 grid gap-14 lg:grid-cols-12 lg:items-end">
          {/* Left 7 Columns: Closing Statement */}
          <div className="space-y-6 lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#A0A0A0]">
              End of Issue · {PROFILE.name}
            </p>
            <h2
              id="colophon-heading"
              className="font-serif text-5xl leading-[0.94] tracking-tight text-[#FFFFFF] sm:text-7xl lg:text-[5.25rem]"
            >
              An ongoing study.
              <br />
              <span className="italic text-[#A0A0A0]">Never finished.</span>
            </h2>
            <p className="max-w-lg text-sm leading-relaxed text-[#A0A0A0] sm:text-base">
              {PROFILE.publicationTitle} is a living record of curiosity,
              projects, and continuous learning in {PROFILE.field}. Every
              chapter remains open to revision as new work is built.
            </p>
          </div>

          {/* Right 5 Columns: Contact & Coordinates Ledger */}
          <div className="space-y-4 lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A0A0A0]">
              Correspondence &amp; Links
            </p>
            <dl className="divide-y divide-[#242424] border-y border-[#242424] font-mono text-xs">
              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="uppercase tracking-[0.16em] text-[#A0A0A0]">
                  Email {PROFILE.links.emailIsPlaceholder && "(Placeholder)"}
                </dt>
                <dd>
                  <EditorialTooltip
                    text={copied ? "Copied to clipboard" : "Click to copy"}
                    darkSurface
                  >
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="editorial-link inline-flex min-h-10 items-center text-right text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
                    >
                      {copied ? "Copied ✓" : PROFILE.links.email}
                    </button>
                  </EditorialTooltip>
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="uppercase tracking-[0.16em] text-[#A0A0A0]">
                  GitHub
                </dt>
                <dd>
                  {PROFILE.links.github ? (
                    <a
                      href={PROFILE.links.github}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex min-h-10 items-center text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
                    >
                      Open Profile ↗
                    </a>
                  ) : (
                    <span className="text-[#A0A0A0]">
                      Add URL in publication.ts
                    </span>
                  )}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="uppercase tracking-[0.16em] text-[#A0A0A0]">
                  LinkedIn
                </dt>
                <dd>
                  {PROFILE.links.linkedin ? (
                    <a
                      href={PROFILE.links.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link inline-flex min-h-10 items-center text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
                    >
                      Open Profile ↗
                    </a>
                  ) : (
                    <span className="text-[#A0A0A0]">
                      Add URL in publication.ts
                    </span>
                  )}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-4 py-4">
                <dt className="uppercase tracking-[0.16em] text-[#A0A0A0]">
                  Resume
                </dt>
                <dd>
                  {PROFILE.links.resume ? (
                    <a
                      href={PROFILE.links.resume}
                      download
                      className="editorial-link inline-flex min-h-10 items-center text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
                    >
                      Download PDF ↓
                    </a>
                  ) : (
                    <span className="text-[#A0A0A0]">
                      Add PDF in publication.ts
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Publication Metadata & Return to Cover */}
        <div className="mt-16 grid gap-6 border-t border-[#242424] pt-8 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A0A0A0] sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-4">
            <span>
              Typography: Cormorant Garamond, Plus Jakarta Sans, Space Mono
            </span>
          </div>
          <div className="sm:col-span-5">
            <span>
              Subject: {PROFILE.name} · {PROFILE.college} (Class of{" "}
              {PROFILE.graduationYear})
            </span>
          </div>
          <div className="sm:col-span-3 sm:text-right">
            <a
              href="#cover"
              className="editorial-link inline-flex min-h-10 items-center text-[#FFFFFF] focus-visible:outline-[#FFFFFF]"
            >
              Return to Cover ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
