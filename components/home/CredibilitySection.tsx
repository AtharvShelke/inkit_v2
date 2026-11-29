"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { getSiteConfig, getTestimonials } from "@/lib/cms";
import { useReducedMotionPref } from "@/lib/motion";

const STAT_ACCENTS = ["#00A397", "#1976D2", "#41704C", "#D97706"] as const;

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
      const duration = 1250;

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
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const reducedMotion = useReducedMotionPref();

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
      data-chapter="1"
      className="light-canvas arch-grid-light relative overflow-x-clip border-t border-[#0B1220]/10 py-20 sm:py-24 lg:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Manifesto + Verified Accreditations */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <MonoLabel tone="light">01 · ENTERPRISE CREDIBILITY</MonoLabel>
            <h2 className="mt-5 text-[clamp(2.35rem,4.5vw,4.15rem)] font-light leading-[1.04] tracking-[-0.035em] text-[#0B1220]">
              Enterprise scale with human{" "}
              <span className="font-normal text-[#00A397]">precision.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.72] text-[#3B4B63] sm:text-[17.5px]">
              Founded in Australia in 2014, INK IT Solutions is a global IT consultancy specialising in cloud and enterprise applications. As an{" "}
              <span className="font-medium text-[#0B1220]">SAP Gold Partner</span>,{" "}
              <span className="font-medium text-[#0B1220]">SAP PCOE Partner</span>,{" "}
              <span className="font-medium text-[#0B1220]">Oracle Partner</span>, and{" "}
              <span className="font-medium text-[#0B1220]">ISO/IEC 27001:2022 certified</span> organisation, we deliver end-to-end Customer and People experiences across APAC, MEA, and North America.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton variant="dark" href="/about-us" cursorLabel="STORY">
                Read Our Story (2014–2026)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-full border border-[#0B1220]/15 bg-white px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0B1220] transition-all duration-300 hover:border-[#00A397] hover:text-[#00A397]"
              >
                <span>Verify SAP Partner Profile</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Structured Credential Plaques */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00A397]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#64748B]">
                Verified Partner &amp; Security Accreditations
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3">
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className="editorial-card-light group flex flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex h-12 items-center">
                  <Image
                    src="/images/brand/sap-gold-partner.png"
                    alt="SAP Gold Partner"
                    width={116}
                    height={40}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-[#0B1220]/8 pt-3">
                  <p className="text-[13px] font-medium text-[#0B1220]">SAP Gold &amp; PCOE</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#00A397]">
                    Verify Profile
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </a>

              <Link
                href="/services/oracle-services"
                data-cursor="OPEN"
                className="editorial-card-light group flex flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex h-12 items-center">
                  <Image
                    src="/images/brand/oracle-partner.png"
                    alt="Oracle Partner"
                    width={110}
                    height={40}
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-[#0B1220]/8 pt-3">
                  <p className="text-[13px] font-medium text-[#0B1220]">Oracle Partner</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#1976D2]">
                    PeopleSoft &amp; EBS
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </Link>

              <a
                href="https://www.sustainablecertification.com.au/index.php/iso-27001-information-security-management/"
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className="editorial-card-light group flex flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex h-12 items-center">
                  <Image
                    src="/images/brand/iso-27001.png"
                    alt="ISO/IEC 27001:2022 Certified"
                    width={52}
                    height={40}
                    className="h-9 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-[#0B1220]/8 pt-3">
                  <p className="text-[13px] font-medium text-[#0B1220]">ISO/IEC 27001:2022</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#41704C]">
                    Security Certified
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Client Roster Marquee on Warm Stone Band */}
        <div className="mt-14 rounded-3xl border border-[#0B1220]/8 bg-[#F3EFE7] px-5 py-6 sm:px-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <MonoLabel tone="light">TRUSTED BY ENTERPRISE LEADERS</MonoLabel>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
              9 FEATURED CLIENTS · 50+ GLOBAL DEPLOYMENTS
            </span>
          </div>

          <div className="marquee-mask group/marquee overflow-hidden py-1">
            <div className="animate-marquee flex w-max items-center gap-3.5 group-hover/marquee:[animation-play-state:paused]">
              {[...clients, ...clients].map((c, idx) => {
                const isWideWordmark = c.logo.includes("brangchain");
                return (
                  <div
                    key={`${c.client}-${idx}`}
                    className="flex h-14 shrink-0 items-center gap-3 rounded-2xl border border-[#0B1220]/8 bg-white px-3.5 py-2 shadow-[0_2px_10px_-6px_rgba(11,18,32,0.12)] transition-transform duration-300 hover:-translate-y-0.5"
                    title={`${c.client} — ${c.solutionArea}`}
                  >
                    <div
                      className={
                        isWideWordmark
                          ? "flex h-9 shrink-0 items-center justify-center px-1"
                          : "flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#0B1220]/8 bg-[#FCFBF9]"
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
                            : "h-full w-full scale-[1.04] object-contain"
                        }
                      />
                    </div>
                    <div className="pr-1">
                      <p className="whitespace-nowrap text-[13px] font-medium leading-tight tracking-[-0.01em] text-[#0B1220]">
                        {c.client}
                      </p>
                      <p className="mt-0.5 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.14em] text-[#00A397]">
                        {c.solutionArea}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Architectural Metric Ledger — Clean Hairline Columns */}
        <div ref={statsRef} className="mt-14 border-t border-[#0B1220]/10 pt-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0B1220]/10">
            {config.verifiedStats.map((stat, idx) => {
              const accent = STAT_ACCENTS[idx % STAT_ACCENTS.length];
              return (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                      <span className="tabular-nums">0{idx + 1}</span>
                      <span className="inline-flex items-center gap-1.5 text-[9px] text-[#0B1220]/70">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: accent }}
                        />
                        VERIFIED
                      </span>
                    </div>

                    <div className="mt-4">
                      <span className="text-[clamp(2.75rem,4.2vw,3.9rem)] font-light leading-none tracking-[-0.04em] text-[#0B1220]">
                        <AnimatedStatNumeral
                          value={stat.value}
                          suffix={stat.suffix}
                          active={statsVisible}
                          delayMs={idx * 90}
                        />
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] font-medium tracking-[-0.01em] text-[#0B1220]">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#475569]">
                      {stat.detail}
                    </p>
                  </div>

                  <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-[#0B1220]/8">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{
                        width: statsVisible || reducedMotion ? `${stat.progress}%` : "0%",
                        backgroundColor: accent,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
