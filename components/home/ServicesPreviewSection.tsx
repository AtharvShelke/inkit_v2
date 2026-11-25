"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { ScrollLineDraw } from "@/components/ui/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

interface CapabilityPreview {
  id: string;
  index: string;
  title: string;
  headline: string;
  description: string;
  products: { label: string; slug: string }[];
  benefits: string[];
  caseStudy?: { title: string; slug: string };
}

const CAPABILITY_PILLARS: CapabilityPreview[] = [
  {
    id: "cx",
    index: "01",
    title: "Customer Experience & Commerce",
    headline: "Unified B2B & B2C commerce, quoting, service, and field execution.",
    description:
      "We help enterprises connect every customer touchpoint — from guided commerce and CPQ quoting to AI-powered service resolution and field technician dispatch — backed by S/4HANA integration.",
    products: [
      { label: "SAP Commerce Cloud", slug: "sap-commerce-cloud" },
      { label: "SAP Sales & Service Cloud", slug: "sap-sales-service-cloud" },
      { label: "SAP Field Service Management", slug: "sap-fsm" },
      { label: "SAP CPQ", slug: "sap-cpq" },
      { label: "SAP Customer Data Platform", slug: "customer-data-platform" },
    ],
    benefits: [
      "Unified Sales, Service, and Commerce data layer",
      "Real-time scheduling and mobile field service execution",
      "Embedded SAP Business AI and Joule copilots for CX",
    ],
    caseStudy: {
      title: "Freighter Group Australia — SAP Sales Cloud V2",
      slug: "charting-success-together",
    },
  },
  {
    id: "erp",
    index: "02",
    title: "Enterprise Core & RISE with SAP",
    headline: "Clean-core ERP modernisation across SAP S/4HANA, ECC, and Oracle EBS.",
    description:
      "From greenfield S/4HANA Cloud implementations and RISE with SAP transformations to SAP Signavio process mining and Cloud ALM lifecycle governance, we keep your core agile and upgrade-ready.",
    products: [
      { label: "SAP S/4HANA Cloud", slug: "sap-s-4-hana" },
      { label: "RISE with SAP", slug: "rise-with-sap" },
      { label: "SAP Signavio", slug: "sap-signavio" },
      { label: "SAP Cloud ALM", slug: "sap-cloud-alm-service" },
      { label: "Oracle E-Business Suite", slug: "oracle-services" },
    ],
    benefits: [
      "Data-driven process discovery before system migration",
      "Clean core extensions decoupled via SAP BTP",
      "24/7 global Application Managed Services (AMS)",
    ],
  },
  {
    id: "hxm",
    index: "03",
    title: "People, Payroll & Workforce",
    headline: "Global Hire-to-Retire across SAP SuccessFactors & Oracle PeopleSoft.",
    description:
      "Proven across 8,500–16,000+ employee enterprises and Australian universities, we combine SAP SuccessFactors, our 14-week HR Imprint package, and our dedicated PeopleSoft Centre of Excellence.",
    products: [
      { label: "SAP SuccessFactors HCM", slug: "successfactors" },
      { label: "HR Imprint (14-Week Package)", slug: "sap-hr-imprint" },
      { label: "Oracle PeopleSoft HCM & Campus", slug: "peoplesoft" },
      { label: "SAP Fieldglass", slug: "sap-fieldglass" },
      { label: "SAP Litmos", slug: "litmos" },
    ],
    benefits: [
      "Multi-country localisation, Arabic RTL & Australian STP Phase 2",
      "Automated Employee Central to Payroll replication",
      "7+ year university AMS retention and PTF regression suites",
    ],
    caseStudy: {
      title: "Alfanar — SuccessFactors Across 26 Legal Entities",
      slug: "alfanar-case-study",
    },
  },
  {
    id: "btp",
    index: "04",
    title: "Data, AI, BTP & Automation",
    headline: "Side-by-side innovation, governed data clouds, and enterprise AI agents.",
    description:
      "Extend SAP without modifying your core. We engineer SAP BTP integrations, Business Data Cloud and Analytics Cloud models, SAP Joule AI workflows, and RPA/conversational automation.",
    products: [
      { label: "SAP BTP", slug: "sap-btp-service" },
      { label: "SAP Business Data Cloud", slug: "sap-bdc" },
      { label: "SAP Analytics Cloud", slug: "sap-analytics-cloud" },
      { label: "SAP Joule AI", slug: "sap-joule-service" },
      { label: "Intelligent Automation", slug: "intelligent-automation" },
    ],
    benefits: [
      "Clean-core side-by-side Fiori, API & workflow extensions",
      "SAP Store-certified product engineering (ChatINK, SAPBlox)",
      "Governed live analytics across SAP and third-party sources",
    ],
    caseStudy: {
      title: "ChatINK — Bi-Directional SuccessFactors BTP Messaging",
      slug: "chatink-gateway-to-start-conversation",
    },
  },
  {
    id: "supply",
    index: "05",
    title: "Procurement & Supply Chain",
    headline: "Resilient planning, supplier networks, and connected order orchestration.",
    description:
      "Connect demand sensing, supply planning, strategic sourcing, and omnichannel order fulfilment across SAP Ariba, SAP Integrated Business Planning (IBP), and Order Management Services.",
    products: [
      { label: "SAP Ariba", slug: "sap-ariba-service" },
      { label: "SAP IBP", slug: "sap-ibp" },
      { label: "SAP Order Management", slug: "order-management-service" },
      { label: "DocuSign with SAP", slug: "docusign-with-sap" },
    ],
    benefits: [
      "Real-time spend visibility and supplier compliance on SAP Business Network",
      "AI-driven demand sensing and integrated S&OP planning",
      "End-to-end order promising and automated contract execution",
    ],
  },
];

