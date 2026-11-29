"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const DELIVERY_PILLARS = [
  {
    icon: ShieldCheck,
    label: "Certified Governance",
    value: "SAP Gold & PCOE · ISO/IEC 27001:2022",
    accent: "text-teal-300",
  },
  {
    icon: Sparkles,
    label: "Architecture-First",
    value: "SAP, SuccessFactors, CX, PeopleSoft & BTP",
    accent: "text-sky-300",
  },
  {
    icon: Globe2,
    label: "Global Delivery Hubs",
    value: "APAC · Middle East · India · North America",
    accent: "text-cyan-300",
  },
];

const REGIONAL_HUBS = [
  "Melbourne",
  "Adelaide",
  "Kuala Lumpur",
  "Dubai",
  "Riyadh",
  "India",
  "United States",
];

export function FinalCtaSection() {
  const stageRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { scale: 0.975, opacity: 0.45, y: 18 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 92%",
            end: "top 55%",
            scrub: 0.45,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      data-chapter="9"
      className="relative flex flex-col justify-center overflow-x-clip border-t border-white/[0.08] bg-[#05080F] py-20 sm:py-24 lg:py-28"
    >
      {/* Dramatic cinematic ambient behind the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(45,212,191,0.1),transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/2 h-[600px] -translate-y-1/2 bg-[radial-gradient(50%_60%_at_50%_50%,rgba(56,189,248,0.07),transparent_75%)]"
      />

      <div
        ref={stageRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 will-change-transform sm:px-8 lg:px-12"
      >
        <SpotlightCard
          accentColor="rgba(56, 189, 248, 0.14)"
          className="mx-auto max-w-[1180px] rounded-3xl border-white/[0.1] bg-[#060B15]/80 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_40px_90px_-36px_rgba(0,0,0,0.9),0_0_60px_-20px_rgba(56,189,248,0.08)] sm:p-10 lg:px-12 lg:py-12"
        >
          {/* Ambient top glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(56,189,248,0.1),transparent_75%)]"
          />

          {/* Dot grid texture */}
          <div
            aria-hidden="true"
            className="dot-grid pointer-events-none absolute inset-0 rounded-3xl opacity-40"
          />

          <div className="relative text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <MonoLabel>START YOUR TRANSFORMATION</MonoLabel>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/20 bg-teal-400/[0.07] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-teal-200">
                <span className="live-dot" />
                Direct Architect Access
              </span>
            </div>

            <KineticText
              as="h2"
              mode="word"
              gradientFromWord={4}
              text="Let’s shape what’s next for your enterprise."
              className="mx-auto mt-4 max-w-3xl text-[clamp(1.9rem,4.1vw,3.65rem)] font-light leading-[1.06] tracking-[-0.032em] text-white"
            />

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#B8CCE2] sm:text-[15.5px] sm:font-light">
              Speak directly with our SAP, SuccessFactors, CX, PeopleSoft, and BTP architects across Melbourne, Adelaide, Kuala Lumpur, Dubai, Riyadh, India, and the US.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton variant="teal" href="/enquiry" cursorLabel="START">
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="outlined" href="/contact-us" cursorLabel="OFFICES">
                View Regional Offices
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Enterprise Trust & Delivery Strip */}
          <div className="relative mt-9 border-t border-white/[0.08] pt-7">
            <div className="grid gap-3 sm:grid-cols-3">
              {DELIVERY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="group rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3.5 text-left transition-all duration-300 hover:border-white/[0.14] hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`h-3.5 w-3.5 ${pillar.accent}`} />
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#849FBE]">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] font-normal leading-snug text-[#E6F2FC]">
                      {pillar.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
              {REGIONAL_HUBS.map((hub, i) => (
                <span key={hub} className="inline-flex items-center gap-2">
                  <span className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7891AD] transition-colors hover:border-sky-300/30 hover:text-sky-200">
                    {hub}
                  </span>
                  {i < REGIONAL_HUBS.length - 1 && (
                    <span className="text-white/15" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
