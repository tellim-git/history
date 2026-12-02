import { MARKER_ICON_SIZE_STANDARD } from "./markerMetrics";
import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface JesuitIHSIconProps {
  className?: string;
  size?: number;
}

export function JesuitIHSIconG({ className, size = MARKER_ICON_SIZE_STANDARD }: JesuitIHSIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          {Array.from({ length: 12 }).map((_, i) => {
            const deg = i * 30;
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={32}
                y1={32}
                x2={32 + 21 * Math.cos(rad)}
                y2={32 + 21 * Math.sin(rad)}
                stroke={p.gold}
                strokeWidth="0.85"
                strokeLinecap="round"
                opacity="0.6"
              />
            );
          })}
          <circle cx={32} cy={32} r="17" fill={p.parchment} stroke={p.gold} strokeWidth="1" />
          <circle cx={32} cy={32} r="14.5" fill="none" stroke={p.outline} strokeWidth="0.55" opacity="0.45" />
          <text
            x={32}
            y={36}
            textAnchor="middle"
            fontSize="12.5"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fill={p.outline}
          >
            IHS
          </text>
          <path stroke={p.burgundy} strokeWidth="0.9" d="M32 13 V19" />
          <path fill={p.gold} stroke={p.outline} strokeWidth="0.4" d="M30 15 L32 11.5 L34 15 Z" />
        </>
      )}
    </RenaissanceIconFrame>
  );
}