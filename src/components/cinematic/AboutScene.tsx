"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { PROFILE } from "@/data/publication";

export function AboutScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const portraitY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ["0%", "0%"] : ["6%", "-5%"]
  );
  const portraitScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [0.96, 1.01, 1.04]
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-[#EFECE4] px-5 py-24 sm:px-10 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#0F766E]/8 blur-[120px]"
      />

      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14"
        >
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#0F766E]">
                01 {"//"} MY STORY
              </p>
              <h2
                id="about-heading"
                className="font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-[#141820] sm:text-6xl"
              >
                Curiosity turned into{" "}
                <span className="bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#C2410C] bg-clip-text text-transparent">
                  tangible systems.
                </span>
              </h2>
            </div>

            <p className="text-base leading-relaxed text-[#374151] sm:text-lg">
              {PROFILE.shortBio}
            </p>

            <blockquote className="rounded-2xl border border-[#0F766E]/20 bg-white/90 p-6 shadow-sm">
              <p className="font-display text-xl italic leading-snug text-[#B45309] sm:text-2xl">
                &ldquo;{PROFILE.philosophy}&rdquo;
              </p>
            </blockquote>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/8 bg-white/90 p-5 shadow-sm">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#0F766E]">
                  Technical Interests
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                  {PROFILE.interests.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0F766E]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-black/8 bg-white/90 p-5 shadow-sm">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C2410C]">
                  Current Focus
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-[#4B5563]">
                  {PROFILE.currentFocus.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C2410C]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <motion.div
            style={{ y: portraitY, scale: portraitScale }}
            className="relative lg:col-span-5"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={PROFILE.subjectPortraitUrl}
                alt={`${PROFILE.name} — ${PROFILE.field}`}
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="scale-[1.04] object-cover object-[45%_58%] brightness-[1.03] contrast-[1.02] [mask-image:radial-gradient(ellipse_78%_80%_at_50%_52%,#000_42%,transparent_94%)]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#EFECE4] via-transparent to-[#EFECE4]/50" />
              <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between rounded-2xl border border-black/10 bg-white/85 px-4 py-3 shadow-sm backdrop-blur-md">
                <div>
                  <p className="font-display text-sm font-semibold text-[#141820]">
                    {PROFILE.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#525866]">
                    {PROFILE.college}
                  </p>
                </div>
                <span className="rounded-full border border-[#C2410C]/35 bg-[#C2410C]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase text-[#C2410C]">
                  2028
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
