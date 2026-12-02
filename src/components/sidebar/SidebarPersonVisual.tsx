import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { RococoMonarchIllustrationArt } from "../markers/illustrations/RococoMonarchIllustrations";
import {
  ROCOCO_MONARCH_ARTBOARD,
  ROCOCO_MONARCH_SIDEBAR_HEIGHT,
  ROCOCO_MONARCH_SIDEBAR_WIDTH,
} from "../markers/illustrations/rococoMonarchIllustrationMetrics";
import { SidebarPersonPortrait } from "./SidebarPersonPortrait";

interface SidebarPersonVisualProps {
  personArchive: NonNullable<HistoricalEvent["personArchive"]>;
}

export function SidebarPersonVisual({ personArchive }: SidebarPersonVisualProps) {
  if (personArchive.illustration) {
    return (
      <figure className="sidebar-person-archive-portrait-figure sidebar-person-archive-illustration-figure">
        <svg
          className="sidebar-person-archive-illustration-svg"
          viewBox={`0 0 ${ROCOCO_MONARCH_ARTBOARD.width} ${ROCOCO_MONARCH_ARTBOARD.height}`}
          width={ROCOCO_MONARCH_SIDEBAR_WIDTH}
          height={ROCOCO_MONARCH_SIDEBAR_HEIGHT}
          aria-hidden
        >
          <RococoMonarchIllustrationArt id={personArchive.illustration} />
        </svg>
      </figure>
    );
  }
  if (personArchive.portrait) {
    return <SidebarPersonPortrait portrait={personArchive.portrait} />;
  }
  return null;
}