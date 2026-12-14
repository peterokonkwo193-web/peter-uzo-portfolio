"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SKILL_GROUPS } from "@/data/portfolio";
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
            My Skills
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white">
            Tools &amp;{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
        </Reveal>

        <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, groupIdx) => (
            <motion.div
              key={group.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: groupIdx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-7"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6]">
                  <IconByName name={group.icon} className="h-5 w-5" />
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white">
                  {group.title}
                </h3>
              </div>

              {/* Animated progress bar track (no fabricated percentage values) */}
              <div
                aria-hidden="true"
                className="mb-6 h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A0D]"
              >
                <motion.div
                  initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.85,
                    delay: 0.15 + groupIdx * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full origin-left rounded-full bg-gradient-to-r from-[#305FF6] to-[#1D57CE]"
                />
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={prefersReduced ? undefined : { opacity: 0, scale: 0.9, y: 8 }}
                    whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.15 + skillIdx * 0.045,
                    }}
                    whileHover={
                      prefersReduced
                        ? undefined
                        : { y: -2, borderColor: "#305FF6", color: "#FFFFFF" }
                    }
                    className="rounded-full border border-white/10 bg-[#0A0A0D]/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-[#B5B5BE] transition-colors"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
