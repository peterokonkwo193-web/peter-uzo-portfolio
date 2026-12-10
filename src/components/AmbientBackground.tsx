"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AmbientBackground() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle floating Electric Blue & Royal Blue orbs */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 32, -20, 0],
                y: [0, -24, 18, 0],
                scale: [1, 1.06, 0.96, 1],
              }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full bg-[#305FF6]/12 blur-[120px]"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, -28, 22, 0],
                y: [0, 26, -16, 0],
                scale: [1, 0.95, 1.05, 1],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[42%] -right-32 h-[380px] w-[380px] rounded-full bg-[#1D57CE]/12 blur-[120px]"
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : {
                x: [0, 20, -24, 0],
                y: [0, -18, 12, 0],
              }
        }
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        className="hidden md:block absolute bottom-[-120px] left-[28%] h-[340px] w-[340px] rounded-full bg-[#305FF6]/10 blur-[130px]"
      />

      {/* Subtle SVG grain */}
      <div className="noise-overlay absolute inset-0 opacity-60 mix-blend-overlay" />
    </div>
  );
}
