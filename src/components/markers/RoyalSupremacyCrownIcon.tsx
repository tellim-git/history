import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface RoyalSupremacyCrownIconProps {
  className?: string;
  size?: number;
}

export function RoyalSupremacyCrownIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: RoyalSupremacyCrownIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.gold}
            stroke={p.outline}
            strokeWidth="1"
            d="M12 39 L16 21 L22 29 L32 13 L42 29 L48 21 L52 39 Z"
          />
          <path fill={p.goldDeep} opacity="0.45" d="M14 37 L18 25 L24 31 L32 17 L40 31 L46 25 L50 37 Z" />
          <rect x="12" y="39" width="40" height="5" rx="0.8" fill={p.goldDeep} stroke={p.outline} strokeWidth="0.75" />
          <circle cx="20" cy="34" r="2.2" fill={p.burgundy} stroke={p.outline} strokeWidth="0.4" />
          <circle cx="32" cy="35" r="2.5" fill={p.burgundy} stroke={p.outline} strokeWidth="0.45" />
          <circle cx="44" cy="34" r="2.2" fill={p.burgundy} stroke={p.outline} strokeWidth="0.4" />
          <path stroke={p.outline} strokeWidth="0.85" d="M32 9 V15" />
          <path fill={p.gold} stroke={p.outline} strokeWidth="0.45" d="M30 11 L32 7 L34 11 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}