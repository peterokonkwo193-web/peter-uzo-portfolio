"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUp,
  Briefcase,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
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
            <div className="lg:col-span-4">
              <Link href="/" className="inline-flex items-center gap-3 mb-4">
                <BrandLogo size="md" />
                <span className="font-[family-name:var(--font-syne)] text-lg font-extrabold text-white">
                  Peter Studio
                </span>
              </Link>
              <p className="max-w-sm text-sm text-[#B5B5BE] leading-relaxed mb-5">
                Peter Uzo · AI Web Developer building high converting business websites, SaaS MVPs, and web applications.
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
                  aria-label="Email Peter Uzo"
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
                Navigation
              </h4>
              <ul className="space-y-2.5 text-sm text-[#B5B5BE]">
                <li>
                  <Link href="/#portfolio" className="hover:text-[#305FF6] transition-colors">
                    Case Studies
                  </Link>
                </li>
                <li>
                  <Link href="/#services" className="hover:text-[#305FF6] transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/#about" className="hover:text-[#305FF6] transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/#skills" className="hover:text-[#305FF6] transition-colors">
                    Tech Stack
                  </Link>
                </li>
                <li>
                  <Link href="/#faq" className="hover:text-[#305FF6] transition-colors">
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            {/* Industry Solutions */}
            <div className="lg:col-span-3">
              <h4 className="font-[family-name:var(--font-syne)] text-sm font-bold text-white mb-4">
                Industry Solutions
              </h4>
              <ul className="space-y-2.5 text-sm text-[#B5B5BE]">
                <li>
                  <Link
                    href="/real-estate-website-development"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Real Estate Websites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/construction-website-development"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Construction Websites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/home-services-website-development"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Home Services Websites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/ai-web-application-development"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    AI Web Applications
                  </Link>
                </li>
                <li>
                  <Link
                    href="/saas-mvp-development"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    SaaS MVP Development
                  </Link>
                </li>
              </ul>
            </div>

            {/* Get Started */}
            <div className="lg:col-span-3">
              <h4 className="font-[family-name:var(--font-syne)] text-sm font-bold text-white mb-4">
                Start a Project
              </h4>
              <ul className="space-y-2.5 text-sm text-[#B5B5BE]">
                <li>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#305FF6] transition-colors"
                  >
                    Book a 15 Minute Call
                  </a>
                </li>
                <li>
                  <Link href="/#contact" className="hover:text-[#305FF6] transition-colors">
                    Project Inquiry Form
                  </Link>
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
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#6B6B73]">
            <p>© 2026 Peter Uzo (Peter Okonkwo) · Peter Studio. All Rights Reserved.</p>
            <p>
              Built with Next.js &amp; Framer Motion ·{" "}
              <Link href="/" className="text-[#305FF6] hover:underline">
                peteruzo.site
              </Link>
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
