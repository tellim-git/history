import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface WestphaliaTreatyIconProps {
  className?: string;
  size?: number;
}

/** Peace of Westphalia — parchment treaty, wax seal, olive branch. */
export function WestphaliaTreatyIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: WestphaliaTreatyIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.parchment}
            stroke={p.outline}
            strokeWidth="1"
            d="M14 12 Q32 8 50 12 L48 52 Q32 56 16 52 Z"
          />
          {[18, 23, 28, 33, 38, 43].map((y) => (
            <path key={y} stroke={p.ink} strokeWidth="0.55" opacity="0.45" d={`M20 ${y} H44`} />
          ))}
          <ellipse cx="46" cy="44" rx="9" ry="7" fill={p.burgundy} stroke={p.gold} strokeWidth="0.9" />
          <path fill={p.gold} d="M46 40 L47.5 42.5 L46 45 L44.5 42.5 Z" />
          <path
            fill={p.olive}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M8 36 Q4 30 10 26 Q14 32 12 38 Q8 40 8 36 Z"
          />
          <path stroke={p.olive} strokeWidth="0.65" d="M10 38 V50" />
          <path fill={p.gold} opacity="0.5" d="M14 10 L18 14 L14 16 Z M50 10 L46 14 L50 16 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}