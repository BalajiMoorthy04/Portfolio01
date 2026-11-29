"use client";

import React, { useEffect, useState } from "react";
import { CHAPTERS, ProjectCaseStudy } from "@/data/publication";
import { IndexNav } from "@/components/IndexNav";
import { CoverSection } from "@/sections/CoverSection";
import { SubjectSection } from "@/sections/SubjectSection";
import { SelectedWorkSection } from "@/sections/SelectedWorkSection";
import { ToolkitSection } from "@/sections/ToolkitSection";
import { FieldNotesSection } from "@/sections/FieldNotesSection";
import { RecordSection } from "@/sections/RecordSection";
import { ColophonSection } from "@/sections/ColophonSection";
import { ProjectCaseStudyModal } from "@/components/ProjectCaseStudyModal";

export function IndexPublication() {
  const [activeChapterId, setActiveChapterId] = useState("cover");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(
    null
  );

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (docHeight <= 0) {
        setScrollProgress(0);
      } else {
        setScrollProgress(Math.min(1, Math.max(0, scrollY / docHeight)));
      }

      // If at the bottom of the publication, activate Colophon
      if (docHeight > 0 && scrollY >= docHeight - 40) {
        setActiveChapterId(CHAPTERS[CHAPTERS.length - 1].id);
        return;
      }

      // Precise top-offset chapter tracking
      const probeY = window.innerHeight * 0.32;
      let current = CHAPTERS[0].id;
      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = chapter.id;
        }
      }
      setActiveChapterId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div className="min-h-dvh bg-[#FFFFFF] text-[#0A0A0A]">
      {/* Accessible Skip Link */}
      <a
        href="#main-publication"
        className="visually-hidden fixed left-4 top-4 z-50 border border-[#0A0A0A] bg-[#FFFFFF] px-4 py-2 font-mono text-xs uppercase tracking-widest text-[#0A0A0A]"
      >
        Skip to publication content
      </a>

      <IndexNav
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
      />

      <main id="main-publication">
        <CoverSection />
        <SubjectSection />
        <SelectedWorkSection onOpenProject={setActiveProject} />
        <ToolkitSection onOpenProject={setActiveProject} />
        <FieldNotesSection />
        <RecordSection onOpenProject={setActiveProject} />
      </main>

      <ColophonSection />

      <ProjectCaseStudyModal
        project={activeProject}
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
      />
    </div>
  );
}