export function ServicesPreviewSection() {
  const [openId, setOpenId] = useState<string>("cx");
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();

  // Desktop sticky master-detail runway: explores all 5 capability pillars without layout jumps
  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    if (!runway || !sticky || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      ScrollTrigger.create({
        trigger: runway,
        start: "top 76px",
        end: () => `bottom ${Math.round(76 + sticky.offsetHeight)}`,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            CAPABILITY_PILLARS.length - 1,
            Math.floor(self.progress * CAPABILITY_PILLARS.length)
          );
          const target = CAPABILITY_PILLARS[idx];
          if (target) setOpenId(target.id);
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion]);

  const activeIdx = Math.max(
    0,
    CAPABILITY_PILLARS.findIndex((c) => c.id === openId)
  );
  const activeItem = CAPABILITY_PILLARS[activeIdx] || CAPABILITY_PILLARS[0];

  const selectPillarDesktop = (idx: number) => {
    const target = CAPABILITY_PILLARS[idx];
    if (target) setOpenId(target.id);
    if (!runwayRef.current || !stickyRef.current || reducedMotion) return;
    const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
    const startY = Math.max(0, runwayTop - 76);
    const travel = Math.max(
      1,
      runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
    );
    const targetY = Math.round(
      startY + ((idx + 0.35) / CAPABILITY_PILLARS.length) * travel
    );
    if (lenisRef?.current) {
      lenisRef.current.scrollTo(targetY, { duration: 0.65 });
    } else {
      window.scrollTo({ top: targetY, behavior: "smooth" });
    }
  };

  return (
    <section ref={sectionRef} data-chapter="3" className="relative overflow-x-clip py-16 lg:py-0">
      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={CAPABILITY_PILLARS.length}
        className="relative lg:min-h-[300vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-80px)] lg:flex-col lg:justify-center lg:px-12 lg:py-3"
        >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <MonoLabel>SERVICES & CAPABILITIES</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300 tabular-nums">
                ({String(activeIdx + 1).padStart(2, "0")} / 0{CAPABILITY_PILLARS.length})
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["Enterprise", "Delivery."]}
              text="Full-Lifecycle Enterprise Delivery."
              className="mt-1.5 text-[clamp(1.65rem,2.9vw,2.55rem)] font-light leading-[1.06] tracking-[-0.028em] text-white"
            />
          </div>
          <MagneticButton variant="outlined" href="/services" cursorLabel="ALL">
            Browse All 32 Services
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        <ScrollLineDraw className="mt-3.5" />

        {/* Desktop Fixed-Height Split Master-Detail Slide */}
        <div className="mt-4 hidden gap-5 lg:grid lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-2 lg:col-span-5">
            {CAPABILITY_PILLARS.map((item, idx) => {
              const isSelected = activeItem.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => selectPillarDesktop(idx)}
                  className={`relative flex items-start gap-3.5 rounded-2xl border px-4 py-3 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] ${
                    isSelected
                      ? "border-sky-300/40 bg-gradient-to-b from-white/[0.08] to-white/[0.03] opacity-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_14px_30px_-14px_rgba(0,0,0,0.8)] backdrop-blur-xl"
                      : "border-white/[0.06] bg-white/[0.02] opacity-65 hover:border-white/18 hover:bg-white/[0.045] hover:opacity-95"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="service-focus-beam"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="absolute left-0 top-2.5 bottom-2.5 w-[2.5px] rounded-full bg-gradient-to-b from-sky-400 to-teal-300 shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                    />
                  )}
                  <span className="mt-0.5 font-mono text-[11px] tabular-nums tracking-[0.18em] text-sky-400">
                    {item.index}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[15.5px] font-medium tracking-[-0.015em] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-[11.5px] text-[#9BB2CD]">
                      {item.headline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <SpotlightCard className="relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 sm:p-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_85%_0%,rgba(56,189,248,0.11),transparent_70%)]"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={reducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
                transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
                className="relative z-10 flex h-full flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <span className="font-mono text-[10px] tabular-nums uppercase tracking-[0.2em] text-sky-300">
                      PILLAR {activeItem.index} · {activeItem.title.toUpperCase()}
                    </span>
                    <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9.5px] tabular-nums uppercase tracking-[0.16em] text-[#8FA8C6]">
                      {activeItem.products.length} PLATFORMS
                    </span>
                  </div>

                  <h3 className="mt-3.5 text-xl font-light leading-snug tracking-[-0.02em] text-white sm:text-[22px]">
                    {activeItem.headline}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#C6D7EA]">
                    {activeItem.description}
                  </p>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#839DBB]">
                        Key Benefits
                      </p>
                      <ul className="space-y-1.5">
                        {activeItem.benefits.map((b) => (
                          <li
                            key={b}
                            className="flex items-start gap-2 text-xs leading-relaxed text-[#E2EEF9] sm:text-[13px]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 shadow-[0_0_6px_rgba(56,189,248,0.6)]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#839DBB]">
                        Included Platforms
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeItem.products.map((prod) => (
                          <Link
                            key={prod.slug}
                            href={`/services/${prod.slug}`}
                            className="rounded-full border border-white/[0.12] bg-white/[0.04] px-2.5 py-1 text-[11.5px] text-[#DAE7F5] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-300/50 hover:bg-sky-400/12 hover:text-white"
                          >
                            {prod.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                  <MagneticButton
                    variant="primary"
                    cursorLabel="TALK"
                    href={`/enquiry?service=${encodeURIComponent(activeItem.products[0].slug)}`}
                  >
                    Request Consultation
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </MagneticButton>

                  {activeItem.caseStudy && (
                    <Link
                      href={`/case-study/${activeItem.caseStudy.slug}`}
                      className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-[11.5px] text-sky-300 transition-all duration-200 hover:border-sky-300/35 hover:bg-sky-400/10 hover:text-sky-200"
                    >
                      <span>{activeItem.caseStudy.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>
        </div>

        {/* Mobile / Tablet Expandable Accordion */}
        <div className="divide-y divide-white/[0.08] lg:hidden">
          {CAPABILITY_PILLARS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`relative py-5 transition-all duration-500 sm:py-6 ${
                  isOpen ? "opacity-100" : "opacity-65 hover:opacity-90"
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setOpenId(isOpen ? "" : item.id);
                    setTimeout(() => ScrollTrigger.refresh(), 380);
                  }}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-8">
                    <span className="font-mono text-xs tracking-[0.2em] text-sky-400">
                      {item.index}
                    </span>
                    <div>
                      <h3 className="text-[clamp(1.3rem,2.3vw,2.05rem)] font-light tracking-[-0.02em] text-white transition-colors hover:text-sky-200">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#9BB2CD] sm:text-sm">
                        {item.headline}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                      isOpen
                        ? "border-sky-300/50 bg-sky-400/15 text-sky-200"
                        : "border-white/15 bg-white/[0.04] text-[#C6DAEE]"
                    }`}
                  >
                    {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={reducedMotion ? false : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={reducedMotion ? undefined : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.36, ease: MOTION_TOKENS.ease.outExpo }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 grid gap-6">
                        <div className="space-y-4">
                          <p className="text-[15px] leading-relaxed text-[#C6D7EA]">
                            {item.description}
                          </p>

                          <div>
                            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#839DBB]">
                              Key Benefits
                            </p>
                            <ul className="space-y-2">
                              {item.benefits.map((b) => (
                                <li
                                  key={b}
                                  className="flex items-start gap-2.5 text-sm text-[#E2EEF9]"
                                >
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                                  <span>{b}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <SpotlightCard className="flex flex-col justify-between p-6">
                          <div>
                            <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#839DBB]">
                              Included Platforms
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {item.products.map((prod) => (
                                <Link
                                  key={prod.slug}
                                  href={`/services/${prod.slug}`}
                                  className="rounded-full border border-white/14 bg-white/[0.04] px-3.5 py-1.5 text-xs text-[#DAE7F5] transition hover:border-sky-300/60 hover:bg-sky-400/12 hover:text-white"
                                >
                                  {prod.label}
                                </Link>
                              ))}
                            </div>

                            {item.caseStudy && (
                              <div className="mt-5 border-t border-white/10 pt-4">
                                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#839DBB]">
                                  Related Outcome
                                </p>
                                <Link
                                  href={`/case-study/${item.caseStudy.slug}`}
                                  className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-sky-300 hover:underline"
                                >
                                  {item.caseStudy.title}
                                  <ArrowUpRight className="h-3.5 w-3.5" />
                                </Link>
                              </div>
                            )}
                          </div>

                          <div className="mt-6">
                            <MagneticButton
                              variant="primary"
                              cursorLabel="TALK"
                              href={`/enquiry?service=${encodeURIComponent(item.products[0].slug)}`}
                            >
                              Request Consultation
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </MagneticButton>
                          </div>
                        </SpotlightCard>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
        <ScrollLineDraw className="mt-6 lg:hidden" />
        </div>
      </div>
    </section>
  );
}
