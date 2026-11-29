"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ECOSYSTEM_CATEGORIES, type EcosystemCategory } from "@/lib/cms";
import { useEnvironment } from "@/components/environment/EnvironmentContext";
import { KineticText } from "@/components/ui/KineticText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroLinearDemo } from "@/components/home/HeroLinearDemo";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ACCENTS: Record<EcosystemCategory, string> = {
  "Customer Experience": "#00A397",
  "Enterprise Management": "#1976D2",
  "People and Workforce": "#2DD4BF",
  "Procurement and Supply Chain": "#41704C",
  "Data, AI and Integration": "#D97706",
};

export function HeroSection() {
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
        {/* Top Studio Eyebrow + Apple/Dayos/Linear Editorial Lockup + Live INK.OS Command Surface */}
        <div className="my-auto grid items-center gap-10 py-6 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 xl:pr-4">
            <div ref={eyebrowRef} className="mb-6 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-[#00A397]/30 bg-[#00A397]/[0.08] px-3.5 py-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-[#00A397] shadow-[0_0_8px_#00A397]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                  SAP Gold Partner
                </span>
                <span className="h-3 w-[1px] bg-white/15" aria-hidden="true" />
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B8CCE1]">
                  SAP PCOE · Oracle · ISO 27001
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
              className="text-[clamp(2.7rem,4.9vw,4.95rem)] font-light leading-[1.01] tracking-[-0.04em] text-white"
            />

            <div ref={subRef}>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.68] text-[#B9CCE0] sm:text-[18px] sm:font-light">
                Connecting people, processes and technology through intelligent SAP and Oracle enterprise platforms built to scale from blueprint to global production.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton
                  variant="teal"
                  cursorLabel="EXPLORE"
                  onClick={() => scrollToEcosystem()}
                  ariaLabel="Explore Our Capabilities"
                >
                  Explore Capabilities
                  <ArrowRight className="h-3.5 w-3.5" />
                </MagneticButton>
                <MagneticButton variant="outlined" href="/enquiry" cursorLabel="TALK">
                  Start a Conversation
                </MagneticButton>
              </div>

              {/* Architectural Telemetry Strip */}
              <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/[0.1] pt-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D96B3]">
                    Established
                  </p>
                  <p className="mt-1.5 text-xl font-light tracking-[-0.02em] text-white tabular-nums">
                    2014 <span className="text-xs text-[#00A397]">AU</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D96B3]">
                    Ecosystem
                  </p>
                  <p className="mt-1.5 text-xl font-light tracking-[-0.02em] text-white tabular-nums">
                    32 <span className="text-xs text-[#60A5FA]">Platforms</span>
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7D96B3]">
                    Delivery
                  </p>
                  <p className="mt-1.5 text-xl font-light tracking-[-0.02em] text-white tabular-nums">
                    07 <span className="text-xs text-[#5EEAD4]">Hubs</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* INK.OS Interactive Command Surface */}
          <div
            ref={demoRef}
            className="relative w-full lg:col-span-6 lg:ml-auto lg:max-w-[560px]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-80 w-80 rounded-full opacity-25 blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, #00A397 0%, #1976D2 55%, transparent 100%)",
              }}
            />
            <HeroLinearDemo />
          </div>
        </div>

        {/* Lower 5-Pillar Architectural Index Bar + Scroll Cue */}
        <div className="relative mt-auto flex flex-col justify-between gap-4 border-t border-white/[0.09] pt-5 lg:flex-row lg:items-center">
          <div
            ref={dockRef}
            className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-5"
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
                  className="group relative flex flex-col items-start py-1.5 text-left transition-opacity hover:opacity-100"
                >
                  <div className="flex w-full items-center justify-between font-mono text-[9.5px] tabular-nums tracking-[0.2em] text-[#7E97B4]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="h-1.5 w-1.5 rounded-full transition-transform duration-300 group-hover:scale-125"
                        style={{
                          backgroundColor: accent,
                          boxShadow: `0 0 8px ${accent}`,
                        }}
                      />
                      0{idx + 1}
                    </span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white group-hover:opacity-100" />
                  </div>
                  <span className="mt-1.5 text-[12.5px] font-normal leading-snug tracking-[-0.01em] text-[#C8D8EA] transition-colors duration-200 group-hover:text-white">
                    {cat}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-2 h-[1.5px] w-0 rounded-full transition-all duration-300 group-hover:w-full"
                    style={{ backgroundColor: accent }}
                  />
                </button>
              );
            })}
          </div>

          <a
            href="#credibility"
            data-cursor="DOWN"
            aria-label="Scroll down to Credentials section"
            className="group inline-flex shrink-0 items-center gap-3 self-start rounded-full border border-white/[0.12] bg-white/[0.04] px-4 py-2 backdrop-blur-md transition-all duration-300 hover:border-[#00A397]/50 hover:bg-white/[0.08] lg:self-center"
          >
            <span className="animate-scroll-cue block h-4 w-[1.5px] origin-top bg-gradient-to-b from-[#00A397] to-transparent" />
            <span className="flex flex-col text-left leading-tight">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#5EEAD4]">
                Scroll
              </span>
              <span className="mt-0.5 text-[11px] font-medium tracking-[-0.01em] text-[#D7E4F3] transition-colors group-hover:text-white">
                02 · Credentials
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
