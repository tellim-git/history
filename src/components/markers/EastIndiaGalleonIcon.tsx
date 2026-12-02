import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface EastIndiaGalleonIconProps {
  className?: string;
  size?: number;
}

/** 17th-c. English trade galleon with gold coins (East India Company). */
export function EastIndiaGalleonIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: EastIndiaGalleonIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="1"
            d="M6 40 L10 34 L54 34 L58 40 Q32 48 6 40 Z"
          />
          <path fill={p.goldDeep} opacity="0.35" d="M12 36 L52 36 L54 39 L10 39 Z" />
          <rect x="28" y="16" width="2" height="18" fill={p.outline} />
          <path
            fill={p.ivory}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M14 18 H48 V32 H14 Z"
          />
          <path fill={p.gold} opacity="0.4" d="M30 19 H32 V31 H30 Z M18 22 H44 V24 H18 Z" />
          <path stroke={p.gold} strokeWidth="0.7" d="M22 34 L40 34" />
          <circle cx="46" cy="46" r="6" fill={p.goldDeep} stroke={p.gold} strokeWidth="0.8" />
          <circle cx="43" cy="45" r="4.5" fill={p.gold} stroke={p.outline} strokeWidth="0.5" />
          <circle cx="49" cy="47" r="3.8" fill={p.ivory} stroke={p.gold} strokeWidth="0.45" opacity="0.95" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}