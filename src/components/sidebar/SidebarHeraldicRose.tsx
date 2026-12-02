import {
  HERALDIC_ROSE_PETALS,
  ROSE_GOLD,
  ROSE_IVORY,
  ROSE_IVORY_SHADE,
  ROSE_RED,
  ROSE_RED_DEEP,
  ROSE_STROKE,
} from "../markers/heraldicRosePaths";

interface SidebarHeraldicRoseProps {
  variant: "lancaster" | "york";
}

export function SidebarHeraldicRose({ variant }: SidebarHeraldicRoseProps) {
  const fill = variant === "lancaster" ? ROSE_RED : ROSE_IVORY;
  const accent = variant === "lancaster" ? ROSE_RED_DEEP : ROSE_IVORY_SHADE;

  return (
    <svg className="sidebar-house-rose" viewBox="-6 -6 12 12" aria-hidden>
      <g transform="scale(1.15)">
        <path fill={fill} stroke={ROSE_STROKE} strokeWidth="0.4" d={HERALDIC_ROSE_PETALS} />
        <path fill={accent} opacity="0.35" d="M0 -2.8 L0 -0.5 L-1.8 0.8 L0 1 L1.8 0.8 Z" />
        <circle cx={0} cy={0} r={1.15} fill={ROSE_GOLD} stroke={ROSE_STROKE} strokeWidth="0.32" />
      </g>
    </svg>
  );
}