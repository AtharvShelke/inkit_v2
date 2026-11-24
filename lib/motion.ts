"use client";

import { useSyncExternalStore } from "react";

export const MOTION_TOKENS = {
  durations: {
    fast: 0.28,
    base: 0.55,
    slow: 0.9,
    cinematic: 1.25,
  },
  ease: {
    outExpo: [0.16, 1, 0.3, 1] as const,
    inOutCubic: [0.65, 0, 0.35, 1] as const,
    smooth: [0.22, 1, 0.36, 1] as const,
    appleSpring: { type: "spring" as const, stiffness: 380, damping: 32, mass: 0.85 },
  },
  gsapEase: {
    outExpo: "power3.out",
    inOut: "power2.inOut",
  },
};

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function useReducedMotionPref(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

let cachedWebGLSupport: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    const isLowPowerMobile =
      typeof navigator !== "undefined" &&
      navigator.hardwareConcurrency !== undefined &&
      navigator.hardwareConcurrency <= 2 &&
      window.innerWidth < 640;
    cachedWebGLSupport = Boolean(gl) && !isLowPowerMobile;
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function useHasWebGL(): boolean {
  return useSyncExternalStore(subscribeNoop, getWebGLSnapshot, () => false);
}
