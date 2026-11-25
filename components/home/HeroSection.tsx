"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { ECOSYSTEM_CATEGORIES, getSiteConfig, type EcosystemCategory } from "@/lib/cms";
import { useEnvironment } from "@/components/environment/EnvironmentContext";
import { KineticText } from "@/components/ui/KineticText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { HeroLinearDemo } from "@/components/home/HeroLinearDemo";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ACCENTS: Record<EcosystemCategory, string> = {
  "Customer Experience": "#22d3ee",
  "Enterprise Management": "#60a5fa",
  "People and Workforce": "#5eead4",
  "Procurement and Supply Chain": "#34d399",
  "Data, AI and Integration": "#38bdf8",
};

export function HeroSection() {
  const config = getSiteConfig();
  const { setHoveredPillar, scrollToEcosystem } = useEnvironment();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const eyebrow = eyebrowRef.current;
    const sub = subRef.current;
    const demo = demoRef.current;
    const dock = dockRef.current;
    if (!section || !content || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Apple keynote staggered entrance (blur-to-crisp + spatial settle)
      if (eyebrow) {
        gsap.fromTo(
          eyebrow,
          { y: 12, opacity: 0, filter: "blur(4px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.75, delay: 0.02, ease: "power3.out" }
        );
      }
      if (sub) {
        gsap.fromTo(
          sub,
          { y: 18, opacity: 0, filter: "blur(6px)" },
          { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.9, delay: 0.32, ease: "power4.out" }
        );
      }
      if (demo) {
        gsap.fromTo(
          demo,
          { y: 20, opacity: 0, scale: 0.975, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.95,
            delay: 0.38,
            ease: "power4.out",
          }
        );
      }
      if (dock) {
        gsap.fromTo(
          dock.children,
          { y: 14, opacity: 0, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.75,
            stagger: 0.05,
            delay: 0.46,
            ease: "power3.out",
          }
        );
      }

      // Apple-style depth recede: stays crisp during initial scroll, then gently yields as Credibility rises
      gsap.fromTo(
        content,
        { y: 0, opacity: 1, scale: 1 },
        {
          y: -36,
          opacity: 0.28,
          scale: 0.965,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "32% top",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      ref={sectionRef}
      data-chapter="0"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-24 pb-8 sm:pt-28 sm:pb-10"
    >
      {/* Subtle protective radial scrim behind left editorial zone so headline maintains WCAG AAA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_60%_at_26%_42%,rgba(3,5,8,0.62),transparent_74%)]"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 will-change-transform sm:px-8 lg:px-12"
      >
        {/* Top Studio Eyebrow + Apple/Stripe/Linear Editorial Lockup + Live Demo */}
        <div className="my-auto flex flex-col justify-between gap-8 py-4 lg:flex-row lg:items-center lg:gap-12">
          <div className="max-w-[660px] xl:max-w-[720px]">
            <div ref={eyebrowRef} className="mb-5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.12] bg-white/[0.04] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] backdrop-blur-xl">
                <MonoLabel>SAP GOLD PARTNER</MonoLabel>
                <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A8C1DF]">
                  SAP PCOE · ISO 27001
                </span>
              </span>
            </div>

            <KineticText
              as="h1"
              mode="word"
              immediate
              delay={0.06}
              gradientFromWord={3}
              text="Engineering the Future of Enterprise Intelligence."
              className="text-[clamp(2.45rem,4.6vw,4.55rem)] font-light leading-[1.03] tracking-[-0.038em] text-white"
            />

            <div ref={subRef}>
              <p className="mt-5 max-w-xl text-[15.5px] leading-[1.65] text-[#C8D8EA] sm:text-[17.5px] sm:font-light">
                Connecting people, processes and technology through intelligent SAP and enterprise applications built to scale from prototype to global production.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <MagneticButton
                  variant="primary"
                  cursorLabel="EXPLORE"
                  onClick={() => scrollToEcosystem()}
                  ariaLabel="Explore Our Capabilities"
                >
                  Explore Our Capabilities
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton variant="outlined" href="/enquiry" cursorLabel="TALK">
                  Start a Conversation
                </MagneticButton>
              </div>

              {/* Official Partner & Security Accreditations — Apple/Stripe Credential Strip */}
              <div className="mt-7">
                <div className="mb-2.5 flex items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300/90" />
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[#8FA8C6]">
                    Verified Partner &amp; Security Accreditations
                  </span>
                </div>

                <div className="grid max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <a
                    href={config.sapPartnerProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VERIFY"
                    title="Verify SAP Gold Partner Profile"
                    className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-sky-300/35 hover:from-white/[0.09] hover:to-white/[0.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_16px_32px_-14px_rgba(56,189,248,0.25)] active:scale-[0.98]"
                  >
                    <div className="flex h-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/[0.94] px-2.5 shadow-[inset_0_1px_0_#ffffff]">
                      <Image
                        src="/images/brand/sap-gold-partner.png"
                        alt="SAP Gold Partner"
                        width={108}
                        height={36}
                        priority
                        className="h-[22px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium tracking-[-0.01em] text-white">
                        SAP Gold
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-sky-300/85">
                        <span>Verify</span>
                        <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </p>
                    </div>
                  </a>

                  <Link
                    href="/services/oracle-services"
                    data-cursor="OPEN"
                    title="Oracle Partner Capabilities"
                    className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-sky-300/35 hover:from-white/[0.09] hover:to-white/[0.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_16px_32px_-14px_rgba(56,189,248,0.25)] active:scale-[0.98]"
                  >
                    <div className="flex h-10 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/[0.94] px-2.5 shadow-[inset_0_1px_0_#ffffff]">
                      <Image
                        src="/images/brand/oracle-partner.png"
                        alt="Oracle Partner"
                        width={104}
                        height={36}
                        priority
                        className="h-[22px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium tracking-[-0.01em] text-white">
                        Oracle Partner
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-sky-300/85">
                        <span>Explore</span>
                        <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </p>
                    </div>
                  </Link>

                  <a
                    href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="VERIFY"
                    title="ISO/IEC 27001:2022 Certified"
                    className="group relative flex items-center gap-3 overflow-hidden rounded-2xl border border-white/[0.11] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_12px_28px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:border-emerald-300/35 hover:from-white/[0.09] hover:to-white/[0.03] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_16px_32px_-14px_rgba(52,211,153,0.25)] active:scale-[0.98]"
                  >
                    <div className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl border border-white/30 bg-white/[0.94] px-2 shadow-[inset_0_1px_0_#ffffff]">
                      <Image
                        src="/images/brand/iso-27001.png"
                        alt="ISO/IEC 27001:2022 Certified"
                        width={48}
                        height={36}
                        priority
                        className="h-[26px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium tracking-[-0.01em] text-white">
                        ISO 27001:2022
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-300/90">
                        <span>Certified</span>
                        <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div ref={demoRef} className="w-full max-w-[390px] shrink-0 lg:ml-auto">
            <HeroLinearDemo />
          </div>
        </div>

        {/* Lower Apple-inspired 5-Pillar Interactive Studio Dock + Scroll Cue */}
        <div className="relative mt-6 flex flex-col justify-between gap-5 pt-5 lg:flex-row lg:items-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-white/[0.14] via-white/[0.06] to-transparent"
          />
          <div
            ref={dockRef}
            className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
          >
            {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
              const accent = PILLAR_ACCENTS[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  data-cursor="OPEN"
                  onMouseEnter={() => setHoveredPillar(cat)}
                  onMouseLeave={() => setHoveredPillar(null)}
                  onClick={() => scrollToEcosystem(cat)}
                  className="titanium-surface-interactive group relative flex flex-col items-start overflow-hidden rounded-2xl px-3.5 py-3 text-left active:scale-[0.98]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <div className="flex w-full items-center justify-between font-mono text-[9.5px] tabular-nums tracking-[0.18em] text-[#86A2C2]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-125"
                        style={{
                          backgroundColor: accent,
                          boxShadow: `0 0 8px ${accent}`,
                        }}
                      />
                      0{idx + 1}
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-45 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300 group-hover:opacity-100" />
                  </div>
                  <span className="mt-1.5 text-[12.5px] font-normal leading-snug tracking-[-0.01em] text-[#DAE6F4] transition-colors duration-200 group-hover:text-white">
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href="#credibility"
            data-cursor="DOWN"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-white/[0.09] bg-white/[0.03] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#A8C0DC] backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:bg-white/[0.06] hover:text-white lg:self-end"
          >
            <span className="animate-scroll-cue block h-3.5 w-[1px] origin-top bg-gradient-to-b from-sky-300 to-transparent" />
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
