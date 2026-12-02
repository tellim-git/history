import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface ThirtyYearsWarIconProps {
  className?: string;
  size?: number;
}

/** Baroque crossed swords with heraldic burgundy shield. */
export function ThirtyYearsWarIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: ThirtyYearsWarIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.burgundy}
            stroke={p.gold}
            strokeWidth="1.25"
            d="M32 8 Q50 12 52 30 Q54 48 32 56 Q10 48 12 30 Q14 12 32 8 Z"
          />
          <path
            fill={p.gold}
            opacity="0.18"
            d="M32 12 Q46 15 47 30 Q48 44 32 50 Q16 44 17 30 Q18 15 32 12 Z"
          />
          <path stroke={p.gold} strokeWidth="1.2" d="M32 20 V48 M24 30 H40" />
          <path
            fill="#D8D4CC"
            stroke={p.outline}
            strokeWidth="0.85"
            d="M10 52 L16 8 L19 52 Z"
            transform="rotate(-38 16 30)"
          />
          <path
            fill="#D8D4CC"
            stroke={p.outline}
            strokeWidth="0.85"
            d="M10 52 L16 8 L19 52 Z"
            transform="rotate(38 48 30)"
          />
          <circle cx="16" cy="14" r="1.6" fill={p.gold} stroke={p.outline} strokeWidth="0.35" />
          <circle cx="48" cy="14" r="1.6" fill={p.gold} stroke={p.outline} strokeWidth="0.35" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}