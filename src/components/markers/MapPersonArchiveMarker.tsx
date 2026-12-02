import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { PERSON_ARCHIVE_SEAL_R } from "./markerMetrics";
import { ReformationPortraitMedal } from "./ReformationPortraitMedal";
import { pinFloatMotionStyle } from "./pinFloatMotion";

const SEAL_R = PERSON_ARCHIVE_SEAL_R;
const FRAME_HALF = 36;
const NAME_KO_Y = FRAME_HALF + 14;
const NAME_EN_Y = FRAME_HALF + 28;
const NAME_COUNTRY_Y = FRAME_HALF + 40;

interface MapPersonArchiveMarkerProps {
  event: HistoricalEvent;
  x: number;
  y: number;
  selected: boolean;
  onSelect: (id: string) => void;
  onPointerHover?: (active: boolean) => void;
}

export function MapPersonArchiveMarker({
  event,
  x,
  y,
  selected,
  onSelect,
  onPointerHover,
}: MapPersonArchiveMarkerProps) {
  const label = event.archiveLabel;
  const portrait = event.personArchive?.portrait ?? "martin-luther";

  return (
    <g
      className={`map-person-archive-marker${selected ? " map-person-archive-marker--selected" : ""}`}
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
      <g className="map-person-archive-marker__column" textAnchor="middle">
        <g className="map-pin-float" style={pinFloatMotionStyle(event.id)}>
          <circle className="map-event-marker__hit" r={SEAL_R + 10} cx={0} cy={0} />

          <g className="map-person-archive-marker__medal">
            <ReformationPortraitMedal portrait={portrait} />
          </g>
        </g>

        {label && (
          <g className="map-person-archive-marker__labels" pointerEvents="none">
            <text className="map-person-archive-marker__name-ko" y={NAME_KO_Y} x={0}>
              {label.nameKo}
            </text>
            <text className="map-person-archive-marker__name-en" y={NAME_EN_Y} x={0}>
              {label.nameEn}
            </text>
            {label.countryKo && (
              <text className="map-person-archive-marker__name-country" y={NAME_COUNTRY_Y} x={0}>
                {label.countryKo}
              </text>
            )}
          </g>
        )}
      </g>
    </g>
  );
}