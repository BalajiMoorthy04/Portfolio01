"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Scroll-driven horizon bridge between the Hero and About scenes.
 */
export function ScrollMarquee() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineScaleX = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [0.08, 1, 0.35]
  );
  const glowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [0.4, 0.4, 0.4] : [0.15, 0.7, 0.2]
  );
  const nodeRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [45, 45] : [0, 180]
  );
  const nodeScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reducedMotion ? [1, 1, 1] : [0.6, 1.15, 0.8]
  );

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative flex h-16 items-center justify-center overflow-hidden bg-gradient-to-b from-[#F7F5F0] to-[#EFECE4]"
    >
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute h-12 w-[min(760px,85vw)] rounded-full bg-gradient-to-r from-[#0F766E]/15 via-[#0D9488]/10 to-[#C2410C]/15 blur-2xl"
      />

      <motion.div
        style={{ scaleX: lineScaleX }}
        className="h-px w-[min(920px,88vw)] origin-center bg-gradient-to-r from-transparent via-[#0F766E]/45 to-transparent"
      />

      <motion.div
        style={{ rotate: nodeRotate, scale: nodeScale }}
        className="absolute h-2.5 w-2.5 border border-[#C2410C]/70 bg-[#F7F5F0]"
      />
    </div>
  );
}
