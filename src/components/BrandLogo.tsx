"use client";

import Image from "next/image";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-11 w-12",
  md: "h-13 w-14",
  lg: "h-32 w-36",
};

export function BrandLogo({ size = "sm", className = "" }: BrandLogoProps) {
  return (
    <span
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${sizeMap[size]} ${className}`}
    >
      {/* Crisp feathered radial glow so the untouched PNG stays legible and melts seamlessly into #0A0A0D */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.9)_0%,rgba(255,255,255,0.52)_52%,rgba(48,95,246,0.12)_76%,transparent_100%)]"
      />
      <Image
        src="/assets/pe-peter-studio-logo.png"
        alt="PE Peter Studio logo"
        width={804}
        height={914}
        priority
        unoptimized
        className="relative z-10 h-full w-full object-contain scale-[1.2] -translate-y-[11%]"
      />
    </span>
  );
}
