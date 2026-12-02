import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { markerIconTransform } from "./markerIconScale";
import { ArtworkMapIcon } from "./artwork/ArtworkMapIcon";
import {
  ARTWORK_PIN_METRICS,
  artworkMapDisplaySize,
  artworkMarkerHitRect,
} from "./artwork/artworkPinMetrics";
import { pinFloatMotionStyle } from "./pinFloatMotion";

interface MapArtworkMarkerProps {
  event: HistoricalEvent;
  x: number;
  y: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onPointerHover?: (active: boolean) => void;
}

export function MapArtworkMarker({
  event,
  x,
  y,
  selected,
  onSelect,
  onPointerHover,
}: MapArtworkMarkerProps) {
  const pinId = event.artwork?.pinId;
  if (!pinId) return null;

  const metrics = ARTWORK_PIN_METRICS[pinId];
  const hit = artworkMarkerHitRect(pinId);
  const displaySize = artworkMapDisplaySize(pinId);
  const transform = markerIconTransform(
    displaySize,
    metrics.artboardW,
    metrics.anchorX,
    metrics.anchorY
  );

  return (
    <g
      className={`map-artwork-marker${selected ? " map-artwork-marker--selected" : ""}`}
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
        <rect
          className="map-event-marker__hit"
          x={hit.x}
          y={hit.y}
          width={hit.width}
          height={hit.height}
        />
        <g className="map-artwork-marker__stack">
          <g className="map-artwork-marker__art-wrap">
            <g transform={transform}>
              <ArtworkMapIcon pinId={pinId} />
            </g>
          </g>
        </g>
      </g>
    </g>
  );
}