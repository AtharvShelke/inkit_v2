"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import type { EcosystemCategory } from "@/lib/cms";
import { useReducedMotionPref } from "@/lib/motion";

export interface ChapterMeta {
  index: number;
  code: string;
  label: string;
  summary: string;
}

export const HOMEPAGE_CHAPTERS: ChapterMeta[] = [
  { index: 0, code: "01 / 10", label: "HERO", summary: "Overview & live INK.OS demo" },
  { index: 1, code: "02 / 10", label: "CREDENTIALS", summary: "SAP Gold, Oracle & ISO 27001" },
  { index: 2, code: "03 / 10", label: "ECOSYSTEM", summary: "5 core SAP & enterprise pillars" },
  { index: 3, code: "04 / 10", label: "CAPABILITIES", summary: "End-to-end delivery services" },
  { index: 4, code: "05 / 10", label: "ACCELERATORS", summary: "Packaged industry solutions" },
  { index: 5, code: "06 / 10", label: "CASE STUDIES", summary: "Verified client transformations" },
  { index: 6, code: "07 / 10", label: "CLIENT VOICES", summary: "Executive & partner testimonials" },
  { index: 7, code: "08 / 10", label: "PROCESS", summary: "Architecture & delivery methodology" },
  { index: 8, code: "09 / 10", label: "INSIGHTS", summary: "Research, news & perspectives" },
  { index: 9, code: "10 / 10", label: "CONVERSATION", summary: "Start an enquiry with our team" },
];

export type GpuTier = "high" | "medium" | "fallback";

function subscribeNoop() {
  return () => {};
}

let cachedTier: GpuTier | null = null;

function computeGpuTier(): GpuTier {
  if (cachedTier) return cachedTier;
  if (typeof window === "undefined") return "fallback";
  try {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches) {
      cachedTier = "fallback";
      return cachedTier;
    }
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    if (!gl) {
      cachedTier = "fallback";
      return cachedTier;
    }
    const cores = navigator.hardwareConcurrency ?? 4;
    const isSmall = window.innerWidth < 768;
    cachedTier = cores <= 2 || isSmall ? "medium" : "high";
    return cachedTier;
  } catch {
    cachedTier = "fallback";
    return cachedTier;
  }
}

export function useGpuTier(): GpuTier {
  const reduced = useReducedMotionPref();
  const detected = useSyncExternalStore<GpuTier>(
    subscribeNoop,
    computeGpuTier,
    () => "fallback"
  );
  return reduced ? "fallback" : detected;
}

interface EnvironmentContextValue {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  activeChapter: number;
  setActiveChapter: (idx: number) => void;
  activeCategory: EcosystemCategory;
  setActiveCategory: (cat: EcosystemCategory) => void;
  hoveredPillar: EcosystemCategory | null;
  setHoveredPillar: (cat: EcosystemCategory | null) => void;
  routeTone: "home" | "services" | "solutions" | "case-study" | "enquiry" | "about" | "insights" | "legal";
  gpuTier: GpuTier;
  scrollToEcosystem: (cat?: EcosystemCategory) => void;
}

const EnvironmentContext = createContext<EnvironmentContextValue | null>(null);

function resolveRouteTone(pathname: string): EnvironmentContextValue["routeTone"] {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/services")) return "services";
  if (pathname.startsWith("/solutions")) return "solutions";
  if (pathname.startsWith("/case-study")) return "case-study";
  if (pathname.startsWith("/enquiry") || pathname.startsWith("/contact-us")) return "enquiry";
  if (pathname.startsWith("/about-us") || pathname.startsWith("/gcc") || pathname.startsWith("/careers")) return "about";
  if (pathname.startsWith("/insights")) return "insights";
  return "legal";
}

export function EnvironmentProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const gpuTier = useGpuTier();
  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [activeChapter, setActiveChapter] = useState(0);
  const [activeCategory, setActiveCategory] = useState<EcosystemCategory>("Customer Experience");
  const [hoveredPillar, setHoveredPillar] = useState<EcosystemCategory | null>(null);

  const routeTone = resolveRouteTone(pathname);

  // Track normalized global scroll progress (0 -> 1) and pointer position
  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const p = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      scrollProgressRef.current = p;

      if (pathname === "/") {
        const chapterElements = document.querySelectorAll<HTMLElement>("[data-chapter]");
        let currentIdx = 0;
        const focalY = window.innerHeight * 0.42;
        chapterElements.forEach((el) => {
          const rect = el.getBoundingClientRect();
          const idx = Number(el.dataset.chapter);
          if (!Number.isNaN(idx) && rect.top <= focalY) {
            currentIdx = idx;
          }
        });
        setActiveChapter(currentIdx);
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, [pathname]);

  const scrollToEcosystem = useCallback((cat?: EcosystemCategory) => {
    if (cat) setActiveCategory(cat);
    const el = document.getElementById("ecosystem");
    if (!el) return;
    const rawTop = window.scrollY + el.getBoundingClientRect().top;
    const baseTarget = Math.max(0, Math.round(rawTop - 76));

    // If desktop sticky runway exists and a specific category was chosen, land directly on its step
    const runway = el.querySelector<HTMLElement>("[data-sticky-runway]");
    const sticky = el.querySelector<HTMLElement>("[data-sticky-stage]");
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
    if (cat && runway && sticky && isDesktop) {
      const categories: EcosystemCategory[] = [
        "Customer Experience",
        "Enterprise Management",
        "People and Workforce",
        "Procurement and Supply Chain",
        "Data, AI and Integration",
      ];
      const idx = Math.max(0, categories.indexOf(cat));
      const travel = Math.max(1, runway.offsetHeight - sticky.offsetHeight);
      const stepTarget = Math.round(
        baseTarget + ((idx + 0.25) / categories.length) * travel
      );
      window.scrollTo({ top: stepTarget, behavior: "smooth" });
      return;
    }

    window.scrollTo({ top: baseTarget, behavior: "smooth" });
  }, []);

  const value = useMemo(
    () => ({
      scrollProgressRef,
      pointerRef,
      activeChapter,
      setActiveChapter,
      activeCategory,
      setActiveCategory,
      hoveredPillar,
      setHoveredPillar,
      routeTone,
      gpuTier,
      scrollToEcosystem,
    }),
    [
      activeChapter,
      activeCategory,
      hoveredPillar,
      routeTone,
      gpuTier,
      scrollToEcosystem,
    ]
  );

  return (
    <EnvironmentContext.Provider value={value}>
      {children}
    </EnvironmentContext.Provider>
  );
}

export function useEnvironment() {
  const ctx = useContext(EnvironmentContext);
  if (!ctx) {
    throw new Error("useEnvironment must be used within EnvironmentProvider");
  }
  return ctx;
}
