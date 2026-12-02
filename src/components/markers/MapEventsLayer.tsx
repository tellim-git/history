import { useMemo, useState } from "react";
import { eventsForPage } from "../../data/historicalEvents";
import { resolveEventPinPosition } from "../../data/historicalEvents/pinAbsoluteLayout1500";
import type { YearPageId } from "../../pages/yearPages";
import { mapPaths } from "../../data/map/mapData";
import { lonLatToSvg, parseProjectionFromMeta } from "../../map/geoProjection";
import { MapEventMarker } from "./MapEventMarker";
import { MapPersonIllustrationMarker } from "./MapPersonIllustrationMarker";
import { MapArtworkMarker } from "./MapArtworkMarker";
import { MapEventTooltipsLayer } from "./MapEventTooltipsLayer";
import { MapPersonArchiveLayer } from "./MapPersonArchiveLayer";
import { MapVoyageRoutes } from "./MapVoyageRoutes";
import "./MapEventMarkers.css";
import "./VoyageRoutes.css";

interface MapEventsLayerProps {
  activePageId: YearPageId;
  selectedEventId: string | null;
  onSelectEvent: (id: string) => void;
}

export function MapEventsLayer({
  activePageId,
  selectedEventId,
  onSelectEvent,
}: MapEventsLayerProps) {
  const [hoveredEventId, setHoveredEventId] = useState<string | null>(null);
  const projection = parseProjectionFromMeta(mapPaths.meta);
  if (!projection) return null;

  const events = eventsForPage(activePageId);
  if (events.length === 0) return null;

  const handleSelect = (id: string) => {
    if (selectedEventId === id) {
      onSelectEvent("");
    } else {
      onSelectEvent(id);
    }
  };

  const geoEvents = events.filter((e) => e.markerType !== "person-archive");

  const pinPositions = useMemo(
    () =>
      geoEvents.map((ev) => {
        const projected = lonLatToSvg(ev.longitude, ev.latitude, projection);
        const { x, y } = resolveEventPinPosition(ev.id, projected.x, projected.y);
        return { id: ev.id, x, y };
      }),
    [activePageId, projection]
  );

  const pinById = useMemo(() => new Map(pinPositions.map((p) => [p.id, p])), [pinPositions]);

  return (
    <g className="map-events-layer" aria-label="역사적 사건">
      <MapVoyageRoutes
        activePageId={activePageId}
        events={geoEvents}
        projection={projection}
        selectedEventId={selectedEventId}
        hoveredEventId={hoveredEventId}
      />
      <MapPersonArchiveLayer
        activePageId={activePageId}
        selectedEventId={selectedEventId}
        onSelectEvent={onSelectEvent}
      />
      {[...geoEvents]
        .sort((a, b) => {
          const aSel = a.id === selectedEventId ? 1 : 0;
          const bSel = b.id === selectedEventId ? 1 : 0;
          return aSel - bSel;
        })
        .map((ev) => {
          const pin = pinById.get(ev.id);
          if (!pin) return null;
          if (ev.markerType === "artwork") {
            return (
              <MapArtworkMarker
                key={ev.id}
                event={ev}
                x={pin.x}
                y={pin.y}
                selected={selectedEventId === ev.id}
                onSelect={handleSelect}
                onPointerHover={(active) =>
                  setHoveredEventId((id) => (active ? ev.id : id === ev.id ? null : id))
                }
              />
            );
          }
          if (ev.markerType === "person-illustration") {
            return (
              <MapPersonIllustrationMarker
                key={ev.id}
                event={ev}
                x={pin.x}
                y={pin.y}
                selected={selectedEventId === ev.id}
                onSelect={handleSelect}
                onPointerHover={(active) =>
                  setHoveredEventId((id) => (active ? ev.id : id === ev.id ? null : id))
                }
              />
            );
          }
          return (
            <MapEventMarker
              key={ev.id}
              event={ev}
              x={pin.x}
              y={pin.y}
              selected={selectedEventId === ev.id}
              onSelect={handleSelect}
              onPointerHover={(active) =>
                setHoveredEventId((id) => (active ? ev.id : id === ev.id ? null : id))
              }
            />
          );
        })}
      <MapEventTooltipsLayer
        hoveredEventId={hoveredEventId}
        events={geoEvents}
        pinPositions={pinPositions}
      />
    </g>
  );
}