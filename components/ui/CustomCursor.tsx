"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useReducedMotionPref } from "@/lib/motion";

const LABEL_MAP: Record<string, string> = {
  GO: "Go",
  OPEN: "Open",
  VIEW: "View",
  EXPLORE: "Explore",
  VERIFY: "Verify",
  TALK: "Talk",
  INSPECT: "Inspect",
  DOWN: "Scroll",
  ALL: "All",
  STORY: "Story",
  START: "Start",
  READ: "Read",
  APPLY: "Apply",
  OFFICES: "Offices",
  DEMO: "Demo",
  CLICK: "Click",
};

function subscribeNoop() {
  return () => {};
}

function getIsFinePointer(): boolean {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(pointer: fine)").matches;
}

export function CustomCursor() {
  const reducedMotion = useReducedMotionPref();
  const isFinePointer = useSyncExternalStore(
    subscribeNoop,
    getIsFinePointer,
    () => false
  );
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);
  const [isText, setIsText] = useState(false);
  const posRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef<number>(0);
  const ringPosRef = useRef({ x: -100, y: -100 });

  useEffect(() => {
    if (!isFinePointer || reducedMotion) return;

    document.body.classList.add("has-custom-cursor");

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const animate = () => {
      ringPosRef.current.x = lerp(ringPosRef.current.x, posRef.current.x, 0.14);
      ringPosRef.current.y = lerp(ringPosRef.current.y, posRef.current.y, 0.14);
      ring.style.transform = `translate(${ringPosRef.current.x}px, ${ringPosRef.current.y}px) translate(-50%, -50%)`;
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;

      const target = e.target as HTMLElement | null;
      if (!target) return;
      const closest = target.closest("[data-cursor]") as HTMLElement | null;
      const cursorVal = closest?.dataset.cursor ?? null;
      setLabel(cursorVal ? (LABEL_MAP[cursorVal] ?? cursorVal) : null);

      const computed = window.getComputedStyle(target);
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        Boolean(target.closest("a, button")) ||
        computed.cursor === "pointer";
      const isTextElem =
        target.tagName === "P" ||
        target.tagName === "SPAN" ||
        computed.cursor === "text";

      setIsPointer(isClickable);
      setIsText(isTextElem && !isClickable);
    };

    const onLeave = () => {
      posRef.current = { x: -200, y: -200 };
      setLabel(null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafRef.current);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [isFinePointer, reducedMotion]);

  if (!isFinePointer || reducedMotion) return null;

  const ringSize = isPointer ? 44 : isText ? 28 : 36;
  const dotSize = isPointer ? 4 : 5;

  return (
    <>
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none"
        aria-hidden="true"
        style={{
          width: ringSize,
          height: ringSize,
          borderRadius: "50%",
          border: `1.5px solid ${label ? "rgba(56, 189, 248, 0.75)" : "rgba(255,255,255,0.35)"}`,
          transition:
            "width 0.25s cubic-bezier(0.22,1,0.36,1), height 0.25s cubic-bezier(0.22,1,0.36,1), border-color 0.2s ease, background-color 0.2s ease",
          backgroundColor: label ? "rgba(56, 189, 248, 0.08)" : "transparent",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {label && (
          <span
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              fontSize: "7px",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "rgba(56, 189, 248, 0.9)",
              whiteSpace: "nowrap",
              opacity: label ? 1 : 0,
              transition: "opacity 0.15s ease",
              lineHeight: 1,
            }}
          >
            {label}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        className="cursor-dot pointer-events-none"
        aria-hidden="true"
        style={{
          width: dotSize,
          height: dotSize,
          borderRadius: "50%",
          backgroundColor: isPointer ? "#38bdf8" : "rgba(255,255,255,0.75)",
          transition: "width 0.2s ease, height 0.2s ease, background-color 0.2s ease",
          boxShadow: isPointer ? "0 0 8px rgba(56,189,248,0.6)" : "none",
        }}
      />
    </>
  );
}
