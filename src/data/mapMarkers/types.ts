import type { YearPageId } from "../../pages/yearPages";

/** 지도 위 표식 — 연도(페이지)별로 데이터 분리 */
export interface MapMarker {
  id: string;
  pageId: YearPageId;
  /** WGS84 */
  lon: number;
  lat: number;
  label?: string;
}

export type MapMarkersByPage = Record<YearPageId, MapMarker[]>;