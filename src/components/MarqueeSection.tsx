"use client";

import { MARQUEE_ITEMS } from "@/data/portfolio";
import { IconByName } from "./IconMap";

export function MarqueeSection() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Core capabilities"
      className="marquee-wrapper relative z-10 border-y border-white/10 bg-[#1E1E21]/40 py-5 overflow-hidden"
    >
      <div className="marquee-track gap-8 sm:gap-12 px-4">
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            aria-hidden={idx >= MARQUEE_ITEMS.length}
            className={`inline-flex items-center gap-2.5 whitespace-nowrap text-xs sm:text-sm font-semibold text-[#B5B5BE] ${
              idx >= MARQUEE_ITEMS.length ? "hidden sm:inline-flex" : ""
            }`}
          >
            <IconByName name={item.icon} className="h-4 w-4 text-[#305FF6]" />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
