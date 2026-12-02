import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface FontainebleauRevocationIconProps {
  className?: string;
  size?: number;
}

/** Revocation of the Edict of Nantes — crown, edict, cracked wax seal. */
export function FontainebleauRevocationIconG({
  className,
  size = MARKER_ICON_SIZE_STANDARD,
}: FontainebleauRevocationIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.gold}
            stroke={p.outline}
            strokeWidth="0.85"
            d="M26 8 H38 V12 L34 16 H30 L26 12 Z M28 16 V20 H36 V16"
          />
          <circle cx="32" cy="10" r="1.2" fill={p.ivory} stroke={p.outline} strokeWidth="0.35" />
          <path
            fill={p.parchment}
            stroke={p.outline}
            strokeWidth="1"
            d="M18 22 Q32 18 46 22 L44 50 Q32 54 20 50 Z"
          />
          {[26, 31, 36, 41].map((y) => (
            <path key={y} stroke={p.ink} strokeWidth="0.55" opacity="0.45" d={`M24 ${y} H42`} />
          ))}
          <path
            fill={p.burgundy}
            stroke={p.gold}
            strokeWidth="0.75"
            d="M44 44 Q52 42 54 48 Q50 54 42 52 Q40 46 44 44 Z"
          />
          <path stroke={p.ivory} strokeWidth="0.9" d="M46 46 L50 50 M48 44 L52 48" opacity="0.85" />
          <path fill="none" stroke={p.outline} strokeWidth="0.65" d="M41 51 L47 45" opacity="0.7" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}