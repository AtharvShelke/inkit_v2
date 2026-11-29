"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Cpu, ShieldCheck } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface MethodologyStage {
  step: string;
  name: string;
  focus: string;
  tooling: string;
  outcome: string;
  gate: string;
}

const PROPOSED_STAGES: MethodologyStage[] = [
  {
    step: "01",
    name: "Discovery",
    focus: "Operational baseline, process mining, and stakeholder alignment across business units.",
    tooling: "SAP Signavio Process Insights · Stakeholder Workshops",
    outcome: "Quantified friction map & transformation scope",
    gate: "Executive Alignment Sign-off",
  },
  {
    step: "02",
    name: "Strategy",
    focus: "Architecture blueprint, clean-core roadmap, and business-case ROI sequencing.",
    tooling: "SAP Activate Roadmap · BTP Clean Core Principles",
    outcome: "Phased delivery plan with measurable KPIs",
    gate: "Clean-Core Architecture Approval",
  },
  {
    step: "03",
    name: "Solution Design",
    focus: "Fit-to-standard configuration, side-by-side BTP extensions, and data/integration mapping.",
    tooling: "SAP Integration Suite · Datasphere · Fiori UX",
    outcome: "Approved functional & technical architecture",
    gate: "Design Authority Freeze",
  },
  {
    step: "04",
    name: "Implementation",
    focus: "Iterative sprints combining onshore architects with global delivery centres.",
    tooling: "SAP Cloud ALM · Packaged Accelerators (HR Imprint / E3 CX)",
    outcome: "Configured enterprise landscape & clean extensions",
    gate: "Sprint Build & Unit Verification",
  },
  {
    step: "05",
    name: "Validation",
    focus: "Automated regression testing, security governance (ISO 27001), and UAT sign-off.",
    tooling: "PeopleSoft Test Framework · Cloud ALM Test Management",
    outcome: "Production-verified compliance & zero-defect cutover readiness",
    gate: "ISO 27001 Security & UAT Gate",
  },
  {
    step: "06",
    name: "Deployment",
    focus: "Controlled cutover, bilingual/role-based enablement, and hypercare support.",
    tooling: "Video-Assisted Enablement · SAP Litmos · Hypercare Desk",
    outcome: "Smooth global go-live & high user adoption",
    gate: "Production Cutover & Hypercare",
  },
  {
    step: "07",
    name: "Continuous Improvement",
    focus: "24/7 Application Managed Services (AMS), AI/Joule rollouts, and PUM/release optimisation.",
    tooling: "SAP PCOE Support · Cloud ALM Operations · Embedded AI",
    outcome: "Compounding operational resilience & value",
    gate: "Quarterly Value & AI Reviews",
  },
];

export function MethodologySection() {
  const [activeStep, setActiveStep] = useState(0);
  const reducedMotion = useReducedMotionPref();
  const current = PROPOSED_STAGES[activeStep];
  const progressPct = ((activeStep + 1) / PROPOSED_STAGES.length) * 100;

  return (
    <section
      data-chapter="7"
      className="relative overflow-x-clip border-t border-white/[0.08] bg-[#05080F] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(0,163,151,0.12),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <MonoLabel>07 · DELIVERY METHODOLOGY</MonoLabel>
            <h2 className="mt-4 max-w-2xl text-[clamp(2.1rem,4vw,3.5rem)] font-light leading-[1.06] tracking-[-0.035em] text-white">
              Seven disciplined stages from{" "}
              <span className="font-normal text-[#5EEAD4]">discovery to scale.</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8DA7C4] tabular-nums">
              Stage {current.step} / 07
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveStep((s) => (s - 1 + PROPOSED_STAGES.length) % PROPOSED_STAGES.length)
              }
              aria-label="Previous methodology stage"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00A397] hover:text-[#5EEAD4]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveStep((s) => (s + 1) % PROPOSED_STAGES.length)}
              aria-label="Next methodology stage"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#00A397] hover:text-[#5EEAD4]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Connected 7-Stage Timeline Rail */}
        <div className="mt-12">
          <div className="relative mb-4 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#00A397] via-[#1976D2] to-[#5EEAD4]"
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: MOTION_TOKENS.ease.smooth }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
            {PROPOSED_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStep;
              const isPassed = idx < activeStep;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  data-cursor="OPEN"
                  className={`group relative flex flex-col items-start rounded-2xl border p-3.5 text-left transition-all duration-200 ${
                    isSelected
                      ? "border-[#00A397]/60 bg-[#00A397]/[0.14] shadow-[0_12px_28px_-14px_rgba(0,163,151,0.5)]"
                      : isPassed
                        ? "border-white/15 bg-white/[0.04] text-white"
                        : "border-white/[0.07] bg-white/[0.02] text-[#8DA7C4] hover:border-white/20 hover:text-white"
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.18em] tabular-nums">
                    <span className={isSelected ? "text-[#5EEAD4]" : "text-[#7D96B3]"}>
                      {stage.step}
                    </span>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected
                          ? "bg-[#5EEAD4] shadow-[0_0_8px_#5EEAD4]"
                          : isPassed
                            ? "bg-[#00A397]"
                            : "bg-white/20"
                      }`}
                    />
                  </div>
                  <span className="mt-2 text-[13px] font-medium leading-snug text-white">
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Architectural Detail */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.step}
            initial={reducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: MOTION_TOKENS.ease.smooth }}
            className="mt-8 grid gap-6 rounded-3xl border border-white/[0.1] bg-[#0B1220]/90 p-7 sm:p-10 lg:grid-cols-12 lg:gap-10"
          >
            <div className="flex flex-col justify-between lg:col-span-7">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                    Stage {current.step}
                  </span>
                  <span className="h-3 w-[1px] bg-white/15" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8DA7C4]">
                    SAP Activate &amp; Clean-Core Governance
                  </span>
                </div>

                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-light tracking-[-0.03em] text-white">
                  {current.name}
                </h3>
                <p className="mt-3 max-w-xl text-[16px] leading-[1.7] text-[#C4D5E8]">
                  {current.focus}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <MagneticButton variant="teal" href="/enquiry" cursorLabel="BOOK">
                  Book Discovery Workshop
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton variant="outlined" href="/services" cursorLabel="VIEW">
                  Explore Capabilities
                </MagneticButton>
              </div>
            </div>

            <div className="grid gap-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.08] bg-[#05080F]/80 p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                  <Cpu className="h-3.5 w-3.5" />
                  Tooling &amp; Accelerators
                </div>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#E2EEF9]">
                  {current.tooling}
                </p>
              </div>

              <div className="rounded-2xl border border-white/[0.08] bg-[#05080F]/80 p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#60A5FA]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Stage Deliverable
                </div>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#E2EEF9]">
                  {current.outcome}
                </p>
              </div>

              <div className="rounded-2xl border border-[#00A397]/25 bg-[#00A397]/[0.07] p-5">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Governance Gate
                </div>
                <p className="mt-2 text-[14px] font-medium text-white">
                  {current.gate}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
