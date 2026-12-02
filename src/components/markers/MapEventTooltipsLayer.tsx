import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { markerMetricsForPage } from "./markerMetrics";
import {
  computeTooltipCenter,
  TOOLTIP_HEIGHT,
  TOOLTIP_WIDTH,
} from "./markerTooltipLayout";
import type { PinPosition } from "./markerTooltipLayout";

interface MapEventTooltipsLayerProps {
  hoveredEventId: string | null;
  events: HistoricalEvent[];
  pinPositions: PinPosition[];
}

export function MapEventTooltipsLayer({
  hoveredEventId,
  events,
  pinPositions,
}: MapEventTooltipsLayerProps) {
  if (!hoveredEventId) return null;

  const event = events.find((e) => e.id === hoveredEventId);
  const pin = pinPositions.find((p) => p.id === hoveredEventId);
  if (!event || !pin) return null;

  const { sealR } = markerMetricsForPage(event.pageId);
  const { x, y } = computeTooltipCenter(pin.x, pin.y, event.id, pinPositions, sealR);

  return (
    <g className="map-event-tooltips-layer" pointerEvents="none" aria-hidden>
      <g className="map-event-marker__tooltip map-event-marker__tooltip--visible" transform={`translate(${x}, ${y})`}>
        <rect
          className="map-event-marker__tooltip-bg"
          x={-TOOLTIP_WIDTH / 2}
          y={-TOOLTIP_HEIGHT / 2}
          width={TOOLTIP_WIDTH}
          height={TOOLTIP_HEIGHT}
        />
        <text className="map-event-marker__tooltip-text" y={2} textAnchor="middle">
          {event.tooltip}
        </text>
      </g>
    </g>
  );
}