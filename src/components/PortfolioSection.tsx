"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  IndustryFilter,
  PROJECT_FILTERS,
  PROJECTS,
  ProjectItem,
} from "@/data/portfolio";
import { Reveal } from "./Reveal";
import PerspectiveTunnelHero from "./ui/perspective-tunnel-hero";

const TUNNEL_SLUGS = [
  "atelier-lorne",
  "crownbridge-advisory",
  "fareway",
  "futo-ride",
  "gulf-air-care",
  "emergency-plumber-dubai",
  "peter-ou-real-estate",
  "j-and-o-luxury-boutique",
  "rally-live-quiz-game",
];

function ProjectCard({
  project,
  index,
}: {
  project: ProjectItem;
  index: number;
}) {
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 5,
      rotateY: x * 5,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.article
      layout
      initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      style={prefersReduced ? undefined : { transformPerspective: 1000 }}
      animate={
        prefersReduced
          ? undefined
          : { rotateX: tilt.rotateX, rotateY: tilt.rotateY }
      }
      whileHover={prefersReduced ? undefined : { y: -5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E21]/85 transition-all duration-300 hover:border-[#305FF6]/70 hover:shadow-[0_22px_55px_rgba(48,95,246,0.16)]"
    >
      {/* Thumbnail with subtle zoom & overlay */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0A0A0D]"
      >
        <Image
          src={project.image}
          alt={project.alt}
          width={project.width}
          height={project.height}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="h-full w-full object-cover object-left-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/80 via-[#0A0A0D]/15 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"
        />
        <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-[#0A0A0D]/85 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
          {project.engagementType}
        </span>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#305FF6] mb-1.5">
            {project.industry}
          </div>
          <h3 className="font-[family-name:var(--font-syne)] text-lg sm:text-xl font-bold text-white mb-2">
            <Link
              href={`/projects/${project.slug}`}
              className="hover:text-[#305FF6] transition-colors"
            >
              {project.title}
            </Link>
          </h3>
          <p className="text-sm text-[#B5B5BE] leading-relaxed mb-4 line-clamp-3">
            {project.shortDescription}
          </p>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-[#0A0A0D]/80 px-2.5 py-1 text-[11px] font-medium text-[#B5B5BE]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between gap-2.5 border-t border-white/10 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-white hover:text-[#305FF6] transition-colors group/link"
          >
            <span>View Case Study</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#305FF6] transition-transform group-hover/link:translate-x-0.5" />
          </Link>

          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#305FF6] hover:bg-[#1D57CE] px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors"
            >
              <span>Live Preview</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function PortfolioSection() {
  const [filter, setFilter] = useState<IndustryFilter>("all");

  const tunnelProjects = TUNNEL_SLUGS.map((slug) =>
    PROJECTS.find((p) => p.slug === slug)
  ).filter((p): p is ProjectItem => Boolean(p));

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filters.includes(filter));

  return (
    <section id="portfolio" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Selected Work &amp; Case Studies
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Projects Across{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Real Industries
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Explore live web builds and interactive UI studies across real estate, construction, home services, e-commerce, and web applications. Open any project for the full case study.
          </p>
        </Reveal>

        {/* Interactive 3D Perspective Tunnel */}
        <PerspectiveTunnelHero
          projects={tunnelProjects}
          skipHref="#portfolio-grid"
        />

        {/* Industry Filters */}
        <div id="portfolio-grid" className="scroll-mt-24">
          <Reveal
            delay={0.05}
            className="flex flex-wrap items-center justify-center gap-2 mb-10"
          >
          {PROJECT_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 border cursor-pointer focus-visible:outline-2 focus-visible:outline-[#305FF6] ${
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
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </motion.div>
        </div>
      </div>
    </section>
  );
}
