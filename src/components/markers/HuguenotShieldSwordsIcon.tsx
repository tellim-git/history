import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface HuguenotShieldSwordsIconProps {
  className?: string;
  size?: number;
}

export function HuguenotShieldSwordsIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: HuguenotShieldSwordsIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.burgundy}
            stroke={p.outline}
            strokeWidth="1"
            d="M32 10 Q48 14 48 30 Q48 46 32 54 Q16 46 16 30 Q16 14 32 10 Z"
          />
          <path fill={p.gold} opacity="0.22" d="M32 14 Q42 17 42 30 Q42 42 32 48 Q22 42 22 30 Q22 17 32 14 Z" />
          <path stroke={p.gold} strokeWidth="1.15" d="M32 18 V46 M26 28 H38" />
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="0.75"
            d="M14 51 L18 13 L20 51 Z"
            transform="rotate(-34 18 32)"
          />
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="0.75"
            d="M14 51 L18 13 L20 51 Z"
            transform="rotate(34 46 32)"
          />
        </>
      )}
    </RenaissanceIconFrame>
  );
}