"use client";

import { useRef, useState, type ReactNode } from "react";
import { useReducedMotionPref } from "@/lib/motion";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  accentColor?: string;
  onClick?: () => void;
  cursorLabel?: string;
}

export function SpotlightCard({
  children,
  className = "",
  tilt = false,
  accentColor = "rgba(56, 189, 248, 0.15)",
  onClick,
  cursorLabel,
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const [coords, setCoords] = useState({ x: 50, y: 50, rx: 0, ry: 0 });
  const [hovering, setHovering] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const rx = tilt ? ((y - 50) / 50) * -2.0 : 0;
    const ry = tilt ? ((x - 50) / 50) * 2.0 : 0;
    setCoords({ x, y, rx, ry });
  };

  return (
    <div
      ref={ref}
      onClick={onClick}
      data-cursor={cursorLabel}
      onMouseEnter={() => setHovering(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovering(false);
        setCoords({ x: 50, y: 50, rx: 0, ry: 0 });
      }}
      style={{
        transform:
          tilt && !reducedMotion && hovering
            ? `perspective(1000px) rotateX(${coords.rx}deg) rotateY(${coords.ry}deg) translateZ(0)`
            : undefined,
        transition: "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.35s ease",
      }}
      className={`titanium-surface relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Apple-style optical cursor specular sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovering && !reducedMotion ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}% ${coords.y}%, ${accentColor}, transparent 72%)`,
        }}
      />
      {/* Subtle hairline edge highlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: hovering && !reducedMotion ? 1 : 0,
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.22)",
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
