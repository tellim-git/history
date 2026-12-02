import { SHIP_DISPLAY_SIZE } from "./shipDisplay";

const GOLD = "#D7B777";
const IVORY = "#F3EDE0";
const BROWN = "#4A3228";
const WINDOW = "#3D2818";

interface GothicCathedralIconProps {
  className?: string;
}

/** Constance-style Gothic cathedral silhouette for map markers. */
export function GothicCathedralIconG({ className }: GothicCathedralIconProps) {
  const s = SHIP_DISPLAY_SIZE / 24;
  const cx = 12;
  const cy = 13;

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      {/* nave roof */}
      <path
        fill={IVORY}
        stroke={BROWN}
        strokeWidth="0.4"
        d="M8 14.5 L12 10.5 L16 14.5 L16 17.5 L8 17.5 Z"
      />
      {/* left spire */}
      <path fill={GOLD} stroke={BROWN} strokeWidth="0.38" d="M4.5 18 L6.2 7.5 L7.8 18 Z" />
      <path fill={IVORY} stroke={BROWN} strokeWidth="0.32" d="M5.6 9.5 L6.4 7.8 L7.2 9.5 Z" />
      {/* right spire */}
      <path fill={GOLD} stroke={BROWN} strokeWidth="0.38" d="M16.2 18 L17.8 7.2 L19.5 18 Z" />
      <path fill={IVORY} stroke={BROWN} strokeWidth="0.32" d="M17.4 9.2 L18.2 7.5 L19 9.2 Z" />
      {/* roof cross */}
      <path stroke={GOLD} strokeWidth="0.45" d="M12 9.8 L12 7.2 M11.2 8.2 L12.8 8.2" />
      {/* rose window */}
      <circle cx={12} cy={13.2} r={1.55} fill={WINDOW} stroke={BROWN} strokeWidth="0.35" />
      <circle cx={12} cy={13.2} r={0.55} fill={GOLD} stroke="none" />
      {/* portal arch */}
      <path
        fill={WINDOW}
        stroke={BROWN}
        strokeWidth="0.32"
        d="M10.6 17.5 L10.6 15.6 Q12 14.6 13.4 15.6 L13.4 17.5 Z"
      />
      {/* base */}
      <rect x={7.5} y={17.5} width={9} height={1.4} rx={0.2} fill={GOLD} stroke={BROWN} strokeWidth="0.3" />
    </g>
  );
}