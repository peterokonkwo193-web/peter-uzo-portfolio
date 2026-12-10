"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BrandLogo } from "./BrandLogo";

export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setDone(true);
      return;
    }
    const timer = setTimeout(() => {
      setDone(true);
    }, 1050);
    return () => clearTimeout(timer);
  }, [prefersReduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: -16,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0D]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-[#305FF6]/25 blur-2xl" />
              <BrandLogo size="lg" className="relative z-10" />
            </div>
            <div className="h-[3px] w-44 overflow-hidden rounded-full bg-[#1E1E21]">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="h-full rounded-full bg-gradient-to-r from-[#305FF6] to-[#1D57CE]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
