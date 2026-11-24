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

  return (
    <section data-chapter="6" className="relative overflow-x-clip py-16 lg:py-0">
      <div
        ref={runwayRef}
        data-sticky-runway
        data-step-count={testimonials.length}
        className="relative lg:min-h-[340vh]"
      >
        <div
          ref={stickyRef}
          data-sticky-stage
          className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:sticky lg:top-[76px] lg:flex lg:min-h-[calc(100svh-84px)] lg:flex-col lg:justify-center lg:px-12 lg:py-5"
        >
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <MonoLabel>CLIENT VOICES · 01–09</MonoLabel>
              <KineticText
                as="h2"
                mode="scrub"
                highlightWords={["Spoken", "Directly."]}
                text="Embedded Partnerships, Spoken Directly."
                className="mt-4 text-[clamp(2rem,4vw,3.4rem)] font-light leading-[1.07] tracking-[-0.028em] text-white"
              />
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs tracking-[0.18em] text-[#9EB5CF] tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIdx - 1)}
                aria-label="Previous client testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-sky-300/60 hover:bg-white/[0.08]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIdx + 1)}
                aria-label="Next client testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-white transition hover:border-sky-300/60 hover:bg-white/[0.08]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Apple Coverflow Depth Track (native scroll on mobile, GPU sticky glide on desktop) */}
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
              const approx = Math.round(target.scrollLeft / 460);
              if (approx >= 0 && approx < testimonials.length) {
                setActiveIdx(approx);
              }
            }}
            className="no-scrollbar mt-10 overflow-x-auto pb-4 lg:overflow-hidden"
          >
            <div
              ref={trackRef}
              className="flex w-max snap-x snap-mandatory gap-6 lg:snap-none lg:will-change-transform"
            >
              {testimonials.map((t, i) => {
                const isActive = i === activeIdx;
                return (
                  <div
                    key={t.client}
                    onClick={() => scrollToIndex(i)}
                    className={`min-w-[320px] max-w-[470px] shrink-0 snap-start cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:min-w-[435px] ${
                      isActive
                        ? "scale-100 opacity-100"
                        : "scale-[0.95] opacity-60 hover:opacity-85"
                    }`}
                  >
                    <SpotlightCard
                      className={`flex h-full flex-col justify-between p-7 ${
                        isActive ? "border-sky-300/45" : ""
                      }`}
                    >
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                            <div className="logo-plaque flex h-10 items-center rounded-xl px-3.5 py-1.5">
                              <Image
                                src={t.logo}
                                alt={t.client}
                                width={110}
                                height={32}
                                className="max-h-6 w-auto object-contain"
                              />
                            </div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-sky-300">
                              {t.solutionArea}
                            </span>
                          </div>

                          <div className="mt-6 flex items-start gap-3">
                            <Quote className="mt-1 h-5 w-5 shrink-0 text-sky-400/75" />
                            <h3 className="text-xl font-light text-white">
                              “{t.headline}”
                            </h3>
                          </div>

                          <p className="mt-4 text-sm leading-[1.7] text-[#C6D7EA]">
                            {t.quote}
                          </p>
                        </div>

                        <div className="mt-8 border-t border-white/10 pt-4">
                          <p className="text-sm font-medium text-white">{t.client}</p>
                          <p className="text-xs text-[#8DA7C4]">{t.role}</p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Apple-style minimalist dot indicators */}
          <div className="mt-5 flex items-center justify-center gap-2">
            {testimonials.map((t, i) => {
              const active = i === activeIdx;
              return (
                <button
                  key={t.client}
                  type="button"
                  aria-label={`View testimonial from ${t.client}`}
                  onClick={() => scrollToIndex(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    active ? "w-6 bg-sky-300" : "w-1.5 bg-white/20 hover:bg-white/45"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
