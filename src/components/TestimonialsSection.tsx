"use client";

import Link from "next/link";
import { ArrowRight, MessageSquareQuote, ShieldCheck } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function TestimonialsSection() {
  const liveShowcases = PROJECTS.filter((p) => Boolean(p.url)).slice(0, 3);

  return (
    <section
      id="testimonials"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-y border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Credibility &amp; Transparency
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Proof Through{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#6b8fff] bg-clip-text text-transparent">
              Verifiable Work
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Every live link in this portfolio opens a real, working build you can test yourself. Verified client reviews are published here only with explicit client permission.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Verified Client Feedback Slot */}
          <Reveal className="lg:col-span-6 flex">
            <div className="flex flex-col justify-between w-full rounded-3xl border border-white/10 bg-[#1E1E21]/85 p-7 sm:p-9">
              <div>
                <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#305FF6]/15 text-[#305FF6]">
                  <MessageSquareQuote className="h-6 w-6" />
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-xl sm:text-2xl font-bold text-white mb-3">
                  Client Reviews &amp; Project Feedback
                </h3>
                <p className="text-sm sm:text-base text-[#B5B5BE] leading-relaxed mb-6">
                  I do not display fabricated testimonials or inflated numbers. Verified client quotes, business names, and live outcomes are added here as client projects launch and complete review.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
                <MagneticButton href="#contact" variant="primary" size="sm">
                  <span>Work With Me</span>
                  <ArrowRight className="h-4 w-4" />
                </MagneticButton>
                <span className="inline-flex items-center gap-1.5 text-xs text-[#B5B5BE]">
                  <ShieldCheck className="h-4 w-4 text-[#305FF6]" />
                  100% authentic work &amp; live demos
                </span>
              </div>
            </div>
          </Reveal>

          {/* Inspect Live Builds Directly */}
          <Reveal delay={0.1} className="lg:col-span-6 flex">
            <div className="flex flex-col justify-between w-full rounded-3xl border border-white/10 bg-[#0A0A0D]/75 p-7 sm:p-9">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-3">
                  Inspect Live Deployments
                </div>
                <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-4">
                  Test My Recent Case Studies Yourself
                </h3>

                <div className="space-y-3">
                  {liveShowcases.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/projects/${item.slug}`}
                      className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#1E1E21]/80 px-4 py-3.5 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">
                          {item.title}
                        </div>
                        <div className="text-xs text-[#B5B5BE] truncate">
                          {item.industry}
                        </div>
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#305FF6] shrink-0">
                        Read Case Study
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-5 text-xs text-[#6B6B73]">
                Each case study documents objectives, design approach, development stack, desktop &amp; mobile previews, and live URL.
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
