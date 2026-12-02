import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface ArmadaDuelIconProps {
  className?: string;
  size?: number;
}

export function ArmadaDuelIconG({ className, size = MARKER_ICON_SIZE_STANDARD }: ArmadaDuelIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path fill={p.bronze} stroke={p.outline} strokeWidth="0.9" d="M8 41 L12 33 L22 33 L26 41 Z" />
          <rect x="14" y="24" width="1" height="10" fill={p.outline} />
          <rect x="12" y="26" width="5" height="4" fill={p.ivory} stroke={p.outline} strokeWidth="0.4" />
          <rect x="14.2" y="26.5" width="1.2" height="3" fill={p.burgundy} />
          <path fill={p.navy} stroke={p.outline} strokeWidth="0.9" d="M38 41 L42 33 L52 33 L56 41 Z" />
          <path fill={p.ivory} stroke={p.outline} strokeWidth="0.4" d="M44 26 L48 28 L44 30 Z" />
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="0.7"
            d="M28 21 L30 23 L29 33 L27 31 Z"
            transform="rotate(-38 29 27)"
          />
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="0.7"
            d="M28 21 L30 23 L29 33 L27 31 Z"
            transform="rotate(38 35 27)"
          />
        </>
      )}
    </RenaissanceIconFrame>
  );
}