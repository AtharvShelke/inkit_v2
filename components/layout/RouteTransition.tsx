"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

export function RouteTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const reducedMotion = useReducedMotionPref();

  if (reducedMotion) {
    return <div className="relative z-10 flex-1">{children}</div>;
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.28,
          ease: MOTION_TOKENS.ease.smooth,
        }}
        className="relative z-10 flex-1"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
