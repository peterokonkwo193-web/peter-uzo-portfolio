"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  useMotionValue,
  useSpring,
  MotionValue,
} from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { ProjectItem } from "@/data/portfolio";

interface TunnelCardData {
  project: ProjectItem;
  angleCos: number;
  angleSin: number;
  radiusFactorX: number;
  radiusFactorY: number;
  rotationZ: number;
  index: number;
}

const SPRING_CONFIG = { stiffness: 60, damping: 25, mass: 0.5 };

interface StageDimensions {
  width: number;
  height: number;
  isMobile: boolean;
}

function useCameraParallax(enabled: boolean) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  useEffect(() => {
    if (!enabled) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(hover: none)").matches
    ) {
      return;
    }
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth - 0.5) * 2);
      rawY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [enabled, rawX, rawY]);

  return { x, y };
}

interface TunnelCardProps {
  card: TunnelCardData;
  progress: MotionValue<number>;
  pointer: { x: MotionValue<number>; y: MotionValue<number> };
  total: number;
  stage: StageDimensions;
}

function TunnelCard({
  card,
  progress,
  pointer,
  total,
  stage,
}: TunnelCardProps) {
  const staggerSpan = 0.52;
  const start = (card.index / total) * (1 - staggerSpan);
  const end = start + staggerSpan;

  const localProgress = useTransform(progress, [start, end], [0, 1]);

  const farZ = stage.isMobile ? -1050 : -1600;
  const nearZ = stage.isMobile ? 320 : 480;
  const z = useTransform(localProgress, [0, 1], [farZ, nearZ]);

  const opacity = useTransform(
    localProgress,
    [0, 0.16, 0.82, 0.98],
    [0, 1, 1, 0]
  );

  const pointerEvents = useTransform(opacity, (val) =>
    val > 0.22 ? "auto" : "none"
  );

  const cardWidth = stage.isMobile
    ? Math.max(145, Math.min(195, stage.width * 0.42))
    : Math.max(210, Math.min(290, stage.width * 0.2));

  const baseX = card.angleCos * (stage.width * card.radiusFactorX);
  const baseY = card.angleSin * (stage.height * card.radiusFactorY);
  const panStrength = stage.isMobile ? 12 : 40;

  const transform = useTransform(
    [z, pointer.x, pointer.y],
    ([currZ, px, py]: number[]) => {
      const offsetX = baseX - px * panStrength;
      const offsetY = baseY - py * panStrength;
      return `translate3d(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px), ${currZ}px) rotateZ(${card.rotationZ}deg)`;
    }
  );

  return (
    <motion.div
      style={{
        width: cardWidth,
        transform,
        opacity,
        pointerEvents,
        zIndex: card.index + 1,
      }}
      className="absolute left-1/2 top-1/2 aspect-[4/3] will-change-transform select-none"
    >
      <Link
        href={`/projects/${card.project.slug}`}
        aria-label={`View ${card.project.title} case study`}
        className="group relative block h-full w-full overflow-hidden rounded-2xl bg-[#1E1E21] shadow-2xl shadow-black/90 ring-1 ring-white/15 transition-all duration-300 hover:ring-[#305FF6] hover:shadow-[0_0_35px_rgba(48,95,246,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6]"
      >
        <Image
          src={card.project.image}
          alt={card.project.alt}
          width={card.project.width}
          height={card.project.height}
          sizes={stage.isMobile ? "195px" : "290px"}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-left-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/95 via-[#0A0A0D]/35 to-transparent flex flex-col justify-end p-3.5 sm:p-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6b8fff] mb-0.5 truncate">
            {card.project.industry}
          </span>
          <div className="flex items-center justify-between gap-2">
            <span className="font-[family-name:var(--font-syne)] text-xs sm:text-sm font-bold text-white truncate">
              {card.project.title}
            </span>
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#305FF6] text-white transition-transform duration-200 group-hover:scale-110">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export interface PerspectiveTunnelHeroProps {
  projects: ProjectItem[];
  skipHref?: string;
}

export default function PerspectiveTunnelHero({
  projects,
  skipHref = "#portfolio-grid",
}: PerspectiveTunnelHeroProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const [stage, setStage] = useState<StageDimensions>({
    width: 1440,
    height: 900,
    isMobile: false,
  });

  useEffect(() => {
    const updateDimensions = () => {
      setStage({
        width: window.innerWidth,
        height: window.innerHeight,
        isMobile: window.innerWidth < 768,
      });
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  const tunnelCards = useMemo<TunnelCardData[]>(() => {
    return projects.map((project, i) => {
      const goldenAngle = i * 137.5 * (Math.PI / 180);
      const radiusFactorX = stage.isMobile
        ? 0.27 + (i % 2) * 0.09
        : 0.28 + (i % 3) * 0.08;
      const radiusFactorY = stage.isMobile
        ? 0.25 + (i % 2) * 0.1
        : 0.25 + (i % 2) * 0.09;

      return {
        project,
        angleCos: Math.cos(goldenAngle),
        angleSin: Math.sin(goldenAngle),
        radiusFactorX,
        radiusFactorY,
        rotationZ: (i % 2 === 0 ? 1 : -1) * (2 + (i % 4) * 1.5),
        index: i,
      };
    });
  }, [projects, stage.isMobile]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.0005,
  });

  const pointer = useCameraParallax(!reduce && !stage.isMobile);

  const titleScale = useTransform(smoothProgress, [0, 0.5, 1], [0.85, 1, 1.18]);
  const titleOpacity = useTransform(
    smoothProgress,
    [0, 0.12, 0.55, 0.92],
    [0.95, 1, 0.35, 0.12]
  );
  const promptOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const progressBarScaleX = useTransform(smoothProgress, [0, 1], [0, 1]);

  const jumpToIndex = (idx: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetFraction =
      projects.length <= 1 ? 0.5 : (idx + 0.35) / projects.length;
    window.scrollTo({
      top: docTop + scrollable * targetFraction,
      behavior: "smooth",
    });
  };

  // Reduced-motion accessible alternative: clean static showcase grid
  if (reduce) {
    return (
      <div className="mb-14 rounded-3xl border border-white/10 bg-[#1E1E21]/50 p-6 sm:p-10">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#305FF6] mb-2">
            Selected Projects
          </p>
          <h3 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl font-extrabold text-white">
            Explore My Work
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group relative flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0A0A0D]/85 p-3 transition-colors hover:border-[#305FF6]"
            >
              <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10">
                <Image
                  src={project.image}
                  alt={project.alt}
                  width={project.width}
                  height={project.height}
                  sizes="96px"
                  loading="lazy"
                  className="h-full w-full object-cover object-left-top"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold text-[#305FF6] truncate">
                  {project.industry}
                </div>
                <div className="font-[family-name:var(--font-syne)] text-sm font-bold text-white truncate">
                  {project.title}
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#305FF6]" />
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={runwayRef}
      aria-label="3D interactive project tunnel"
      className="relative mb-16 h-[220vh] md:h-[260vh]"
    >
      {/* Sticky viewport stage: scroll drives tunnel naturally without trapping wheel */}
      <div
        className="sticky top-[72px] sm:top-[84px] h-[calc(100svh-84px)] sm:h-[calc(100svh-100px)] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#0A0A0D] text-white select-none flex items-center justify-center shadow-[0_24px_80px_rgba(0,0,0,0.6)]"
        style={{
          perspective: stage.isMobile ? "850px" : "1200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Subtle Peter Studio Grid & Electric Blue Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(48,95,246,0.22)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_50%,#000_55%,transparent_100%)] opacity-65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(48,95,246,0.18)_0%,rgba(29,87,206,0.06)_42%,transparent_72%)]"
        />

        {/* Depth Ring Guides */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[44vmin] w-[44vmin] rounded-full border border-[#305FF6]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-[74vmin] w-[74vmin] rounded-full border border-dashed border-white/10"
        />

        {/* Central Anchor Typography */}
        <motion.div
          style={{ scale: titleScale, opacity: titleOpacity }}
          className="pointer-events-none z-0 flex flex-col items-center text-center px-6 max-w-xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#305FF6] mb-3">
            Selected Projects
          </p>
          <h3 className="font-[family-name:var(--font-syne)] text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[0.95] bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-transparent">
            EXPLORE
            <br />
            MY WORK.
          </h3>
          <p className="mt-4 max-w-[38ch] text-xs sm:text-sm text-[#B5B5BE] leading-relaxed">
            Scroll through recent builds in 3D space and click any project card to open its full case study.
          </p>
        </motion.div>

        {/* 3D Z-Space Plane */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {tunnelCards.map((card) => (
            <TunnelCard
              key={card.project.slug}
              card={card}
              progress={smoothProgress}
              pointer={pointer}
              total={tunnelCards.length}
              stage={stage}
            />
          ))}
        </div>

        {/* Bottom HUD: Scroll Prompt, Interactive Project Dots & Skip Control */}
        <div className="pointer-events-auto absolute bottom-4 sm:bottom-6 left-4 right-4 z-30 flex flex-col items-center gap-3">
          <motion.div
            style={{ opacity: promptOpacity }}
            className="pointer-events-none flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B5B5BE]"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5 text-[#305FF6] animate-bounce" />
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/10 bg-[#1E1E21]/85 px-4 py-2 backdrop-blur-md">
            {/* Project jump dots for keyboard & click navigation */}
            <div className="flex items-center gap-1.5" role="group" aria-label="Jump to project in tunnel">
              {projects.map((p, idx) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => jumpToIndex(idx)}
                  title={p.title}
                  aria-label={`Focus ${p.title}`}
                  className="h-2.5 w-2.5 rounded-full bg-white/25 hover:bg-[#305FF6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6] transition-colors cursor-pointer"
                />
              ))}
            </div>

            <span aria-hidden="true" className="h-3.5 w-px bg-white/15" />

            <a
              href={skipHref}
              className="text-[11px] font-semibold text-white hover:text-[#305FF6] transition-colors"
            >
              Filter Grid ↓
            </a>
          </div>

          {/* Tunnel progress bar */}
          <div
            aria-hidden="true"
            className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10"
          >
            <motion.div
              style={{ scaleX: progressBarScaleX }}
              className="h-full origin-left rounded-full bg-[#305FF6]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
