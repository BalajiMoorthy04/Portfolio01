"use client";

import React, { useEffect, useRef } from "react";

interface ScrollParallaxProps {
  children: React.ReactNode;
  /** Parallax intensity in px (positive = moves slower, negative = moves faster) */
  depth?: number;
  /** Enable subtle velocity-driven spring jiggle on scroll */
  jiggle?: boolean;
  className?: string;
}

/**
 * 60fps ref-driven scroll parallax & spring-damped inertia ("jiggle")
 * inspired by cinematic scroll-linked editorial sites.
 * Strictly disabled when prefers-reduced-motion: reduce is active.
 */
export function ScrollParallax({
  children,
  depth = 18,
  jiggle = true,
  className = "",
}: ScrollParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let lastScrollY = window.scrollY;
    let smoothVel = 0;
    let smoothY = 0;
    let rafId = 0;

    const tick = () => {
      const currentY = window.scrollY;
      const rawVel = currentY - lastScrollY;
      lastScrollY = currentY;

      // Spring-damped velocity for organic jiggle that settles smoothly
      smoothVel += (rawVel - smoothVel) * 0.14;
      if (Math.abs(smoothVel) < 0.02) smoothVel = 0;

      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight || 900;
      // Normalized -1 (top) to +1 (bottom) relative to viewport center
      const centerOffset =
        (rect.top + rect.height * 0.5 - viewH * 0.5) / viewH;
      const targetParallax = Math.max(-1, Math.min(1, centerOffset)) * depth;

      smoothY += (targetParallax - smoothY) * 0.12;

      const clampedVel = Math.max(-45, Math.min(45, smoothVel));
      const rot = jiggle ? clampedVel * 0.035 : 0;
      const skew = jiggle ? clampedVel * 0.014 : 0;
      const stretch = jiggle ? 1 + Math.min(0.025, Math.abs(clampedVel) * 0.0006) : 1;

      el.style.transform = `translate3d(0, ${smoothY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) skewY(${skew.toFixed(2)}deg) scale(${stretch.toFixed(4)})`;

      if (Math.abs(smoothVel) > 0.02 || Math.abs(targetParallax - smoothY) > 0.05) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    // Initial position
    rafId = window.requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      el.style.transform = "";
    };
  }, [depth, jiggle]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}
