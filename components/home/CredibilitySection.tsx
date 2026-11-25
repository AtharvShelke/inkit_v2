"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText, ParallaxWatermark } from "@/components/ui/KineticText";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { getSiteConfig, getTestimonials } from "@/lib/cms";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

function AnimatedStatNumeral({
  value,
  suffix,
  active,
  delayMs = 0,
}: {
  value: number;
  suffix: string;
  active: boolean;
  delayMs?: number;
}) {
  const reducedMotion = useReducedMotionPref();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (reducedMotion || !active) return;

    let raf = 0;
    const delayTimer = window.setTimeout(() => {
      const start = performance.now();
      const duration = 1350;

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 4);
        setDisplay(Math.round(eased * value));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(raf);
    };
  }, [active, delayMs, reducedMotion, value]);

  const shown = reducedMotion ? value : display;

  return (
    <span className="tabular-nums">
      {shown.toLocaleString()}
      {suffix}
    </span>
  );
}

export function CredibilitySection() {
  const config = getSiteConfig();
  const clients = getTestimonials();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { y: 24, opacity: 0.45 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: stage,
            start: "top 95%",
            end: "top 65%",
            scrub: 0.45,
          },
        }
      );
    }, stage);
    return () => ctx.revert();
  }, [reducedMotion]);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStatsVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="credibility"
      ref={sectionRef}
      data-chapter="1"
      className="relative overflow-x-clip py-16 sm:py-20 lg:flex lg:min-h-[calc(100svh-76px)] lg:flex-col lg:justify-center lg:py-10"
    >
      <ParallaxWatermark
        text="CREDIBILITY"
        speed={-0.14}
        className="pointer-events-none absolute -right-12 top-16 text-[clamp(4.5rem,11vw,10rem)] opacity-75"
      />

      <div ref={stageRef} className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Manifesto + Positioning */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <MonoLabel>MANIFESTO</MonoLabel>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["precision."]}
              text="Enterprise scale with human precision."
              className="mt-5 text-[clamp(2rem,3.9vw,3.4rem)] font-light leading-[1.07] tracking-[-0.028em] text-white"
            />
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-[1.72] text-[#C8D7E8] sm:text-lg sm:font-light">
              Founded in Australia in 2014, INK IT Solutions is a global IT consultancy specialising in cloud and enterprise applications with a primary focus on SAP solutions. As an{" "}
              <span className="font-normal text-white">SAP Gold Partner</span>,{" "}
              <span className="font-normal text-white">SAP PCOE Partner</span>,{" "}
              <span className="font-normal text-white">Oracle Partner</span>, and{" "}
              <span className="font-normal text-white">ISO/IEC 27001:2022 certified</span> organisation, we deliver end-to-end Customer and People experiences across Australia, APAC, MEA, and the US.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticButton variant="ghost" href="/about-us" cursorLabel="STORY">
                Read Our Story (2014–2026)
              </MagneticButton>
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300/90 backdrop-blur-md transition-all duration-300 hover:border-sky-300/30 hover:bg-sky-400/[0.08] hover:text-sky-200"
              >
                <span>Verify SAP Partner Profile</span>
                <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Continuous Apple-style Edge-Faded Client Logo Marquee */}
        <div className="mt-10 py-3 lg:mt-9">
          <ScrollLineDraw className="mb-4" />
          <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
            <MonoLabel>TRUSTED BY ENTERPRISE LEADERS</MonoLabel>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D97B8]">
              9 FEATURED CLIENTS · 50+ GLOBAL DEPLOYMENTS
            </span>
          </div>

          <div className="marquee-mask group/marquee overflow-hidden py-2">
            <div className="animate-marquee flex w-max items-center gap-3.5 group-hover/marquee:[animation-play-state:paused]">
              {[...clients, ...clients].map((c, idx) => {
                const isWideWordmark = c.logo.includes("brangchain");
                return (
                  <div
                    key={`${c.client}-${idx}`}
                    className="titanium-surface-interactive flex h-14 shrink-0 items-center gap-3 rounded-2xl px-3 py-2 hover:-translate-y-0.5"
                    title={`${c.client} — ${c.solutionArea}`}
                  >
                    <div
                      className={
                        isWideWordmark
                          ? "flex h-9 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/[0.92] px-2.5 py-1 shadow-[inset_0_1px_0_#ffffff]"
                          : "flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white/[0.92] shadow-[inset_0_1px_0_#ffffff]"
                      }
                    >
                      <Image
                        src={c.logo}
                        alt={c.client}
                        width={isWideWordmark ? 108 : 36}
                        height={isWideWordmark ? 24 : 36}
                        className={
                          isWideWordmark
                            ? "h-5 w-auto object-contain"
                            : "h-full w-full scale-[1.06] object-contain"
                        }
                      />
                    </div>
                    <div className="pr-1.5">
                      <p className="whitespace-nowrap text-[13px] font-medium leading-tight tracking-[-0.01em] text-white/95">
                        {c.client}
                      </p>
                      <p className="mt-0.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-sky-300/80">
                        {c.solutionArea}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <ScrollLineDraw className="mt-4" />
        </div>

        {/* Verified Stats — Apple Keynote Bento Grid (all 4 crisp, legible, non-blocking) */}
        <div ref={statsRef} className="mt-9 lg:mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <MonoLabel>PROOF OF VALUE METRICS</MonoLabel>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7D97B8]">
              VERIFIED LIVE SITE TELEMETRY
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {config.verifiedStats.map((stat, idx) => {
              const isHighlighted = hoveredIdx === idx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              return (
                <div
                  key={stat.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
                    isHighlighted
                      ? "z-20 scale-[1.045] -translate-y-1.5"
                      : isDimmed
                        ? "z-0 scale-[0.975] opacity-55"
                        : "z-10 opacity-100"
                  }`}
                >
                  <SpotlightCard
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHighlighted
                        ? "border-sky-300/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_28px_56px_-18px_rgba(0,0,0,0.9),0_0_42px_-12px_rgba(56,189,248,0.34)]"
                        : ""
                    }`}
                  >
                    {/* Subtle Apple/Linear top radial glow on hover */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_0%,rgba(56,189,248,0.14),transparent_70%)] transition-opacity duration-350 ${
                        isHighlighted ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <div className="relative z-10">
                      <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#7C96B6]">
                        <span className="tabular-nums">0{idx + 1}</span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.04] px-2 py-0.5 text-[8.5px] text-sky-200/90">
                          <span className="h-1 w-1 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
                          VERIFIED
                        </span>
                      </div>

                      <div className="mt-5">
                        <span className="headline-gradient-soft text-[clamp(2.7rem,4vw,3.75rem)] font-light leading-none tracking-[-0.04em]">
                          <AnimatedStatNumeral
                            value={stat.value}
                            suffix={stat.suffix}
                            active={statsVisible}
                            delayMs={idx * 90}
                          />
                        </span>
                      </div>

                      <p className="mt-3.5 text-[15px] font-medium tracking-[-0.01em] text-white">
                        {stat.label}
                      </p>
                      <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#95AECB]">
                        {stat.detail}
                      </p>
                    </div>

                    {/* Luminous Apple hardware-style progress hairline */}
                    <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-300 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                          width: statsVisible || reducedMotion ? `${stat.progress}%` : "0%",
                          boxShadow: isHighlighted
                            ? "0 0 18px rgba(56,189,248,0.75)"
                            : "0 0 10px rgba(56,189,248,0.35)",
                        }}
                      />
                    </div>
                  </SpotlightCard>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
