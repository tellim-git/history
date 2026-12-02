import { mapPaths } from "../data/map/mapData";
import type { YearPageId } from "../pages/yearPages";
import { mapStyle } from "../map/mapConfig";
import { MapEventsLayer } from "./markers/MapEventsLayer";
import "./EuropeMap.css";

interface EuropeMapProps {
  activePageId: YearPageId;
  selectedEventId: string | null;
  onSelectEvent: (id: string) => void;
  onSeaClick: () => void;
}

export function EuropeMap({
  activePageId,
  selectedEventId,
  onSelectEvent,
  onSeaClick,
}: EuropeMapProps) {
  const { meta, territories } = mapPaths;
  const aspect = meta.width / meta.height;

  return (
    <div className="europe-map-frame">
      <div
        className="europe-map-wrap"
        style={{ aspectRatio: String(aspect) }}
      >
        <svg
          className="europe-map"
          viewBox={meta.viewBox}
          width="100%"
          height="100%"
          role="img"
          aria-label="서유럽·중유럽 지도"
          preserveAspectRatio="xMidYMid meet"
          onClick={(e) => {
            const t = e.target as SVGElement;
            if (t.classList?.contains("map-sea")) onSeaClick();
          }}
        >
          <rect
            className="map-sea"
            width={meta.width}
            height={meta.height}
          />
          <g className="land-layer" pointerEvents="none">
            {territories.map((t) => (
              <path
                key={t.id}
                d={t.path}
                className="territory-land"
                strokeWidth={mapStyle.borderWidth}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </g>
          <MapEventsLayer
            activePageId={activePageId}
            selectedEventId={selectedEventId}
            onSelectEvent={onSelectEvent}
          />
        </svg>
      </div>
    </div>
  );
}