import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface NinetyFiveThesesIconProps {
  className?: string;
  size?: number;
}

export function NinetyFiveThesesIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: NinetyFiveThesesIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.parchment}
            stroke={p.outline}
            strokeWidth="1"
            d="M15 11 Q14 8 18 8 H46 Q50 8 49 12 V50 Q49 54 45 54 H17 Q13 54 14 50 Z"
          />
          <path fill={p.gold} opacity="0.18" d="M18 10 H46 V14 H18 Z" />
          {[19, 24, 29, 34, 39, 44, 49].map((y) => (
            <path
              key={y}
              stroke={p.ink}
              strokeWidth="0.75"
              strokeLinecap="round"
              opacity="0.72"
              d={`M19 ${y} H43`}
            />
          ))}
          <path
            fill="none"
            stroke={p.outline}
            strokeWidth="1"
            strokeLinecap="round"
            d="M45 44 L55 54"
          />
          <path
            fill={p.bronze}
            stroke={p.gold}
            strokeWidth="0.5"
            d="M52 49.5 L58 55.5 L53.5 57.5 L50.5 53 Z"
          />
          <path fill={p.goldDeep} d="M49.5 47 Q51 45.5 52.5 47 L51.5 50 Q50 49 49.5 47 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}