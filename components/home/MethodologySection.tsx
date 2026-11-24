"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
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

  return (
    <section id="methodology" data-chapter="7" className="relative overflow-x-clip py-16 lg:py-0">
      <ParallaxWatermark
        text="PROCESS"
        speed={-0.15}
        className="pointer-events-none absolute -left-8 top-12 text-[clamp(4.5rem,11vw,10rem)] opacity-75"
      />

      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={PROPOSED_STAGES.length}
        className="relative lg:min-h-[300vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-84px)] lg:flex-col lg:justify-center lg:px-12 lg:py-5"
        >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <MonoLabel>HOW WE WORK</MonoLabel>
              <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-amber-200">
                Proposed Methodology
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["Discovery", "Scale."]}
              text="Architectural Precision From Discovery to Continuous Scale."
              className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.07] tracking-[-0.028em] text-white"
            />
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#9BB2CD]">
            Proposed 7-stage delivery sequence structured around SAP Activate, Clean Core, and INK IT’s global onshore/offshore model.
          </p>
        </div>

        {/* Continuous horizontal beam across 7 stages */}
        <div className="mt-12 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-teal-300 transition-all duration-500 ease-out"
            style={{
              width: `${progressPct}%`,
              boxShadow: "0 0 14px rgba(56,189,248,0.65)",
            }}
          />
        </div>

        {/* Connected Geometric Stage Structure */}
        <div className="relative mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-7">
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
                className={`group relative flex flex-col justify-between rounded-xl border p-4 text-left backdrop-blur-md transition-all duration-300 ${
                  active
                    ? "titanium-surface border-sky-300/60 shadow-[0_0_28px_-8px_rgba(56,189,248,0.5)]"
                    : lit
                      ? "border-sky-400/28 bg-[#081224]/55"
                      : "border-white/10 bg-[#060C18]/35 hover:border-white/25"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em]">
                    <span className={lit ? "text-sky-300" : "text-[#7993B3]"}>
                      {stage.step}
                    </span>
                    <span
                      className={`h-2 w-2 rotate-45 border transition-all duration-300 ${
                        active
                          ? "scale-125 border-sky-300 bg-sky-300 shadow-[0_0_10px_#38bdf8]"
                          : lit
                            ? "border-sky-300/70 bg-sky-300/40"
                            : "border-[#56708E] bg-transparent"
                      }`}
                    />
                  </div>
                  <h3 className="mt-4 text-sm font-medium text-white">
                    {stage.name}
                  </h3>
                </div>

                <div className="mt-6 h-[2.5px] w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      lit ? "bg-gradient-to-r from-sky-400 to-teal-300" : "bg-white/20"
                    }`}
                    style={{ width: `${((idx + 1) / 7) * 100}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Animated Stage Detail Readout */}
        <SpotlightCard className="mt-6 p-6 sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.step}
              initial={reducedMotion ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.outExpo }}
              className="grid items-center gap-6 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-sky-300">
                  STAGE {current.step} · {current.name.toUpperCase()}
                </p>
                <p className="mt-3 text-lg font-light leading-relaxed text-white">
                  {current.focus}
                </p>
              </div>
              <div className="grid gap-4 border-t border-white/10 pt-4 sm:grid-cols-2 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#849FBE]">
                    Enabling Stack
                  </p>
                  <p className="mt-1.5 text-sm text-[#D6E4F5]">{current.tooling}</p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#849FBE]">
                    Stage Outcome
                  </p>
                  <p className="mt-1.5 text-sm text-teal-200">{current.outcome}</p>
                </div>
              </div>
              <div className="flex justify-start lg:col-span-2 lg:justify-end">
                <MagneticButton variant="outlined" href="/enquiry?need=SAP+Implementation" cursorLabel="START">
                  Start Discovery
                </MagneticButton>
              </div>
            </motion.div>
          </AnimatePresence>
        </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
