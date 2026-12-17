"use client";

import { Calendar, Send } from "lucide-react";
import { BOOKING_URL } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

interface CtaSectionProps {
  headline?: string;
  description?: string;
}

export function CtaSection({
  headline = "Ready to Grow Your Business?",
  description = "Let's build a high converting website or AI powered web application that attracts customers and supports your goals. Book a free 15 minute discovery call or send your project brief.",
}: CtaSectionProps) {
  return (
    <section
      id="cta"
      className="relative z-10 overflow-hidden py-20 sm:py-28 bg-gradient-to-b from-[#1E1E21]/40 to-[#0A0A0D] border-t border-white/5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_75%_at_50%_50%,rgba(48,95,246,0.16)_0%,transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-4 sm:px-6 text-center">
        <Reveal>
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-4">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Start Your Project
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-5">
            {headline}
          </h2>
          <p className="mx-auto max-w-xl text-base sm:text-lg text-[#B5B5BE] leading-relaxed mb-9">
            {description}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <MagneticButton
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full sm:w-auto"
            >
              <Calendar className="h-4 w-4" />
              Book a Free 15 Minute Call
            </MagneticButton>
            <MagneticButton
              href="/#contact"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Send className="h-4 w-4" />
              Send Project Brief
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
