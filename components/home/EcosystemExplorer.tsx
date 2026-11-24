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
import { KineticText, ParallaxWatermark } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { MOTION_TOKENS, useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ACCENTS: Record<EcosystemCategory, string> = {
  "Customer Experience": "#22d3ee",
  "Enterprise Management": "#60a5fa",
  "People and Workforce": "#5eead4",
  "Procurement and Supply Chain": "#34d399",
  "Data, AI and Integration": "#38bdf8",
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
      className="relative overflow-x-clip py-16 lg:py-0"
    >
      <ParallaxWatermark
        text="ECOSYSTEM"
        speed={0.14}
        className="pointer-events-none absolute -left-8 top-20 text-[clamp(4.5rem,11vw,10rem)] opacity-75"
      />

      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={ECOSYSTEM_CATEGORIES.length}
        className="relative lg:min-h-[300vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-84px)] lg:flex-col lg:justify-center lg:px-12 lg:py-5"
        >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <MonoLabel>INTERACTIVE TECHNOLOGY ECOSYSTEM</MonoLabel>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300 tabular-nums">
                ({String(activeCatIndex + 1).padStart(2, "0")} / 0{ECOSYSTEM_CATEGORIES.length})
              </span>
            </div>
            <KineticText
              as="h2"
              mode="scrub"
              highlightWords={["SAP", "Enterprise"]}
              text="Explore Our Connected SAP & Enterprise Landscape."
              className="mt-3 text-[clamp(1.85rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.028em] text-white"
            />
          </div>
          <p className="max-w-sm font-mono text-[10px] leading-relaxed uppercase tracking-[0.15em] text-[#8DA7C4]">
            Grouping is presentation-only to help you navigate capabilities — not an official SAP taxonomy.
          </p>
        </div>

        {/* 5-Category Segmented Apple Control Rail */}
        <div
          role="tablist"
          aria-label="Enterprise technology ecosystem categories"
          className="mt-6 grid gap-2 rounded-2xl border border-white/[0.08] bg-[#060B14]/55 p-1.5 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5"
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
                className={`relative flex flex-col items-start rounded-xl px-3.5 py-2.5 text-left transition-colors duration-200 ${
                  selected
                    ? "text-white"
                    : "text-[#9AB1CC] hover:bg-white/[0.03] hover:text-white"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="eco-active-tab"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="titanium-surface absolute inset-0 -z-10 rounded-xl border-sky-300/45"
                  />
                )}
                <div className="flex w-full items-center justify-between font-mono text-[9.5px] tracking-[0.16em]">
                  <span style={{ color: selected ? catColor : "#7993B3" }}>
                    0{idx + 1}
                  </span>
                  <span className="text-[#7D97B8]">{count} NODES</span>
                </div>
                <span className="mt-1 text-[12.5px] font-medium leading-snug">
                  {cat}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Spatial Bento Grid + Animated Detail Inspector */}
        <div className="mt-4 grid gap-5 lg:grid-cols-12">
          <SpotlightCard className="arch-grid p-5 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#8EA7C4]">
                  ACTIVE PILLAR
                </p>
                <p className="mt-0.5 text-base font-light text-white">
                  {activeCategory}
                </p>
              </div>
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em]"
                style={{
                  borderColor: `${accent}45`,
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

            <p className="mb-4 max-w-xl text-xs leading-relaxed text-[#B6CAE0] sm:text-sm">
              {CATEGORY_DESCRIPTIONS[activeCategory]}
            </p>

            {/* Animated Node Grid (adapts to 3 columns on desktop for high-density pillars so full slide fits in viewport) */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: MOTION_TOKENS.ease.outExpo }}
                className={`grid gap-2.5 sm:grid-cols-2 ${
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
                      className={`group relative flex items-start justify-between gap-2.5 rounded-xl border text-left transition-all duration-200 ${
                        dense ? "p-3" : "p-3.5"
                      } ${
                        isSelected
                          ? "border-sky-300/60 bg-[#0D1C34]/80 shadow-[0_0_26px_-10px_rgba(56,189,248,0.45)]"
                          : "border-white/[0.08] bg-[#060C18]/45 hover:border-white/22 hover:bg-[#0A1529]/65"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full transition-transform group-hover:scale-125"
                            style={{
                              backgroundColor: isSelected ? accent : "#56708E",
                              boxShadow: isSelected ? `0 0 10px ${accent}` : "none",
                            }}
                          />
                          <span className="truncate font-mono text-[9px] uppercase tracking-[0.15em] text-[#8AA3C0]">
                            {svc.vendor} · {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3
                          className={`mt-1 font-medium leading-snug text-white ${
                            dense ? "text-[13px]" : "text-sm"
                          }`}
                        >
                          {svc.name}
                        </h3>
                        {!dense && (
                          <p className="mt-0.5 line-clamp-1 text-xs leading-relaxed text-[#9CB3CE]">
                            {svc.shortSummary}
                          </p>
                        )}
                      </div>
                      <ArrowUpRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${
                          isSelected
                            ? "translate-x-0.5 -translate-y-0.5 text-sky-300"
                            : "text-[#637B99] group-hover:text-white"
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
            <SpotlightCard className="flex flex-col justify-between p-5 sm:p-6 lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: MOTION_TOKENS.ease.outExpo }}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300">
                        <Layers className="h-3.5 w-3.5" />
                        <span>{activeService.vendor} SOLUTION</span>
                      </div>
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#8AA3C0]">
                        {activeService.category}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-light tracking-tight text-white sm:text-2xl">
                      {activeService.name}
                    </h3>

                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#C4D5E8]">
                      {activeService.overview[0] || activeService.shortSummary}
                    </p>

                    <div className="mt-4">
                      <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#86A0BE]">
                        Verified Capabilities
                      </p>
                      <ul className="space-y-1.5">
                        {activeService.capabilities.slice(0, 4).map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-xs text-[#E2EEF9] sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap items-center gap-3">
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

                    <div className="mt-3 flex items-center justify-between text-xs text-[#8DA7C4]">
                      <span>Need a tailored architecture walkthrough?</span>
                      <Link
                        href="/services"
                        className="font-mono text-[10px] uppercase tracking-[0.15em] text-sky-300 hover:underline"
                      >
                        All 32 Solutions →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </SpotlightCard>
          )}
        </div>
        </div>
      </div>
    </section>
  );
}
