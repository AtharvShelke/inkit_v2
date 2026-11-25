"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText, ParallaxWatermark } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface MethodologyStage {
  step: string;
  name: string;
  focus: string;
  tooling: string;
  outcome: string;
}

const PROPOSED_STAGES: MethodologyStage[] = [
  {
    step: "01",
    name: "Discovery",
    focus: "Operational baseline, process mining, and stakeholder alignment across business units.",
    tooling: "SAP Signavio Process Insights · Stakeholder Workshops",
    outcome: "Quantified friction map & transformation scope",
  },
  {
    step: "02",
    name: "Strategy",
    focus: "Architecture blueprint, clean-core roadmap, and business-case ROI sequencing.",
    tooling: "SAP Activate Roadmap · BTP Clean Core Principles",
    outcome: "Phased delivery plan with measurable KPIs",
  },
  {
    step: "03",
    name: "Solution Design",
    focus: "Fit-to-standard configuration, side-by-side BTP extensions, and data/integration mapping.",
    tooling: "SAP Integration Suite · Datasphere · Fiori UX",
    outcome: "Approved functional & technical architecture",
  },
  {
    step: "04",
    name: "Implementation",
    focus: "Iterative sprints combining onshore architects with global delivery centres.",
    tooling: "SAP Cloud ALM · Packaged Accelerators (HR Imprint / E3 CX)",
    outcome: "Configured enterprise landscape & clean extensions",
  },
  {
    step: "05",
    name: "Validation",
    focus: "Automated regression testing, security governance (ISO 27001), and UAT sign-off.",
    tooling: "PeopleSoft Test Framework · Cloud ALM Test Management",
    outcome: "Production-verified compliance & zero-defect cutover readiness",
  },
  {
    step: "06",
    name: "Deployment",
    focus: "Controlled cutover, bilingual/role-based enablement, and hypercare support.",
    tooling: "Video-Assisted Enablement · SAP Litmos · Hypercare Desk",
    outcome: "Smooth global go-live & high user adoption",
  },
  {
    step: "07",
    name: "Continuous Improvement",
    focus: "24/7 Application Managed Services (AMS), AI/Joule rollouts, and PUM/release optimisation.",
    tooling: "SAP PCOE Support · Cloud ALM Operations · Embedded AI",
    outcome: "Compounding operational resilience & value",
  },
];

