import { VOYAGE_ROUTES } from "../../data/historicalEvents/voyageRoutes";
import type { HistoricalEvent } from "../../data/historicalEvents/types";
import type { YearPageId } from "../../pages/yearPages";
import type { MapProjectionParams } from "../../map/geoProjection";
import { lonLatToSvg } from "../../map/geoProjection";
import { smoothPathThrough } from "../../map/smoothPath";

interface MapVoyageRoutesProps {
  activePageId: YearPageId;
  events: HistoricalEvent[];
  projection: MapProjectionParams;
  selectedEventId: string | null;
  hoveredEventId: string | null;
}

function routeOpacity(
  routeId: string,
  selectedEventId: string | null,
  hoveredEventId: string | null
): number {
  if (selectedEventId) {
    return selectedEventId === routeId ? 1 : 0.2;
  }
  if (hoveredEventId === routeId) return 1;
  return 0.6;
}

export function MapVoyageRoutes({
  activePageId,
  events,
  projection,
  selectedEventId,
  hoveredEventId,
}: MapVoyageRoutesProps) {
  const routesForPage = VOYAGE_ROUTES.filter((r) => r.pageId === activePageId);
  if (routesForPage.length === 0) return null;

  const shipEvents = events.filter((e) => e.markerType === "ship");
  if (shipEvents.length === 0) return null;

  const byId = new Map(shipEvents.map((e) => [e.id, e]));

  return (
    <g className="map-voyage-routes" aria-hidden>
      {routesForPage.map((route) => {
        const ev = byId.get(route.eventId);
        if (!ev) return null;

        const pts = [
          lonLatToSvg(ev.longitude, ev.latitude, projection),
          ...route.outward.map((v) => lonLatToSvg(v.longitude, v.latitude, projection)),
        ];

        const d = smoothPathThrough(pts);
        const opacity = routeOpacity(route.eventId, selectedEventId, hoveredEventId);

        return (
          <path
            key={route.eventId}
            className="map-voyage-route"
            data-event-id={route.eventId}
            d={d}
            style={{ opacity }}
          />
        );
      })}
    </g>
  );
}