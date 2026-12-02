import { useId, type ReactNode } from "react";
import { markerIconTransform } from "./markerIconScale";
import { ROCOCO_ICON, ROCOCO_ICON_CENTER, ROCOCO_ICON_VIEW } from "./rococoIconPalette";

export type RococoPaint = {
  ivory: string;
  gold: string;
  goldLight: string;
  silver: string;
  silverDeep: string;
  navy: string;
  blueMuted: string;
  blueDeep: string;
  burgundy: string;
  burgundyVelvet: string;
  outline: string;
};

interface RococoIconFrameProps {
  size: number;
  className?: string;
  children: (paint: RococoPaint) => ReactNode;
}

/** Rococo-era pin art; centered at marker origin. */
export function RococoIconFrame({ size, className, children }: RococoIconFrameProps) {
  const uid = useId().replace(/:/g, "");
  const p = (name: string) => `url(#${uid}-${name})`;

  const paint: RococoPaint = {
    ivory: p("ivory"),
    gold: p("gold"),
    goldLight: p("goldLight"),
    silver: p("silver"),
    silverDeep: ROCOCO_ICON.silverDeep,
    navy: p("navy"),
    blueMuted: p("blueMuted"),
    blueDeep: p("blueDeep"),
    burgundy: p("burgundy"),
    burgundyVelvet: ROCOCO_ICON.burgundyVelvet,
    outline: ROCOCO_ICON.outline,
  };

  return (
    <g
      className={className}
      transform={markerIconTransform(size, ROCOCO_ICON_VIEW, ROCOCO_ICON_CENTER, ROCOCO_ICON_CENTER)}
    >
      <defs>
        <linearGradient id={`${uid}-ivory`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="50%" stopColor={ROCOCCO_ICON.ivory} />
          <stop offset="100%" stopColor="#E8E0D4" />
        </linearGradient>
        <linearGradient id={`${uid}-gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2E4B8" />
          <stop offset="45%" stopColor={ROCOCCO_ICON.gold} />
          <stop offset="100%" stopColor="#A88848" />
        </linearGradient>
        <linearGradient id={`${uid}-goldLight`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFF8E8" />
          <stop offset="100%" stopColor="#C9B070" />
        </linearGradient>
        <linearGradient id={`${uid}-silver`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E8ECEF" />
          <stop offset="50%" stopColor={ROCOCCO_ICON.silver} />
          <stop offset="100%" stopColor={ROCOCCO_ICON.silverDeep} />
        </linearGradient>
        <linearGradient id={`${uid}-blueMuted`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7A8FA8" />
          <stop offset="55%" stopColor={ROCOCCO_ICON.blueMuted} />
          <stop offset="100%" stopColor={ROCOCCO_ICON.blueDeep} />
        </linearGradient>
        <linearGradient id={`${uid}-burgundy`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A85058" />
          <stop offset="100%" stopColor={ROCOCCO_ICON.burgundyVelvet} />
        </linearGradient>
        <radialGradient id={`${uid}-navy`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#5A6D8C" />
          <stop offset="100%" stopColor={ROCOCCO_ICON.blueDeep} />
        </radialGradient>
      </defs>
      {children(paint)}
    </g>
  );
}