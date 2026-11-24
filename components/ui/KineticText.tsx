"use client";

import { useEffect, useMemo, useRef, type ElementType } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

export type KineticMode = "line" | "word" | "char" | "scrub" | "mono";

interface KineticTextProps {
  text: string;
  as?: ElementType;
  mode?: KineticMode;
  className?: string;
  gradientFromWord?: number;
  highlightWords?: string[];
  delay?: number;
  immediate?: boolean;
}

export function KineticText({
  text,
  as: Component = "div",
  mode = "word",
  className = "",
  gradientFromWord,
  highlightWords = [],
  delay = 0,
  immediate = false,
}: KineticTextProps) {
  const containerRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotionPref();

  const tokens = useMemo(() => {
    if (mode === "char" || mode === "mono") {
      return text.split("");
    }
    return text.split(" ");
  }, [mode, text]);

  const highlightSet = useMemo(
    () => new Set(highlightWords.map((w) => w.toLowerCase())),
    [highlightWords]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const spans = el.querySelectorAll<HTMLElement>("[data-kt-token]");
    if (!spans.length) return;

    const ctx = gsap.context(() => {
      if (mode === "scrub") {
        gsap.fromTo(
          spans,
          { opacity: 0.42, y: 5 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.055,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              end: "top 52%",
              scrub: 0.45,
            },
          }
        );
      } else if (mode === "mono") {
        gsap.fromTo(
          spans,
          { opacity: 0, y: 4 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.016,
            delay,
            ease: "power2.out",
            scrollTrigger: immediate
              ? undefined
              : {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
          }
        );
      } else {
        gsap.fromTo(
          spans,
          { yPercent: 108, opacity: 0, filter: "blur(6px)" },
          {
            yPercent: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.92,
            stagger: mode === "char" ? 0.014 : 0.042,
            delay,
            ease: "power3.out",
            scrollTrigger: immediate
              ? undefined
              : {
                  trigger: el,
                  start: "top 88%",
                  once: true,
                },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, immediate, mode, reducedMotion]);

  if (reducedMotion) {
    return (
      <Component className={className} aria-label={text}>
        {text}
      </Component>
    );
  }

  return (
    <Component ref={containerRef} className={className} aria-label={text}>
      <span aria-hidden="true" className="inline">
        {tokens.map((token, idx) => {
          const clean = token.replace(/[.,!?:;()]/g, "").toLowerCase();
          const isHighlighted = highlightSet.has(clean);
          const isGradientWord =
            typeof gradientFromWord === "number" && idx >= gradientFromWord;

          if (mode === "char" || mode === "mono") {
            return (
              <span
                key={idx}
                data-kt-token
                className="inline-block will-change-transform"
              >
                {token === " " ? "\u00A0" : token}
              </span>
            );
          }

          return (
            <span
              key={idx}
              className="mr-[0.25em] -mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom leading-[1.08]"
            >
              <span
                data-kt-token
                className={`inline-block will-change-transform ${
                  isHighlighted
                    ? "bg-gradient-to-b from-sky-200 to-sky-400 bg-clip-text text-transparent"
                    : isGradientWord
                      ? "bg-gradient-to-r from-[#EFF5FC] via-[#A9C2DF] to-[#7493B8] bg-clip-text text-transparent"
                      : ""
                }`}
              >
                {token}
              </span>
            </span>
          );
        })}
      </span>
    </Component>
  );
}

export function RollingText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <span className={`group/roll relative inline-flex overflow-hidden ${className}`}>
      <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:-translate-y-full">
        {text}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 inline-block translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/roll:translate-y-0"
      >
        {text}
      </span>
    </span>
  );
}

export function ParallaxWatermark({
  text,
  speed = -0.18,
  className = "",
}: {
  text: string;
  speed?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;
    const ctx = gsap.context(() => {
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement || el,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);
    return () => ctx.revert();
  }, [reducedMotion, speed]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none font-light uppercase tracking-[-0.045em] text-transparent [-webkit-text-stroke:1px_rgba(168,208,240,0.06)] ${className}`}
    >
      {text}
    </div>
  );
}
