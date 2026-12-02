"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import {
  FieldNoteEntry,
  PROJECTS,
  ProjectCaseStudy,
  TOOLKIT_CATEGORIES,
} from "@/data/publication";
import { FloatingNav, NAV_ITEMS } from "./FloatingNav";
import { HeroScene } from "./HeroScene";
import { ScrollMarquee } from "./ScrollMarquee";
import { AboutScene } from "./AboutScene";
import { ProjectsScene } from "./ProjectsScene";
import { SkillsScene } from "./SkillsScene";
import { ExperienceScene } from "./ExperienceScene";
import { ContactScene } from "./ContactScene";
import {
  CaseStudyDialog,
  CinematicDialog,
  FieldNoteDialog,
} from "./CaseStudyDialog";

export function CinematicPortfolio() {
  const [activeId, setActiveId] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeProject, setActiveProject] = useState<ProjectCaseStudy | null>(
    null
  );
  const [activeNote, setActiveNote] = useState<FieldNoteEntry | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedSkillId, setSelectedSkillId] = useState(
    TOOLKIT_CATEGORIES[0].id
  );
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!commandOpen) return;
    const raf = window.requestAnimationFrame(() => {
      searchInputRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(raf);
  }, [commandOpen]);

  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(
        docHeight <= 0 ? 0 : Math.min(1, Math.max(0, scrollY / docHeight))
      );

      if (docHeight > 0 && scrollY >= docHeight - 40) {
        setActiveId(NAV_ITEMS[NAV_ITEMS.length - 1].id);
        return;
      }

      const probeY = window.innerHeight * 0.35;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const commandItems = useMemo(() => {
    const list: { label: string; category: string; action: () => void }[] =
      NAV_ITEMS.map((item) => ({
        label: `Jump to ${item.label}`,
        category: "Section",
        action: () =>
          document.getElementById(item.id)?.scrollIntoView({ block: "start" }),
      }));

    PROJECTS.forEach((p) =>
      list.push({
        label: `Inspect ${p.title} Case Study & Simulator`,
        category: "Project",
        action: () => setActiveProject(p),
      })
    );

    TOOLKIT_CATEGORIES.forEach((t) =>
      list.push({
        label: `Skills: ${t.title} (${t.technologies.join(", ")})`,
        category: "Toolkit",
        action: () => {
          setSelectedSkillId(t.id);
          document.getElementById("skills")?.scrollIntoView({ block: "start" });
        },
      })
    );

    return list.filter((i) =>
      i.label.toLowerCase().includes(query.trim().toLowerCase())
    );
  }, [query]);

  return (
    <div className="min-h-dvh bg-[#F7F5F0] text-[#141820]">
      {/* Top Spring-Smoothed Scroll Progress Bar */}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#0F766E] to-[#C2410C]"
        />
      )}

      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-4 z-50 rounded-full bg-[#0F766E] px-4 py-2 font-mono text-xs font-semibold text-white"
      >
        Skip to content
      </a>

      <FloatingNav
        activeId={activeId}
        scrollProgress={scrollProgress}
        onOpenCommand={() => setCommandOpen(true)}
      />

      {/* Right-Edge Scroll Chapter Rail (Desktop) */}
      <aside
        aria-label="Section scroll rail"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = item.id === activeId;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-[0.18em] transition-opacity ${
                  active
                    ? "font-semibold text-[#0F766E] opacity-100"
                    : "text-[#525866] opacity-0 group-hover:opacity-100"
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all ${
                  active
                    ? "h-2.5 w-2.5 bg-[#0F766E] shadow-[0_0_10px_rgba(15,118,110,0.5)]"
                    : "h-1.5 w-1.5 bg-black/20 group-hover:bg-[#C2410C]"
                }`}
              />
            </a>
          );
        })}
      </aside>

      <main id="main-content">
        <HeroScene />
        <ScrollMarquee />
        <AboutScene />
        <ProjectsScene
          onOpenProject={setActiveProject}
          onOpenNote={setActiveNote}
        />
        <SkillsScene
          selectedId={selectedSkillId}
          onSelectId={setSelectedSkillId}
        />
        <ExperienceScene onOpenProject={setActiveProject} />
      </main>

      <ContactScene />

      <CaseStudyDialog
        project={activeProject}
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
      />

      <FieldNoteDialog
        note={activeNote}
        open={activeNote !== null}
        onClose={() => setActiveNote(null)}
      />

      <CinematicDialog
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        eyebrow="QUICK JUMP · ⌘K"
        title="Navigate Portfolio"
      >
        <div className="space-y-4">
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0F766E]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search sections, projects, or skills"
              placeholder="Search sections, DARKWAVE, SQL, Python..."
              className="w-full rounded-xl border border-black/15 bg-[#F7F5F0] py-3 pl-10 pr-4 font-mono text-sm text-[#141820] placeholder:text-[#525866] focus:border-[#0F766E] focus:outline-none"
            />
          </div>

          {commandItems.length === 0 ? (
            <p className="rounded-xl border border-black/10 bg-[#F7F5F0] px-4 py-6 text-center font-mono text-xs text-[#525866]">
              No matching sections, projects, or skills found.
            </p>
          ) : (
            <ul className="max-h-[45dvh] space-y-2 overflow-y-auto">
              {commandItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      setCommandOpen(false);
                      setQuery("");
                      item.action();
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-black/10 bg-[#F7F5F0]/75 px-4 py-3 text-left transition-colors hover:border-[#0F766E]/50 hover:bg-white"
                  >
                    <div>
                      <p className="text-sm font-medium text-[#141820]">
                        {item.label}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#0F766E]">
                        {item.category}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[#525866]" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CinematicDialog>
    </div>
  );
}
