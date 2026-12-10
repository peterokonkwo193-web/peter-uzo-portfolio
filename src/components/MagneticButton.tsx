"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  href,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || disabled) return;
    if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.22, y: relY * 0.22 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const sizeClasses =
    size === "sm"
      ? "px-5 py-2.5 text-xs sm:text-sm"
      : size === "lg"
      ? "px-8 py-4 text-base"
      : "px-6 py-3.5 text-sm";

  const variantClasses =
    variant === "primary"
      ? "bg-[#305FF6] hover:bg-[#1D57CE] text-[#FFFFFF] shadow-[0_10px_30px_rgba(48,95,246,0.35)] hover:shadow-[0_14px_40px_rgba(48,95,246,0.5)] border border-[#305FF6]/60"
      : variant === "outline"
      ? "bg-[#1E1E21]/80 hover:bg-[#1E1E21] text-[#FFFFFF] border border-white/15 hover:border-[#305FF6] hover:text-[#FFFFFF]"
      : "bg-transparent text-[#FFFFFF] hover:text-[#305FF6] border border-transparent";

  const innerContent = (
    <motion.span
      whileTap={prefersReduced || disabled ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
      className={`group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-wide overflow-hidden transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#305FF6] ${sizeClasses} ${variantClasses} ${
        disabled ? "opacity-75 cursor-not-allowed" : "cursor-pointer"
      } ${className}`}
    >
      {/* Shine sweep */}
      {!prefersReduced && !disabled && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[150%]"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </motion.span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={prefersReduced ? undefined : { x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 320, damping: 20, mass: 0.4 }}
      className={`inline-block ${className.includes("w-full") ? "w-full" : ""}`}
    >
      {href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`inline-flex ${className.includes("w-full") ? "w-full" : ""}`}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`inline-flex ${className.includes("w-full") ? "w-full" : ""}`}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
