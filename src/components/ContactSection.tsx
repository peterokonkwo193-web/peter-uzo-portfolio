"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  Calendar,
  Check,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from "lucide-react";
import {
  BOOKING_URL,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  UPWORK_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/data/portfolio";
import { MagneticButton } from "./MagneticButton";
import { Reveal } from "./Reveal";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      form.reset();
    }, 4500);
  };

  return (
    <section
      id="contact"
      className="relative z-10 py-20 sm:py-28 bg-[#1E1E21]/25 border-t border-white/5"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-3">
            <span className="h-[2px] w-6 rounded-full bg-[#305FF6]" />
            Get In Touch
          </div>
          <h2 className="font-[family-name:var(--font-syne)] text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white mb-4">
            Let&apos;s Build Something{" "}
            <span className="bg-gradient-to-r from-[#305FF6] to-[#5d85ff] bg-clip-text text-transparent">
              Amazing
            </span>
          </h2>
          <p className="text-[#B5B5BE] text-base leading-relaxed">
            Ready to elevate your business? Fill out the form or reach out directly. I typically respond within 2 hours.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Direct Contact Details */}
          <Reveal className="lg:col-span-5 space-y-5">
            <div>
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-2">
                Contact Details
              </h3>
              <p className="text-sm text-[#B5B5BE] leading-relaxed mb-6">
                Whether you have a project in mind, need a free website audit, or just want to chat about your business goals — I&apos;m here.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-[#305FF6]/35 bg-[#305FF6]/10 p-4 transition-all hover:border-[#305FF6] hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6] text-white">
                  <Calendar className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#B5B5BE]">Book a 15-Min Call</span>
                  <span className="block truncate text-sm font-semibold text-white">
                    cal.com/peter-uzo-pifqyp/15min
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#305FF6] shrink-0" />
              </a>

              <a
                href={`mailto:${EMAIL}`}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6]/15 text-[#305FF6]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#6B6B73]">Email</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {EMAIL}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#305FF6]/15 text-[#305FF6]">
                  <Instagram className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#6B6B73]">Instagram</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {INSTAGRAM_HANDLE}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#6B6B73]">WhatsApp</span>
                  <span className="block truncate text-sm font-medium text-white">
                    {WHATSAPP_DISPLAY}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1D57CE]/20 text-[#5d85ff]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#6B6B73]">LinkedIn</span>
                  <span className="block truncate text-sm font-medium text-white">
                    Connect on LinkedIn
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>

              <a
                href={UPWORK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-[#1E1E21]/80 p-4 transition-all hover:border-[#305FF6]/60 hover:translate-x-1"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-green-500/15 text-green-400">
                  <Briefcase className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs text-[#6B6B73]">Upwork</span>
                  <span className="block truncate text-sm font-medium text-white">
                    Hire on Upwork
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B73] shrink-0" />
              </a>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#1E1E21]/85 p-6 sm:p-9 shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
              <h3 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#B5B5BE] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="John Smith"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#B5B5BE] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-business" className="block text-xs font-semibold text-[#B5B5BE] mb-2">
                    Business Name
                  </label>
                  <input
                    id="contact-business"
                    type="text"
                    placeholder="Your Company Ltd."
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-type" className="block text-xs font-semibold text-[#B5B5BE] mb-2">
                    Project Type *
                  </label>
                  <select
                    id="contact-type"
                    required
                    defaultValue=""
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#305FF6]"
                  >
                    <option value="" disabled>
                      Select a service...
                    </option>
                    <option>Business Website</option>
                    <option>Landing Page</option>
                    <option>Brand Identity</option>
                    <option>Graphic Design</option>
                    <option>Vibe Coding / MVP</option>
                    <option>Website Redesign</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-details" className="block text-xs font-semibold text-[#B5B5BE] mb-2">
                    Project Details *
                  </label>
                  <textarea
                    id="contact-details"
                    required
                    rows={4}
                    placeholder="Tell me about your project, goals, and any details that will help me understand what you need..."
                    className="w-full rounded-xl border border-white/10 bg-[#0A0A0D] px-4 py-3 text-sm text-white placeholder-[#6B6B73] outline-none transition-colors focus:border-[#305FF6] resize-y"
                  />
                </div>

                <p className="text-xs text-[#6B6B73]">
                  Your information is private and will never be shared. I&apos;ll respond within 2 hours.
                </p>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={submitted}
                  className="w-full"
                >
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Message Sent! I&apos;ll be in touch soon.</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message &amp; Get a Free Quote</span>
                    </>
                  )}
                </MagneticButton>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
