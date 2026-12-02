import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface ActOfUniformityIconProps {
  className?: string;
  size?: number;
}

export function ActOfUniformityIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: ActOfUniformityIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.gold}
            stroke={p.outline}
            strokeWidth="1"
            d="M14 37 L18 23 L24 29 L32 15 L40 29 L46 23 L50 37 Z"
          />
          <rect x="14" y="37" width="36" height="4" fill={p.goldDeep} stroke={p.outline} strokeWidth="0.65" />
          <path fill={p.parchment} stroke={p.outline} strokeWidth="0.85" d="M20 43 H44 V57 H20 Z" />
          <path stroke={p.ink} strokeWidth="0.6" opacity="0.55" d="M24 47 H40 M24 51 H38 M24 55 H36" />
          <path fill="none" stroke={p.gold} strokeWidth="0.65" d="M22 43 Q32 39 42 43" opacity="0.7" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}