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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07090A]"
    >
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{
          background:
            "radial-gradient(65% 50% at 72% 24%, rgba(0, 163, 151, 0.11) 0%, transparent 65%), radial-gradient(52% 45% at 22% 18%, rgba(25, 118, 210, 0.06) 0%, transparent 65%), radial-gradient(85% 42% at 50% 100%, rgba(0, 163, 151, 0.08) 0%, transparent 72%)",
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
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#07090A]"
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
