import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface StBartholomewCandleIconProps {
  className?: string;
  size?: number;
}

export function StBartholomewCandleIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: StBartholomewCandleIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path fill={p.bronze} stroke={p.gold} strokeWidth="0.75" d="M26 47 H38 V55 H26 Z" />
          <rect x="29" y="23" width="6" height="24" rx="1" fill={p.ivory} stroke={p.outline} strokeWidth="0.75" />
          <ellipse cx="32" cy="20" rx="5" ry="6.5" fill={p.gold} stroke={p.goldDeep} strokeWidth="0.65" />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.6"
            d="M32 13.5 Q34 15.5 32 17.5 Q30 15.5 32 13.5"
          />
        </>
      )}
    </RenaissanceIconFrame>
  );
}