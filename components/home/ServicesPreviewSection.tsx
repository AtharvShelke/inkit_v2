"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

interface CapabilityPreview {
  id: string;
  index: string;
  accent: string;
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
    accent: "#00A397",
    title: "Customer Experience & Commerce",
    headline: "Unified B2B & B2C commerce, quoting, service, and field execution.",
    description:
      "Connect every customer touchpoint — from guided commerce and CPQ quoting to AI-powered service resolution and field technician dispatch — backed by S/4HANA integration.",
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
    accent: "#1976D2",
    title: "Enterprise Core & RISE with SAP",
    headline: "Clean-core ERP modernisation across SAP S/4HANA, ECC, and Oracle EBS.",
    description:
      "From greenfield S/4HANA Cloud implementations and RISE with SAP transformations to SAP Signavio process mining and Cloud ALM lifecycle governance, keeping your core agile.",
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
    accent: "#0D9488",
    title: "People, Payroll & Workforce",
    headline: "Global Hire-to-Retire across SAP SuccessFactors & Oracle PeopleSoft.",
    description:
      "Proven across 8,500–16,000+ employee enterprises and Australian universities, combining SAP SuccessFactors, our 14-week HR Imprint package, and our dedicated PeopleSoft CoE.",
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
    accent: "#D97706",
    title: "Data, AI, BTP & Automation",
    headline: "Side-by-side innovation, governed data clouds, and enterprise AI agents.",
    description:
      "Extend SAP without modifying your core. We engineer SAP BTP integrations, Business Data Cloud and Analytics Cloud models, SAP Joule AI workflows, and RPA automation.",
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
    accent: "#41704C",
    title: "Procurement & Supply Chain",
    headline: "Resilient planning, supplier networks, and connected order orchestration.",
    description:
      "Connect demand sensing, supply planning, strategic sourcing, and omnichannel order fulfilment across SAP Ariba, SAP Integrated Business Planning (IBP), and Order Management.",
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
  const [activeId, setActiveId] = useState<string>("cx");
  const reducedMotion = useReducedMotionPref();
  const activeItem =
    CAPABILITY_PILLARS.find((c) => c.id === activeId) || CAPABILITY_PILLARS[0];

  return (
    <section
      data-chapter="3"
      className="relative overflow-x-clip border-t border-white/[0.09] bg-[#101516] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(50%_100%_at_80%_0%,rgba(0,163,151,0.06),transparent_70%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.09] pb-10 sm:flex-row sm:items-end">
          <div>
            <MonoLabel>02 · WHAT WE DO</MonoLabel>
            <h2 className="type-section mt-4 max-w-2xl text-[#F3F6F5]">
              Five enterprise practices engineered as{" "}
              <span className="text-[#00A397]">one connected core.</span>
            </h2>
          </div>

          <MagneticButton variant="primary" href="/services" cursorLabel="ALL">
            Explore All 32 Services
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Interactive Split-Screen Capability Explorer */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Interactive Capability Index */}
          <div className="flex flex-col divide-y divide-white/[0.08] border-b border-white/[0.08] lg:col-span-5">
            {CAPABILITY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activeItem.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  onMouseEnter={() => setActiveId(pillar.id)}
                  data-cursor="VIEW"
                  className={`group relative flex w-full items-start gap-4 py-5 text-left transition-opacity duration-200 ${
                    isSelected ? "opacity-100" : "opacity-60 hover:opacity-95"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="whatwedo-active-bar"
                      transition={MOTION_TOKENS.ease.appleSpring}
                      className="absolute bottom-0 left-0 top-0 w-[2px]"
                      style={{ backgroundColor: pillar.accent }}
                    />
                  )}
                  <span
                    className="pl-3 font-mono text-[11px] font-medium tracking-[0.18em] tabular-nums"
                    style={{ color: isSelected ? pillar.accent : "#697571" }}
                  >
                    {pillar.index}
                  </span>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-[17.5px] font-medium tracking-[-0.015em] text-[#F3F6F5] sm:text-[19px]">
                        {pillar.title}
                      </h3>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isSelected
                            ? "translate-x-0.5 -translate-y-0.5 text-[#00A397]"
                            : "text-[#697571] opacity-0 group-hover:opacity-100"
                        }`}
                      />
                    </div>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#A0AAA7]">
                      {pillar.headline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Live Architectural Blueprint Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: MOTION_TOKENS.ease.smooth }}
                className="flex h-full flex-col justify-between rounded-[18px] border border-white/[0.09] bg-[#0A0D0E] p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:p-10"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span
                      className="inline-flex items-center gap-2 rounded-[6px] border border-white/[0.08] bg-[#151B1C] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em]"
                      style={{ color: activeItem.accent }}
                    >
                      <Layers className="h-3 w-3" />
                      Practice {activeItem.index}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#697571]">
                      {activeItem.products.length} Core Platforms
                    </span>
                  </div>

                  <h3 className="type-subsection mt-5 text-[#F3F6F5]">
                    {activeItem.headline}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#A0AAA7]">
                    {activeItem.description}
                  </p>

                  {/* Platform Stack Chips */}
                  <div className="mt-7">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#697571]">
                      Platforms &amp; Accelerators
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeItem.products.map((prod) => (
                        <Link
                          key={prod.slug}
                          href={`/services/${prod.slug}`}
                          data-cursor="OPEN"
                          className="group inline-flex items-center gap-1.5 rounded-[8px] border border-white/[0.09] bg-[#151B1C] px-3.5 py-1.5 text-[12.5px] font-medium text-[#F3F6F5] transition-all duration-200 hover:border-[#00A397]/55 hover:bg-[#1A2223] hover:text-[#2DD4BF]"
                        >
                          <span>{prod.label}</span>
                          <ArrowUpRight className="h-3 w-3 text-[#697571] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#00A397]" />
                        </Link>
                      ))}
                    </div>
                  </div>

                  {/* Verified Outcomes */}
                  <div className="mt-7 border-t border-white/[0.08] pt-6">
                    <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#697571]">
                      Enterprise Outcomes
                    </p>
                    <ul className="space-y-2.5">
                      {activeItem.benefits.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 text-[14px] text-[#A0AAA7]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0"
                            style={{ color: activeItem.accent }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Linked Case Study Bar */}
                {activeItem.caseStudy && (
                  <Link
                    href={`/case-study/${activeItem.caseStudy.slug}`}
                    data-cursor="READ"
                    className="group mt-8 flex items-center justify-between gap-4 rounded-[12px] border border-white/[0.09] bg-[#101516] p-4 transition-all duration-200 hover:border-[#00A397]/45 hover:bg-[#151B1C]"
                  >
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#00A397]">
                        Featured Client Proof
                      </p>
                      <p className="mt-1 text-[14px] font-medium text-[#F3F6F5]">
                        {activeItem.caseStudy.title}
                      </p>
                    </div>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-white/[0.1] bg-[#151B1C] text-[#F3F6F5] transition-colors duration-200 group-hover:border-[#00A397] group-hover:bg-[#00A397] group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </Link>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
