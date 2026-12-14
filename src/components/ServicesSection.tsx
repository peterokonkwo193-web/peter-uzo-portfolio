"use client";

import { motion, useReducedMotion } from "framer-motion";
import { SERVICES } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section id="services" className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-y border-white/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            What I Do
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Services That{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Drive Growth
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            From high converting websites to AI powered web applications, I deliver complete digital solutions that turn visitors into customers.
          </p>
        </Reveal>

        <div className="mx-auto grid max-w-4xl grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 28 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReduced ? undefined : { y: -6 }}
              className="group relative flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-7 transition-colors duration-300 hover:border-[#305FF6]/60 hover:shadow-[0_24px_60px_rgba(48,95,246,0.16)]"
            >
              <div>
                <div className="mb-5 inline-flex h-13 w-13 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6] transition-colors duration-300 group-hover:bg-[#305FF6] group-hover:text-white">
                  <IconByName name={service.icon} className="h-6 w-6" />
                </div>

                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-[#B5B5BE] leading-relaxed mb-5">
                  {service.description}
                </p>

                <ul className="space-y-2 mb-7">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-[#B5B5BE]"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#305FF6] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <MagneticButton href="#contact" variant="outline" size="sm">
                  Get Started
                </MagneticButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
