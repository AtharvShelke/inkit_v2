"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Sparkles } from "lucide-react";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

type ItemStatus = "queued" | "running" | "done";

interface ServiceDemoTrack {
  id: string;
  title: string;
  tag: string;
  accent: string;
  pillClass: string;
  command: string;
  steps: [string, string, string];
  resultLog: string;
  metric: string;
}

export interface ServiceLinearDemoProps {
  serviceName: string;
  slug: string;
  category: string;
  vendor: string;
  capabilities: string[];
}

const TRACK_STYLES = [
  {
    accent: "#38BDF8",
    pillClass: "text-sky-200 border-sky-300/20 bg-sky-400/[0.09]",
    tag: "Blueprint",
    metric: "Ready",
  },
  {
    accent: "#22D3EE",
    pillClass: "text-cyan-200 border-cyan-300/20 bg-cyan-400/[0.09]",
    tag: "Clean Core",
    metric: "100%",
  },
  {
    accent: "#5EEAD4",
    pillClass: "text-teal-200 border-teal-300/20 bg-teal-400/[0.09]",
    tag: "Integration",
    metric: "Live",
  },
  {
    accent: "#34D399",
    pillClass: "text-emerald-200 border-emerald-300/20 bg-emerald-400/[0.09]",
    tag: "24/7 AMS",
    metric: "SLA",
  },
] as const;

const STEP_PERCENTS = [33, 66, 90, 100] as const;

