"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ExternalLink, X } from "lucide-react";
import { PROJECTS, ProjectCategory, ProjectItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { MagneticButton } from "./MagneticButton";

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "web", label: "Websites" },
  { id: "app", label: "Web Apps" },
  { id: "design", label: "UI & Graphic Design" },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 7,
      rotateY: x * 7,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      layout
      initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.48,
        delay: Math.min(index * 0.07, 0.35),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        prefersReduced
          ? undefined
          : {
              transformPerspective: 900,
            }
      }
      animate={
        prefersReduced
          ? undefined
          : {
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      whileHover={prefersReduced ? undefined : { y: -6 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`View details for ${project.title}`}
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E21] cursor-pointer transition-all duration-300 hover:border-[#305FF6] hover:shadow-[0_0_32px_rgba(48,95,246,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6]"
    >
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Overlay: visible on mobile, revealed on hover on desktop */}
      <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#0A0A0D]/95 via-[#0A0A0D]/60 to-transparent p-5 sm:p-6 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100 transition-opacity duration-300">
        <h3 className="font-[family-name:var(--font-syne)] text-base sm:text-lg font-bold text-white mb-1">
          {project.title}
        </h3>
        <p className="text-xs sm:text-sm text-[#B5B5BE] mb-3">
          {project.subtitle}
        </p>

        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex flex-wrap gap-1.5">
            {project.cardTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#305FF6]/20 border border-[#305FF6]/40 px-2.5 py-0.5 text-[11px] font-semibold text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#305FF6] hover:bg-[#1D57CE] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg transition-all duration-200 md:translate-y-2 md:group-hover:translate-y-0"
            >
              <span>View Live Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#1E1E21] border border-white/20 px-3 py-1.5 text-xs font-semibold text-white md:translate-y-2 md:group-hover:translate-y-0 transition-transform duration-200">
              <span>View Preview</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#305FF6]" />
            </span>
          )}
        </div>
      </div>

      {/* Top right quick action icon */}
      <span
        aria-hidden="true"
        className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-[#305FF6] text-white shadow-md opacity-90 md:opacity-0 md:scale-75 md:group-hover:opacity-100 md:group-hover:scale-100 transition-all duration-300"
      >
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.article>
  );
}

export function PortfolioSection() {
  const prefersReduced = useReducedMotion();
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (selected) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selected]);

  return (
    <section id="portfolio" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            My Work
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Projects That{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Speak for Themselves
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Websites, web apps and designs I have built. Tap any card to see the details.
          </p>
        </Reveal>

        {/* Filter Pills */}
        <Reveal delay={0.08} className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer focus-visible:outline-2 focus-visible:outline-[#305FF6] ${
                  active
                    ? "bg-[#305FF6] border-[#305FF6] text-white shadow-[0_8px_24px_rgba(48,95,246,0.35)]"
                    : "bg-[#1E1E21]/80 border-white/10 text-[#B5B5BE] hover:border-[#305FF6]/60 hover:text-white"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </Reveal>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelected}
            />
          ))}
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
            className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-6"
          >
            <motion.div
              key="project-modal-panel"
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-white/15 bg-[#1E1E21] p-6 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="sticky top-0 float-right inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#0A0A0D] text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <h3
                id="modal-project-title"
                className="font-[family-name:var(--font-syne)] text-2xl font-extrabold text-white mb-3 pr-10"
              >
                {selected.title}
              </h3>

              <div className="flex flex-wrap gap-2 mb-6">
                {selected.modalTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#305FF6]/15 border border-[#305FF6]/30 px-3 py-1 text-xs font-semibold text-[#5d85ff]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mb-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0A0A0D]">
                <Image
                  src={selected.image}
                  alt={selected.alt}
                  width={selected.width}
                  height={selected.height}
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="space-y-5 mb-7">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-1.5">
                    The Problem
                  </h4>
                  <p className="text-sm text-[#B5B5BE] leading-relaxed">
                    {selected.problem}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-1.5">
                    The Solution
                  </h4>
                  <p className="text-sm text-[#B5B5BE] leading-relaxed">
                    {selected.solution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-2">
                    Process
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.process.map((step, i) => (
                      <span
                        key={step}
                        className="rounded-lg bg-[#0A0A0D] border border-white/10 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <span className="text-[#305FF6] mr-1">{i + 1}.</span>
                        {step}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-2">
                    Highlights
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.highlights.map((h) => (
                      <span
                        key={h}
                        className="rounded-lg bg-[#305FF6]/10 border border-[#305FF6]/25 px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {selected.url && (
                <MagneticButton
                  href={selected.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>View Live Site</span>
                  <ExternalLink className="h-4 w-4" />
                </MagneticButton>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
