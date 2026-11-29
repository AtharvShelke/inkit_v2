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
      className="relative flex flex-col justify-center overflow-x-clip border-t border-white/[0.09] bg-[#07090A] py-20 sm:py-24 lg:py-28"
    >
      {/* Controlled radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-96 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(0,163,151,0.09),transparent_72%)]"
      />

      <div
        ref={stageRef}
        className="relative z-10 mx-auto w-full max-w-[1380px] px-5 will-change-transform sm:px-8 lg:px-12"
      >
        <SpotlightCard
          accentColor="rgba(0, 163, 151, 0.14)"
          className="mx-auto max-w-[1180px] rounded-[20px] border-white/[0.1] bg-[#0A0D0E] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_40px_90px_-36px_rgba(0,0,0,0.9)] sm:p-10 lg:px-12 lg:py-12"
        >
          {/* Ambient top glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(0,163,151,0.09),transparent_75%)]"
          />

          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="arch-grid pointer-events-none absolute inset-0 rounded-[20px] opacity-60"
          />

          <div className="relative text-center">
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              <MonoLabel>START YOUR TRANSFORMATION</MonoLabel>
              <span className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#00A397]/25 bg-[#00A397]/[0.08] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#2DD4BF]">
                <span className="live-dot" />
                Direct Architect Access
              </span>
            </div>

            <KineticText
              as="h2"
              mode="word"
              gradientFromWord={4}
              text="Let’s shape what’s next for your enterprise."
              className="type-section mx-auto mt-4 max-w-3xl text-[#F3F6F5]"
            />

            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-[#A0AAA7] sm:text-[16px]">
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
                    className="group rounded-[12px] border border-white/[0.08] bg-[#101516] px-4 py-3.5 text-left transition-all duration-200 hover:border-white/[0.15] hover:bg-[#151B1C]"
                  >
                    <div className="flex items-center gap-2">
                      <Icon className="h-3.5 w-3.5 text-[#00A397]" />
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#697571]">
                        {pillar.label}
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] font-normal leading-snug text-[#F3F6F5]">
                      {pillar.value}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
              {REGIONAL_HUBS.map((hub, i) => (
                <span key={hub} className="inline-flex items-center gap-2">
                  <span className="rounded-[6px] border border-white/[0.08] bg-[#101516] px-3 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#A0AAA7] transition-colors hover:border-[#00A397]/40 hover:text-[#F3F6F5]">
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
