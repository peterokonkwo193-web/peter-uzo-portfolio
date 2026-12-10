"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/portfolio";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  const prefersReduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const count = TESTIMONIALS.length;

  const goTo = (nextIndex: number, dir: number) => {
    setDirection(dir);
    setActive((nextIndex + count) % count);
  };

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setActive((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(timer);
  }, [prefersReduced, paused, count]);

  const current = TESTIMONIALS[active];

  return (
    <section
      id="testimonials"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-y border-white/5"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Client Reviews
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white">
            What Clients{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Say About Me
            </span>
          </h2>
        </Reveal>

        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          className="relative mx-auto max-w-3xl"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1E1E21]/85 p-7 sm:p-11 shadow-[0_24px_60px_rgba(0,0,0,0.35)] min-h-[270px] flex flex-col justify-between">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-4 right-7 font-serif text-7xl text-[#305FF6]/15 select-none"
            >
              &ldquo;
            </span>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? 40 : -40 }
                }
                animate={{ opacity: 1, x: 0 }}
                exit={
                  prefersReduced
                    ? { opacity: 0 }
                    : { opacity: 0, x: direction > 0 ? -40 : 40 }
                }
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex gap-1 text-amber-400 mb-5" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <blockquote className="text-base sm:text-lg text-white/95 leading-relaxed mb-8">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>

                <div className="flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#305FF6] to-[#1D57CE] text-sm font-bold text-white shadow-md">
                    {current.initials}
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-bold text-white">
                      {current.name}
                    </div>
                    <div className="text-xs sm:text-sm text-[#6B6B73]">
                      {current.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls: Arrows + Dots */}
          <div className="mt-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((t, idx) => {
                const isSelected = idx === active;
                return (
                  <button
                    key={t.name}
                    type="button"
                    onClick={() => goTo(idx, idx > active ? 1 : -1)}
                    aria-label={`Show testimonial from ${t.name}`}
                    aria-current={isSelected ? "true" : undefined}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? "w-8 bg-[#305FF6]"
                        : "w-2.5 bg-[#6B6B73]/40 hover:bg-[#6B6B73]"
                    }`}
                  />
                );
              })}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => goTo(active - 1, -1)}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1E1E21] text-white hover:border-[#305FF6] hover:bg-[#305FF6] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(active + 1, 1)}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#1E1E21] text-white hover:border-[#305FF6] hover:bg-[#305FF6] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
