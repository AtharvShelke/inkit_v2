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
      className="relative overflow-x-clip border-t border-white/[0.08] bg-[#05080F] py-20 sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-40"
        style={{
          background: `radial-gradient(60% 100% at 50% 0%, ${accent}1F, transparent 70%)`,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MonoLabel>03 · ENTERPRISE TECHNOLOGY TOPOLOGY</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5EEAD4] tabular-nums">
                ({String(activeCatIndex + 1).padStart(2, "0")} / 0{ECOSYSTEM_CATEGORIES.length}) · 32 PLATFORMS
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["SAP", "Enterprise"]}
              text="Explore Our Connected SAP & Enterprise Landscape."
              className="mt-3 text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.06] tracking-[-0.03em] text-white"
            />
          </div>
          <p className="max-w-sm font-mono text-[9.5px] leading-relaxed uppercase tracking-[0.15em] text-[#8DA7C4]">
            Interactive architecture map · Select any pillar or node to inspect capabilities.
          </p>
        </div>

        {/* 5-Category Segmented Apple Control Rail */}
        <div
          role="tablist"
          aria-label="Enterprise technology ecosystem categories"
          className="mt-3.5 grid gap-1.5 rounded-2xl border border-white/[0.09] bg-[#070C16]/75 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_16px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-2xl sm:grid-cols-2 lg:grid-cols-5"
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
                className={`relative flex flex-col items-start rounded-xl px-3 py-2 text-left transition-colors duration-200 active:scale-[0.985] ${
                  selected
                    ? "text-white"
                    : "text-[#9AB1CC] hover:bg-white/[0.035] hover:text-white"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="eco-active-tab"
                    transition={MOTION_TOKENS.ease.appleSpring}
                    className="titanium-surface absolute inset-0 -z-10 rounded-xl border-sky-300/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_24px_-12px_rgba(0,0,0,0.75)]"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-2 bottom-2 w-[2.5px] rounded-full"
                      style={{
                        backgroundColor: catColor,
                        boxShadow: `0 0 10px ${catColor}`,
                      }}
                    />
                  </motion.span>
                )}
                <div className="flex w-full items-center justify-between font-mono text-[9px] tabular-nums tracking-[0.16em]">
                  <span style={{ color: selected ? catColor : "#7993B3" }}>
                    0{idx + 1}
                  </span>
                  <span className="text-[#7D97B8]">{count} NODES</span>
                </div>
                <span className="mt-0.5 text-[12px] font-medium leading-snug tracking-[-0.01em]">
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Spatial Bento Grid + Animated Detail Inspector */}
        <div className="mt-3 grid gap-4 lg:grid-cols-12">
          <SpotlightCard className="arch-grid rounded-2xl p-4 sm:p-5 lg:col-span-7">
            <div className="mb-2 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#8EA7C4]">
                  ACTIVE PILLAR
                </p>
                <p className="mt-0.5 text-[15.5px] font-light tracking-[-0.015em] text-white">
                  {activeCategory}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] backdrop-blur-md"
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

            <p className="mb-3 line-clamp-2 max-w-xl text-xs leading-relaxed text-[#B6CAE0] sm:text-[13px]">
              {CATEGORY_DESCRIPTIONS[activeCategory]}
            </p>

            {/* Animated Node Grid (adapts to 3 columns on desktop for high-density pillars so full slide fits in viewport) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={reducedMotion ? false : { opacity: 0, y: 10, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8, filter: "blur(4px)" }}
                transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.smooth }}
                className={`grid gap-2 sm:grid-cols-2 ${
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
                      className={`group relative flex items-start justify-between gap-2 overflow-hidden rounded-xl border text-left transition-all duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] ${
                        dense ? "p-2.5" : "p-3"
                      } ${
                        isSelected
                          ? "border-sky-300/45 bg-gradient-to-b from-sky-400/[0.12] to-sky-500/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_0_28px_-10px_rgba(56,189,248,0.42)]"
                          : "border-white/[0.08] bg-white/[0.025] hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.055]"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                            style={{
                              backgroundColor: isSelected ? accent : "#56708E",
                              boxShadow: isSelected ? `0 0 10px ${accent}` : "none",
                            }}
                          />
                          <span className="truncate font-mono text-[8.5px] tabular-nums uppercase tracking-[0.15em] text-[#8AA3C0]">
                            {svc.vendor} · {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3
                          className={`mt-0.5 font-medium leading-snug tracking-[-0.01em] text-white ${
                            dense ? "text-[12.5px]" : "text-[13.5px]"
                          }`}
                        >
                          {svc.name}
                        </h3>
                        {!dense && (
                          <p className="mt-0.5 line-clamp-1 text-[11.5px] leading-snug text-[#9CB3CE]">
                            {svc.shortSummary}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          isSelected
                            ? "translate-x-0.5 -translate-y-0.5 text-sky-300"
                            : "text-[#637B99] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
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
            <SpotlightCard className="relative flex flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5 lg:col-span-5">
              {/* Dual pillar-tinted ambient glows for spatial depth */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-14 -top-14 h-52 w-52 rounded-full opacity-[0.22] blur-3xl transition-colors duration-500"
                style={{ backgroundColor: accent }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full opacity-[0.1] blur-3xl transition-colors duration-500"
                style={{ backgroundColor: accent }}
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.smooth }}
                  className="relative z-10 flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/[0.08] pb-2.5">
                      <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.18em] text-sky-300">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{activeService.vendor} SOLUTION</span>
                      </div>
                      <span className="rounded-full border border-white/[0.08] bg-white/[0.04] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9EB7D4]">
                        {activeService.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-light tracking-[-0.02em] text-white sm:text-xl">
                      {activeService.name}
                    </h3>

                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#C4D5E8]">
                      {activeService.overview[0] || activeService.shortSummary}
                    </p>

                    <div className="mt-3">
                      <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#86A0BE]">
                        Verified Capabilities
                      </p>
                      <ul className="space-y-1">
                        {activeService.capabilities.slice(0, 4).map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-xs text-[#E2EEF9] sm:text-[13px]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-300" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-3.5 border-t border-white/[0.08] pt-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <MagneticButton
                        variant="primary"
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

                    <div className="mt-2.5 flex items-center justify-between text-[11.5px] text-[#8DA7C4]">
                      <span>Need a tailored architecture walkthrough?</span>
                      <Link
                        href="/services"
                        className="group inline-flex items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.15em] text-sky-300 transition-colors hover:text-sky-200"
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
