import type { ReactNode } from "react";
import type { EraId } from "../themes/yearThemes";

const GOTHIC = (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden>
    <path
      d="M4 24V8l4-4 4 4v4l4-4 4 4v16H4z"
      stroke="currentColor"
      strokeWidth="0.8"
    />
    <path d="M10 12h8M14 8v8" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

const RENAISSANCE = (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden>
    <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="0.7" />
    <path d="M14 4v20M4 14h20" stroke="currentColor" strokeWidth="0.4" />
    <path
      d="M8 8c4 2 8 2 12 0M8 20c4-2 8-2 12 0"
      stroke="currentColor"
      strokeWidth="0.4"
    />
  </svg>
);

const BAROQUE = (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden>
    <path
      d="M4 20c4-8 8-12 10-16 2 4 6 8 10 16"
      stroke="currentColor"
      strokeWidth="0.75"
    />
    <path d="M6 22h16" stroke="currentColor" strokeWidth="0.6" />
    <path d="M8 8 Q14 2 20 8" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

const ROCOCO = (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden>
    <path
      d="M6 18 Q10 6 14 14 Q18 6 22 18"
      stroke="currentColor"
      strokeWidth="0.6"
    />
    <circle cx="14" cy="20" r="2" stroke="currentColor" strokeWidth="0.5" />
  </svg>
);

const IMPERIAL = (
  <svg viewBox="0 0 28 28" fill="none" aria-hidden>
    <rect
      x="5"
      y="5"
      width="18"
      height="18"
      stroke="currentColor"
      strokeWidth="0.7"
    />
    <path d="M5 14h18M14 5v18" stroke="currentColor" strokeWidth="0.35" />
  </svg>
);

const BY_ERA: Record<EraId, ReactNode> = {
  medieval: GOTHIC,
  renaissance: RENAISSANCE,
  baroque: BAROQUE,
  rococo: ROCOCO,
  imperial: IMPERIAL,
};

interface SidebarOrnamentProps {
  era: EraId;
  className: string;
}

export function SidebarOrnament({ era, className }: SidebarOrnamentProps) {
  return <span className={`sidebar-ornament ${className}`}>{BY_ERA[era]}</span>;
}