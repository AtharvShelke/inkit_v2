"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import {
  CATEGORY_DESCRIPTIONS,
  ECOSYSTEM_CATEGORIES,
  getServicesByCategory,
  type EcosystemCategory,
  type ServiceItem,
} from "@/lib/cms";
import { useEnvironment } from "@/components/environment/EnvironmentContext";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ACCENTS: Record<EcosystemCategory, string> = {
  "Customer Experience": "#00A397",
  "Enterprise Management": "#1976D2",
  "People and Workforce": "#2DD4BF",
  "Procurement and Supply Chain": "#41704C",
  "Data, AI and Integration": "#D97706",
};

export function EcosystemExplorer() {
  const { activeCategory, setActiveCategory } = useEnvironment();
  const sectionRef = useRef<HTMLElement>(null);
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const lastAutoCatRef = useRef<EcosystemCategory>(activeCategory);
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();

  const categoryServices = useMemo(
    () => getServicesByCategory(activeCategory),
    [activeCategory]
  );

  const [selectedSlug, setSelectedSlug] = useState<string>(
    categoryServices[0]?.slug ?? "sap-sales-service-cloud"
  );

  const activeService: ServiceItem = useMemo(() => {
    return (
      categoryServices.find((s) => s.slug === selectedSlug) ||
      categoryServices[0]
    );
  }, [categoryServices, selectedSlug]);

  const activeCatIndex = Math.max(0, ECOSYSTEM_CATEGORIES.indexOf(activeCategory));

  const handleCategorySwitch = (cat: EcosystemCategory) => {
    lastAutoCatRef.current = cat;
    setActiveCategory(cat);
    const list = getServicesByCategory(cat);
    if (list[0]) setSelectedSlug(list[0].slug);

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches &&
      !reducedMotion;

    if (isDesktop && runwayRef.current && stickyRef.current) {
      const idx = Math.max(0, ECOSYSTEM_CATEGORIES.indexOf(cat));
      const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
      const startY = Math.max(0, runwayTop - 76);
      const travel = Math.max(
        1,
        runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
      );
      const targetY = Math.round(
        startY + ((idx + 0.35) / ECOSYSTEM_CATEGORIES.length) * travel
      );
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.65 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  // Sticky desktop runway: stays anchored in viewport while scrolling explores all 5 pillars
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
          const catIdx = Math.min(
            ECOSYSTEM_CATEGORIES.length - 1,
            Math.floor(self.progress * ECOSYSTEM_CATEGORIES.length)
          );
          const nextCat = ECOSYSTEM_CATEGORIES[catIdx];
          if (nextCat && lastAutoCatRef.current !== nextCat) {
            lastAutoCatRef.current = nextCat;
            setActiveCategory(nextCat);
            const list = getServicesByCategory(nextCat);
            if (list[0]) setSelectedSlug(list[0].slug);
          }
        },
      });
    });

    return () => mm.revert();
  }, [reducedMotion, setActiveCategory]);

  const accent = CATEGORY_ACCENTS[activeCategory];

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      data-chapter="2"
      className="relative overflow-x-clip border-t border-white/[0.09] bg-[#07090A] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-45"
        style={{
          background: `radial-gradient(60% 100% at 50% 0%, ${accent}1A, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MonoLabel>03 · ENTERPRISE TECHNOLOGY TOPOLOGY</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#00A397] tabular-nums">
                ({String(activeCatIndex + 1).padStart(2, "0")} / 0{ECOSYSTEM_CATEGORIES.length}) · 32 PLATFORMS
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["SAP", "Enterprise"]}
              text="Explore Our Connected SAP & Enterprise Landscape."
              className="type-section mt-3 text-[#F3F6F5]"
            />
          </div>
          <p className="max-w-sm font-mono text-[9.5px] leading-relaxed uppercase tracking-[0.15em] text-[#697571]">
            Interactive architecture map · Select any pillar or node to inspect capabilities.
          </p>
        </div>

        {/* 5-Category Segmented Control Rail */}
        <div
          role="tablist"
          aria-label="Enterprise technology ecosystem categories"
          className="mt-6 grid gap-1.5 rounded-[14px] border border-white/[0.09] bg-[#101516] p-1.5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {ECOSYSTEM_CATEGORIES.map((cat, idx) => {
            const selected = cat === activeCategory;
            const catColor = CATEGORY_ACCENTS[cat];
            const count = getServicesByCategory(cat).length;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={selected}
                onClick={() => handleCategorySwitch(cat)}
                className={`relative flex flex-col items-start rounded-[10px] px-3.5 py-2.5 text-left transition-colors duration-200 active:scale-[0.99] ${
                  selected
                    ? "text-[#F3F6F5]"
                    : "text-[#A0AAA7] hover:bg-white/[0.03] hover:text-[#F3F6F5]"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="eco-active-tab"
                    transition={MOTION_TOKENS.ease.appleSpring}
                    className="absolute inset-0 -z-10 rounded-[10px] border border-white/[0.12] bg-[#151B1C] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[2px] rounded-full"
                      style={{ backgroundColor: catColor }}
                    />
                  </motion.span>
                )}
                <div className="flex w-full items-center justify-between font-mono text-[9px] tabular-nums tracking-[0.16em]">
                  <span style={{ color: selected ? catColor : "#697571" }}>
                    0{idx + 1}
                  </span>
                  <span className="text-[#697571]">{count} NODES</span>
                </div>
                <span className="mt-0.5 text-[12px] font-medium leading-snug tracking-[-0.01em]">
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Spatial Bento Grid + Animated Detail Inspector */}
        <div className="mt-4 grid gap-4 lg:grid-cols-12">
          <SpotlightCard className="arch-grid relative rounded-[16px] border-white/[0.09] bg-[#0A0D0E] p-5 sm:p-6 lg:col-span-7">
            {/* Subtle SVG Architecture Connection Lines */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
              viewBox="0 0 600 360"
              preserveAspectRatio="none"
            >
              <path
                d="M 40 52 L 560 52 M 40 180 L 560 180 M 200 52 L 200 320 M 400 52 L 400 320"
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
                strokeDasharray="3 5"
                fill="none"
              />
              <circle cx="200" cy="52" r="2.5" fill={accent} />
              <circle cx="400" cy="180" r="2.5" fill={accent} />
            </svg>

            <div className="relative z-10 mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#697571]">
                  ACTIVE PILLAR
                </p>
                <p className="font-display mt-0.5 text-[17px] font-medium tracking-[-0.015em] text-[#F3F6F5]">
                  {activeCategory}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-2 rounded-[6px] border px-2.5 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em]"
                style={{
                  borderColor: `${accent}40`,
                  color: accent,
                  backgroundColor: `${accent}12`,
                }}
              >
                <span
                  className="h-1.5 w-1.5 animate-pulse rounded-full"
                  style={{ backgroundColor: accent }}
                />
                Select a node
              </span>
            </div>

            <p className="relative z-10 mb-4 line-clamp-2 max-w-xl text-[13px] leading-relaxed text-[#A0AAA7]">
              {CATEGORY_DESCRIPTIONS[activeCategory]}
            </p>

            {/* Animated Node Grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
                className={`relative z-10 grid gap-2 sm:grid-cols-2 ${
                  categoryServices.length > 6 ? "lg:grid-cols-3" : ""
                }`}
              >
                {categoryServices.map((svc, idx) => {
                  const isSelected = svc.slug === activeService.slug;
                  const dense = categoryServices.length > 6;
                  return (
                    <button
                      key={svc.slug}
                      type="button"
                      data-cursor="INSPECT"
                      onClick={() => {
                        setSelectedSlug(svc.slug);
                      }}
                      onMouseEnter={() => setSelectedSlug(svc.slug)}
                      className={`group relative flex items-start justify-between gap-2 overflow-hidden rounded-[10px] border text-left transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.99] ${
                        dense ? "p-2.5" : "p-3"
                      } ${
                        isSelected
                          ? "border-[#00A397]/55 bg-[#151B1C] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                          : "border-white/[0.08] bg-[#101516] hover:border-white/[0.18] hover:bg-[#151B1C]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                            style={{
                              backgroundColor: isSelected ? accent : "#697571",
                            }}
                          />
                          <span className="truncate font-mono text-[8.5px] tabular-nums uppercase tracking-[0.15em] text-[#697571]">
                            {svc.vendor} · {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3
                          className={`mt-1 font-medium leading-snug tracking-[-0.01em] text-[#F3F6F5] ${
                            dense ? "text-[12.5px]" : "text-[13.5px]"
                          }`}
                        >
                          {svc.name}
                        </h3>
                        {!dense && (
                          <p className="mt-0.5 line-clamp-1 text-[11.5px] leading-snug text-[#A0AAA7]">
                            {svc.shortSummary}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all duration-200 ${
                          isSelected
                            ? "translate-x-0.5 -translate-y-0.5 text-[#00A397]"
                            : "text-[#697571] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#F3F6F5]"
                        }`}
                      />
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </SpotlightCard>

          {/* Right: Live Selected Node Inspector + CTA */}
          {activeService && (
            <SpotlightCard className="relative flex flex-col justify-between overflow-hidden rounded-[16px] border-white/[0.09] bg-[#101516] p-5 sm:p-6 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full opacity-[0.14] blur-3xl transition-colors duration-500"
                style={{ backgroundColor: accent }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: MOTION_TOKENS.ease.smooth }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                      <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#00A397]">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{activeService.vendor} SOLUTION</span>
                      </div>
                      <span className="rounded-[6px] border border-white/[0.08] bg-[#151B1C] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#A0AAA7]">
                        {activeService.category}
                      </span>
                    </div>

                    <h3 className="type-subsection mt-4 text-[#F3F6F5]">
                      {activeService.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#A0AAA7]">
                      {activeService.overview[0] || activeService.shortSummary}
                    </p>

                    <div className="mt-4">
                      <p className="mb-2 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#697571]">
                        Verified Capabilities
                      </p>
                      <ul className="space-y-1.5">
                        {activeService.capabilities.slice(0, 4).map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-[13px] text-[#F3F6F5]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00A397]" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <MagneticButton
                        variant="teal"
                        cursorLabel="VIEW"
                        href={`/services/${activeService.slug}`}
                      >
                        Explore {activeService.name}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </MagneticButton>

                      <MagneticButton
                        variant="outlined"
                        cursorLabel="TALK"
                        href={`/enquiry?service=${encodeURIComponent(activeService.slug)}`}
                      >
                        Discuss This Solution
                      </MagneticButton>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-[11.5px] text-[#697571]">
                      <span>Need a tailored architecture walkthrough?</span>
                      <Link
                        href="/services"
                        className="group inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#00A397] transition-colors hover:text-[#2DD4BF]"
                      >
                        <span>All 32 Solutions</span>
                        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          )}
        </div>
      </div>
    </section>
  );
}
