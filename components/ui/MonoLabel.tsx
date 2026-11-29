import type { ReactNode } from "react";

interface MonoLabelProps {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}

export function MonoLabel({ children, className = "", tone = "dark" }: MonoLabelProps) {
  const isLight = tone === "light";
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] ${
        isLight ? "text-[#0B1220]/65" : "text-[#96AECB]"
      } ${className}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isLight ? "bg-[#00A397]" : "bg-[#2DD4BF]"
        }`}
        aria-hidden="true"
      />
      <span>{children}</span>
    </span>
  );
}
