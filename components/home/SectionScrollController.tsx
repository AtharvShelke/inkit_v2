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
  const stepLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelAccumResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelAccumRef = useRef(0);
  const userActiveRef = useRef(false);
  const isSettlingRef = useRef(false);
  const isSteppingRef = useRef(false);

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

    const hasScrollableAncestor = (target: EventTarget | null, deltaY: number): boolean => {
      let el = target as HTMLElement | null;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight + 2
        ) {
          if (deltaY > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 2) {
            return true;
          }
          if (deltaY < 0 && el.scrollTop > 2) {
            return true;
          }
        }
        el = el.parentElement;
      }
      return false;
    };

    interface RunwayInfo {
      startY: number;
      endY: number;
      stepYs: number[];
    }

    const collectRunways = (): RunwayInfo[] => {
      const result: RunwayInfo[] = [];
      const runways = document.querySelectorAll<HTMLElement>("[data-sticky-runway]");

      runways.forEach((runway) => {
        const sticky = runway.querySelector<HTMLElement>("[data-sticky-stage]");
        const stepCount = Number(runway.dataset.stepCount || 0);
        if (!sticky || stepCount <= 1) return;

        const runwayTop = window.scrollY + runway.getBoundingClientRect().top;
        const startY = Math.max(0, runwayTop - STICKY_NAV_OFFSET);
        const travel = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
        const isContinuous = runway.dataset.stepMode === "continuous";

        const stepYs: number[] = [];
        for (let s = 0; s < stepCount; s++) {
          const frac = isContinuous
            ? s / Math.max(1, stepCount - 1)
            : (s + 0.45) / stepCount;
          stepYs.push(Math.round(startY + Math.min(0.99, frac) * travel));
        }

        result.push({
          startY,
          endY: Math.round(startY + travel),
          stepYs,
        });
      });

      return result;
    };

    const collectSnapStops = (): number[] => {
      const stops: number[] = [0];
      const sections = document.querySelectorAll<HTMLElement>("[data-chapter]");

      sections.forEach((sec) => {
        const idx = Number(sec.dataset.chapter);
        const secTop = window.scrollY + sec.getBoundingClientRect().top;
        if (idx > 0) {
          stops.push(Math.max(0, Math.round(secTop - STICKY_NAV_OFFSET)));
        }
      });

      collectRunways().forEach((runway) => {
        stops.push(...runway.stepYs);
        stops.push(runway.endY);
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

    const scrollToTarget = (
      targetY: number,
      duration = 0.62,
      onDone?: () => void
    ) => {
      isSettlingRef.current = true;
      const finish = () => {
        isSettlingRef.current = false;
        onDone?.();
      };
      const lenis = lenisRef?.current;
      if (lenis) {
        lenis.scrollTo(targetY, {
          duration,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          onComplete: finish,
        });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
        setTimeout(finish, 450);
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

    const releaseStepLock = () => {
      if (stepLockTimerRef.current) {
        clearTimeout(stepLockTimerRef.current);
        stepLockTimerRef.current = null;
      }
      isSteppingRef.current = false;
    };

    const onWheel = (e: WheelEvent) => {
      if (
        !isDesktopFine() ||
        e.ctrlKey ||
        e.metaKey ||
        Math.abs(e.deltaY) < 1 ||
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ||
        hasScrollableAncestor(e.target, e.deltaY)
      ) {
        userActiveRef.current = true;
        cancelSettle();
        if (wheelCooldownRef.current) clearTimeout(wheelCooldownRef.current);
        wheelCooldownRef.current = setTimeout(() => {
          userActiveRef.current = false;
          scheduleSettle();
        }, 140);
        return;
      }

      const currentY = window.scrollY;
      const activeRunway = collectRunways().find(
        (r) => currentY >= r.startY - 24 && currentY <= r.endY + 24
      );

      if (activeRunway) {
        if (isSteppingRef.current) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        const dir = e.deltaY > 0 ? 1 : -1;
        const targetStepY =
          dir > 0
            ? activeRunway.stepYs.find((y) => y > currentY + 28)
            : [...activeRunway.stepYs].reverse().find((y) => y < currentY - 28);

        if (targetStepY !== undefined) {
          e.preventDefault();
          e.stopPropagation();
          cancelSettle();

          wheelAccumRef.current += e.deltaY;
          if (wheelAccumResetRef.current) clearTimeout(wheelAccumResetRef.current);
          wheelAccumResetRef.current = setTimeout(() => {
            wheelAccumRef.current = 0;
          }, 160);

          if (Math.abs(wheelAccumRef.current) >= 20) {
            wheelAccumRef.current = 0;
            isSteppingRef.current = true;
            if (stepLockTimerRef.current) clearTimeout(stepLockTimerRef.current);
            stepLockTimerRef.current = setTimeout(releaseStepLock, 480);
            scrollToTarget(targetStepY, 0.48, releaseStepLock);
          }
          return;
        }
      }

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

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelSettle();
      releaseStepLock();
      if (wheelCooldownRef.current) clearTimeout(wheelCooldownRef.current);
      if (wheelAccumResetRef.current) clearTimeout(wheelAccumResetRef.current);
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lenisRef, reducedMotion]);

  return null;
}
