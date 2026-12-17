"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";
import { BOOKING_URL, NAV_LINKS } from "@/data/portfolio";

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveId("");
      return;
    }

    const sectionIds = ["hero", ...NAV_LINKS.map((l) => l.id)];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -52% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || !isHome
            ? "py-3 bg-[#0A0A0D]/88 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            aria-label="Peter Studio Home"
            className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6] rounded-xl"
          >
            <BrandLogo size={scrolled ? "sm" : "md"} />
            <span className="hidden sm:inline-block font-[family-name:var(--font-syne)] text-sm font-bold tracking-tight text-white">
              Peter Studio
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`relative text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#305FF6] rounded ${
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#B5B5BE] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute -bottom-1.5 left-0 right-0 h-[2px] rounded-full bg-[#305FF6]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden xl:inline-flex items-center gap-2 rounded-full border border-[#305FF6]/30 bg-[#305FF6]/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <span className="relative flex h-2 w-2">
                {!prefersReduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#305FF6] opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#305FF6]" />
              </span>
              Available for Projects
            </div>

            <div className="hidden md:block">
              <MagneticButton
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                size="sm"
                variant="primary"
              >
                Book a Call
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#1E1E21]/80 text-white hover:border-[#305FF6] transition-colors focus-visible:outline-2 focus-visible:outline-[#305FF6]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, x: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#0A0A0D]/98 backdrop-blur-2xl p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3"
              >
                <BrandLogo size="sm" />
                <span className="font-[family-name:var(--font-syne)] text-base font-bold text-white">
                  Peter Studio
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#1E1E21] text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReduced ? undefined : { opacity: 0, x: 24 }}
                  animate={prefersReduced ? undefined : { opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`font-[family-name:var(--font-syne)] text-3xl font-extrabold transition-colors ${
                      isHome && activeId === item.id
                        ? "text-[#305FF6]"
                        : "text-white hover:text-[#305FF6]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <MagneticButton
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
              >
                Book a Free Discovery Call
              </MagneticButton>
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/15 bg-[#1E1E21] py-3.5 text-sm font-semibold text-white"
              >
                Let&apos;s Build Your Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
