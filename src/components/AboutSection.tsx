"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_TAGS, ABOUT_TIMELINE } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function AboutSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="about" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Portrait */}
          <Reveal className="lg:col-span-5">
            <div className="relative pb-6 sm:pb-0">
              <div className="relative aspect-[3/4] max-h-[460px] lg:max-h-none w-full overflow-hidden rounded-3xl border border-white/10 bg-[#1E1E21] shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <Image
                  src="/assets/peter-about.jpg"
                  alt="Peter Okonkwo"
                  width={776}
                  height={1195}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/55 via-transparent to-transparent"
                />
              </div>

              <motion.div
                initial={prefersReduced ? undefined : { opacity: 0, scale: 0.9 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 inline-flex sm:block items-center gap-3 rounded-2xl border border-[#305FF6]/35 bg-[#1E1E21] px-5 py-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
              >
                <div className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-[#305FF6]">
                  3+
                </div>
                <div className="text-xs font-medium text-[#B5B5BE]">
                  Years of Experience
                </div>
              </motion.div>
            </div>
          </Reveal>

          {/* Content & Timeline */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
                <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
                About Me
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold leading-tight text-white mb-5">
                I Build Digital Experiences That{" "}
                <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
                  Drive Results
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="text-[#B5B5BE] text-base leading-relaxed mb-4">
                My name is Peter Okonkwo. I&apos;m a Web Developer, Vibe Coder, and Graphic Designer focused on helping businesses establish a powerful online presence.
              </p>
              <p className="text-[#B5B5BE] text-base leading-relaxed mb-7">
                I combine creativity and technology to create websites and visual identities that don&apos;t just look good—they generate results. Whether it&apos;s building a modern website, designing marketing materials, or creating a complete brand identity, I help businesses stand out and grow.
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="flex flex-wrap gap-2.5 mb-8">
                {ABOUT_TAGS.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-xl border border-[#305FF6]/25 bg-[#305FF6]/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Timeline 2026, 2024, 2023 */}
            <div className="space-y-0">
              {ABOUT_TIMELINE.map((item, idx) => (
                <Reveal key={item.year} delay={0.18 + idx * 0.08}>
                  <div className="relative flex gap-4 sm:gap-6 border-l-2 border-[#305FF6]/30 pl-6 py-4">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[7px] top-5 h-3 w-3 rounded-full border-2 border-[#0A0A0D] bg-[#305FF6] shadow-[0_0_12px_rgba(48,95,246,0.8)]"
                    />
                    <span className="min-w-[46px] font-[family-name:var(--font-syne)] text-sm font-bold text-[#305FF6]">
                      {item.year}
                    </span>
                    <div>
                      <strong className="block text-sm sm:text-base font-bold text-white mb-1">
                        {item.title}
                      </strong>
                      <p className="text-sm text-[#B5B5BE] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
