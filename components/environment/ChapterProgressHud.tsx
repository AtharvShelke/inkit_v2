"use client";

import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { HOMEPAGE_CHAPTERS, useEnvironment } from "@/components/environment/EnvironmentContext";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";

export function ChapterProgressHud() {
  const { activeChapter, routeTone, scrollProgressRef } = useEnvironment();
  const lenisRef = useLenisRef();
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      setPct(Math.round(scrollProgressRef.current * 100));
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [scrollProgressRef]);

  if (routeTone !== "home") return null;

  const meta = HOMEPAGE_CHAPTERS[activeChapter] || HOMEPAGE_CHAPTERS[0];

  const jumpToChapter = (idx: number) => {
    const clamped = Math.max(0, Math.min(HOMEPAGE_CHAPTERS.length - 1, idx));
    const el = document.querySelector<HTMLElement>(`[data-chapter="${clamped}"]`);
    if (!el) return;
    const rawTop = window.scrollY + el.getBoundingClientRect().top;
    const targetY = clamped === 0 ? 0 : Math.max(0, Math.round(rawTop - 76));
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(targetY, {
        duration: 0.95,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <aside
      aria-label="Scroll chapter progress"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      <span className="pointer-events-none font-mono text-[10px] uppercase tracking-[0.22em] text-[#90AAC7]">
        {meta.code}
      </span>

      <button
        type="button"
        onClick={() => jumpToChapter(activeChapter - 1)}
        disabled={activeChapter === 0}
        aria-label="Previous slide"
        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-[#04070D]/55 text-[#9BB2CD] backdrop-blur-md transition hover:border-sky-300/50 hover:text-white disabled:opacity-25"
      >
        <ChevronUp className="h-3.5 w-3.5" />
      </button>

      <div className="flex flex-col items-end gap-1.5 rounded-full border border-white/[0.06] bg-[#04070D]/40 px-2 py-2.5 backdrop-blur-md">
        {HOMEPAGE_CHAPTERS.map((ch) => {
          const active = ch.index === activeChapter;
          return (
            <button
              key={ch.index}
              type="button"
              onClick={() => jumpToChapter(ch.index)}
              aria-label={`Jump to ${ch.label}`}
              title={ch.label}
              className="group relative flex items-center gap-2 py-0.5 focus-visible:outline-none"
            >
              <span
                className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-white/10 bg-[#070B13]/90 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-200 ${
                  active
                    ? "translate-x-0 text-sky-300 opacity-0 group-hover:opacity-100"
                    : "translate-x-1 text-[#A4BBD4] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {ch.label}
              </span>
              <span
                className={`block h-[2px] rounded-full transition-all duration-300 ${
                  active
                    ? "w-4 bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                    : "w-1.5 bg-white/25 group-hover:w-3 group-hover:bg-white/60"
                }`}
              />
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => jumpToChapter(activeChapter + 1)}
        disabled={activeChapter === HOMEPAGE_CHAPTERS.length - 1}
        aria-label="Next slide"
        className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-[#04070D]/55 text-[#9BB2CD] backdrop-blur-md transition hover:border-sky-300/50 hover:text-white disabled:opacity-25"
      >
        <ChevronDown className="h-3.5 w-3.5" />
      </button>

      <span className="pointer-events-none font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7D97B8] tabular-nums">
        {String(pct).padStart(2, "0")}%
      </span>
    </aside>
  );
}
