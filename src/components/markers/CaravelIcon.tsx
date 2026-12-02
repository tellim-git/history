import { SHIP_DISPLAY_SIZE } from "./shipDisplay";

/** @deprecated use SHIP_DISPLAY_SIZE */
export const CARAVEL_DISPLAY_SIZE = SHIP_DISPLAY_SIZE;

interface CaravelIconProps {
  className?: string;
}

/**
 * Caravel drawn in a tight 20×19 unit canvas, scaled to CARAVEL_DISPLAY_SIZE
 * and centered on (0, 0) for alignment with the royal seal.
 */
export function CaravelIconG({ className }: CaravelIconProps) {
  const s = SHIP_DISPLAY_SIZE / 24;
  const cx = 16.5;
  const cy = 14.4;

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      <path
        fill="currentColor"
        d="M6 18.2 L7.2 14.6 L24.8 14.6 L26 18.2 Q16 22.2 6 18.2 Z"
      />
      <path
        fill="currentColor"
        d="M8.5 14.5 L9.8 12 L22.2 12 L23.5 14.5 L8.5 14.5 Z"
      />
      <rect x="15.35" y="5.2" width="0.75" height="9.2" fill="currentColor" />
      <path fill="currentColor" d="M16 6.5 L23 12.5 L16.4 13.2 Z" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.75"
        d="M4.5 23.2 Q8.5 21.2 12.5 22.8 T20.5 22.8 T28.5 23.2"
      />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="0.55"
        strokeLinecap="round"
        opacity="0.5"
        d="M6 24.5 Q11 23 16 24.2 Q21 25.4 26 24.5"
      />
    </g>
  );
}

export function CaravelIcon(props: CaravelIconProps) {
  const pad = 2;
  return (
    <svg
      viewBox={`${-SHIP_DISPLAY_SIZE / 2 - pad} ${-SHIP_DISPLAY_SIZE / 2 - pad} ${SHIP_DISPLAY_SIZE + pad * 2} ${SHIP_DISPLAY_SIZE + pad * 2}`}
      width={SHIP_DISPLAY_SIZE}
      height={SHIP_DISPLAY_SIZE}
      aria-hidden
    >
      <CaravelIconG {...props} />
    </svg>
  );
}