"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { Reveal } from "./Reveal";

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 78%", "end 68%"],
  });

  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="process"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-y border-white/5"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            How I Work
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Process
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            A clear, structured approach that ensures every project is delivered on time, on brief, and beyond expectations.
          </p>
        </Reveal>

        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Base timeline track */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-3 sm:left-4 w-[2px] rounded-full bg-white/10"
          />

          {/* Scroll-drawing Electric Blue line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: prefersReduced ? 1 : lineProgress }}
            className="absolute top-3 bottom-3 left-3 sm:left-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-[#305FF6] via-[#5d85ff] to-[#1D57CE] shadow-[0_0_14px_rgba(48,95,246,0.7)]"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.num}
                initial={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, y: 24, borderColor: "rgba(255,255,255,0.1)" }
                }
                whileInView={
                  prefersReduced
                    ? undefined
                    : { opacity: 1, y: 0, borderColor: "rgba(48,95,246,0.45)" }
                }
                viewport={{ once: true, amount: 0.35 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className="group relative rounded-2xl border border-white/10 bg-[#1E1E21]/85 p-6 sm:p-7 transition-shadow duration-300 hover:shadow-[0_16px_45px_rgba(48,95,246,0.15)]"
              >
                {/* Glowing step node on left track */}
                <motion.span
                  aria-hidden="true"
                  initial={prefersReduced ? undefined : { scale: 0.6, opacity: 0.3 }}
                  whileInView={prefersReduced ? undefined : { scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className={`absolute -left-[27px] sm:-left-[41px] top-7 h-3.5 w-3.5 rounded-full border-2 border-[#0A0A0D] bg-[#305FF6] shadow-[0_0_14px_rgba(48,95,246,0.9)] ${
                    idx % 2 !== 0 ? "md:hidden" : ""
                  }`}
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-5 font-[family-name:var(--font-syne)] text-4xl font-extrabold text-[#305FF6]/15 group-hover:text-[#305FF6]/30 transition-colors"
                >
                  {step.num}
                </span>

                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6] group-hover:bg-[#305FF6] group-hover:text-white transition-colors duration-300">
                  <IconByName name={step.icon} className="h-5 w-5" />
                </div>

                <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white mb-2">
                  <span className="text-[#305FF6] mr-1.5">{step.num}.</span>
                  {step.title}
                </h3>
                <p className="text-sm text-[#B5B5BE] leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
