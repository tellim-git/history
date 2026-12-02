import type { PersonArchivePortrait } from "../../data/historicalEvents/types";
import {
  portraitPublicSrc,
  REFORMATION_PORTRAIT_ASSETS,
} from "../../assets/reformationPortraitAssets";

interface SidebarPersonPortraitProps {
  portrait: PersonArchivePortrait;
}

/** 3:4 sidebar frame — separate from map medal (no SVG clipPath bleed). */
export function SidebarPersonPortrait({ portrait }: SidebarPersonPortraitProps) {
  const { sidebarObjectPosition, attribution } = REFORMATION_PORTRAIT_ASSETS[portrait];

  return (
    <figure className="sidebar-person-archive-portrait-figure">
      <img
        className="sidebar-person-archive-portrait-img"
        src={portraitPublicSrc(portrait)}
        alt=""
        loading="lazy"
        decoding="async"
        style={{ objectPosition: sidebarObjectPosition }}
      />
      <figcaption className="visually-hidden">{attribution}</figcaption>
    </figure>
  );
}