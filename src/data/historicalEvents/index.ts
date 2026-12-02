export type { HistoricalEvent, MarkerType, PointStyle, ShipStyle } from "./types";
export { HISTORICAL_EVENTS } from "./events";

import type { YearPageId } from "../../pages/yearPages";
import { HISTORICAL_EVENTS } from "./events";
import type { HistoricalEvent } from "./types";

export function eventsForPage(pageId: YearPageId): HistoricalEvent[] {
  return HISTORICAL_EVENTS.filter((e) => e.pageId === pageId);
}

export function eventById(id: string | null): HistoricalEvent | undefined {
  if (!id) return undefined;
  return HISTORICAL_EVENTS.find((e) => e.id === id);
}