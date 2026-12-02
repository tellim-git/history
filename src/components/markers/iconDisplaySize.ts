import type { HistoricalEvent } from "../../data/historicalEvents/types";
import { markerMetricsForPage } from "./markerMetrics";

const COMPACT_1600_EVENT_ICON_PX: Partial<Record<string, number>> = {
  "netherlands-independence-1648": 42,
  "peace-of-westphalia-1648": 42,
  "revocation-edict-nantes-1685": 42,
};

/** On-map icon footprint (ships may be slightly wider on page b). */
export function iconDisplaySizeForEvent(event: HistoricalEvent): number {
  const { iconSize } = markerMetricsForPage(event.pageId);
  if (event.pageId === "c") {
    const compact = COMPACT_1600_EVENT_ICON_PX[event.id];
    if (compact != null) return compact;
  }
  if (event.pageId === "b" && event.markerType === "ship" && event.shipStyle === "victoria") {
    return 52;
  }
  if (event.pageId === "c" && event.markerType === "ship") {
    return 52;
  }
  return iconSize;
}