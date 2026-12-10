"use client";

import { useEffect, useState } from "react";
import { ArrowUp, Briefcase, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";
import {
  BOOKING_URL,
  EMAIL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  LINKEDIN_URL,
  UPWORK_URL,
  WHATSAPP_URL,
} from "@/data/portfolio";
import { BrandLogo } from "./BrandLogo";

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="relative z-10 border-t border-white/10 bg-[#0A0A0D] pt-16 pb-9">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
            {/* Brand */}
            <div className="lg:col-span-5">
              <a href="#hero" className="inline-flex items-center gap-3 mb-4">
                <BrandLogo size="md" />
                <span className="font-[family-name:var(--font-syne)] text-lg font-extrabold text-white">
                  Peter Studio
                </span>
              </a>
              <p className="max-w-sm text-sm text-[#B5B5BE] leading-relaxed mb-5">
                Web Developer, Vibe Coder &amp; Graphic Designer helping businesses grow through high-converting digital experiences.
              </p>

              <div className="space-y-1.5 text-sm text-[#B5B5BE] mb-5">
                <div>
                  Email:{" "}
                  <a
                    href={`mailto:${EMAIL}`}
                    className="text-white hover:text-[#305FF6] transition-colors font-medium"
                  >
                    {EMAIL}
                  </a>
                </div>
                <div>
                  Instagram:{" "}
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-[#305FF6] transition-colors font-medium"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={`mailto:${EMAIL}`}
                  aria-label="Email Peter Okonkwo"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @peter_uzo1"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={UPWORK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#B5B5BE] hover:border-[#305FF6] hover:text-white transition-colors"
                >
                  <Briefcase className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-[family-name:var(--font-syne)] text-sm font-bold text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-[#6B6B73]">
                <li>
                  <a href="#about" className="hover:text-[#305FF6] transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#305FF6] transition-colors">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#skills" className="hover:text-[#305FF6] transition-colors">
                    Skills
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#305FF6] transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#305FF6] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-2">
              <h4 className="font-[family-name:var(--font-syne)] text-sm font-bold text-white mb-4">
                Services
              </h4>
              <ul className="space-y-2.5 text-sm text-[#6B6B73]">
                <li>
                  <a href="#services" className="hover:text-[#305FF6] transition-colors">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#305FF6] transition-colors">
                    Graphic Design
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#305FF6] transition-colors">
                    Vibe Coding
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#305FF6] transition-colors">
                    Brand Identity
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#305FF6] transition-colors">
                    Landing Pages
                  </a>
                </li>
              </ul>
            </div>

            {/* Get Started */}
            <div className="lg:col-span-3">
              <h4 className="font-[family-name:var(--font-syne)] text-sm font-bold text-white mb-4">
                Get Started
              </h4>
              <ul className="space-y-2.5 text-sm text-[#6B6B73]">
                <li>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Free Consultation
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#305FF6] transition-colors">
                    Get a Quote
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#305FF6] transition-colors">
                    Free Website Audit
                  </a>
                </li>
                <li>
                  <a
                    href={UPWORK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Hire on Upwork
                  </a>
                </li>
                <li>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6B6B73]">
            <p>© 2026 Peter Okonkwo · Peter Studio. All Rights Reserved.</p>
            <p>
              Designed &amp; Built by{" "}
              <a href="#hero" className="text-[#305FF6] hover:underline">
                Peter Okonkwo
              </a>
            </p>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        className={`fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-[#305FF6] hover:bg-[#1D57CE] text-white shadow-[0_8px_24px_rgba(48,95,246,0.45)] transition-all duration-300 cursor-pointer ${
          showTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </>
  );
}
