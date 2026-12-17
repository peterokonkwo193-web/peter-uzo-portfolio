"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Eye, Sparkles } from "lucide-react";
import { HERO_CAPABILITIES, PROJECTS } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { MagneticButton } from "./MagneticButton";

const HEADLINE_PART_1 = ["I", "Build", "High", "Converting"];
const HEADLINE_ACCENT = ["Websites", "&", "AI", "Powered"];
const HEADLINE_PART_2 = ["Web", "Applications", "for", "Growing", "Businesses."];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoScrollY = useTransform(scrollYProgress, [0, 1], [0, 44]);
  const bgScrollY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const parallaxX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const parallaxY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx * 16);
    mouseY.set(ny * 16);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Subtle architectural gradient & grid */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgScrollY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="hero-glow-anim absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[min(920px,120vw)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(48,95,246,0.2)_0%,rgba(29,87,206,0.08)_45%,transparent_72%)] blur-2xl" />
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_40%,black_0%,transparent_100%)]" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-2 rounded-full border border-[#305FF6]/30 bg-[#1E1E21]/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#305FF6]" />
              <span>Peter Uzo · AI Web Developer</span>
              <span className="hidden sm:inline text-[#6B6B73]">|</span>
              <span className="hidden sm:inline text-[#B5B5BE] font-medium">
                Business Websites &amp; Web Applications
              </span>
            </motion.div>

            {/* Word-by-word animated headline */}
            <h1 className="font-[family-name:var(--font-syne)] text-[1.85rem] sm:text-4xl lg:text-[2.65rem] xl:text-[3.05rem] font-extrabold leading-[1.12] tracking-tight text-white mb-5">
              {HEADLINE_PART_1.map((word, idx) => (
                <span
                  key={word + idx}
                  className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.18 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {HEADLINE_ACCENT.map((word, idx) => (
                <span
                  key={word + idx}
                  className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                >
                  <motion.span
                    className="inline-block bg-gradient-to-r from-[#305FF6] via-[#6b8fff] to-[#1D57CE] bg-clip-text text-transparent"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.18 + (HEADLINE_PART_1.length + idx) * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {HEADLINE_PART_2.map((word, idx) => (
                <span
                  key={word + idx}
                  className="inline-block overflow-hidden mr-[0.26em] align-bottom"
                >
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay:
                        0.18 +
                        (HEADLINE_PART_1.length + HEADLINE_ACCENT.length + idx) *
                          0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.55 }}
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-[#B5B5BE] leading-relaxed mb-8"
            >
              I help businesses, startups, and brands turn ideas into powerful digital experiences through modern website development, AI powered applications, and conversion focused design.
            </motion.p>

            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.68 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 mb-10"
            >
              <MagneticButton
                href="#contact"
                variant="primary"
                className="w-full sm:w-auto"
              >
                <span>Let&apos;s Build Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton
                href="#portfolio"
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Eye className="h-4 w-4" />
                <span>Explore My Work</span>
              </MagneticButton>
            </motion.div>

            {/* Credible Capability Pillars (replaces exaggerated placeholder counts) */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.78 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {HERO_CAPABILITIES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 px-3.5 py-4 text-left backdrop-blur-sm transition-colors duration-200 hover:border-[#305FF6]/50"
                >
                  <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#305FF6]/15 text-[#305FF6]">
                    <IconByName name={item.icon} className="h-4 w-4" />
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.title}
                  </div>
                  <div className="mt-1 text-[11px] text-[#B5B5BE]">
                    {item.subtitle}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Portrait & Selected Featured Previews */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col items-center">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, x: 32, scale: 0.95 }}
              animate={prefersReduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={
                prefersReduced
                  ? undefined
                  : {
                      y: photoScrollY,
                      x: parallaxX,
                    }
              }
              className="relative flex flex-col items-center"
            >
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#305FF6]/25 via-[#1D57CE]/15 to-transparent blur-3xl"
              />

              <motion.div
                style={prefersReduced ? undefined : { y: parallaxY }}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex items-center justify-center"
                >
                  <motion.div
                    aria-hidden="true"
                    animate={prefersReduced ? undefined : { rotate: 360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="h-56 w-56 sm:h-76 sm:w-76 xl:h-[360px] xl:w-[360px] rounded-full border border-[#305FF6]/30 p-3 flex items-center justify-center"
                  >
                    <div className="h-full w-full rounded-full border border-dashed border-[#1D57CE]/35" />
                  </motion.div>

                  <div className="absolute h-44 w-44 sm:h-64 sm:w-64 xl:h-[304px] xl:w-[304px] overflow-hidden rounded-full border-2 border-[#305FF6]/45 bg-[#1E1E21] shadow-[0_24px_70px_rgba(48,95,246,0.24)]">
                    <Image
                      src="/assets/peter-avatar.jpg"
                      alt="Peter Uzo, AI Web Developer at Peter Studio"
                      width={560}
                      height={560}
                      priority
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  {/* Role callouts on desktop */}
                  <div className="hidden md:flex items-center gap-2 absolute top-3 -right-4 rounded-xl border border-white/15 bg-[#1E1E21]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md shadow-lg">
                    <span className="h-2 w-2 rounded-full bg-[#305FF6]" />
                    AI Web Developer
                  </div>

                  <div className="hidden md:flex items-center gap-2 absolute bottom-8 -left-4 rounded-xl border border-white/15 bg-[#1E1E21]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md shadow-lg">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Available for Projects
                  </div>
                </motion.div>
              </motion.div>

              {/* Selected Live Project Previews strip */}
              <div className="mt-7 w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3">
                {featuredProjects.map((project) => (
                  <Link
                    key={project.slug}
                    href={`/projects/${project.slug}`}
                    className="group flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#1E1E21]/85 p-2.5 backdrop-blur-md transition-all hover:border-[#305FF6]/60"
                  >
                    <div className="relative h-10 w-14 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-[#0A0A0D]">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={160}
                        height={100}
                        className="h-full w-full object-cover object-left-top"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-white group-hover:text-[#305FF6] transition-colors leading-snug">
                        {project.title}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] text-[#B5B5BE]">
                        <span>Case Study</span>
                        <ArrowUpRight className="h-3 w-3 text-[#305FF6]" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
