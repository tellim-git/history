import { applyPinPixelOffset } from "./pinDisplayAdjustments.js";

/** Must match territoryPaths.json meta width/height. */
const MAP_SVG_SIZE = { width: 1000, height: 713 };

export const MAP_LAYOUT_REFERENCE = { width: 766, height: 547 };

export const PIN_ABSOLUTE_LAYOUT_1500 = {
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

export function absolutePinPositionFromRef(refX, refY) {
  const { width, height } = MAP_SVG_SIZE;
  const { width: refW, height: refH } = MAP_LAYOUT_REFERENCE;
  return {
    x: (refX / refW) * width,
    y: (refY / refH) * height,
  };
}

export const PIN_ABSOLUTE_LAYOUT_1600 = {
  "artwork-caravaggio-matthew-1600": { refX: 610, refY: 395 },
  "artwork-rubens-descent-1600": { refX: 495, refY: 250 },
  "artwork-rembrandt-night-watch-1600": { refX: 532, refY: 196 },
  "artwork-velazquez-meninas-1600": { refX: 395, refY: 425 },
  "artwork-vermeer-pearl-1600": { refX: 492, refY: 205 },
  "netherlands-independence-1648": { refX: 535, refY: 218 },
  "peace-of-westphalia-1648": { refX: 580, refY: 250 },
  "revocation-edict-nantes-1685": { refX: 484, refY: 295 },
};

export const PIN_ABSOLUTE_LAYOUT_1700 = {
  "artwork-boucher-pompadour-1700": { refX: 440, refY: 280 },
  "artwork-fragonard-swing-1700": { refX: 510, refY: 305 },
  "artwork-david-napoleon-1700": { refX: 465, refY: 360 },
};

export function resolveEventPinPosition(eventId, projectedX, projectedY) {
  const layout =
    PIN_ABSOLUTE_LAYOUT_1500[eventId] ??
    PIN_ABSOLUTE_LAYOUT_1600[eventId] ??
    PIN_ABSOLUTE_LAYOUT_1700[eventId];
  if (layout) {
    return absolutePinPositionFromRef(layout.refX, layout.refY);
  }
  return applyPinPixelOffset(eventId, projectedX, projectedY);
}