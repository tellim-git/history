import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface DutchIndependenceIconProps {
  className?: string;
  size?: number;
}

/** Dutch tricolor on gold staff with broken chain (independence). */
export function DutchIndependenceIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: DutchIndependenceIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <rect x="20" y="10" width="2.4" height="46" fill={p.goldDeep} stroke={p.gold} strokeWidth="0.5" />
          <circle cx="21.2" cy="8" r="2.2" fill={p.gold} stroke={p.outline} strokeWidth="0.45" />
          <path
            d="M24 14 H48 V24 H24 Z"
            fill="#C9483A"
            stroke={p.outline}
            strokeWidth="0.55"
          />
          <path d="M24 24 H48 V34 H24 Z" fill={p.ivory} stroke={p.outline} strokeWidth="0.45" />
          <path d="M24 34 H48 V44 H24 Z" fill={p.navy} stroke={p.outline} strokeWidth="0.45" />
          <path
            fill="none"
            stroke={p.bronze}
            strokeWidth="1.1"
            d="M38 46 C42 48 46 50 50 52 M40 50 C44 52 48 54 52 56"
          />
          <path fill="none" stroke={p.gold} strokeWidth="0.7" d="M42 47 L48 53 M46 49 L52 55" opacity="0.8" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}