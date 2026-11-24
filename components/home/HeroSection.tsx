"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ECOSYSTEM_CATEGORIES, getSiteConfig, type EcosystemCategory } from "@/lib/cms";
import { useEnvironment } from "@/components/environment/EnvironmentContext";
import { KineticText } from "@/components/ui/KineticText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";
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
  const subRef = useRef<HTMLDivElement>(null);
  const dockRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const sub = subRef.current;
    const dock = dockRef.current;
    if (!section || !content || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Apple keynote staggered entrance
      if (sub) {
        gsap.fromTo(
          sub,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, delay: 0.35, ease: "power3.out" }
        );
      }
      if (dock) {
        gsap.fromTo(
          dock.children,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.055,
            delay: 0.48,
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-28 pb-10 sm:pt-32 sm:pb-12"
    >
      {/* Subtle protective radial scrim behind left editorial zone so headline maintains WCAG AAA contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_60%_at_26%_42%,rgba(3,5,8,0.58),transparent_74%)]"
      />

      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between px-5 will-change-transform sm:px-8 lg:px-12"
      >
        {/* Top Studio Eyebrow + Apple-inspired Editorial Display Headline */}
        <div className="mt-4 max-w-4xl lg:mt-6">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 backdrop-blur-md">
              <MonoLabel>SAP GOLD PARTNER · EST. 2014</MonoLabel>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#9DB6D3]">
              SAP PCOE · ISO/IEC 27001:2022 CERTIFIED
            </span>
          </div>

          <KineticText
            as="h1"
            mode="word"
            immediate
            delay={0.06}
            gradientFromWord={3}
            text="Engineering the Future of Enterprise Intelligence."
            className="text-[clamp(2.65rem,6vw,5.25rem)] font-light leading-[1.02] tracking-[-0.038em] text-white"
          />

          <div ref={subRef}>
            <ScrollLineDraw className="mt-7 max-w-sm opacity-75" />

            <p className="mt-6 max-w-xl text-base leading-[1.68] text-[#CEDCED] sm:text-[18.5px] sm:font-light">
              Connecting people, processes and technology through intelligent SAP and enterprise applications built to scale from prototype to global production.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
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

            {/* Official Partner & Security Accreditations (verified from inkitsolutions.com.au) */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="mr-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#839DBB]">
                Accreditations
              </span>
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                title="Verify SAP Gold Partner Profile"
                className="logo-plaque inline-flex items-center rounded-xl px-3 py-1.5 hover:-translate-y-0.5"
              >
                <Image
                  src="/images/brand/sap-gold-partner.png"
                  alt="SAP Gold Partner"
                  width={92}
                  height={32}
                  priority
                  className="h-6 w-auto object-contain"
                />
              </a>
              <Link
                href="/services/oracle-services"
                data-cursor="OPEN"
                title="Oracle Partner Capabilities"
                className="logo-plaque inline-flex items-center rounded-xl px-3 py-1.5 hover:-translate-y-0.5"
              >
                <Image
                  src="/images/brand/oracle-partner.png"
                  alt="Oracle Partner"
                  width={88}
                  height={32}
                  priority
                  className="h-6 w-auto object-contain"
                />
              </Link>
              <a
                href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                title="ISO/IEC 27001:2022 Certified"
                className="logo-plaque inline-flex items-center rounded-xl px-2.5 py-1.5 hover:-translate-y-0.5"
              >
                <Image
                  src="/images/brand/iso-27001.png"
                  alt="ISO/IEC 27001:2022 Certified"
                  width={44}
                  height={32}
                  priority
                  className="h-6 w-auto object-contain"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Lower Apple-inspired 5-Pillar Interactive Studio Dock + Scroll Cue */}
        <div className="mt-10 flex flex-col justify-between gap-6 border-t border-white/[0.09] pt-5 lg:flex-row lg:items-end">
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
                  className="titanium-surface-interactive group flex flex-col items-start rounded-xl px-4 py-3.5 text-left"
                >
                  <div className="flex w-full items-center justify-between font-mono text-[9.5px] tracking-[0.18em] text-[#86A2C2]">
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
                    <ArrowUpRight className="h-3 w-3 opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300 group-hover:opacity-100" />
                  </div>
                  <span className="mt-2 text-[12.5px] font-normal leading-snug text-[#DAE6F4] transition-colors group-hover:text-white">
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>

          <a
            href="#credibility"
            data-cursor="DOWN"
            className="group inline-flex shrink-0 items-center gap-2.5 self-start font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#A8C0DC] transition-colors hover:text-white lg:self-end lg:pb-2"
          >
            <span className="animate-scroll-cue block h-4 w-[1px] origin-top bg-gradient-to-b from-sky-300 to-transparent" />
            <span>Scroll</span>
          </a>
        </div>
      </div>
    </section>
  );
}
