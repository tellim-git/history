import { mapPaths } from "../../data/map/mapData";

export const TOOLTIP_WIDTH = 108;
export const TOOLTIP_HEIGHT = 18;
export const TOOLTIP_GAP = 12;

const MARKER_CLEAR_R = 44;

export interface PinPosition {
  id: string;
  x: number;
  y: number;
}

function clampTooltipCenter(x: number, y: number): { x: number; y: number } {
  const { width, height } = mapPaths.meta;
  const margin = 6;
  const halfW = TOOLTIP_WIDTH / 2;
  return {
    x: Math.max(margin + halfW, Math.min(width - margin - halfW, x)),
    y: Math.max(margin + TOOLTIP_HEIGHT / 2, Math.min(height - margin - TOOLTIP_HEIGHT / 2, y)),
  };
}

function tooltipHitsMarker(tcx: number, tcy: number, pin: PinPosition): boolean {
  const dx = Math.abs(tcx - pin.x);
  const dy = Math.abs(tcy - pin.y);
  if (dx < TOOLTIP_WIDTH / 2 + MARKER_CLEAR_R && dy < TOOLTIP_HEIGHT / 2 + MARKER_CLEAR_R) {
    return true;
  }
  const dist = Math.hypot(tcx - pin.x, tcy - pin.y);
  return dist < MARKER_CLEAR_R + 24;
}

function collidesWithPeers(tcx: number, tcy: number, selfId: string, peers: PinPosition[]): boolean {
  return peers.some((p) => p.id !== selfId && tooltipHitsMarker(tcx, tcy, p));
}

/** Pick tooltip center in map SVG units (top preferred). */
export function computeTooltipCenter(
  pinX: number,
  pinY: number,
  eventId: string,
  peers: PinPosition[],
  sealR: number
): { x: number; y: number } {
  const lead = sealR >= 30 ? 40 : 32;
  const gap = TOOLTIP_GAP;
  const candidates = [
    { x: pinX, y: pinY - lead - gap },
    { x: pinX, y: pinY + lead + gap },
    { x: pinX - 62, y: pinY },
    { x: pinX + 62, y: pinY },
  ];

  for (const c of candidates) {
    const clamped = clampTooltipCenter(c.x, c.y);
    if (!collidesWithPeers(clamped.x, clamped.y, eventId, peers)) {
      return clamped;
    }
  }
  return clampTooltipCenter(candidates[0].x, candidates[0].y);
}