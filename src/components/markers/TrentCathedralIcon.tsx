import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface TrentCathedralIconProps {
  className?: string;
  size?: number;
}

export function TrentCathedralIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: TrentCathedralIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path fill={p.parchment} stroke={p.outline} strokeWidth="1" d="M20 43 L32 27 L44 43 V51 H20 Z" />
          <path fill={p.gold} stroke={p.outline} strokeWidth="0.85" d="M10 51 L14 21 L18 51 Z" />
          <path fill={p.gold} stroke={p.outline} strokeWidth="0.85" d="M46 51 L50 19 L54 51 Z" />
          <circle cx="32" cy="39" r="5.2" fill={p.navy} stroke={p.gold} strokeWidth="0.75" />
          <path stroke={p.gold} strokeWidth="0.55" d="M32 35.5 L34 38.5 L32 41 L30 38.5 Z" fill={p.burgundy} opacity="0.35" />
          <path fill={p.goldDeep} stroke={p.outline} strokeWidth="0.5" d="M26 51 H38 V45 Q32 41 26 45 Z" />
          <path fill={p.burgundy} d="M13.5 17 L14 19 L14.5 17 Z M49.5 15 L50 17 L50.5 15 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}