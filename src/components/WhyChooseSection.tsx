"use client";

import { motion, useReducedMotion } from "framer-motion";
import { WHY_CHOOSE_ITEMS } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { Reveal } from "./Reveal";

export function WhyChooseSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="why" className="relative z-10 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Why Work With Me
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Why Businesses Choose to{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Work With Me
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Every project receives focused technical execution, transparent communication, and design decisions tied to business goals.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.45,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-6 transition-colors hover:border-[#305FF6]/60"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6]">
                <IconByName name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="font-[family-name:var(--font-syne)] text-base sm:text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[#B5B5BE] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
