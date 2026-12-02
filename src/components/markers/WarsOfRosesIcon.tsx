import { SHIP_DISPLAY_SIZE } from "./shipDisplay";
import {
  HERALDIC_ROSE_CENTER,
  HERALDIC_ROSE_PETALS,
  ROSE_GOLD,
  ROSE_IVORY,
  ROSE_IVORY_SHADE,
  ROSE_RED,
  ROSE_RED_DEEP,
  ROSE_STROKE,
} from "./heraldicRosePaths";

interface WarsOfRosesIconProps {
  className?: string;
}

function HeraldicRoseMark({
  fill,
  fillAccent,
  x,
  y,
  scale,
}: {
  fill: string;
  fillAccent: string;
  x: number;
  y: number;
  scale: number;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path
        fill={fill}
        stroke={ROSE_STROKE}
        strokeWidth="0.35"
        d={HERALDIC_ROSE_PETALS}
      />
      <path fill={fillAccent} opacity="0.35" d="M0 -2.8 L0 -0.5 L-1.8 0.8 L0 1 L1.8 0.8 Z" />
      <circle cx={0} cy={0} r={1.15} fill={ROSE_GOLD} stroke={ROSE_STROKE} strokeWidth="0.3" />
    </g>
  );
}

/** Lancaster (red, upper-left) & York (ivory, lower-right) heraldic roses. */
export function WarsOfRosesIconG({ className }: WarsOfRosesIconProps) {
  const s = SHIP_DISPLAY_SIZE / 24;
  const cx = 12;
  const cy = 12.5;

  return (
    <g className={className} transform={`translate(${-cx * s}, ${-cy * s}) scale(${s})`}>
      <HeraldicRoseMark fill={ROSE_RED} fillAccent={ROSE_RED_DEEP} x={7.2} y={7.8} scale={1.05} />
      <HeraldicRoseMark fill={ROSE_IVORY} fillAccent={ROSE_IVORY_SHADE} x={16.2} y={16.4} scale={1.05} />
    </g>
  );
}

export { HeraldicRoseMark, ROSE_RED, ROSE_IVORY };