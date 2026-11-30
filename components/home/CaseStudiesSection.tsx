"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getCaseStudies } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { KineticText, ParallaxWatermark } from "@/components/ui/KineticText";
import { ImageReveal } from "@/components/ui/MotionPrimitives";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function CaseStudiesSection() {
  const all = getCaseStudies();
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(all.map((c) => c.category)))],
    [all]
  );
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const filtered = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? all
        : all.filter((c) => c.category === selectedCategory);
    return list.slice(0, 6);
  }, [all, selectedCategory]);

  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const runway = runwayRef.current;
    const sticky = stickyRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!runway || !sticky || !viewport || !track || reducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const getMaxShift = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      gsap.set(track, { x: 0 });
      setScrollProgress(0);

      ScrollTrigger.create({
        trigger: runway,
        start: "top 76px",
        end: () => `bottom ${Math.round(76 + sticky.offsetHeight)}`,
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const shift = getMaxShift();
          gsap.set(track, { x: -self.progress * shift });
          setScrollProgress(self.progress);
          const approx = Math.min(
            Math.max(0, filtered.length - 1),
            Math.round(self.progress * Math.max(1, filtered.length - 1))
          );
          setActiveIdx(approx);
        },
      });

      return () => {
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, [filtered.length, reducedMotion, selectedCategory]);

  const scrollToCase = (idx: number) => {
    const clamped = Math.max(0, Math.min(filtered.length - 1, idx));
    setActiveIdx(clamped);

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches &&
      !reducedMotion;

    if (isDesktop && runwayRef.current && stickyRef.current && filtered.length > 1) {
      const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
      const startY = Math.max(0, runwayTop - 76);
      const travel = Math.max(
        1,
        runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
      );
      const targetY = Math.round(
        startY + (clamped / Math.max(1, filtered.length - 1)) * travel
      );
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.7 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
      return;
    }

    const vp = viewportRef.current;
    const track = trackRef.current;
    if (!vp || !track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    if (child) {
      vp.scrollTo({
        left: child.offsetLeft - 16,
        behavior: "smooth",
      });
    }
  };

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setActiveIdx(0);
    setScrollProgress(0);
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  const activeCase = filtered[activeIdx] ?? filtered[0];

  return (
    <section data-chapter="5" className="relative overflow-x-clip py-14 lg:py-0">
      <ParallaxWatermark
        text="OUTCOMES"
        speed={-0.14}
        className="pointer-events-none absolute -right-10 top-10 text-[clamp(4.5rem,10vw,9.5rem)] opacity-60"
      />

      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={filtered.length}
        data-step-mode="continuous"
        className={`relative ${filtered.length > 3 ? "lg:min-h-[250vh]" : "lg:min-h-[155vh]"}`}
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:h-[calc(100svh-76px)] lg:max-h-[860px] lg:flex-col lg:justify-between lg:px-12 lg:py-5 xl:py-6"
        >
          {/* Top Editorial Header & Segmented Controls */}
          <div className="shrink-0">
            <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
              <div className="max-w-3xl">
                <div className="flex items-center gap-2.5">
                  <MonoLabel>CASE STUDIES & VERIFIED OUTCOMES</MonoLabel>
                  <span className="inline-flex items-center rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-sky-300 tabular-nums">
                    {String(activeIdx + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")}
                  </span>
                </div>
                <KineticText
                  as="h2"
                  mode="scrub"
                  highlightWords={["Measured", "Outcomes."]}
                  text="Stories of Transformation, Measured in Outcomes."
                  className="mt-2 text-[clamp(1.6rem,2.75vw,2.5rem)] font-light leading-[1.08] tracking-[-0.03em] text-white"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="hidden items-center rounded-full border border-white/[0.12] bg-[#060B15]/80 p-0.5 backdrop-blur-md lg:inline-flex">
                  <button
                    type="button"
                    onClick={() => scrollToCase(activeIdx - 1)}
                    disabled={activeIdx === 0}
                    aria-label="Previous case study"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="h-3.5 w-px bg-white/[0.1]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => scrollToCase(activeIdx + 1)}
                    disabled={activeIdx >= filtered.length - 1}
                    aria-label="Next case study"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                <MagneticButton variant="outlined" href="/case-study" cursorLabel="ALL">
                  View All {all.length} Case Studies
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </div>

            {/* Linear / Apple Segmented Category Bar */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-white/[0.09] bg-[#060C18]/75 p-1 backdrop-blur-xl">
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => handleCategoryChange(cat)}
                      className={`relative rounded-full px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "text-white"
                          : "text-[#8FA8C6] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="cs-cat-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-full border border-sky-300/40 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                        />
                      )}
                      {cat}
                    </button>
                  );
                })}
              </div>

              {activeCase && (
                <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D96B5] xl:flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-300/80 shadow-[0_0_8px_rgba(45,212,191,0.6)]" />
                  <span className="text-[#AFC5DF]">{activeCase.client}</span>
                  <span className="text-white/25">·</span>
                  <span>{activeCase.industry}</span>
                </div>
              )}
            </div>
          </div>

          {/* Horizontal Sticky Spotlight Gallery */}
          <div className="mt-4 lg:mt-0 lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
            <div
              ref={viewportRef}
              onScroll={(e) => {
                if (
                  typeof window !== "undefined" &&
                  window.matchMedia("(min-width: 1024px)").matches &&
                  !reducedMotion
                ) {
                  return;
                }
                const target = e.currentTarget;
                const maxScroll = Math.max(1, target.scrollWidth - target.clientWidth);
                const ratio = target.scrollLeft / maxScroll;
                setScrollProgress(ratio);
                const approx = Math.round(ratio * Math.max(0, filtered.length - 1));
                if (approx >= 0 && approx < filtered.length) {
                  setActiveIdx(approx);
                }
              }}
              className="no-scrollbar w-full overflow-x-auto py-1 lg:overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent_0%,black_2%,black_98%,transparent_100%)]"
            >
              <div
                ref={trackRef}
                className="flex w-max snap-x snap-mandatory gap-4 lg:gap-5 lg:snap-none lg:will-change-transform"
              >
                {filtered.map((cs, idx) => {
                  const isFocal = idx === activeIdx;
                  const modules = (cs.modulesDeployed ?? [])
                    .slice(0, 2)
                    .map((m) => m.replace(/^\d+\.\s*/, ""));
                  const extraModules = Math.max(0, (cs.modulesDeployed?.length ?? 0) - 2);

                  return (
                    <div
                      key={cs.slug}
                      className={`w-[305px] shrink-0 snap-start transition-all duration-400 sm:w-[360px] lg:w-[390px] xl:w-[410px] ${
                        isFocal
                          ? "scale-100 opacity-100"
                          : "scale-[0.985] opacity-80 hover:opacity-100"
                      }`}
                    >
                      <SpotlightCard
                        tilt
                        cursorLabel="VIEW"
                        accentColor="rgba(56, 189, 248, 0.16)"
                        className={`group h-full transition-all duration-300 hover:border-sky-300/45 ${
                          isFocal
                            ? "border-sky-300/35 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9),0_0_32px_-18px_rgba(56,189,248,0.28)]"
                            : "border-white/[0.08]"
                        }`}
                      >
                        <Link
                          href={`/case-study/${cs.slug}`}
                          className="flex h-full flex-col justify-between"
                        >
                          <div>
                            {/* Media Frame */}
                            <div className="relative h-[156px] w-full overflow-hidden border-b border-white/[0.08] lg:h-[clamp(132px,17.5vh,184px)]">
                              <ImageReveal
                                src={cs.thumbnailImage}
                                alt={cs.title}
                                fill
                                sizes="(max-width: 768px) 305px, 410px"
                                containerClassName="h-full w-full"
                                className="object-cover opacity-85 transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                              />
                              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A12] via-[#060A12]/25 to-transparent" />

                              <div className="absolute inset-x-3.5 top-3 flex items-center justify-between">
                                <span className="rounded-md border border-white/15 bg-[#04070D]/75 px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                                  {cs.category}
                                </span>
                                <span className="rounded-md border border-white/10 bg-[#04070D]/65 px-2 py-0.5 font-mono text-[9.5px] tracking-[0.14em] text-white/70 tabular-nums backdrop-blur-md">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                              </div>

                              <div className="absolute inset-x-4 bottom-2.5 flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#9BB2CD]">
                                <span className="truncate">{cs.industry}</span>
                                <span className="shrink-0 pl-2 text-white/60">{cs.region}</span>
                              </div>
                            </div>

                            {/* Editorial Body */}
                            <div className="p-4 sm:p-5">
                              <h3 className="line-clamp-1 text-[17px] font-medium leading-snug tracking-[-0.015em] text-white transition-colors group-hover:text-sky-200">
                                {cs.client}
                              </h3>
                              <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-[1.5] text-[#A8BDD6] sm:text-[13px]">
                                {cs.overview}
                              </p>

                              {cs.outcomes[0] && (
                                <div className="mt-3 rounded-xl border border-teal-300/15 bg-teal-400/[0.04] px-3 py-2.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                                  <div className="flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.7)]" />
                                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-teal-300/90">
                                      Verified Outcome
                                    </p>
                                  </div>
                                  <p className="mt-1 line-clamp-2 text-[12px] leading-[1.45] text-[#E6F2FC]">
                                    {cs.outcomes[0]}
                                  </p>
                                </div>
                              )}

                              {modules.length > 0 && (
                                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                                  {modules.map((mod) => (
                                    <span
                                      key={mod}
                                      className="max-w-[155px] truncate rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[9.5px] text-[#9BB2CD]"
                                    >
                                      {mod}
                                    </span>
                                  ))}
                                  {extraModules > 0 && (
                                    <span className="font-mono text-[9.5px] text-[#6E86A3]">
                                      +{extraModules}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Footer Action */}
                          <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#96AECB] transition-colors group-hover:text-sky-300 sm:px-5">
                            <span>Read Case Study</span>
                            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </div>
                        </Link>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Progress & Chapter Dots Rail */}
          {filtered.length > 1 && (
            <div className="mt-4 flex shrink-0 items-center justify-between gap-4 lg:mt-0">
              <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E86A3] lg:flex">
                <span>Scroll to explore</span>
                <div className="h-1 w-24 overflow-hidden rounded-full bg-white/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-sky-400 to-teal-300 transition-[width] duration-150"
                    style={{ width: `${Math.max(8, Math.round(scrollProgress * 100))}%` }}
                  />
                </div>
              </div>

              <div className="mx-auto flex items-center justify-center gap-1.5 lg:mx-0">
                {filtered.map((cs, i) => {
                  const active = i === activeIdx;
                  return (
                    <button
                      key={cs.slug}
                      type="button"
                      aria-label={`Focus case study ${cs.client}`}
                      onClick={() => scrollToCase(i)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        active
                          ? "w-7 bg-gradient-to-r from-sky-300 to-teal-300 shadow-[0_0_12px_rgba(56,189,248,0.45)]"
                          : "w-1.5 bg-white/20 hover:bg-white/45"
                      }`}
                    />
                  );
                })}
              </div>

              <div className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E86A3] tabular-nums lg:block">
                {filtered.length} Featured
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
