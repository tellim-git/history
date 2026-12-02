import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface MayflowerIconProps {
  className?: string;
  size?: number;
}

/** English Mayflower-style ship with compact and quill motif. */
export function MayflowerIconG({ className, size = MARKER_ICON_SIZE_STANDARD }: MayflowerIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="1"
            d="M5 39 L9 33 L55 33 L59 39 Q32 47 5 39 Z"
          />
          <rect x="27" y="14" width="2.2" height="19" fill={p.outline} />
          <path
            fill={p.ivory}
            stroke={p.outline}
            strokeWidth="0.55"
            d="M12 16 H50 V31 H12 Z"
          />
          <rect x="17" y="19" width="10" height="7" fill={p.navy} stroke={p.outline} strokeWidth="0.45" />
          <path fill={p.gold} d="M21 19 H23 V26 H21 Z M24 21 H28 V23 H24 Z" />
          <path
            fill={p.parchment}
            stroke={p.outline}
            strokeWidth="0.7"
            d="M40 42 Q52 40 54 48 L48 54 Q38 52 40 42 Z"
          />
          <path stroke={p.ink} strokeWidth="0.5" opacity="0.5" d="M43 45 H50 M43 48 H49" />
          <path
            fill={p.outline}
            stroke={p.gold}
            strokeWidth="0.4"
            d="M52 51 L57 56 L53 58 L50 54 Z"
          />
        </>
      )}
    </RenaissanceIconFrame>
  );
}