import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface AugsburgPeaceIconProps {
  className?: string;
  size?: number;
}

export function AugsburgPeaceIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: AugsburgPeaceIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path fill={p.parchment} stroke={p.outline} strokeWidth="1" d="M14 14 H50 V50 H14 Z" />
          {[20, 26, 32, 38].map((y) => (
            <path key={y} stroke={p.ink} strokeWidth="0.65" opacity="0.5" d={`M18 ${y} H44`} />
          ))}
          <ellipse cx="44" cy="44" rx="7" ry="5" fill={p.burgundy} stroke={p.gold} strokeWidth="0.65" />
          <path
            fill="none"
            stroke={p.olive}
            strokeWidth="1.1"
            strokeLinecap="round"
            d="M46 19 Q54 17 52 11 Q48 15 46 19"
          />
          <path fill={p.olive} d="M52 10.5 Q54 12 52.5 13.5 Q51 12 52 10.5 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}