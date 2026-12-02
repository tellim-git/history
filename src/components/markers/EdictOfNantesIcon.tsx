import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface EdictOfNantesIconProps {
  className?: string;
  size?: number;
}

export function EdictOfNantesIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: EdictOfNantesIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.parchment}
            stroke={p.outline}
            strokeWidth="1"
            d="M16 16 Q32 12 48 16 L46 49 Q32 53 18 49 Z"
          />
          {[22, 28, 34, 40].map((y) => (
            <path key={y} stroke={p.ink} strokeWidth="0.6" opacity="0.45" d={`M22 ${y} H42`} />
          ))}
          <ellipse cx="44" cy="43" rx="10" ry="7.5" fill={p.burgundy} stroke={p.gold} strokeWidth="0.8" />
          <path fill={p.gold} stroke={p.outline} strokeWidth="0.4" d="M44 39 L45.5 40.8 L44 42.5 L42.5 40.8 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}