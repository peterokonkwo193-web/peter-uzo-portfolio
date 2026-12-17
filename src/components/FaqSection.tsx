"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { FAQS, FaqItem } from "@/data/portfolio";
import { Reveal } from "./Reveal";

interface FaqSectionProps {
  items?: FaqItem[];
  title?: string;
  subtitle?: string;
  id?: string;
}

export function FaqSection({
  items = FAQS,
  title = "Frequently Asked Questions",
  subtitle = "Clear, honest answers about timelines, process, industries, and how we can work together.",
  id = "faq",
}: FaqSectionProps) {
  const prefersReduced = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id={id}
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-t border-white/5"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            FAQ
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white mb-4">
            {title}
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">{subtitle}</p>
        </Reveal>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${id}-panel-${idx}`;
            const buttonId = `${id}-btn-${idx}`;

            return (
              <div
                key={item.question}
                className={`rounded-2xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#305FF6]/50 bg-[#1E1E21]"
                    : "border-white/10 bg-[#1E1E21]/65 hover:border-white/20"
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6] rounded-2xl"
                  >
                    <span className="font-[family-name:var(--font-syne)] text-sm sm:text-base font-bold text-white">
                      {item.question}
                    </span>
                    <motion.span
                      animate={prefersReduced ? undefined : { rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="shrink-0 text-[#305FF6]"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </motion.span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        prefersReduced ? { opacity: 1 } : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReduced ? { opacity: 1 } : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 sm:px-6 sm:pb-6 text-sm text-[#B5B5BE] leading-relaxed border-t border-white/5 pt-3.5">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
