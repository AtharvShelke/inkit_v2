"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { getTestimonials } from "@/lib/cms";
import { MonoLabel } from "@/components/ui/MonoLabel";
import { KineticText } from "@/components/ui/KineticText";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export function ClientVoicesSection() {
  const testimonials = getTestimonials();
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useLenisRef();
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const reducedMotion = useReducedMotionPref();

  // Apple-style native CSS sticky runway + GPU horizontal glide on desktop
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
            testimonials.length - 1,
            Math.round(self.progress * (testimonials.length - 1))
          );
          setActiveIdx(approx);
        },
      });

      return () => {
        gsap.set(track, { clearProps: "transform" });
      };
    });

    return () => mm.revert();
  }, [reducedMotion, testimonials.length]);

  const scrollToIndex = (idx: number) => {
    const clamped = Math.max(0, Math.min(testimonials.length - 1, idx));
    setActiveIdx(clamped);

    const isDesktop =
      typeof window !== "undefined" &&
      window.matchMedia("(min-width: 1024px)").matches &&
      !reducedMotion;

    if (isDesktop && runwayRef.current && stickyRef.current) {
      const runwayTop = window.scrollY + runwayRef.current.getBoundingClientRect().top;
      const startY = Math.max(0, runwayTop - 76);
      const travel = Math.max(
        1,
        runwayRef.current.offsetHeight - stickyRef.current.offsetHeight
      );
      const targetY = Math.max(
        0,
        startY + (clamped / Math.max(1, testimonials.length - 1)) * travel
      );
      if (lenisRef?.current) {
        lenisRef.current.scrollTo(targetY, { duration: 0.75 });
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

  const activeItem = testimonials[activeIdx] ?? testimonials[0];

  return (
    <section data-chapter="6" className="relative overflow-x-clip py-14 lg:py-0">
      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={testimonials.length}
        data-step-mode="continuous"
        className="relative lg:min-h-[320vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:h-[calc(100svh-76px)] lg:max-h-[860px] lg:flex-col lg:justify-between lg:px-12 lg:py-5 xl:py-6"
        >
          {/* Top Editorial Header & Active Telemetry */}
          <div className="shrink-0">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <div className="flex items-center gap-2.5">
                  <MonoLabel>CLIENT VOICES · 01–{String(testimonials.length).padStart(2, "0")}</MonoLabel>
                  <span className="inline-flex items-center rounded-md border border-white/[0.1] bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-sky-300 tabular-nums">
                    {String(activeIdx + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
                  </span>
                </div>
                <KineticText
                  as="h2"
                  mode="scrub"
                  highlightWords={["Spoken", "Directly."]}
                  text="Embedded Partnerships, Spoken Directly."
                  className="mt-2 text-[clamp(1.6rem,2.75vw,2.5rem)] font-light leading-[1.08] tracking-[-0.03em] text-white"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <div className="inline-flex items-center rounded-full border border-white/[0.12] bg-[#060B15]/80 p-0.5 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => scrollToIndex(activeIdx - 1)}
                    disabled={activeIdx === 0}
                    aria-label="Previous client testimonial"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <span className="h-3.5 w-px bg-white/[0.1]" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => scrollToIndex(activeIdx + 1)}
                    disabled={activeIdx >= testimonials.length - 1}
                    aria-label="Next client testimonial"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full text-white/85 transition hover:bg-white/[0.08] hover:text-white disabled:pointer-events-none disabled:opacity-30"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {activeItem && (
              <div className="mt-3 hidden items-center justify-between border-t border-white/[0.07] pt-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#7D96B5] lg:flex">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-300/85 shadow-[0_0_8px_rgba(56,189,248,0.65)]" />
                  <span className="text-[#CFE0F5]">{activeItem.client}</span>
                  <span className="text-white/25">·</span>
                  <span>{activeItem.solutionArea}</span>
                </div>
                <span className="text-[#6E86A3]">{activeItem.role}</span>
              </div>
            )}
          </div>

          {/* Apple Coverflow Depth Track (native scroll on mobile, GPU sticky glide on desktop) */}
          <div className="mt-5 lg:mt-0 lg:flex lg:min-h-0 lg:flex-1 lg:items-center">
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
                const approx = Math.round(ratio * Math.max(0, testimonials.length - 1));
                if (approx >= 0 && approx < testimonials.length) {
                  setActiveIdx(approx);
                }
              }}
              className="no-scrollbar w-full overflow-x-auto py-1 lg:overflow-hidden lg:[mask-image:linear-gradient(to_right,transparent_0%,black_2%,black_98%,transparent_100%)]"
            >
              <div
                ref={trackRef}
                className="flex w-max snap-x snap-mandatory gap-4 lg:gap-5 lg:snap-none lg:will-change-transform"
              >
                {testimonials.map((t, i) => {
                  const isActive = i === activeIdx;
                  return (
                    <div
                      key={t.client}
                      onClick={() => scrollToIndex(i)}
                      className={`w-[310px] shrink-0 snap-start cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[400px] lg:w-[430px] xl:w-[450px] ${
                        isActive
                          ? "scale-100 opacity-100"
                          : "scale-[0.96] opacity-65 hover:opacity-90"
                      }`}
                    >
                      <SpotlightCard
                        accentColor="rgba(56, 189, 248, 0.14)"
                        className={`flex h-full flex-col justify-between p-5 sm:p-6 ${
                          isActive
                            ? "border-sky-300/40 shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9),0_0_32px_-18px_rgba(56,189,248,0.28)]"
                            : "border-white/[0.08]"
                        }`}
                      >
                        <div className="flex h-full flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                              <div className="logo-plaque flex h-9 items-center rounded-lg px-3 py-1">
                                <Image
                                  src={t.logo}
                                  alt={t.client}
                                  width={104}
                                  height={28}
                                  className="max-h-5 w-auto object-contain"
                                />
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="rounded-md border border-sky-300/20 bg-sky-400/[0.06] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.15em] text-sky-200">
                                  {t.solutionArea}
                                </span>
                                <span className="font-mono text-[10px] text-white/40 tabular-nums">
                                  {String(i + 1).padStart(2, "0")}
                                </span>
                              </div>
                            </div>

                            <div className="mt-4 flex items-start gap-2.5">
                              <Quote className="mt-0.5 h-4 w-4 shrink-0 text-sky-400/75" />
                              <h3 className="text-[18px] font-normal leading-snug tracking-[-0.015em] text-white sm:text-[19px]">
                                “{t.headline}”
                              </h3>
                            </div>

                            <p className="mt-3 line-clamp-5 text-[13px] leading-[1.62] text-[#B8CCE2] sm:text-[13.5px]">
                              {t.quote}
                            </p>
                          </div>

                          <div className="mt-5 flex items-end justify-between gap-3 border-t border-white/[0.08] pt-3.5">
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-medium text-white">
                                {t.client}
                              </p>
                              <p className="truncate text-[11.5px] text-[#849FBE]">{t.role}</p>
                            </div>
                            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-teal-300/85">
                              <span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.65)]" />
                              Verified
                            </span>
                          </div>
                        </div>
                      </SpotlightCard>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Progress & Chapter Rail */}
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
              {testimonials.map((t, i) => {
                const active = i === activeIdx;
                return (
                  <button
                    key={t.client}
                    type="button"
                    aria-label={`View testimonial from ${t.client}`}
                    onClick={() => scrollToIndex(i)}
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
              {String(testimonials.length).padStart(2, "0")} Partner Voices
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
