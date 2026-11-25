"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Workflow } from "lucide-react";
import { getPackagedSolutions } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function PackagedSolutionsSection() {
  const packages = getPackagedSolutions();
  const [activeSlug, setActiveSlug] = useState(packages[0].slug);
  const activeIdx = Math.max(0, packages.findIndex((p) => p.slug === activeSlug));
  const current = packages[activeIdx] || packages[0];
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const workflowRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();

  // Desktop sticky runway: explores every packaged accelerator on scroll
  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: runway,
        start: "top 76px",
        end: () => `bottom ${Math.round(76 + sticky.offsetHeight)}`,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            packages.length - 1,
            Math.floor(self.progress * packages.length)
          );
          const target = packages[idx];
          if (target) setActiveSlug(target.slug);
        },
      });
    });

    return () => mm.revert();
  }, [packages, reducedMotion]);

  const selectPackage = (slug: string, idx: number) => {
    setActiveSlug(slug);
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches &&
      !reducedMotion;

    if (isDesktop && runwayRef.current && stickyRef.current) {
      const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
      const startY = Math.max(0, runwayTop - 76);
      const travel = Math.max(
        1,
        runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
      );
      const targetY = Math.round(
        startY + ((idx + 0.35) / packages.length) * travel
      );
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.65 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const el = workflowRef.current;
    if (!el || reducedMotion) return;

    const bars = el.querySelectorAll<HTMLElement>("[data-wf-bar]");
    const line = el.querySelector<SVGLineElement>("[data-wf-spine]");
    const ctx = gsap.context(() => {
      if (line) {
        const len = line.getTotalLength();
        gsap.fromTo(
          line,
          { strokeDasharray: len, strokeDashoffset: len },
          {
            strokeDashoffset: 0,
            duration: 0.75,
            ease: "power2.out",
          }
        );
      }

      gsap.fromTo(
        bars,
        { scaleX: 0, transformOrigin: "left center" },
        {
          scaleX: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [activeSlug, reducedMotion]);

  return (
    <section data-chapter="4" className="relative overflow-x-clip py-16 lg:py-0">
      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={packages.length}
        className="relative lg:min-h-[320vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-80px)] lg:flex-col lg:justify-center lg:px-12 lg:py-3"
        >
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MonoLabel>PREMIUM PACKAGED SOLUTIONS</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300 tabular-nums">
                ({String(activeIdx + 1).padStart(2, "0")} / 0{packages.length})
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["Accelerators", "Value."]}
              text="Certified Accelerators Engineered for Rapid Value."
              className="mt-1.5 text-[clamp(1.6rem,2.8vw,2.45rem)] font-light leading-[1.06] tracking-[-0.028em] text-white"
            />
          </div>
          <MagneticButton variant="outlined" href="/solutions" cursorLabel="VIEW">
            Explore All Packages
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Apple-style Segmented Pill Selector */}
        <div className="mt-3.5 inline-flex flex-wrap gap-1.5 rounded-2xl border border-white/[0.08] bg-[#070C16]/70 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl">
          {packages.map((pkg, idx) => {
            const active = pkg.slug === current.slug;
            return (
              <button
                key={pkg.slug}
                type="button"
                onClick={() => selectPackage(pkg.slug, idx)}
                className={`relative rounded-xl px-3.5 py-1.5 text-[11.5px] font-medium tracking-[-0.01em] transition-colors duration-200 active:scale-[0.98] ${
                  active
                    ? "text-white"
                    : "text-[#9AB1CC] hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pkg-pill"
                    transition={MOTION_TOKENS.ease.appleSpring}
                    className="titanium-surface absolute inset-0 -z-10 rounded-xl border-sky-300/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                  />
                )}
                {pkg.name}
              </button>
            );
          })}
        </div>

        {/* Architectural Split View + Self-Drawing SVG Workflow */}
        <SpotlightCard className="relative mt-3 overflow-hidden rounded-2xl p-4 sm:p-5">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_85%_0%,rgba(56,189,248,0.09),transparent_70%)]"
          />
          <div className="relative z-10 grid gap-5 lg:grid-cols-12">
            <div className="flex flex-col justify-between lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.smooth }}
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-full border border-teal-300/30 bg-teal-400/10 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-teal-200">
                      {current.badge}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8EA7C4]">
                      {current.timeline}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-light tracking-[-0.02em] text-white sm:text-2xl">
                    {current.name}
                  </h3>
                  <p className="mt-1 text-[13px] text-sky-200/90 sm:text-sm">{current.tagline}</p>

                  <div className="mt-3.5 grid gap-3.5 border-t border-white/[0.08] pt-3 sm:grid-cols-2">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#849FBE]">
                        Problem Solved
                      </p>
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#B6CAE0] sm:text-[12.5px]">
                        {current.problem}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#849FBE]">
                        Packaged Delivery
                      </p>
                      <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-[#E4EFFA] sm:text-[12.5px]">
                        {current.solution}
                      </p>
                    </div>
                  </div>

                  {/* Verified Metrics */}
                  <div className="mt-3.5 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-3 sm:grid-cols-4">
                    {current.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="headline-gradient-soft text-lg font-light tabular-nums sm:text-xl">
                          {m.value}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#96AEC9]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <MagneticButton variant="primary" href={`/solutions/${current.slug}`} cursorLabel="OPEN">
                  Inspect Package Architecture
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton
                  variant="outlined"
                  cursorLabel="DEMO"
                  href={`/enquiry?solution=${encodeURIComponent(current.slug)}`}
                >
                  Request Demo / Scope
                </MagneticButton>
              </div>
            </div>

            {/* Right: Self-Drawing Workflow Diagram with Traveling Light Packet */}
            <div
              ref={workflowRef}
              className="arch-grid relative flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#060D1A]/65 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:col-span-6"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                  <Workflow className="h-3.5 w-3.5" />
                  <span>Execution Architecture</span>
                </div>
                <Link
                  href={`/services/${current.relatedServiceSlug}`}
                  className="group inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8EA7C4] transition-colors hover:text-white"
                >
                  <span>Core Service</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    ↗
                  </span>
                </Link>
              </div>

              <div className="relative my-2.5 space-y-2">
                {/* Self-drawing SVG spine + travelling light pulse */}
                <div className="pointer-events-none absolute left-[13px] top-3.5 h-[calc(100%-28px)] w-[2px] overflow-hidden">
                  <svg aria-hidden="true" className="h-full w-full">
                    <line
                      data-wf-spine
                      x1="1"
                      y1="0"
                      x2="1"
                      y2="240"
                      stroke="#38BDF8"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                  </svg>
                  <span className="animate-pulse-travel absolute left-0 top-0 h-8 w-[2px] bg-gradient-to-b from-transparent via-teal-200 to-transparent" />
                </div>

                {current.workflowStages.map((stage, idx) => (
                  <div key={stage} className="relative flex items-center gap-3">
                    <span className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sky-400/45 bg-[#0A162B] font-mono text-[10px] tabular-nums text-sky-200 shadow-[0_0_14px_-4px_rgba(56,189,248,0.5)]">
                      0{idx + 1}
                    </span>
                    <div className="flex flex-1 items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-2 transition-colors hover:border-white/[0.15]">
                      <span className="text-[13px] font-normal tracking-[-0.01em] text-[#E7F0FA]">
                        {stage}
                      </span>
                      <span className="h-1.5 w-14 overflow-hidden rounded-full bg-white/10">
                        <span
                          data-wf-bar
                          className="block h-full rounded-full bg-gradient-to-r from-sky-400 to-teal-300"
                          style={{ width: `${(idx + 1) * 20}%` }}
                        />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#7D97B8]">
                SOURCE VERIFIED · {current.name.toUpperCase()}
              </p>
            </div>
          </div>
        </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
