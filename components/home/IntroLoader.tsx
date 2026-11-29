"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useReducedMotionPref } from "@/lib/motion";

export function IntroLoader() {
  const reducedMotion = useReducedMotionPref();
  const [phase, setPhase] = useState<"idle" | "active" | "fading" | "done">("idle");

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (sessionStorage.getItem("inkit_intro_seen")) return;

    sessionStorage.setItem("inkit_intro_seen", "1");
    const enterRaf = requestAnimationFrame(() => setPhase("active"));
    const fadeTimer = setTimeout(() => setPhase("fading"), 560);
    const doneTimer = setTimeout(() => setPhase("done"), 1020);

    return () => {
      cancelAnimationFrame(enterRaf);
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [reducedMotion]);

  if (phase === "idle" || phase === "done") return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#07090A] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "fading"
          ? "pointer-events-none scale-[1.025] opacity-0"
          : "cursor-pointer scale-100 opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <Image
          src="/images/brand/inkit-white-logo.svg"
          alt="INK IT Solutions"
          width={176}
          height={46}
          className="h-9 w-auto opacity-95"
        />
        <div className="h-[1px] w-40 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full origin-left animate-[scale-x_0.55s_cubic-bezier(0.22,1,0.36,1)_forwards] bg-gradient-to-r from-[#00A397] via-[#2DD4BF] to-[#F3F6F5]" />
        </div>
        <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-[#A0AAA7]">
          SAP GOLD PARTNER · ENTERPRISE INTELLIGENCE
        </span>
      </div>
    </div>
  );
}
