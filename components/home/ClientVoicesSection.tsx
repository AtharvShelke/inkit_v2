"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { getTestimonials } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

export function ClientVoicesSection() {
  const testimonials = getTestimonials();
  const [activeIdx, setActiveIdx] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const active = testimonials[activeIdx] || testimonials[0];

  const prev = () =>
    setActiveIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
  const next = () => setActiveIdx((i) => (i + 1) % testimonials.length);

  return (
    <section
      data-chapter="6"
      className="light-canvas relative overflow-x-clip border-t border-[#0B1220]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#0B1220]/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <MonoLabel tone="light">06 · CLIENT VOICES</MonoLabel>
            <h2 className="mt-4 text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.035em] text-[#0B1220]">
              Trusted by enterprise leaders{" "}
              <span className="font-normal text-[#00A397]">worldwide.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B] tabular-nums">
              {String(activeIdx + 1).padStart(2, "0")} /{" "}
              {String(testimonials.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous client testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1220]/15 bg-white text-[#0B1220] transition-colors hover:border-[#00A397] hover:text-[#00A397]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next client testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B1220]/15 bg-white text-[#0B1220] transition-colors hover:border-[#00A397] hover:text-[#00A397]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Editorial Split Quote Stage */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Featured Editorial Quote */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.client}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: MOTION_TOKENS.ease.smooth }}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#0B1220]/10 bg-white p-7 shadow-[0_24px_60px_-32px_rgba(11,18,32,0.16)] sm:p-11"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#00A397]/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397]">
                      <Quote className="h-3 w-3" />
                      {active.solutionArea}
                    </span>
                    <div className="flex h-11 items-center rounded-xl border border-[#0B1220]/8 bg-[#FCFBF9] px-3.5">
                      <Image
                        src={active.logo}
                        alt={active.client}
                        width={110}
                        height={32}
                        className="h-6 w-auto object-contain"
                      />
                    </div>
                  </div>

                  <p className="mt-7 font-mono text-[11px] uppercase tracking-[0.16em] text-[#1976D2]">
                    {active.headline}
                  </p>

                  <blockquote className="mt-4 text-[clamp(1.35rem,2.35vw,2.05rem)] font-light leading-[1.38] tracking-[-0.02em] text-[#0B1220]">
                    &ldquo;{active.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-10 flex items-center justify-between border-t border-[#0B1220]/10 pt-6">
                  <div>
                    <p className="text-[16px] font-medium text-[#0B1220]">
                      {active.client}
                    </p>
                    <p className="mt-0.5 text-[13.5px] text-[#64748B]">
                      {active.role}
                    </p>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397]">
                    Verified Client Story
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Interactive Client Index */}
          <div className="flex flex-col justify-between gap-2 lg:col-span-4">
            <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
              Select Organisation
            </p>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              {testimonials.map((item, idx) => {
                const isSelected = idx === activeIdx;
                return (
                  <button
                    key={item.client}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`group flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-all duration-200 ${
                      isSelected
                        ? "border-[#00A397] bg-[#0B1220] text-white shadow-[0_12px_28px_-14px_rgba(11,18,32,0.5)]"
                        : "border-[#0B1220]/10 bg-white text-[#0B1220] hover:border-[#00A397]/50"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-medium">
                        {item.client}
                      </p>
                      <p
                        className={`mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.14em] ${
                          isSelected ? "text-[#5EEAD4]" : "text-[#64748B]"
                        }`}
                      >
                        {item.solutionArea}
                      </p>
                    </div>
                    <span
                      className={`font-mono text-[10px] tabular-nums ${
                        isSelected ? "text-[#5EEAD4]" : "text-[#94A3B8]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
