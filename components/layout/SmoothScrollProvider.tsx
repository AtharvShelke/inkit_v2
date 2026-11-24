"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext<React.MutableRefObject<Lenis | null> | null>(null);

export function useLenisRef() {
  return useContext(LenisContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useReducedMotionPref();
  const lenisRef = useRef<Lenis | null>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorLabelRef = useRef<string | null>(null);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      lerp: 0.088,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer || !cursorRef.current) return;

    const el = cursorRef.current;
    let raf = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const updateLabel = (next: string | null) => {
      if (cursorLabelRef.current !== next) {
        cursorLabelRef.current = next;
        setCursorLabel(next);
      }
    };

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      el.style.opacity = "1";

      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      if (tagged?.dataset.cursor) {
        updateLabel(tagged.dataset.cursor);
      } else if (target?.closest("a, button, [role='button']")) {
        updateLabel("");
      } else {
        updateLabel(null);
      }
    };

    const onLeave = () => {
      el.style.opacity = "0";
      updateLabel(null);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      const offset = cursorLabelRef.current !== null ? 24 : 12;
      el.style.transform = `translate3d(${currentX - offset}px, ${currentY - offset}px, 0)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  const isExpanded = cursorLabel !== null;

  return (
    <LenisContext.Provider value={lenisRef}>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[90] hidden items-center justify-center rounded-full border backdrop-blur-md transition-[width,height,border-color,background-color,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] lg:flex ${
          isExpanded
            ? "h-12 w-12 border-sky-300/65 bg-sky-400/15 shadow-[0_0_24px_-4px_rgba(56,189,248,0.45)]"
            : "h-6 w-6 border-white/25 bg-white/[0.04]"
        } opacity-0`}
      >
        {cursorLabel && (
          <span className="font-mono text-[8px] font-medium uppercase tracking-[0.14em] text-white">
            {cursorLabel}
          </span>
        )}
      </div>
      {children}
    </LenisContext.Provider>
  );
}
