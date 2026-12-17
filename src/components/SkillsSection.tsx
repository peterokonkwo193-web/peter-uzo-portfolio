"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TECH_STACK } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { Reveal } from "./Reveal";

export function SkillsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Technology Stack
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Modern Tools I Build With{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Every Day
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Production front end frameworks, backend infrastructure, version control, and AI engineering tools I genuinely use to ship fast, maintainable software.
          </p>
        </Reveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {TECH_STACK.map((tech, idx) => (
            <motion.div
              key={tech.name}
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: Math.min(idx * 0.04, 0.3),
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-5 transition-colors duration-200 hover:border-[#305FF6]/60"
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6] group-hover:bg-[#305FF6] group-hover:text-white transition-colors">
                  <IconByName name={tech.icon} className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[#6B6B73]">
                  {tech.category}
                </span>
              </div>
              <h3 className="font-[family-name:var(--font-syne)] text-base font-bold text-white mb-1">
                {tech.name}
              </h3>
              <p className="text-xs text-[#B5B5BE] leading-relaxed">
                {tech.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
