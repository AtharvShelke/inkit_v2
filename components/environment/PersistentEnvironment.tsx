"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useEnvironment } from "@/components/environment/EnvironmentContext";
import { StudioShaderBackground } from "@/components/environment/StudioShaderBackground";

function CssAtmosphericFallback() {
  const { scrollProgressRef } = useEnvironment();
  const backdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (backdropRef.current) {
        const p = scrollProgressRef.current;
        backdropRef.current.style.setProperty("--env-p", String(p));
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scrollProgressRef]);

  return (
    <div
      ref={backdropRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030508]"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(68% 55% at 68% 26%, rgba(56, 189, 248, 0.14) 0%, transparent 65%), radial-gradient(58% 48% at 24% 18%, rgba(45, 212, 191, 0.10) 0%, transparent 65%), radial-gradient(92% 45% at 50% 100%, rgba(167, 243, 208, 0.14) 0%, rgba(15, 45, 92, 0.08) 45%, transparent 75%)",
        }}
      />
    </div>
  );
}

export function PersistentEnvironment() {
  const { gpuTier, scrollProgressRef, pointerRef, routeTone, hoveredPillar } =
    useEnvironment();
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  if (gpuTier === "fallback") {
    return <CssAtmosphericFallback />;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#030508]"
    >
      <Canvas
        dpr={gpuTier === "high" ? [1, 1.5] : 1}
        frameloop={hidden ? "never" : "always"}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <StudioShaderBackground
            scrollProgressRef={scrollProgressRef}
            pointerRef={pointerRef}
            routeTone={routeTone}
            hoveredPillar={hoveredPillar}
            highQuality={gpuTier === "high"}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
