import { mapPaths } from "../map/mapData";
import { applyPinPixelOffset } from "./pinDisplayAdjustments";
import { PIN_ABSOLUTE_LAYOUT_1600 } from "./pinAbsoluteLayout1600";
import { PIN_ABSOLUTE_LAYOUT_1700 } from "./pinAbsoluteLayout1700";

/** Screenshot reference frame (map content area); positions scale with SVG meta width/height. */
export const MAP_LAYOUT_REFERENCE = { width: 766, height: 547 } as const;

/**
 * Pin center positions for the 1500 map (page b), in reference pixels.
 * Applied as absolute SVG coordinates — not added to projection or displayOffset.
 */
export const PIN_ABSOLUTE_LAYOUT_1500: Record<string, { refX: number; refY: number }> = {
  "henry-viii-supremacy-1534": { refX: 392, refY: 191 },
  "act-of-uniformity-1559": { refX: 427, refY: 219 },
  "armada-defeat-1588": { refX: 434, refY: 254 },
  "jesuit-society-1534": { refX: 487, refY: 282 },
  "huguenot-wars-1562": { refX: 533, refY: 270 },
  "st-bartholomew-massacre-1572": { refX: 454, refY: 325 },
  "edict-of-nantes-1598": { refX: 403, refY: 302 },
  "luther-ninety-five-theses-1517": { refX: 595, refY: 207 },
  "peace-of-augsburg-1555": { refX: 568, refY: 270 },
  "council-of-trent-1545": { refX: 568, refY: 322 },
  "artwork-bruegel-babel-1500": { refX: 505, refY: 225 },
  "artwork-michelangelo-1500": { refX: 575, refY: 367 },
  "artwork-raphael-athens-1500": { refX: 610, refY: 409 },
  "artwork-titian-venus-1500": { refX: 620, refY: 337 },
};

export function absolutePinPositionFromRef(refX: number, refY: number): { x: number; y: number } {
  const { width, height } = mapPaths.meta;
  const { width: refW, height: refH } = MAP_LAYOUT_REFERENCE;
  return {
    x: (refX / refW) * width,
    y: (refY / refH) * height,
  };
}

/** Resolve displayed pin center in SVG user space (viewBox coordinates). */
export function resolveEventPinPosition(
  eventId: string,
  projectedX: number,
  projectedY: number
): { x: number; y: number } {
  const layout =
    PIN_ABSOLUTE_LAYOUT_1500[eventId] ??
    PIN_ABSOLUTE_LAYOUT_1600[eventId] ??
    PIN_ABSOLUTE_LAYOUT_1700[eventId];
  if (layout) {
    return absolutePinPositionFromRef(layout.refX, layout.refY);
  }
  return applyPinPixelOffset(eventId, projectedX, projectedY);
}