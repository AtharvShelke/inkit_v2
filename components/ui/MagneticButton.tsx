"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { useReducedMotionPref } from "@/lib/motion";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "outlined" | "ghost" | "dark" | "light-outlined" | "teal";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
  cursorLabel?: string;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
  cursorLabel = "GO",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const reducedMotion = useReducedMotionPref();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.14;
    setOffset({ x, y });
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles =
    "group/btn relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3 text-[13px] font-medium tracking-[0.015em] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/80 disabled:opacity-50 disabled:cursor-not-allowed";

  const variantStyles =
    variant === "primary"
      ? "bg-[#F5F7FA] text-[#05080F] hover:bg-white shadow-[0_10px_30px_-8px_rgba(245,247,250,0.42),inset_0_1px_0_rgba(255,255,255,1)]"
      : variant === "teal"
        ? "bg-[#00A397] text-white hover:bg-[#008C82] shadow-[0_12px_30px_-8px_rgba(0,163,151,0.45),inset_0_1px_0_rgba(255,255,255,0.28)]"
        : variant === "dark"
          ? "bg-[#0B1220] text-[#FCFBF9] hover:bg-[#152036] shadow-[0_12px_28px_-10px_rgba(11,18,32,0.45)]"
          : variant === "light-outlined"
            ? "border border-[#0B1220]/15 bg-white/80 text-[#0B1220] hover:border-[#00A397]/60 hover:bg-white shadow-[0_6px_18px_-10px_rgba(11,18,32,0.16)]"
            : variant === "outlined"
              ? "cta-outlined-glow text-[#EDF4FC]"
              : "border border-white/14 bg-white/[0.04] text-[#D2E0F0] backdrop-blur-md hover:border-teal-300/45 hover:bg-white/[0.08] hover:text-white";

  const glowOverlay = (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100"
      style={{
        background:
          variant === "primary"
            ? `radial-gradient(circle 75px at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.18), transparent 72%)`
            : `radial-gradient(circle 75px at ${glowPos.x}% ${glowPos.y}%, rgba(56, 189, 248, 0.24), transparent 72%)`,
      }}
    />
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-cursor={cursorLabel}
      style={{
        transform: reducedMotion ? undefined : `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)"
            : "none",
      }}
      className="inline-block"
    >
      {href ? (
        <Link href={href} aria-label={ariaLabel} className={`${baseStyles} ${variantStyles} ${className}`}>
          {glowOverlay}
          <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {glowOverlay}
          <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
        </button>
      )}
    </div>
  );
}
