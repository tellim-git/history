import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RococoIconFrame } from "./RococoIconFrame";

interface SevenYearsWarShieldIconProps {
  className?: string;
  size?: number;
}

/** Rococo heraldic shield with globe and allied standards — Seven Years' War. */
export function SevenYearsWarShieldIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: SevenYearsWarShieldIconProps) {
  return (
    <RococoIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.burgundy}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M8 18 L8 38 Q8 48 14 52 L14 18 Z"
            opacity="0.88"
          />
          <path
            fill={p.navy}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M56 18 L56 38 Q56 48 50 52 L50 18 Z"
            opacity="0.88"
          />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.45"
            d="M8 12 L8 50 M56 12 L56 50"
            opacity="0.5"
          />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.9"
            d="M10 48 Q18 52 24 50 Q20 58 12 54 Q8 50 10 48 Z"
          />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.9"
            d="M54 48 Q46 52 40 50 Q44 58 52 54 Q56 50 54 48 Z"
          />
          <path
            fill={p.blueMuted}
            stroke={p.gold}
            strokeWidth="1.1"
            d="M32 14 Q48 16 50 30 Q52 46 32 52 Q12 46 14 30 Q16 16 32 14 Z"
          />
          <path fill={p.blueDeep} opacity="0.25" d="M32 16 Q46 18 48 30 Q49 42 32 48 Q15 42 16 30 Q17 18 32 16 Z" />
          <circle cx="32" cy="32" r="9" fill={p.goldLight} stroke={p.gold} strokeWidth="0.75" />
          <circle cx="32" cy="32" r="6.5" fill={p.blueDeep} stroke={p.outline} strokeWidth="0.45" opacity="0.85" />
          <ellipse cx="32" cy="32" rx="6.2" ry="4.8" fill="none" stroke={p.gold} strokeWidth="0.5" />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.45"
            d="M26 32 H38 M32 26 V38"
            opacity="0.7"
          />
          <ellipse cx="28" cy="30" rx="1.2" ry="0.8" fill={p.ivory} opacity="0.35" />
        </>
      )}
    </RococoIconFrame>
  );
}