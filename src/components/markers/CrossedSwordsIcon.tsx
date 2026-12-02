import { SHIP_DISPLAY_SIZE } from "./shipDisplay";

const BLADE = "#E8E4DC";
const BLADE_SHINE = "#F5F2EA";
const BLADE_STROKE = "#3D2818";
const HILT_GOLD = "#C9A15B";
const HILT_BROWN = "#6B4423";

interface CrossedSwordsIconProps {
  className?: string;
}

/** Heraldic crossed medieval swords (X), ~same footprint as ship markers. */
export function CrossedSwordsIconG({ className }: CrossedSwordsIconProps) {
  const s = SHIP_DISPLAY_SIZE / 24;
  const cx = 12;
  const cy = 12.5;

  const blade = (transform: string) => (
    <g transform={transform}>
      <path
        fill={BLADE}
        stroke={BLADE_STROKE}
        strokeWidth="0.45"
        strokeLinejoin="round"
        d="M11.55 3.2 L12.45 3.2 L12.65 16.8 L11.35 16.8 Z"
      />
      <path fill={BLADE_SHINE} opacity="0.55" d="M11.7 4 L12.1 4 L12.2 14 L11.65 14 Z" />
      <path
        fill={HILT_GOLD}
        stroke={BLADE_STROKE}
        strokeWidth="0.35"
        d="M10.4 16.6 L13.6 16.6 L13.2 18.4 L10.8 18.4 Z"
      />
      <rect x="11.15" y="18.2" width="1.7" height="2.4" rx="0.2" fill={HILT_BROWN} stroke={BLADE_STROKE} strokeWidth="0.3" />
      <circle cx="12" cy="21.1" r="1.05" fill={HILT_GOLD} stroke={BLADE_STROKE} strokeWidth="0.35" />
      <path fill={HILT_GOLD} stroke={BLADE_STROKE} strokeWidth="0.3" d="M9.9 17.2 L8.3 17.6 L9.2 18.4 L10.4 18.1 Z" />
      <path fill={HILT_GOLD} stroke={BLADE_STROKE} strokeWidth="0.3" d="M14.1 17.2 L15.7 17.6 L14.8 18.4 L13.6 18.1 Z" />
    </g>
  );

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      {blade("rotate(-38 12 12)")}
      {blade("rotate(38 12 12)")}
    </g>
  );
}