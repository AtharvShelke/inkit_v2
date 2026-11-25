"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useReducedMotionPref } from "@/lib/motion";

export function ServicesScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotionPref();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-white/[0.04]"
    >
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-sky-400/80 via-cyan-300/90 to-white/90 shadow-[0_0_10px_rgba(56,189,248,0.45)]"
        style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
      />
    </div>
  );
}

export function HeroScrollCue({
  targetId = "services-catalog",
}: {
  targetId?: string;
}) {
  const { scrollY } = useScroll();
  const reducedMotion = useReducedMotionPref();
  const opacity = useTransform(scrollY, [0, 140], [1, 0]);
  const y = useTransform(scrollY, [0, 140], [0, 10]);

  const handleScrollDown = () => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  return (
    <motion.div
      style={reducedMotion ? undefined : { opacity, y }}
      className="relative z-10 mt-4 flex justify-center"
    >
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll to services catalog"
        className="group inline-flex flex-col items-center gap-2 text-[#8599B0] transition-colors duration-300 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 rounded-full px-3 py-1.5"
      >
        <span className="text-[12px] font-medium tracking-[0.02em]">
          Scroll to explore
        </span>
        <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-white/[0.16] bg-white/[0.03] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] transition-colors duration-300 group-hover:border-white/[0.3]">
          <motion.span
            aria-hidden="true"
            animate={
              reducedMotion
                ? undefined
                : { y: [0, 10, 0], opacity: [0.9, 0.35, 0.9] }
            }
            transition={{
              duration: 1.9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-1.5 w-1.5 rounded-full bg-sky-300"
          />
        </span>
        <ChevronDown className="h-3.5 w-3.5 opacity-60 transition-transform duration-300 group-hover:translate-y-0.5 group-hover:opacity-100" />
      </button>
    </motion.div>
  );
}