function AppleStatusGlyph({
  status,
  reducedMotion,
}: {
  status: ItemStatus;
  reducedMotion: boolean;
}) {
  if (status === "done") {
    return (
      <motion.span
        initial={reducedMotion ? false : { scale: 0.72, opacity: 0.5 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={MOTION_TOKENS.ease.appleSpring}
        className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-emerald-400/18 text-emerald-300 shadow-[0_0_10px_-2px_rgba(52,211,153,0.45)] ring-1 ring-emerald-300/40"
      >
        <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none">
          <motion.path
            d="M2.5 6.2L4.9 8.5L9.5 3.6"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={reducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.3, ease: MOTION_TOKENS.ease.smooth }}
          />
        </svg>
      </motion.span>
    );
  }

  if (status === "running") {
    return (
      <span className="relative flex h-[18px] w-[18px] shrink-0 items-center justify-center">
        <svg viewBox="0 0 18 18" className="h-[18px] w-[18px] -rotate-90">
          <circle
            cx="9"
            cy="9"
            r="6.5"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
          />
          <motion.circle
            cx="9"
            cy="9"
            r="6.5"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="40.84"
            initial={{ strokeDashoffset: 32 }}
            animate={
              reducedMotion
                ? { strokeDashoffset: 12 }
                : { strokeDashoffset: [34, 10], rotate: [0, 360] }
            }
            transition={{
              strokeDashoffset: { duration: 1.25, ease: MOTION_TOKENS.ease.smooth },
              rotate: { duration: 1.8, repeat: Infinity, ease: "linear" },
            }}
            style={{ transformOrigin: "9px 9px" }}
          />
        </svg>
        <span className="absolute h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_#38bdf8]" />
      </span>
    );
  }

  return (
    <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center">
      <span className="h-3 w-3 rounded-full border border-white/20 bg-white/[0.02]" />
    </span>
  );
}

export function ServiceLinearDemo({
  serviceName,
  slug,
  category,
  vendor,
  capabilities,
}: ServiceLinearDemoProps) {
  const reducedMotion = useReducedMotionPref();
  const [activeIndex, setActiveIndex] = useState(0);
  const [stepProgress, setStepProgress] = useState<0 | 1 | 2 | 3>(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const tracks = useMemo<ServiceDemoTrack[]>(() => {
    const baseCaps =
      capabilities.length > 0
        ? capabilities.slice(0, 4)
        : [
            `${serviceName} Architecture Blueprint`,
            `Clean-Core ${vendor} Configuration`,
            `Enterprise Integration & Data Sync`,
            `24/7 Global PCOE Support`,
          ];

    return baseCaps.map((cap, idx) => {
      const style = TRACK_STYLES[idx % TRACK_STYLES.length];
      const shortSlug = slug.length > 22 ? `${slug.slice(0, 22)}…` : slug;
      return {
        id: `CAP-0${idx + 1}`,
        title: cap,
        tag: style.tag,
        accent: style.accent,
        pillClass: style.pillClass,
        command: `deploy --service ${shortSlug} --module 0${idx + 1}`,
        steps: [
          `Fit-to-standard scope: ${cap}`,
          `Configure ${vendor} clean-core & BTP extensions`,
          `Validate automated SIT/UAT & cutover`,
        ],
        resultLog: `Verified: ${cap} · ${category}`,
        metric: style.metric,
      };
    });
  }, [capabilities, category, serviceName, slug, vendor]);

  const effectivelyPaused = reducedMotion || isHovered || isPaused;
  const isDone = reducedMotion || stepProgress === 3;
  const progressPercent = reducedMotion ? 100 : STEP_PERCENTS[stepProgress];

  useEffect(() => {
    if (effectivelyPaused) return;

    const t1 = window.setTimeout(() => setStepProgress(1), 650);
    const t2 = window.setTimeout(() => setStepProgress(2), 1300);
    const t3 = window.setTimeout(() => setStepProgress(3), 1950);
    const tNext = window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % tracks.length);
      setStepProgress(0);
    }, 3350);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(tNext);
    };
  }, [activeIndex, effectivelyPaused, tracks.length]);

  const activeTrack = tracks[activeIndex % tracks.length];

  const handleSelectRow = (idx: number) => {
    setActiveIndex(idx);
    setStepProgress(reducedMotion ? 3 : 0);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full overflow-hidden rounded-[22px] border border-white/[0.13] bg-gradient-to-b from-[#0E1522]/85 via-[#090E18]/88 to-[#060910]/92 shadow-[0_28px_70px_-22px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.18),inset_0_0_0_0.5px_rgba(255,255,255,0.05)] backdrop-blur-2xl saturate-[160%]"
      aria-label={`Live interactive ${serviceName} delivery model`}
    >
      {/* Top Apple-style specular rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 z-10 h-[1px] bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />

      {/* Ambient radial light tuned to active capability */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: isDone ? 0.16 : 0.11 }}
        transition={{ duration: 0.6, ease: MOTION_TOKENS.ease.smooth }}
        className="pointer-events-none absolute -top-16 right-0 z-0 h-44 w-44 rounded-full blur-3xl"
        style={{ backgroundColor: activeTrack.accent }}
      />

      {/* Window Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            {!effectivelyPaused && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55" />
            )}
            <span
              className={`relative inline-flex h-2 w-2 rounded-full transition-colors duration-300 ${
                effectivelyPaused ? "bg-amber-300/85" : "bg-emerald-400"
              }`}
            />
          </span>
          <span className="text-[11px] font-medium tracking-[0.02em] text-white/90">
            INK.OS · {vendor}
          </span>
          <span className="rounded-full border border-white/[0.08] bg-white/[0.05] px-2 py-0.5 text-[9.5px] font-medium tracking-[0.04em] text-[#A4BCD8]">
            {effectivelyPaused ? "Paused" : "Live"}
          </span>
        </div>

        <motion.button
          type="button"
          whileTap={reducedMotion ? undefined : { scale: 0.9 }}
          onClick={() => setIsPaused((p) => !p)}
          aria-label={isPaused ? "Resume service simulation" : "Pause service simulation"}
          data-cursor="CLICK"
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.04] text-[#A4BCD8] transition-colors hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
        >
          {isPaused ? <Play className="h-2.5 w-2.5" /> : <Pause className="h-2.5 w-2.5" />}
        </motion.button>
      </div>

      {/* Spotlight Command Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2.5 border-b border-white/[0.06] bg-white/[0.025] px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-sky-300" />
          <AnimatePresence mode="wait">
            <motion.span
              key={activeTrack.id}
              initial={reducedMotion ? false : { opacity: 0, y: 5, filter: "blur(3px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -5, filter: "blur(3px)" }}
              transition={{ duration: 0.26, ease: MOTION_TOKENS.ease.smooth }}
              className="truncate font-mono text-[10.5px] tracking-[-0.01em] text-[#E3EDF9]"
            >
              {activeTrack.command}
            </motion.span>
          </AnimatePresence>
        </div>
        <motion.span
          layout
          transition={MOTION_TOKENS.ease.appleSpring}
          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[9.5px] font-medium tracking-[0.02em] transition-colors duration-300 ${
            isDone
              ? "bg-emerald-400/15 text-emerald-200 ring-1 ring-emerald-400/25"
              : "bg-sky-400/15 text-sky-200 ring-1 ring-sky-400/25"
          }`}
        >
          {isDone ? "Verified" : "Deploying"}
        </motion.span>
      </div>

      {/* Expandable Capability Execution List */}
      <div className="relative z-10 space-y-1 p-2.5">
        {tracks.map((track, idx) => {
          const isActive = idx === activeIndex;
          const status: ItemStatus = isActive
            ? isDone
              ? "done"
              : "running"
            : idx < activeIndex
              ? "done"
              : "queued";

          return (
            <div key={track.id} className="relative rounded-xl">
              {isActive && (
                <motion.div
                  layoutId="service-demo-active-pill"
                  transition={MOTION_TOKENS.ease.appleSpring}
                  className="pointer-events-none absolute inset-0 rounded-xl border border-white/[0.13] bg-gradient-to-b from-white/[0.085] to-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_8px_20px_-10px_rgba(0,0,0,0.6)]"
                />
              )}

              <motion.button
                type="button"
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                onClick={() => handleSelectRow(idx)}
                data-cursor="OPEN"
                className="relative z-10 flex w-full items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <AppleStatusGlyph status={status} reducedMotion={reducedMotion} />
                  <span className="shrink-0 font-mono text-[9.5px] tabular-nums tracking-[0.04em] text-[#7E98B7]">
                    {track.id}
                  </span>
                  <span
                    className={`truncate text-[12.5px] tracking-[-0.015em] transition-colors duration-200 ${
                      isActive ? "font-medium text-white" : "font-normal text-[#C6D6E9]"
                    }`}
                  >
                    {track.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span
                    className={`hidden rounded-full border px-2 py-0.5 text-[9.5px] font-medium tracking-[0.01em] sm:inline-block ${track.pillClass}`}
                  >
                    {track.tag}
                  </span>
                  <span className="w-10 text-right font-mono text-[10px] tabular-nums text-[#96B0CE]">
                    {status === "done" ? track.metric : "···"}
                  </span>
                </div>
              </motion.button>

              <AnimatePresence initial={false}>
                {isActive && (
                  <motion.div
                    initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: MOTION_TOKENS.ease.smooth }}
                    className="relative z-10 overflow-hidden"
                  >
                    <div className="space-y-1.5 px-3 pb-2.5 pt-0.5 pl-[38px]">
                      {track.steps.map((stepLabel, stepIdx) => {
                        const stepState: ItemStatus = isDone
                          ? "done"
                          : stepIdx < stepProgress
                            ? "done"
                            : stepIdx === stepProgress
                              ? "running"
                              : "queued";

                        return (
                          <div
                            key={stepLabel}
                            className="flex items-center justify-between gap-2 text-[11px]"
                          >
                            <div className="flex min-w-0 items-center gap-2">
                              <span
                                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                                  stepState === "done"
                                    ? "bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]"
                                    : stepState === "running"
                                      ? "animate-pulse bg-sky-300 shadow-[0_0_6px_rgba(56,189,248,0.7)]"
                                      : "bg-white/20"
                                }`}
                              />
                              <span
                                className={`truncate tracking-[-0.01em] transition-colors duration-200 ${
                                  stepState === "queued"
                                    ? "text-[#7A94B3]"
                                    : stepState === "running"
                                      ? "font-medium text-white"
                                      : "text-[#C5D8EE]"
                                }`}
                              >
                                {stepLabel}
                              </span>
                            </div>
                            <span
                              className={`shrink-0 font-mono text-[9px] uppercase tracking-[0.08em] ${
                                stepState === "done"
                                  ? "text-emerald-300/90"
                                  : stepState === "running"
                                    ? "text-sky-300"
                                    : "text-[#637C99]"
                              }`}
                            >
                              {stepState === "done"
                                ? "Done"
                                : stepState === "running"
                                  ? "Active"
                                  : "Next"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Frosted Telemetry Footer */}
      <div className="relative z-10 border-t border-white/[0.07] bg-black/25 px-4 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <AnimatePresence mode="wait">
            <motion.p
              key={`${activeTrack.id}-${isDone ? "done" : stepProgress}`}
              initial={reducedMotion ? false : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -3 }}
              transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
              className={`truncate text-[11px] tracking-[-0.01em] ${
                isDone ? "font-medium text-emerald-200" : "text-[#A8C0DC]"
              }`}
            >
              {isDone
                ? activeTrack.resultLog
                : `Step ${stepProgress + 1}/3 · ${activeTrack.steps[stepProgress]}`}
            </motion.p>
          </AnimatePresence>
          <span className="shrink-0 font-mono text-[10px] tabular-nums text-[#7590AF]">
            {activeIndex + 1}/{tracks.length} · {progressPercent}%
          </span>
        </div>

        <div className="mt-2 h-[2.5px] w-full overflow-hidden rounded-full bg-white/[0.08]">
          <motion.div
            key={activeTrack.id}
            initial={reducedMotion ? false : { width: "0%" }}
            animate={{ width: `${progressPercent}%` }}
            transition={{
              duration: reducedMotion ? 0 : 0.45,
              ease: MOTION_TOKENS.ease.smooth,
            }}
            className={`h-full rounded-full transition-colors duration-300 ${
              isDone
                ? "bg-gradient-to-r from-sky-300 via-cyan-300 to-emerald-300 shadow-[0_0_10px_rgba(52,211,153,0.45)]"
                : "bg-gradient-to-r from-sky-400 to-cyan-300 shadow-[0_0_8px_rgba(56,189,248,0.4)]"
            }`}
          />
        </div>
      </div>
    </div>
  );
}
