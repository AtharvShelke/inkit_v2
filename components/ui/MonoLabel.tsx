import type { ReactNode } from "react";

interface MonoLabelProps {
  children: ReactNode;
  className?: string;
}

export function MonoLabel({ children, className = "" }: MonoLabelProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#96AECB] ${className}`}
    >
      <span className="h-1 w-1 rounded-full bg-sky-400/80" aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
