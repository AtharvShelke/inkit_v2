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
      className="relative flex flex-col justify-center overflow-x-clip py-14 sm:py-20 lg:h-[calc(100svh-76px)] lg:max-h-[820px] lg:py-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(45,212,191,0.12),transparent_72%)]"
      />

      <div
        ref={stageRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 will-change-transform sm:px-8 lg:px-12"
      >
        <SpotlightCard
          accentColor="rgba(56, 189, 248, 0.14)"
          className="mx-auto max-w-[1160px] rounded-3xl border-white/[0.1] bg-[#060B15]/75 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_40px_90px_-36px_rgba(0,0,0,0.9)] sm:p-10 lg:px-12 lg:py-10"
        >
          {/* Ambient top & bottom horizon glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(56,189,248,0.11),transparent_75%)]"
          />

          <div className="relative text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <MonoLabel>START YOUR TRANSFORMATION</MonoLabel>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-300/20 bg-teal-400/[0.06] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-teal-200">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.8)]" />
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

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#B8CCE2] sm:text-[15.5px] sm:font-light">
              Speak directly with our SAP, SuccessFactors, CX, PeopleSoft, and BTP architects across Melbourne, Adelaide, Kuala Lumpur, Dubai, Riyadh, India, and the US.
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton variant="primary" href="/enquiry" cursorLabel="START">
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton variant="outlined" href="/contact-us" cursorLabel="OFFICES">
                View Regional Offices
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Stripe / Linear Enterprise Trust & Delivery Strip */}
          <div className="relative mt-8 border-t border-white/[0.08] pt-6">
            <div className="grid gap-3 sm:grid-cols-3">
              {DELIVERY_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 text-left transition-colors hover:border-white/[0.14]"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className={`h-3.5 w-3.5 ${pillar.accent}`} />
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#849FBE]">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[12.5px] font-normal text-[#E6F2FC]">
                      {pillar.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#6E86A3]">
              {REGIONAL_HUBS.map((hub, i) => (
                <span key={hub} className="inline-flex items-center gap-3">
                  <span className="transition-colors hover:text-[#B8CCE2]">{hub}</span>
                  {i < REGIONAL_HUBS.length - 1 && (
                    <span className="text-white/20" aria-hidden="true">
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
