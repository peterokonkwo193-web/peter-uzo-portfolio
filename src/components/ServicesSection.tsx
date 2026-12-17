"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES, TARGET_CLIENTS } from "@/data/portfolio";
import { IconByName } from "./IconMap";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function ServicesSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="services"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-y border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Services
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Digital Solutions Built to{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Grow Your Business
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            I don&apos;t just build websites. I create digital solutions that help businesses attract customers, establish credibility, improve operations, and generate opportunities.
          </p>
        </Reveal>

        {/* Target Clients Strip */}
        <Reveal delay={0.05} className="mb-12">
          <div className="rounded-2xl border border-white/10 bg-[#0A0A0D]/70 p-5 sm:p-6">
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-3">
              Who I Build For
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {TARGET_CLIENTS.map((client) => (
                <div
                  key={client}
                  className="flex items-center gap-2 text-xs sm:text-sm text-[#B5B5BE]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#305FF6]" />
                  <span>{client}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 8 Specialized Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.45,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={prefersReduced ? undefined : { y: -4 }}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-6 sm:p-7 transition-colors duration-300 hover:border-[#305FF6]/60 hover:shadow-[0_20px_50px_rgba(48,95,246,0.14)]"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6] transition-colors duration-300 group-hover:bg-[#305FF6] group-hover:text-white">
                    <IconByName name={service.icon} className="h-5 w-5" />
                  </div>
                  {service.href && (
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#0A0A0D]/70 px-3 py-1 text-[11px] font-semibold text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                    >
                      <span>Industry Page</span>
                      <ArrowRight className="h-3 w-3 text-[#305FF6]" />
                    </Link>
                  )}
                </div>

                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-2.5">
                  {service.title}
                </h3>
                <p className="text-sm text-[#B5B5BE] leading-relaxed mb-5">
                  {service.whatIOffer}
                </p>

                <dl className="space-y-2.5 border-t border-white/10 pt-4 text-xs sm:text-sm">
                  <div>
                    <dt className="inline font-semibold text-white">Who needs it: </dt>
                    <dd className="inline text-[#B5B5BE]">{service.whoNeedsIt}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-white">Problem solved: </dt>
                    <dd className="inline text-[#B5B5BE]">{service.problemSolved}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-white">What you receive: </dt>
                    <dd className="inline text-[#B5B5BE]">{service.deliverable}</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Section Bottom CTA */}
        <Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#305FF6]/30 bg-gradient-to-r from-[#305FF6]/12 via-[#1E1E21]/80 to-[#1E1E21]/80 p-6 sm:p-8">
            <div className="text-center sm:text-left">
              <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-white">
                Need a Website for Your Business? Let&apos;s Talk.
              </h3>
              <p className="mt-1 text-sm text-[#B5B5BE]">
                Share what you are building and get a clear scope and timeline.
              </p>
            </div>
            <MagneticButton href="#contact" variant="primary" className="shrink-0">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
