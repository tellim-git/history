import { SHIP_DISPLAY_SIZE } from "./shipDisplay";

interface SaoGabrielIconProps {
  className?: string;
}

/**
 * São Gabriel–inspired Portuguese armada silhouette: antique-gold monochrome,
 * more masts and a grander hull than the Dias caravel (lateen + curved sails).
 */
export function SaoGabrielIconG({ className }: SaoGabrielIconProps) {
  const s = SHIP_DISPLAY_SIZE / 26;
  const cx = 16.5;
  const cy = 15.2;

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      {/* grand hull */}
      <path
        fill="currentColor"
        d="M3.5 19.5 L5.2 14.8 L24.8 14.8 L26.5 19.5 Q16 23.2 3.5 19.5 Z"
      />
      <path
        fill="currentColor"
        opacity="0.88"
        d="M6 16.2 L7.5 14.9 L23.5 14.9 L25 16.2 L24.2 17.8 L5.8 17.8 Z"
      />

      {/* fore mast + lateen */}
      <rect x="7.5" y="7.8" width="0.65" height="8.2" fill="currentColor" />
      <path fill="currentColor" d="M7.9 8.8 L7.9 14.8 L11.8 15.1 L7.9 8.8 Z" />

      {/* main mast + largest lateen (curved leech) */}
      <rect x="14.2" y="3.5" width="0.7" height="12.8" fill="currentColor" />
      <path
        fill="currentColor"
        d="M14.6 5 L14.6 15.2 Q18.5 13.8 21.2 11.2 L14.6 5 Z"
      />
      <path
        fill="currentColor"
        opacity="0.92"
        d="M14.7 5.4 L20.5 10.5 L14.8 12.8 L14.7 5.4 Z"
      />

      {/* mizzen mast + curved sail */}
      <rect x="20.5" y="8.5" width="0.55" height="7.8" fill="currentColor" />
      <path fill="currentColor" d="M20.85 9.5 L20.85 14.2 L23.8 14.5 L20.85 9.5 Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeLinecap="round"
        opacity="0.85"
        d="M21 10.2 Q22.8 11.6 23.6 13.4"
      />

      <path stroke="currentColor" strokeWidth="0.4" d="M26.5 16.8 L28.8 16" />

      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
        d="M3 23.2 Q8 21.2 13 22.4 T23 22.4 T29 23.2"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeLinecap="round"
        opacity="0.48"
        d="M5 24.8 Q11 23.4 16.5 24.3 Q22 25.2 27.5 24.5"
      />
    </g>
  );
}