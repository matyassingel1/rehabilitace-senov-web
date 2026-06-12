import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1320px] px-6 md:px-12", className)}>
      {children}
    </div>
  );
}

// Pulse line — signature element (calm heartbeat)
export function PulseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 16" fill="none" className={className} aria-hidden>
      <path
        d="M1 8h6l3-6 4 12 3-6h14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-aqua",
        className,
      )}
    >
      <PulseIcon className="h-3.5 w-7" />
      {children}
    </span>
  );
}
