import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { markerIconTransform } from "./markerIconScale";
import { RococoMonarchIllustrationArt } from "./illustrations/RococoMonarchIllustrations";
import {
  ROCOCO_MONARCH_ANCHOR,
  ROCOCO_MONARCH_ARTBOARD,
  ROCOCO_MONARCH_MAP_SIZE,
} from "./illustrations/rococoMonarchIllustrationMetrics";
import { pinFloatMotionStyle } from "./pinFloatMotion";

const HIT_R = 30;

interface MapPersonIllustrationMarkerProps {
  event: HistoricalEvent;
  x: number;
  y: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onPointerHover?: (active: boolean) => void;
}

export function MapPersonIllustrationMarker({
  event,
  x,
  y,
  selected,
  onSelect,
  onPointerHover,
}: MapPersonIllustrationMarkerProps) {
  const illustration = event.personArchive?.illustration;
  if (!illustration) return null;

  const size = ROCOCO_MONARCH_MAP_SIZE;
  const transform = markerIconTransform(
    size,
    ROCOCO_MONARCH_ARTBOARD.width,
    ROCOCO_MONARCH_ANCHOR.x,
    ROCOCO_MONARCH_ANCHOR.y
  );

  return (
    <g
      className={`map-person-illustration-marker${selected ? " map-person-illustration-marker--selected" : ""}`}
      transform={`translate(${x}, ${y})`}
      role="button"
      tabIndex={0}
      aria-label={event.title}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(event.id);
      }}
      onMouseEnter={() => onPointerHover?.(true)}
      onMouseLeave={() => onPointerHover?.(false)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(event.id);
        }
      }}
    >
      <g className="map-pin-float" style={pinFloatMotionStyle(event.id)}>
        <circle className="map-event-marker__hit" r={HIT_R} cx={0} cy={0} />
        <g className="map-person-illustration-marker__stack">
          <g className="map-person-illustration-marker__art-wrap">
            <g transform={transform}>
              <RococoMonarchIllustrationArt id={illustration} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}