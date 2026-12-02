"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy, ExternalLink, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/publication";

export function ContactScene() {
  const [copied, setCopied] = useState(false);
  const reducedMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-[#EFECE4] px-5 pb-14 pt-24 sm:px-10 sm:pt-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#0F766E]/10 via-[#0D9488]/6 to-[#C2410C]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="rounded-3xl border border-black/10 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(20,24,32,0.14)] sm:p-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#0F766E]">
            05 {"//"} LET&apos;S CONNECT
          </p>

          <h2
            id="contact-heading"
            className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-[#141820] sm:text-6xl"
          >
            Open to data analytics roles,{" "}
            <span className="bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#C2410C] bg-clip-text text-transparent">
              collaborations &amp; building.
            </span>
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
            Currently pursuing B.Tech in Artificial Intelligence &amp; Data
            Science at {PROFILE.college} (Class of {PROFILE.graduationYear}).
            Reach out directly for internships, data projects, or conversations.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(15,118,110,0.45)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#0D9488] active:scale-[0.98]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{PROFILE.links.email}</span>
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-live="polite"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-black/15 bg-[#F7F5F0] px-5 py-3 font-mono text-xs font-medium text-[#141820] transition-all duration-200 hover:border-[#0F766E] active:scale-[0.98]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#0F766E]" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            {PROFILE.links.resume && (
              <a
                href={PROFILE.links.resume}
                download
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#C2410C]/35 bg-[#C2410C]/8 px-5 py-3 font-mono text-xs font-semibold text-[#C2410C] transition-all duration-200 hover:bg-[#C2410C]/15 active:scale-[0.98]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-black/10 pt-6 font-mono text-xs uppercase tracking-[0.16em]">
            {PROFILE.links.github && (
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 text-[#141820] transition-colors hover:text-[#0F766E]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}

            {PROFILE.links.linkedin && (
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 text-[#141820] transition-colors hover:text-[#0F766E]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </motion.div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#525866]">
          <span>
            {PROFILE.name} · {PROFILE.field}
          </span>
          <a
            href="#home"
            className="font-semibold text-[#141820] transition-colors hover:text-[#0F766E]"
          >
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
