"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/publication";
import { HeroBackdropAnimation } from "./HeroBackdropAnimation";

export function HeroScene() {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ["0%", "0%"] : ["0%", "18%"]
  );
  const bgScale = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [1.0, 1.0] : [1.02, 1.12]
  );
  const bgRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [0, -2]
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? ["0%", "0%"] : ["0%", "-12%"]
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.78],
    reducedMotion ? [1, 1] : [1, 0.2]
  );

  return (
    <section
      id="home"
      ref={containerRef}
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh w-full items-end overflow-hidden bg-[#F7F5F0] px-5 pb-12 pt-24 sm:px-10 sm:pb-20 sm:pt-28"
    >
      {/* Bright Warm Alabaster & Soft Sunlit Sage Backdrop */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute inset-0 bg-[#F7F5F0]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_70%_at_75%_35%,rgba(15,118,110,0.09),transparent_65%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(217,119,6,0.08),transparent_55%)]" />
      </motion.div>

      {/* Seamless Edge-Blended Daylight Portrait */}
      <motion.div
        aria-hidden="true"
        style={{ y: bgY, rotate: bgRotate }}
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-full lg:block lg:w-[72%]"
      >
        <Image
          src={PROFILE.portraitUrl}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 72vw, 100vw"
          className="object-cover object-[65%_58%] opacity-95 brightness-[1.03] contrast-[1.02] saturate-[1.02] [mask-image:linear-gradient(to_right,transparent_0%,rgba(0,0,0,0.22)_22%,rgba(0,0,0,0.88)_50%,#000_78%,transparent_100%)]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#F7F5F0] via-[#F7F5F0]/10 to-[#F7F5F0]/55" />
      </motion.div>

      {/* Subtle Interactive Daylight Motes */}
      <HeroBackdropAnimation />

      {/* Balanced Editorial Hero Composition */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl"
      >
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5 lg:col-span-6"
          >
            {/* Mobile-only Seamless Portrait */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl lg:hidden">
              <Image
                src={PROFILE.portraitUrl}
                alt={`Portrait of ${PROFILE.name}`}
                fill
                priority
                sizes="(max-width: 1023px) 320px, 1px"
                className="scale-[1.04] object-cover object-[50%_62%] brightness-[1.02] contrast-[1.02] [mask-image:radial-gradient(ellipse_85%_88%_at_50%_45%,#000_62%,transparent_100%)]"
              />
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-[#0F766E]/25 bg-white/85 px-4 py-1.5 shadow-sm backdrop-blur-md">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-[#0F766E]"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B45309]">
                AI &amp; Data Science · Class of {PROFILE.graduationYear}
              </span>
            </div>

            <h1
              id="hero-title"
              className="font-display text-[clamp(2.8rem,7.2vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.03em] text-[#141820]"
            >
              {PROFILE.name}
            </h1>

            <p className="max-w-lg font-display text-lg font-semibold uppercase tracking-[0.04em] text-[#0F766E] sm:text-xl">
              Aspiring Data Analyst &amp; Builder of Practical Intelligent Systems
            </p>

            <p className="max-w-md text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Exploring data, analytical reasoning, and practical intelligent
              systems—from SQL &amp; Python workflows to embedded concepts like
              DARKWAVE.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="group inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#0F766E] px-7 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(15,118,110,0.45)] transition-all duration-200 hover:scale-[1.02] hover:bg-[#0D9488] active:scale-[0.98]"
              >
                <span>Explore My Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-12 items-center gap-2.5 rounded-full border border-black/15 bg-white/85 px-7 py-3 text-sm font-medium tracking-wide text-[#141820] shadow-sm backdrop-blur-md transition-all duration-200 hover:border-[#C2410C]/60 hover:bg-white active:scale-[0.98]"
              >
                Let&apos;s Connect
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-14 flex items-center justify-between border-t border-black/10 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#525866]">
          <span>{PROFILE.college}</span>
          <a
            href="#about"
            className="group inline-flex items-center gap-2 text-[#141820] transition-colors hover:text-[#0F766E]"
          >
            <span>Scroll</span>
            <motion.span
              aria-hidden="true"
              animate={reducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={
                reducedMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: "easeInOut" }
              }
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