export function MethodologySection() {
  const [activeStep, setActiveStep] = useState(0);
  const manualOverrideRef = useRef(false);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();
  const current = PROPOSED_STAGES[activeStep];

  // Linear / Stripe native CSS sticky runway so stage never teleports or leaves blank gaps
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
          if (manualOverrideRef.current) return;
          const idx = Math.min(
            PROPOSED_STAGES.length - 1,
            Math.floor(self.progress * PROPOSED_STAGES.length)
          );
          setActiveStep(idx);
        },
        onLeave: () => {
          manualOverrideRef.current = false;
        },
        onLeaveBack: () => {
          manualOverrideRef.current = false;
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const selectStep = (idx: number, syncScroll = false) => {
    setActiveStep(idx);
    if (!syncScroll) {
      manualOverrideRef.current = true;
      return;
    }
    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches &&
      !reducedMotion;

    if (isDesktop && runwayRef.current && stickyRef.current) {
      manualOverrideRef.current = false;
      const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
      const startY = Math.max(0, runwayTop - 76);
      const travel = Math.max(
        1,
        runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
      );
      const targetY = Math.max(
        0,
        startY + ((idx + 0.35) / PROPOSED_STAGES.length) * travel
      );
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.65 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const progressPct = ((activeStep + 1) / PROPOSED_STAGES.length) * 100;
  const toolingItems = current.tooling.split(" · ").filter(Boolean);

  return (
    <section id="methodology" data-chapter="7" className="relative overflow-x-clip py-14 lg:py-0">
      <ParallaxWatermark
        text="PROCESS"
        speed={-0.15}
        className="pointer-events-none absolute -left-8 top-10 text-[clamp(4.5rem,10vw,9.5rem)] opacity-60"
      />

      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={PROPOSED_STAGES.length}
        className="relative lg:min-h-[290vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:h-[calc(100svh-76px)] lg:max-h-[860px] lg:flex-col lg:justify-between lg:px-12 lg:py-5 xl:py-6"
        >
          {/* Top Editorial Header */}
          <div className="shrink-0">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <MonoLabel>HOW WE WORK</MonoLabel>
                  <span className="rounded-md border border-amber-400/30 bg-amber-400/[0.08] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-amber-200">
                    Proposed Methodology
                  </span>
                  <span className="inline-flex items-center rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-sky-300 tabular-nums">
                    {String(activeStep + 1).padStart(2, "0")} / {String(PROPOSED_STAGES.length).padStart(2, "0")}
                  </span>
                </div>
                <KineticText
                  as="h2"
                  mode="scrub"
                  highlightWords={["Discovery", "Scale."]}
                  text="Architectural Precision From Discovery to Continuous Scale."
                  className="mt-2 text-[clamp(1.6rem,2.7vw,2.45rem)] font-light leading-[1.08] tracking-[-0.03em] text-white"
                />
              </div>

              <div className="flex items-end justify-between gap-4 lg:justify-end">
                <p className="max-w-xs text-[12px] leading-relaxed text-[#9BB2CD] sm:text-[12.5px]">
                  7-stage delivery sequence structured around SAP Activate, Clean Core, and global onshore/offshore execution.
                </p>
                <div className="hidden items-center rounded-full border border-white/[0.12] bg-[#060B15]/80 p-0.5 backdrop-blur-md lg:inline-flex">
                  <button
                    type="button"
                    onClick={() => selectStep(Math.max(0, activeStep - 1), true)}
                    disabled={activeStep === 0}
                    aria-label="Previous methodology stage"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="h-3.5 w-px bg-white/[0.1]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() =>
                      selectStep(Math.min(PROPOSED_STAGES.length - 1, activeStep + 1), true)
                    }
                    disabled={activeStep >= PROPOSED_STAGES.length - 1}
                    aria-label="Next methodology stage"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Center Pipeline + Inspector Stage */}
          <div className="mt-6 lg:mt-0 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-center lg:gap-4">
            {/* Continuous horizontal beam across 7 stages */}
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/[0.09]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 transition-all duration-500 ease-out"
                style={{
                  width: `${progressPct}%`,
                  boxShadow: "0 0 14px rgba(56,189,248,0.65)",
                }}
              />
            </div>

            {/* Connected Geometric Stage Structure */}
            <div className="relative mt-3 grid gap-2.5 sm:grid-cols-2 lg:mt-0 lg:grid-cols-7">
              {PROPOSED_STAGES.map((stage, idx) => {
                const lit = idx <= activeStep;
                const active = idx === activeStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => selectStep(idx, true)}
                    onMouseEnter={() => selectStep(idx, false)}
                    onMouseLeave={() => {
                      manualOverrideRef.current = false;
                    }}
                    className={`group relative flex flex-col justify-between rounded-xl border p-3.5 text-left backdrop-blur-md transition-all duration-300 ${
                      active
                        ? "titanium-surface border-sky-300/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_18px_38px_-20px_rgba(56,189,248,0.45)]"
                        : lit
                          ? "border-sky-400/25 bg-[#081224]/55 hover:border-sky-300/40"
                          : "border-white/[0.08] bg-[#060C18]/40 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] tabular-nums">
                        <span className={active ? "text-sky-300" : lit ? "text-sky-300/80" : "text-[#7993B3]"}>
                          {stage.step}
                        </span>
                        <span
                          className={`h-2 w-2 rounded-full transition-all duration-300 ${
                            active
                              ? "scale-125 bg-sky-300 shadow-[0_0_10px_#38bdf8] ring-2 ring-sky-300/30"
                              : lit
                                ? "bg-teal-300/75"
                                : "border border-[#56708E] bg-transparent"
                          }`}
                        />
                      </div>
                      <h3
                        className={`mt-2.5 text-[13px] font-medium leading-snug transition-colors ${
                          active ? "text-white" : lit ? "text-[#E2EDF8]" : "text-[#A3B8D0] group-hover:text-white"
                        }`}
                      >
                        {stage.name}
                      </h3>
                    </div>

                    <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          lit ? "bg-gradient-to-r from-sky-400 to-teal-300" : "bg-white/15"
                        }`}
                        style={{ width: `${((idx + 1) / PROPOSED_STAGES.length) * 100}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Animated Stage Detail Inspector */}
            <SpotlightCard className="mt-4 p-5 sm:p-6 lg:mt-0 lg:p-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.outExpo }}
                  className="grid items-center gap-5 lg:grid-cols-12"
                >
                  <div className="lg:col-span-5">
                    <div className="inline-flex items-center gap-2 rounded-md border border-sky-300/20 bg-sky-400/[0.06] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
                      STAGE {current.step} · {current.name.toUpperCase()}
                    </div>
                    <p className="mt-2.5 text-[15.5px] font-light leading-[1.55] text-white sm:text-[17px]">
                      {current.focus}
                    </p>
                  </div>

                  <div className="grid gap-3.5 border-t border-white/[0.08] pt-4 sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                    <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#849FBE]">
                        Enabling Stack
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {toolingItems.map((tool) => (
                          <span
                            key={tool}
                            className="rounded-md border border-white/[0.09] bg-[#060C18]/70 px-2 py-0.5 font-mono text-[10px] text-[#CFE0F5]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-xl border border-teal-300/15 bg-teal-400/[0.04] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
                      <div className="flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.7)]" />
                        <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-teal-300/90">
                          Stage Outcome
                        </p>
                      </div>
                      <p className="mt-1.5 text-[13px] leading-snug text-[#E6F2FC]">
                        {current.outcome}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-start lg:col-span-2 lg:justify-end">
                    <MagneticButton variant="outlined" href="/enquiry?need=SAP+Implementation" cursorLabel="START">
                      Start Discovery
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          </div>

          {/* Bottom Progress & Stage Rail */}
          <div className="mt-4 flex shrink-0 items-center justify-between gap-4 lg:mt-0">
            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E86A3] lg:flex">
              <span>Scroll or hover stages</span>
              <span className="text-sky-300/80 tabular-nums">{Math.round(progressPct)}%</span>
            </div>

            <div className="mx-auto flex items-center justify-center gap-1.5 lg:mx-0">
              {PROPOSED_STAGES.map((stage, i) => {
                const active = i === activeStep;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    aria-label={`Select stage ${stage.step}: ${stage.name}`}
                    onClick={() => selectStep(i, true)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active
                        ? "w-7 bg-gradient-to-r from-sky-300 to-teal-300 shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                        : "w-1.5 bg-white/20 hover:bg-white/45"
                    }`}
                  />
                );
              })}
            </div>

            <div className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E86A3] lg:block">
              07-Stage SAP Activate
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
