"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Sparkles, Workflow } from "lucide-react";
import { getPackagedSolutions } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

export function PackagedSolutionsSection() {
  const packages = getPackagedSolutions();
  const [activeSlug, setActiveSlug] = useState(packages[0].slug);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPref();

  const activeIdx = Math.max(
    0,
    packages.findIndex((p) => p.slug === activeSlug)
  );
  const current = packages[activeIdx] || packages[0];

  return (
    <section
      data-chapter="4"
      className="light-canvas arch-grid-light relative overflow-x-clip border-t border-[#0B1220]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <MonoLabel tone="light">04 · PACKAGED PRODUCTS &amp; ACCELERATORS</MonoLabel>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.1rem,4vw,3.6rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#0B1220]">
              Pre-engineered accelerators for{" "}
              <span className="font-normal text-[#00A397]">rapid go-live.</span>
            </h2>
          </div>

          <MagneticButton variant="dark" href="/solutions" cursorLabel="PRODUCTS">
            All Packaged Solutions
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Apple-style Segmented Product Switcher */}
        <div
          role="tablist"
          aria-label="Packaged enterprise solutions"
          className="mt-10 flex flex-wrap gap-2 border-b border-[#0B1220]/10 pb-6"
        >
          {packages.map((pkg) => {
            const isSelected = pkg.slug === current.slug;
            return (
              <button
                key={pkg.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveSlug(pkg.slug);
                  setHoveredStage(null);
                }}
                data-cursor="OPEN"
                className={`relative inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[13px] font-medium transition-all duration-200 ${
                  isSelected
                    ? "bg-[#0B1220] text-white shadow-[0_10px_24px_-10px_rgba(11,18,32,0.5)]"
                    : "border border-[#0B1220]/12 bg-white text-[#3B4B63] hover:border-[#00A397]/60 hover:text-[#0B1220]"
                }`}
              >
                <span>{pkg.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.12em] ${
                    isSelected
                      ? "bg-[#00A397]/25 text-[#5EEAD4]"
                      : "bg-[#F3EFE7] text-[#64748B]"
                  }`}
                >
                  {pkg.timeline}
                </span>
              </button>
            );
          })}
        </div>

        {/* Product Storytelling Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.slug}
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: MOTION_TOKENS.ease.smooth }}
            className="mt-10 grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10"
          >
            {/* Left: Editorial Product Story + Metrics */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#00A397]/12 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397]">
                    <Sparkles className="h-3 w-3" />
                    {current.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0B1220]/10 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#475569]">
                    <Clock className="h-3 w-3 text-[#1976D2]" />
                    {current.timeline}
                  </span>
                </div>

                <h3 className="mt-5 text-[clamp(1.9rem,3.2vw,2.85rem)] font-light leading-[1.1] tracking-[-0.03em] text-[#0B1220]">
                  {current.name}
                </h3>
                <p className="mt-3 text-[16.5px] leading-[1.65] text-[#3B4B63]">
                  {current.tagline}
                </p>

                {/* Problem / Solution Split */}
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[#0B1220]/8 bg-white p-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#D97706]">
                      Enterprise Bottleneck
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#475569]">
                      {current.problem}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#00A397]/25 bg-white p-5">
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#00A397]">
                      INK IT Architecture
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-[#1E293B]">
                      {current.solution}
                    </p>
                  </div>
                </div>

                {/* Verified Metrics Strip */}
                {current.metrics.length > 0 && (
                  <div className="mt-7 grid grid-cols-2 gap-4 border-t border-[#0B1220]/10 pt-6 sm:grid-cols-3">
                    {current.metrics.slice(0, 3).map((m) => (
                      <div key={m.label}>
                        <p className="text-[clamp(1.65rem,2.4vw,2.2rem)] font-light tracking-[-0.03em] text-[#0B1220] tabular-nums">
                          {m.value}
                        </p>
                        <p className="mt-1 text-[12px] leading-snug text-[#64748B]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton
                  variant="teal"
                  href={`/solutions/${current.slug}`}
                  cursorLabel="INSPECT"
                >
                  Explore {current.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton
                  variant="light-outlined"
                  href={`/enquiry?solution=${encodeURIComponent(current.slug)}`}
                  cursorLabel="DEMO"
                >
                  Request Live Demo
                </MagneticButton>
              </div>
            </div>

            {/* Right: Dark Architectural Product UI Frame (Apple/Linear contrast) */}
            <div className="lg:col-span-6">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#0B1220]/15 bg-[#060B15] p-6 text-white shadow-[0_32px_70px_-28px_rgba(11,18,32,0.45)] sm:p-8">
                {/* Subtle ambient */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#00A397]/20 blur-[80px]"
                />

                {/* Window Chrome */}
                <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00A397]" />
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#9BB2CD]">
                      {current.name} · Execution Pipeline
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00A397]/30 bg-[#00A397]/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#5EEAD4]">
                    <Workflow className="h-3 w-3" />
                    {current.workflowStages.length} Stages
                  </span>
                </div>

                {/* Interactive Connected Workflow Stages */}
                <div className="relative z-10 my-6 space-y-3">
                  {current.workflowStages.map((stage, idx) => {
                    const isActive = hoveredStage === idx;
                    return (
                      <div
                        key={stage}
                        onMouseEnter={() => setHoveredStage(idx)}
                        onMouseLeave={() => setHoveredStage(null)}
                        className={`group flex items-center justify-between gap-4 rounded-2xl border px-4 py-3.5 transition-all duration-200 ${
                          isActive
                            ? "border-[#00A397]/60 bg-[#00A397]/[0.12] translate-x-1"
                            : "border-white/[0.08] bg-white/[0.03] hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-medium tabular-nums transition-colors ${
                              isActive
                                ? "bg-[#00A397] text-white"
                                : "border border-white/15 bg-white/[0.04] text-[#8EA7C4]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <span className="text-[13.5px] font-medium text-[#EBF3FC] sm:text-[14.5px]">
                            {stage}
                          </span>
                        </div>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 transition-colors ${
                            isActive ? "text-[#5EEAD4]" : "text-white/25"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Bottom Footer Strip inside UI */}
                <div className="relative z-10 flex items-center justify-between border-t border-white/[0.08] pt-4 text-[12px] text-[#8EA7C4]">
                  <span>Target Delivery: {current.timeline}</span>
                  <Link
                    href={`/services/${current.relatedServiceSlug}`}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5EEAD4] hover:text-white"
                  >
                    Core Platform
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
