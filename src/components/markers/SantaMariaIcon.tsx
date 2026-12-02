import { SHIP_DISPLAY_SIZE } from "./shipDisplay";

interface SantaMariaIconProps {
  className?: string;
}

const HULL = "#8B5A3C";
const HULL_HIGHLIGHT = "#C9A15B";
const SAIL = "#F3EDE0";
const SAIL_STROKE = "#D8CFC0";
const CROSS = "#9B2D30";
const MAST = "#5C4033";
const WAVE = "#C9A15B";

/** Santa María–inspired nao: multiple square sails, cross on main, brown–gold hull. */
export function SantaMariaIconG({ className }: SantaMariaIconProps) {
  const s = SHIP_DISPLAY_SIZE / 28;
  const cx = 14;
  const cy = 14.5;

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      {/* hull */}
      <path
        fill={HULL}
        stroke={HULL_HIGHLIGHT}
        strokeWidth="0.45"
        d="M3 19.5 L5 15.5 L23 15.5 L25 19.5 Q14 22.8 3 19.5 Z"
      />
      <path fill={HULL_HIGHLIGHT} opacity="0.35" d="M6 17.5 L22 17.5 L23 19 L5 19 Z" />

      {/* fore mast + sail */}
      <rect x="7.85" y="7.5" width="0.55" height="9" fill={MAST} />
      <rect x="6.2" y="9" width="3.8" height="3.2" fill={SAIL} stroke={SAIL_STROKE} strokeWidth="0.25" />

      {/* main mast + sail with cross */}
      <rect x="13.75" y="3.8" width="0.6" height="12.8" fill={MAST} />
      <rect x="10.8" y="5.2" width="6.8" height="6.2" fill={SAIL} stroke={SAIL_STROKE} strokeWidth="0.28" />
      <rect x="13.55" y="5.4" width="1.3" height="5.8" fill={CROSS} opacity="0.95" />
      <rect x="11.1" y="7.5" width="6.2" height="0.95" fill={CROSS} opacity="0.95" />

      {/* mizzen */}
      <rect x="19.6" y="9" width="0.5" height="7.2" fill={MAST} />
      <rect x="18.1" y="10" width="3.2" height="2.8" fill={SAIL} stroke={SAIL_STROKE} strokeWidth="0.22" />

      {/* bowsprit hint */}
      <path stroke={HULL_HIGHLIGHT} strokeWidth="0.4" d="M25 16.5 L27.5 15.8" />

      <path
        fill="none"
        stroke={WAVE}
        strokeWidth="0.65"
        strokeLinecap="round"
        opacity="0.8"
        d="M2 21.8 Q7 20 12 21.4 T22 21.4 T27 21.8"
      />
    </g>
  );
}