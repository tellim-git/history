import { useId, type ReactNode } from "react";
import { markerIconTransform } from "./markerIconScale";
import { RENAISSANCE_ICON, RENAISSANCE_ICON_CENTER, RENAISSANCE_ICON_VIEW } from "./renaissanceIconPalette";

export type RenaissancePaint = {
  parchment: string;
  gold: string;
  goldDeep: string;
  bronze: string;
  burgundy: string;
  outline: string;
  ink: string;
  ivory: string;
  navy: string;
  olive: string;
};

interface RenaissanceIconFrameProps {
  size: number;
  className?: string;
  children: (paint: RenaissancePaint) => ReactNode;
}

/** Unique gradient IDs per marker instance; art centered at pin origin (0,0). */
export function RenaissanceIconFrame({ size, className, children }: RenaissanceIconFrameProps) {
  const uid = useId().replace(/:/g, "");
  const p = (name: string) => `url(#${uid}-${name})`;

  const paint: RenaissancePaint = {
    parchment: p("parch"),
    gold: p("gold"),
    goldDeep: p("goldDeep"),
    bronze: p("bronze"),
    burgundy: p("burgundy"),
    outline: RENAISSANCE_ICON.outline,
    ink: RENAISSANCE_ICON.ink,
    ivory: RENAISSANCE_ICON.ivory,
    navy: RENAISSANCE_ICON.navy,
    olive: RENAISSANCE_ICON.olive,
  };

  return (
    <g
      className={className}
      transform={markerIconTransform(size, RENAISSANCE_ICON_VIEW, RENAISSANCE_ICON_CENTER, RENAISSANCE_ICON_CENTER)}
    >
      <defs>
        <linearGradient id={`${uid}-parch`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2E4C3" />
          <stop offset="55%" stopColor={RENAISSANCE_ICON.parchment} />
          <stop offset="100%" stopColor="#C9B07E" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8D4A0" />
          <stop offset="45%" stopColor={RENAISSANCE_ICON.gold} />
          <stop offset="100%" stopColor="#8A6738" />
        </linearGradient>
        <linearGradient id={`${uid}-goldDeep`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#D4B06A" />
          <stop offset="100%" stopColor="#6E4F2A" />
        </linearGradient>
        <radialGradient id={`${uid}-bronze`} cx="40%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#C4A06A" />
          <stop offset="100%" stopColor="#5C4228" />
        </radialGradient>
        <linearGradient id={`${uid}-burgundy`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A04452" />
          <stop offset="100%" stopColor={RENAISSANCE_ICON.burgundy} />
        </linearGradient>
      </defs>
      {children(paint)}
    </g>
  );
}