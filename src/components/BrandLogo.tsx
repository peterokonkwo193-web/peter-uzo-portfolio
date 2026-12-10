"use client";

import Image from "next/image";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-11 w-12 p-1 rounded-xl",
  md: "h-12 w-14 p-1 rounded-xl",
  lg: "h-28 w-28 p-2.5 rounded-2xl",
};

export function BrandLogo({ size = "sm", className = "" }: BrandLogoProps) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-[#FFFFFF] border border-white/20 shadow-[0_4px_20px_rgba(48,95,246,0.18)] overflow-hidden shrink-0 ${sizeMap[size]} ${className}`}
    >
      <Image
        src="/assets/pe-peter-studio-logo.png"
        alt="PE Peter Studio logo"
        width={804}
        height={914}
        priority
        className="h-full w-full object-contain select-none"
      />
    </span>
  );
}
