import { RenaissanceIconFrame } from "./RenaissanceIconFrame";

interface VictoriaIconProps {
  className?: string;
  size?: number;
}

export function VictoriaIconG({ className, size = 52 }: VictoriaIconProps) {
  return (
    <RenaissanceIconFrame size={size} className={className}>
      {(p) => (
        <>
          <path
            fill={p.bronze}
            stroke={p.outline}
            strokeWidth="1"
            d="M6 41 L11 31 L53 31 L58 41 Q32 49 6 41 Z"
          />
          <path fill={p.gold} opacity="0.35" d="M12 35 H52 L54 39 H10 Z" />
          <rect x="17" y="17" width="1.2" height="16" fill={p.outline} />
          <rect x="14" y="19" width="7" height="6" fill={p.ivory} stroke={p.outline} strokeWidth="0.45" />
          <rect x="16.3" y="20" width="1.8" height="4" fill={p.burgundy} />
          <rect x="28" y="7" width="1.4" height="26" fill={p.outline} />
          <rect x="22" y="9" width="14" height="11" fill={p.ivory} stroke={p.outline} strokeWidth="0.5" />
          <rect x="28.2" y="10" width="2.2" height="9.5" fill={p.burgundy} />
          <rect x="23" y="14" width="12" height="1.4" fill={p.burgundy} />
          <rect x="41" y="18" width="1" height="14" fill={p.outline} />
          <rect x="39" y="20" width="5" height="4.5" fill={p.ivory} stroke={p.outline} strokeWidth="0.4" />
          <path stroke={p.gold} strokeWidth="0.9" d="M57 31 L61 29.5" />
          <path
            fill="none"
            stroke={p.gold}
            strokeWidth="1"
            strokeLinecap="round"
            d="M8 45 Q20 41 32 44 T56 45"
          />
        </>
      )}
    </RenaissanceIconFrame>
  );
}