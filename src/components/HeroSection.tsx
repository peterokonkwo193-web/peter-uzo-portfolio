"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Calendar, Eye, Zap } from "lucide-react";
import { BOOKING_URL, HERO_STATS } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { AnimatedCounter } from "./AnimatedCounter";

const HEADLINE_WORDS_LEFT = ["Helping", "Businesses", "Grow", "Through"];
const HEADLINE_WORDS_ACCENT = ["High-Converting"];
const HEADLINE_WORDS_RIGHT = ["Websites", "&", "Professional", "Design"];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const photoScrollY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const bgScrollY = useTransform(scrollYProgress, [0, 1], [0, 80]);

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
    mouseX.set(nx * 18);
    mouseY.set(ny * 18);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      {/* Animated gradient & subtle grid behind hero */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: bgScrollY }}
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="hero-glow-anim absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[min(920px,120vw)] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(48,95,246,0.24)_0%,rgba(29,87,206,0.1)_45%,transparent_72%)] blur-2xl" />
        <div className="hidden md:block absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_75%_75%_at_50%_40%,black_0%,transparent_100%)]" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 order-2 lg:order-1 text-center lg:text-left">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#305FF6]/30 bg-[#1E1E21]/90 px-4 py-2 text-xs sm:text-sm font-semibold text-white mb-6"
            >
              <Zap className="h-3.5 w-3.5 text-[#305FF6]" />
              <span>Web Developer · Vibe Coder · Graphic Designer</span>
            </motion.div>

            {/* Word-by-word animated headline */}
            <h1 className="font-[family-name:var(--font-syne)] text-[1.75rem] sm:text-4xl lg:text-[2.6rem] xl:text-[3rem] font-extrabold leading-[1.13] tracking-tight text-white mb-5">
              {HEADLINE_WORDS_LEFT.map((word, idx) => (
                <span key={word + idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.25 + idx * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {HEADLINE_WORDS_ACCENT.map((word, idx) => (
                <span key={word + idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                  <motion.span
                    className="inline-block bg-gradient-to-r from-[#305FF6] via-[#5d85ff] to-[#1D57CE] bg-clip-text text-transparent"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.25 + (HEADLINE_WORDS_LEFT.length + idx) * 0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
              {HEADLINE_WORDS_RIGHT.map((word, idx) => (
                <span key={word + idx} className="inline-block overflow-hidden mr-[0.26em] align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={prefersReduced ? undefined : { y: "100%", opacity: 0 }}
                    animate={prefersReduced ? undefined : { y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay:
                        0.25 +
                        (HEADLINE_WORDS_LEFT.length + HEADLINE_WORDS_ACCENT.length + idx) *
                          0.055,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.65 }}
              className="mx-auto lg:mx-0 max-w-xl text-base sm:text-lg text-[#B5B5BE] leading-relaxed mb-8"
            >
              I design stunning brands and build conversion-focused websites that help businesses attract more customers, generate leads, and increase revenue.
            </motion.p>

            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.78 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5 mb-9"
            >
              <MagneticButton
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full sm:w-auto"
              >
                <Calendar className="h-4 w-4" />
                Book a Free Call
              </MagneticButton>
              <MagneticButton
                href="#portfolio"
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Eye className="h-4 w-4" />
                View My Work
              </MagneticButton>
            </motion.div>

            {/* Stats grid */}
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 22 }}
              animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.9 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3"
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-[#1E1E21]/75 px-3 py-4 text-center backdrop-blur-sm transition-colors duration-200 hover:border-[#305FF6]/60"
                >
                  <div className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-white">
                    <span className="text-[#305FF6]">
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#6B6B73]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Photo */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, x: 36, scale: 0.94 }}
              animate={prefersReduced ? undefined : { opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={
                prefersReduced
                  ? undefined
                  : {
                      y: photoScrollY,
                      x: parallaxX,
                    }
              }
              className="relative flex items-center justify-center"
            >
              {/* Outer Electric Blue Glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full bg-gradient-to-tr from-[#305FF6]/30 via-[#1D57CE]/20 to-transparent blur-3xl"
              />

              <motion.div
                style={prefersReduced ? undefined : { y: parallaxY }}
                className="relative flex items-center justify-center"
              >
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  className="relative flex items-center justify-center"
                >
                {/* Rotating subtle ring */}
                <motion.div
                  aria-hidden="true"
                  animate={prefersReduced ? undefined : { rotate: 360 }}
                  transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                  className="h-60 w-60 sm:h-80 sm:w-80 xl:h-[390px] xl:w-[390px] rounded-full border border-[#305FF6]/30 p-3 flex items-center justify-center"
                >
                  <div className="h-full w-full rounded-full border border-dashed border-[#1D57CE]/40" />
                </motion.div>

                {/* Photo circle */}
                <div className="absolute h-48 w-48 sm:h-68 sm:w-68 xl:h-[330px] xl:w-[330px] overflow-hidden rounded-full border-2 border-[#305FF6]/50 bg-[#1E1E21] shadow-[0_24px_70px_rgba(48,95,246,0.28)]">
                  <Image
                    src="/assets/peter-avatar.jpg"
                    alt="Peter Okonkwo"
                    width={560}
                    height={560}
                    priority
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                {/* Desktop floating role tags */}
                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="hidden md:flex items-center gap-2 absolute top-4 -right-4 rounded-xl border border-white/15 bg-[#1E1E21]/90 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-lg"
                >
                  <span className="h-2 w-2 rounded-full bg-[#305FF6]" />
                  Web Developer
                </motion.div>

                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
                  className="hidden md:flex items-center gap-2 absolute bottom-10 -left-6 rounded-xl border border-white/15 bg-[#1E1E21]/90 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-lg"
                >
                  <span className="h-2 w-2 rounded-full bg-[#1D57CE]" />
                  Graphic Designer
                </motion.div>

                <motion.div
                  animate={prefersReduced ? undefined : { y: [0, -7, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                  className="hidden md:flex items-center gap-2 absolute top-1/2 -right-8 rounded-xl border border-white/15 bg-[#1E1E21]/90 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md shadow-lg"
                >
                  <span className="h-2 w-2 rounded-full bg-white" />
                  Vibe Coder
                </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
