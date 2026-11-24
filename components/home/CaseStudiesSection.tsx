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

      ScrollTrigger.create({
        trigger: runway,
        start: "top 76px",
        end: () => `bottom ${Math.round(76 + sticky.offsetHeight)}`,
        scrub: 0.35,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const shift = getMaxShift();
          gsap.set(track, { x: -self.progress * shift });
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
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  return (
    <section data-chapter="5" className="relative overflow-x-clip py-16 lg:py-0">
      <ParallaxWatermark
        text="OUTCOMES"
        speed={-0.14}
        className="pointer-events-none absolute -right-10 top-12 text-[clamp(4.5rem,11vw,10rem)] opacity-75"
      />

      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={filtered.length}
        className={`relative ${filtered.length > 3 ? "lg:min-h-[260vh]" : "lg:min-h-[160vh]"}`}
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-84px)] lg:flex-col lg:justify-center lg:px-12 lg:py-5"
        >
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3">
                <MonoLabel>CASE STUDIES & VERIFIED OUTCOMES</MonoLabel>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-sky-300 tabular-nums">
                  ({String(activeIdx + 1).padStart(2, "0")} / {String(filtered.length).padStart(2, "0")})
                </span>
              </div>
              <KineticText
                as="h2"
                mode="scrub"
                highlightWords={["Measured", "Outcomes."]}
                text="Stories of Transformation, Measured in Outcomes."
                className="mt-3 text-[clamp(1.85rem,3.4vw,3rem)] font-light leading-[1.06] tracking-[-0.028em] text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="hidden items-center gap-2 lg:flex">
                <button
                  type="button"
                  onClick={() => scrollToCase(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-sky-300/60 hover:bg-white/[0.08] disabled:opacity-30"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToCase(activeIdx + 1)}
                  disabled={activeIdx >= filtered.length - 1}
                  aria-label="Next case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-sky-300/60 hover:bg-white/[0.08] disabled:opacity-30"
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

          {/* Category Filter with Framer Motion layoutId */}
          <div className="mt-5 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative rounded-full border px-4 py-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] transition ${
                    active
                      ? "border-sky-300/55 text-white"
                      : "border-white/12 bg-[#060C18]/45 text-[#9BB2CD] hover:border-white/30 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="cs-cat-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                      className="titanium-surface absolute inset-0 -z-10 rounded-full border-sky-300/55"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Horizontal Sticky Spotlight Gallery */}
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
              const approx = Math.round(target.scrollLeft / 380);
              if (approx >= 0 && approx < filtered.length) {
                setActiveIdx(approx);
              }
            }}
            className="no-scrollbar mt-6 overflow-x-auto pb-2 lg:overflow-hidden"
          >
            <div
              ref={trackRef}
              className="flex w-max snap-x snap-mandatory gap-5 lg:snap-none lg:will-change-transform"
            >
              {filtered.map((cs, idx) => {
                const isFocal = idx === activeIdx;
                return (
                  <div
                    key={cs.slug}
                    className={`w-[320px] shrink-0 snap-start transition-all duration-400 sm:w-[375px] lg:w-[400px] ${
                      isFocal ? "scale-100 opacity-100" : "scale-[0.98] opacity-85 hover:opacity-100"
                    }`}
                  >
                    <SpotlightCard
                      tilt
                      cursorLabel="VIEW"
                      accentColor="rgba(229, 184, 122, 0.16)"
                      className={`group h-full transition-all duration-300 hover:border-sky-300/45 ${
                        isFocal ? "border-sky-300/40" : ""
                      }`}
                    >
                      <Link
                        href={`/case-study/${cs.slug}`}
                        className="flex h-full flex-col justify-between"
                      >
                        <div>
                          <div className="relative h-44 w-full overflow-hidden border-b border-white/10">
                            <ImageReveal
                              src={cs.thumbnailImage}
                              alt={cs.title}
                              fill
                              sizes="(max-width: 768px) 320px, 400px"
                              containerClassName="h-full w-full"
                              className="object-cover opacity-85 transition duration-500 group-hover:scale-105 group-hover:opacity-100"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A12]/90 via-[#060A12]/20 to-transparent" />
                            <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#04070D]/80 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-sky-200 backdrop-blur-md">
                              {cs.category}
                            </span>
                          </div>

                          <div className="p-5">
                            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-[#8AA3C0]">
                              <span>{cs.industry}</span>
                              <span className="truncate pl-2">{cs.region}</span>
                            </div>
                            <h3 className="mt-2.5 text-lg font-normal leading-snug text-white transition-colors group-hover:text-sky-200">
                              {cs.client}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#B2C6DC] sm:text-sm">
                              {cs.overview}
                            </p>

                            {cs.outcomes[0] && (
                              <div className="mt-4 border-t border-white/10 pt-3">
                                <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-teal-300/90">
                                  Key Outcome
                                </p>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#E4EFFA]">
                                  {cs.outcomes[0]}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/[0.08] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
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

          {/* Slide dot indicators */}
          {filtered.length > 1 && (
            <div className="mt-4 flex items-center justify-center gap-2">
              {filtered.map((cs, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={cs.slug}
                    type="button"
                    aria-label={`Focus case study ${cs.client}`}
                    onClick={() => scrollToCase(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      active ? "w-6 bg-sky-300" : "w-1.5 bg-white/20 hover:bg-white/45"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
