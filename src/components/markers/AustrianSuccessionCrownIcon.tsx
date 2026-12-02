import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RococoIconFrame } from "./RococoIconFrame";

interface AustrianSuccessionCrownIconProps {
  className?: string;
  size?: number;
}

/** Rococo royal crown with crossed silver swords — War of the Austrian Succession. */
export function AustrianSuccessionCrownIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: AustrianSuccessionCrownIconProps) {
  return (
    <RococoIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.silver}
            stroke={p.outline}
            strokeWidth="0.75"
            d="M12 50 L18 12 L22 48 Z"
            transform="rotate(-32 18 32)"
            opacity="0.95"
          />
          <path
            fill={p.silverDeep}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M12 50 L18 12 L22 48 Z"
            transform="rotate(-32 18 32)"
            opacity="0.35"
          />
          <path
            fill={p.silver}
            stroke={p.outline}
            strokeWidth="0.75"
            d="M12 50 L18 12 L22 48 Z"
            transform="rotate(32 46 32)"
            opacity="0.95"
          />
          <path
            fill={p.silverDeep}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M12 50 L18 12 L22 48 Z"
            transform="rotate(32 46 32)"
            opacity="0.35"
          />
          <circle cx="18" cy="14" r="2" fill={p.gold} stroke={p.outline} strokeWidth="0.35" />
          <circle cx="46" cy="14" r="2" fill={p.gold} stroke={p.outline} strokeWidth="0.35" />
          <path
            fill={p.gold}
            stroke={p.outline}
            strokeWidth="0.85"
            d="M18 38 L22 22 L26 38 L30 26 L34 38 L38 22 L42 38 L40 46 L24 46 Z"
          />
          <path fill={p.goldLight} opacity="0.45" d="M24 40 L32 40 L31 44 L25 44 Z" />
          <path fill={p.burgundy} d="M22 42 H42 V46 H22 Z" opacity="0.92" />
          <path fill={p.burgundyVelvet} opacity="0.5" d="M24 43 H40 V45 H24 Z" />
          {[
            [26, 28],
            [32, 24],
            [38, 28],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.5" fill={p.ivory} stroke={p.gold} strokeWidth="0.35" />
          ))}
          <ellipse cx="32" cy="18" rx="3.2" ry="2.2" fill={p.goldLight} stroke={p.outline} strokeWidth="0.4" />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="0.55"
            d="M20 46 Q32 50 44 46"
            opacity="0.65"
          />
        </>
      )}
    </RococoIconFrame>
  );
}