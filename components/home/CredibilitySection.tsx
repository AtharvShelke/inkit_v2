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
      className="relative overflow-x-clip border-t border-white/[0.09] bg-[#0A0D0E] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(55%_100%_at_50%_0%,rgba(0,163,151,0.07),transparent_70%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Top Editorial Manifesto + Verified Accreditations */}
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <MonoLabel>01 · ENTERPRISE CREDIBILITY</MonoLabel>
            <h2 className="type-section mt-5 text-[#F3F6F5]">
              Enterprise scale with human{" "}
              <span className="text-[#00A397]">precision.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-[1.7] text-[#A0AAA7] sm:text-[17px]">
              Founded in Australia in 2014, INK IT Solutions is a global IT consultancy specialising in cloud and enterprise applications. As an{" "}
              <span className="font-medium text-[#F3F6F5]">SAP Gold Partner</span>,{" "}
              <span className="font-medium text-[#F3F6F5]">SAP PCOE Partner</span>,{" "}
              <span className="font-medium text-[#F3F6F5]">Oracle Partner</span>, and{" "}
              <span className="font-medium text-[#F3F6F5]">ISO/IEC 27001:2022 certified</span> organisation, we deliver end-to-end Customer and People experiences across APAC, MEA, and North America.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <MagneticButton variant="primary" href="/about-us" cursorLabel="STORY">
                Read Our Story (2014–2026)
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 rounded-[10px] border border-white/[0.12] bg-[#101516] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A0AAA7] transition-all duration-200 hover:border-[#00A397]/50 hover:text-[#F3F6F5]"
              >
                <span>Verify SAP Partner Profile</span>
                <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Structured Credential Plaques */}
          <div className="lg:col-span-6">
            <div className="mb-3.5 flex items-center gap-2">
              <ShieldCheck className="h-3.5 w-3.5 text-[#00A397]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#697571]">
                Verified Partner &amp; Security Accreditations
              </span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-3">
              <a
                href={config.sapPartnerProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="VERIFY"
                className="group flex flex-col justify-between rounded-[14px] border border-white/[0.09] bg-[#101516] p-5 transition-all duration-200 hover:border-[#00A397]/45 hover:bg-[#151B1C]"
              >
                <div className="inline-flex h-11 w-fit items-center rounded-[8px] bg-[#F8F9F7] px-3 py-1.5">
                  <Image
                    src="/images/brand/sap-gold-partner.png"
                    alt="SAP Gold Partner"
                    width={116}
                    height={40}
                    className="h-7 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-white/[0.08] pt-3">
                  <p className="text-[13px] font-medium text-[#F3F6F5]">SAP Gold &amp; PCOE</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#00A397]">
                    Verify Profile
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </a>

              <Link
                href="/services/oracle-services"
                data-cursor="OPEN"
                className="group flex flex-col justify-between rounded-[14px] border border-white/[0.09] bg-[#101516] p-5 transition-all duration-200 hover:border-[#1976D2]/50 hover:bg-[#151B1C]"
              >
                <div className="inline-flex h-11 w-fit items-center rounded-[8px] bg-[#F8F9F7] px-3 py-1.5">
                  <Image
                    src="/images/brand/oracle-partner.png"
                    alt="Oracle Partner"
                    width={110}
                    height={40}
                    className="h-6 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-white/[0.08] pt-3">
                  <p className="text-[13px] font-medium text-[#F3F6F5]">Oracle Partner</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#60A5FA]">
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
                className="group flex flex-col justify-between rounded-[14px] border border-white/[0.09] bg-[#101516] p-5 transition-all duration-200 hover:border-[#41704C]/60 hover:bg-[#151B1C]"
              >
                <div className="inline-flex h-11 w-fit items-center rounded-[8px] bg-[#F8F9F7] px-3 py-1.5">
                  <Image
                    src="/images/brand/iso-27001.png"
                    alt="ISO/IEC 27001:2022 Certified"
                    width={52}
                    height={40}
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <div className="mt-5 border-t border-white/[0.08] pt-3">
                  <p className="text-[13px] font-medium text-[#F3F6F5]">ISO/IEC 27001:2022</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#34D399]">
                    Security Certified
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Client Roster — Thin-Divider Enterprise Grid (No generic endless marquee) */}
        <div className="mt-16 rounded-[16px] border border-white/[0.09] bg-[#101516] p-5 sm:p-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-4">
            <MonoLabel>TRUSTED BY ENTERPRISE LEADERS</MonoLabel>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#697571]">
              {clients.length} Featured Clients · 50+ Global Deployments
            </span>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-[10px] border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
            {clients.slice(0, 9).map((c) => {
              const isWideWordmark = c.logo.includes("brangchain");
              return (
                <div
                  key={c.client}
                  className="group flex items-center justify-between gap-3 bg-[#0A0D0E] px-4 py-3.5 transition-colors duration-200 hover:bg-[#151B1C]"
                  title={`${c.client} — ${c.solutionArea}`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div
                      className={
                        isWideWordmark
                          ? "flex h-9 shrink-0 items-center justify-center rounded-[7px] bg-[#F8F9F7] px-2 opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                          : "flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-[7px] bg-[#F8F9F7] p-1 opacity-80 transition-opacity duration-200 group-hover:opacity-100"
                      }
                    >
                      <Image
                        src={c.logo}
                        alt={c.client}
                        width={isWideWordmark ? 96 : 32}
                        height={isWideWordmark ? 22 : 32}
                        className={
                          isWideWordmark
                            ? "h-4 w-auto object-contain"
                            : "h-full w-full object-contain"
                        }
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[13.5px] font-medium tracking-[-0.01em] text-[#A0AAA7] transition-colors duration-200 group-hover:text-[#F3F6F5]">
                        {c.client}
                      </p>
                      <p className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#697571] transition-colors duration-200 group-hover:text-[#00A397]">
                        {c.solutionArea}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Architectural Metric Ledger — Clean Hairline Columns */}
        <div ref={statsRef} className="mt-14 border-t border-white/[0.09] pt-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/[0.09]">
            {config.verifiedStats.map((stat, idx) => {
              const accent = STAT_ACCENTS[idx % STAT_ACCENTS.length];
              return (
                <div
                  key={stat.label}
                  className="flex flex-col justify-between lg:px-8 first:lg:pl-0 last:lg:pr-0"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#697571]">
                      <span className="tabular-nums">0{idx + 1}</span>
                      <span className="inline-flex items-center gap-1.5 text-[9px] text-[#A0AAA7]">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: accent }}
                        />
                        COMPANY DATA
                      </span>
                    </div>

                    <div className="mt-4">
                      <span className="font-display text-[clamp(2.75rem,4.2vw,3.9rem)] font-medium leading-none tracking-[-0.04em] text-[#F3F6F5]">
                        <AnimatedStatNumeral
                          value={stat.value}
                          suffix={stat.suffix}
                          active={statsVisible}
                          delayMs={idx * 90}
                        />
                      </span>
                    </div>

                    <p className="mt-3 text-[15px] font-medium tracking-[-0.01em] text-[#F3F6F5]">
                      {stat.label}
                    </p>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-[#A0AAA7]">
                      {stat.detail}
                    </p>
                  </div>

                  <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.08]">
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
