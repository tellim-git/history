import type { YearPageId } from "../../pages/yearPages";

/** Royal seal radius in map SVG units (~68–72 px diameter). */
export const MARKER_SEAL_R = 35;

/** Shared heritage / ship icon footprint width (≈1.6× former 44px). */
export const MARKER_ICON_SIZE = 70;

/** Standard Renaissance-era pin footprint (~44–48px). */
export const MARKER_ICON_SIZE_STANDARD = 46;
/** ~70px diameter royal seal on 1500 map pins */
export const MARKER_SEAL_R_STANDARD = 35;

export const PERSON_ARCHIVE_FRAME_SIZE = 72;
export const PERSON_ARCHIVE_SEAL_R = 42;

export function markerMetricsForEvent(
  pageId: YearPageId,
  markerType: string
): { sealR: number; iconSize: number } {
  if (markerType === "person-archive") {
    return { sealR: PERSON_ARCHIVE_SEAL_R, iconSize: PERSON_ARCHIVE_FRAME_SIZE };
  }
  return markerMetricsForPage(pageId);
}

export function markerMetricsForPage(pageId: YearPageId): {
  sealR: number;
  iconSize: number;
} {
  if (pageId === "a") {
    return { sealR: MARKER_SEAL_R, iconSize: MARKER_ICON_SIZE };
  }
  return { sealR: MARKER_SEAL_R_STANDARD, iconSize: MARKER_ICON_SIZE_STANDARD };
}