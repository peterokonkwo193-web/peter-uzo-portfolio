"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHY_ITEMS, WHY_STATS } from "@/data/portfolio";
import { AnimatedCounter } from "./AnimatedCounter";
import { IconByName } from "./IconMap";
import { Reveal } from "./Reveal";

export function WhyChooseSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="why" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Reasons */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
                <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
                Why Choose Me
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
                Why Businesses{" "}
                <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
                  Choose Me
                </span>
              </h2>
              <p className="text-[#B5B5BE] text-base leading-relaxed mb-8">
                Every project gets my full attention and a clear focus on results, not just aesthetics.
              </p>
            </Reveal>

            <div className="space-y-4">
              {WHY_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={prefersReduced ? undefined : { opacity: 0, x: -20 }}
                  whileInView={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={prefersReduced ? undefined : { x: 6 }}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-5 transition-colors hover:border-[#305FF6]/60"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6]">
                    <IconByName name={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-white mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#B5B5BE] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Stat Cards */}
          <div className="lg:col-span-5 space-y-4">
            {WHY_STATS.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={prefersReduced ? undefined : { x: 6 }}
                className="flex items-center gap-5 rounded-2xl border border-white/10 bg-[#1E1E21]/85 p-6 transition-colors hover:border-[#305FF6]/60 shadow-[0_14px_40px_rgba(0,0,0,0.3)]"
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#305FF6]/15 text-[#305FF6]">
                  <IconByName name={stat.icon} className="h-6 w-6" />
                </div>
                <div>
                  <div className="text-xs font-medium text-[#6B6B73] mb-1">
                    {stat.label}
                  </div>
                  <div className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-[#305FF6] leading-none">
                    <AnimatedCounter
                      target={stat.value}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="mt-1.5 text-xs sm:text-sm text-[#B5B5BE]">
                    {stat.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
