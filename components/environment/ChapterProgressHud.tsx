"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpToLine, ChevronDown, ChevronUp, Compass, X } from "lucide-react";
import { HOMEPAGE_CHAPTERS, useEnvironment } from "@/components/environment/EnvironmentContext";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { useReducedMotionPref } from "@/lib/motion";

export function ChapterProgressHud() {
  const { activeChapter, routeTone, scrollProgressRef } = useEnvironment();
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();
  const [pct, setPct] = useState(0);
  const [guideOpen, setGuideOpen] = useState(false);
  const desktopContainerRef = useRef<HTMLDivElement>(null);
  const mobileContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      setPct(Math.round(scrollProgressRef.current * 100));
      raf = requestAnimationFrame(sync);
    };
    raf = requestAnimationFrame(sync);
    return () => cancelAnimationFrame(raf);
  }, [scrollProgressRef]);

  useEffect(() => {
    if (!guideOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuideOpen(false);
    };
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      const inDesktop = desktopContainerRef.current?.contains(target);
      const inMobile = mobileContainerRef.current?.contains(target);
      if (!inDesktop && !inMobile) {
        setGuideOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [guideOpen]);

  const jumpToChapter = useCallback(
    (idx: number) => {
      const clamped = Math.max(0, Math.min(HOMEPAGE_CHAPTERS.length - 1, idx));
      const el = document.querySelector<HTMLElement>(`[data-chapter="${clamped}"]`);
      if (!el) return;
      const rawTop = window.scrollY + el.getBoundingClientRect().top;
      const targetY = clamped === 0 ? 0 : Math.max(0, Math.round(rawTop - 76));
      setGuideOpen(false);
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, {
          duration: reducedMotion ? 0 : 0.95,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({ top: targetY, behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [lenisRef, reducedMotion]
  );

  if (routeTone !== "home") return null;

  const meta = HOMEPAGE_CHAPTERS[activeChapter] || HOMEPAGE_CHAPTERS[0];
  const prevChapter = activeChapter > 0 ? HOMEPAGE_CHAPTERS[activeChapter - 1] : null;
  const nextChapter =
    activeChapter < HOMEPAGE_CHAPTERS.length - 1
      ? HOMEPAGE_CHAPTERS[activeChapter + 1]
      : null;

  const renderDirectoryPanel = (variant: "desktop" | "mobile") => (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: variant === "mobile" ? 10 : 0, x: variant === "desktop" ? 10 : 0, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: variant === "mobile" ? 8 : 0, x: variant === "desktop" ? 8 : 0, scale: 0.97 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-label="Landing page navigation directions"
      className={
        variant === "desktop"
          ? "absolute right-12 top-1/2 w-[310px] -translate-y-1/2 overflow-hidden rounded-[14px] border border-white/[0.1] bg-[#0A0D0E]/96 p-3.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl"
          : "mb-2.5 w-[min(92vw,360px)] overflow-hidden rounded-[14px] border border-white/[0.1] bg-[#0A0D0E]/96 p-3.5 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.92)] backdrop-blur-xl"
      }
    >
      <div className="mb-2.5 flex items-center justify-between border-b border-white/[0.08] pb-2.5">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#00A397]">
            Page Navigation
          </p>
          <p className="mt-0.5 text-[11px] text-[#A0AAA7]">
            Jump to any section ({String(pct).padStart(2, "0")}% explored)
          </p>
        </div>
        <button
          type="button"
          onClick={() => setGuideOpen(false)}
          aria-label="Close navigation guide"
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#9BB2CD] transition hover:border-white/25 hover:text-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="max-h-[48vh] space-y-1 overflow-y-auto pr-1">
        {HOMEPAGE_CHAPTERS.map((ch) => {
          const active = ch.index === activeChapter;
          return (
            <button
              key={ch.index}
              type="button"
              onClick={() => jumpToChapter(ch.index)}
              className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${
                active
                  ? "border border-sky-400/35 bg-sky-400/12 text-white"
                  : "border border-transparent text-[#B8CAE0] hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono text-[10px] tabular-nums tracking-[0.14em] ${
                      active ? "text-sky-300" : "text-[#7D97B8]"
                    }`}
                  >
                    {String(ch.index + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate text-[11.5px] font-medium tracking-[0.04em]">
                    {ch.label}
                  </span>
                </div>
                <p className="mt-0.5 truncate pl-6 text-[10.5px] text-[#849CB9]">
                  {ch.summary}
                </p>
              </div>
              {active && (
                <span className="shrink-0 rounded-full bg-sky-400/20 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-sky-300">
                  Here
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-2.5 text-[10px] text-[#8DA6C4]">
        <span className="font-mono uppercase tracking-[0.14em]">
          Scroll · PgUp / PgDn
        </span>
        <div className="flex items-center gap-1.5">
          {activeChapter > 0 && (
            <button
              type="button"
              onClick={() => jumpToChapter(0)}
              className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#C6D6E8] transition hover:border-sky-300/40 hover:text-white"
            >
              <ArrowUpToLine className="h-3 w-3" />
              Top
            </button>
          )}
          {activeChapter < HOMEPAGE_CHAPTERS.length - 1 && (
            <button
              type="button"
              onClick={() => jumpToChapter(HOMEPAGE_CHAPTERS.length - 1)}
              className="inline-flex items-center gap-1 rounded-full border border-sky-400/25 bg-sky-400/10 px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-sky-200 transition hover:border-sky-300/50 hover:text-white"
            >
              Enquiry ↓
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Desktop right-edge chapter rail + interactive navigation directions */}
      <aside
        ref={desktopContainerRef}
        aria-label="Landing page navigation directions"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 xl:flex"
      >
        <AnimatePresence>{guideOpen && renderDirectoryPanel("desktop")}</AnimatePresence>

        <div className="pointer-events-none flex flex-col items-end gap-0.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#90AAC7]">
            {meta.code}
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-sky-300/85">
            {meta.label}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setGuideOpen((v) => !v)}
          aria-expanded={guideOpen}
          aria-label="Open landing page navigation guide"
          title="Page navigation map & directions"
          className={`flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-md transition ${
            guideOpen
              ? "border-sky-300/60 bg-sky-400/20 text-white"
              : "border-white/[0.1] bg-[#04070D]/60 text-[#A4BBD4] hover:border-sky-300/50 hover:text-white"
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => jumpToChapter(activeChapter - 1)}
          disabled={!prevChapter}
          aria-label={prevChapter ? `Previous section: ${prevChapter.label}` : "At first section"}
          title={prevChapter ? `Previous: ${prevChapter.label} (PgUp)` : "Top of page"}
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
                aria-label={`Jump to ${ch.label}: ${ch.summary}`}
                title={`${String(ch.index + 1).padStart(2, "0")} · ${ch.label}`}
                className="group relative flex items-center gap-2 py-0.5 focus-visible:outline-none"
              >
                <span
                  className={`pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-white/10 bg-[#070B13]/90 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-md transition-all duration-200 ${
                    active
                      ? "translate-x-0 text-sky-300 opacity-0 group-hover:opacity-100"
                      : "translate-x-1 text-[#A4BBD4] opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {String(ch.index + 1).padStart(2, "0")} · {ch.label}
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
          disabled={!nextChapter}
          aria-label={nextChapter ? `Next section: ${nextChapter.label}` : "At final section"}
          title={nextChapter ? `Next: ${nextChapter.label} (PgDn)` : "Bottom of page"}
          className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-[#04070D]/55 text-[#9BB2CD] backdrop-blur-md transition hover:border-sky-300/50 hover:text-white disabled:opacity-25"
        >
          <ChevronDown className="h-3.5 w-3.5" />
        </button>

        {activeChapter > 0 && (
          <button
            type="button"
            onClick={() => jumpToChapter(0)}
            aria-label="Back to top"
            title="Back to top (Hero)"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.08] bg-[#04070D]/55 text-[#9BB2CD] backdrop-blur-md transition hover:border-sky-300/50 hover:text-white"
          >
            <ArrowUpToLine className="h-3.5 w-3.5" />
          </button>
        )}

        <div className="pointer-events-none flex flex-col items-end gap-0.5">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#7D97B8] tabular-nums">
            {String(pct).padStart(2, "0")}%
          </span>
          <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[#647D9E]">
            PgUp · PgDn
          </span>
        </div>
      </aside>

      {/* Mobile / Tablet / Laptop (< xl) floating bottom navigation dock */}
      <aside
        ref={mobileContainerRef}
        aria-label="Landing page navigation directions"
        className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center xl:hidden"
      >
        <AnimatePresence>{guideOpen && renderDirectoryPanel("mobile")}</AnimatePresence>

        <div className="flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#050912]/86 p-1 shadow-[0_16px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-2xl">
          <button
            type="button"
            onClick={() => jumpToChapter(activeChapter - 1)}
            disabled={!prevChapter}
            aria-label={prevChapter ? `Previous section: ${prevChapter.label}` : "At first section"}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#9BB2CD] transition hover:bg-white/[0.07] hover:text-white disabled:opacity-25"
          >
            <ChevronUp className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setGuideOpen((v) => !v)}
            aria-expanded={guideOpen}
            aria-label="Open landing page section directory"
            className="flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1.5 text-left transition hover:border-sky-300/35 hover:bg-white/[0.08]"
          >
            <Compass className="h-3.5 w-3.5 text-sky-300" />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7E4F3] tabular-nums">
              {String(activeChapter + 1).padStart(2, "0")}/10
            </span>
            <span className="max-w-[110px] truncate font-mono text-[10px] uppercase tracking-[0.14em] text-sky-200 sm:max-w-none">
              {meta.label}
            </span>
          </button>

          <button
            type="button"
            onClick={() => jumpToChapter(activeChapter + 1)}
            disabled={!nextChapter}
            aria-label={nextChapter ? `Next section: ${nextChapter.label}` : "At final section"}
            className="flex h-8 w-8 items-center justify-center rounded-full text-[#9BB2CD] transition hover:bg-white/[0.07] hover:text-white disabled:opacity-25"
          >
            <ChevronDown className="h-4 w-4" />
          </button>

          {activeChapter > 0 && (
            <button
              type="button"
              onClick={() => jumpToChapter(0)}
              aria-label="Back to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border-l border-white/[0.08] pl-0.5 text-[#9BB2CD] transition hover:bg-white/[0.07] hover:text-white"
            >
              <ArrowUpToLine className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </aside>
    </>
  );
}
