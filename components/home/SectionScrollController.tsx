"use client";

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenisRef } from "@/components/layout/SmoothScrollProvider";
import { useReducedMotionPref } from "@/lib/motion";

const STICKY_NAV_OFFSET = 76;

/**
 * Slideshow & List-Step Scroll Coordinator:
 * - Refreshes ScrollTrigger geometry cleanly across font loads and viewport resizes.
 * - On desktop fine-pointer devices, softly settles onto the nearest slide boundary
 *   or sticky-list step ONLY after the user stops scrolling (idle > 280ms), never
 *   blocking or hijacking active wheel/trackpad momentum.
 * - Supports PageDown / PageUp keyboard slide navigation.
 */
export function SectionScrollController() {
  const reducedMotion = useReducedMotionPref();
  const lenisRef = useLenisRef();
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelCooldownRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const userActiveRef = useRef(false);
  const isSettlingRef = useRef(false);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;

    ScrollTrigger.config({ ignoreMobileResize: true });

    const refresh = () => {
      ScrollTrigger.refresh();
    };

    const rafId = requestAnimationFrame(refresh);
    const timer = setTimeout(refresh, 350);

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => {});
    }

    window.addEventListener("load", refresh);
    window.addEventListener("resize", refresh, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timer);
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", refresh);
    };
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;

    const isDesktopFine = () =>
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;

    const collectSnapStops = (): number[] => {
      const stops: number[] = [0];
      const sections = document.querySelectorAll<HTMLElement>("[data-chapter]");

      sections.forEach((sec) => {
        const idx = Number(sec.dataset.chapter);
        const secTop = window.scrollY + sec.getBoundingClientRect().top;
        if (idx > 0) {
          stops.push(Math.max(0, Math.round(secTop - STICKY_NAV_OFFSET)));
        }

        const runway = sec.querySelector<HTMLElement>("[data-sticky-runway]");
        const sticky = sec.querySelector<HTMLElement>("[data-sticky-stage]");
        const stepCount = Number(runway?.dataset.stepCount || 0);

        if (runway && sticky && stepCount > 1) {
          const runwayTop = window.scrollY + runway.getBoundingClientRect().top;
          const startY = Math.max(0, runwayTop - STICKY_NAV_OFFSET);
          const travel = Math.max(1, runway.offsetHeight - sticky.offsetHeight);

          for (let s = 0; s < stepCount; s++) {
            // Center of each step's progress slice so ScrollTrigger lands squarely on it
            const frac =
              stepCount <= 1 ? 0 : (s + 0.35) / stepCount;
            const y = Math.round(startY + Math.min(0.98, frac) * travel);
            stops.push(y);
          }
          // Release point at end of sticky runway
          stops.push(Math.round(startY + travel));
        }
      });

      const footer = document.getElementById("site-footer");
      if (footer) {
        const footerTop = window.scrollY + footer.getBoundingClientRect().top;
        stops.push(Math.max(0, Math.round(footerTop - STICKY_NAV_OFFSET)));
      }

      // Deduplicate stops within 48px
      const sorted = Array.from(new Set(stops)).sort((a, b) => a - b);
      const deduped: number[] = [];
      for (const y of sorted) {
        if (deduped.length === 0 || y - deduped[deduped.length - 1] > 48) {
          deduped.push(y);
        }
      }
      return deduped;
    };

    const scrollToTarget = (targetY: number, duration = 0.62) => {
      isSettlingRef.current = true;
      const lenis = lenisRef?.current;
      if (lenis) {
        lenis.scrollTo(targetY, {
          duration,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          onComplete: () => {
            isSettlingRef.current = false;
          },
        });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
        setTimeout(() => {
          isSettlingRef.current = false;
        }, 450);
      }
    };

    const cancelSettle = () => {
      if (settleTimerRef.current) {
        clearTimeout(settleTimerRef.current);
        settleTimerRef.current = null;
      }
      isSettlingRef.current = false;
    };

    const scheduleSettle = () => {
      if (!isDesktopFine() || isSettlingRef.current) return;
      cancelSettle();
      settleTimerRef.current = setTimeout(() => {
        if (!isDesktopFine() || userActiveRef.current) return;
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const currentY = window.scrollY;
        if (currentY <= 4 || currentY >= maxScroll - 8) return;

        const stops = collectSnapStops();
        let nearest = stops[0] ?? 0;
        let minDist = Infinity;
        for (const s of stops) {
          const d = Math.abs(s - currentY);
          if (d < minDist) {
            minDist = d;
            nearest = s;
          }
        }

        // Only softly align when within reasonable proximity (avoids surprising jumps)
        if (minDist > 10 && minDist < window.innerHeight * 0.42) {
          scrollToTarget(nearest, 0.58);
        }
      }, 280);
    };

    const onWheel = () => {
      userActiveRef.current = true;
      cancelSettle();
      if (wheelCooldownRef.current) clearTimeout(wheelCooldownRef.current);
      wheelCooldownRef.current = setTimeout(() => {
        userActiveRef.current = false;
        scheduleSettle();
      }, 140);
    };

    const onPointerDown = () => {
      userActiveRef.current = true;
      cancelSettle();
    };

    const onPointerUp = () => {
      userActiveRef.current = false;
    };

    const onScroll = () => {
      if (!userActiveRef.current && !isSettlingRef.current) {
        scheduleSettle();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (!isDesktopFine()) return;

      if (e.key === "PageDown" || e.key === "PageUp") {
        e.preventDefault();
        cancelSettle();
        const stops = collectSnapStops();
        const currentY = window.scrollY;
        if (e.key === "PageDown") {
          const next = stops.find((s) => s > currentY + 32);
          if (next !== undefined) scrollToTarget(next, 0.72);
        } else {
          const prev = [...stops].reverse().find((s) => s < currentY - 32);
          if (prev !== undefined) scrollToTarget(prev, 0.72);
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelSettle();
      if (wheelCooldownRef.current) clearTimeout(wheelCooldownRef.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lenisRef, reducedMotion]);

  return null;
}
