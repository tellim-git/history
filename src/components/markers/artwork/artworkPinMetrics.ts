import type { ArtworkPinId } from "../../../data/historicalEvents/types";

export const ARTWORK_MAP_SIZE = 56;

/** 1600 baroque map footprint (frame included), 1.5× relaxed layout: portrait ~42×57px, landscape ~57×39px. */
const BAROQUE_PORTRAIT_MAP_SCALE = (28 / 56) * 1.5;
const BAROQUE_LANDSCAPE_MAP_SCALE = (38 / 56) * 1.5;

/** Map display scale relative to default pin footprint (1 = 56px width). */
export const ARTWORK_PIN_MAP_SCALE: Partial<Record<ArtworkPinId, number>> = {
  "van-eyck-arnolfini": 0.8,
  "donatello-david": 0.8,
  "caravaggio-calling-matthew": BAROQUE_LANDSCAPE_MAP_SCALE,
  "rubens-descent-cross": BAROQUE_PORTRAIT_MAP_SCALE,
  "rembrandt-night-watch": BAROQUE_LANDSCAPE_MAP_SCALE,
  "velazquez-las-meninas": BAROQUE_PORTRAIT_MAP_SCALE,
  "vermeer-girl-pearl": BAROQUE_PORTRAIT_MAP_SCALE,
};

export function artworkMapDisplaySize(pinId: ArtworkPinId): number {
  return ARTWORK_MAP_SIZE * (ARTWORK_PIN_MAP_SCALE[pinId] ?? 1);
}

export interface ArtworkPinMetrics {
  artboardW: number;
  artboardH: number;
  anchorX: number;
  anchorY: number;
}

export const ARTWORK_PIN_METRICS: Record<ArtworkPinId, ArtworkPinMetrics> = {
  "botticelli-venus": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "leonardo-dual": { artboardW: 88, artboardH: 54, anchorX: 44, anchorY: 50 },
  "van-eyck-arnolfini": { artboardW: 46, artboardH: 62, anchorX: 23, anchorY: 58 },
  "donatello-david": { artboardW: 40, artboardH: 58, anchorX: 20, anchorY: 54 },
  "michelangelo-triple": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "raphael-school-athens": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "titian-venus-urbino": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "bruegel-tower-babel": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "caravaggio-calling-matthew": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "rubens-descent-cross": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
  "rembrandt-night-watch": { artboardW: 76, artboardH: 52, anchorX: 38, anchorY: 48 },
  "velazquez-las-meninas": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
  "vermeer-girl-pearl": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
  "boucher-pompadour": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
  "fragonard-swing": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
  "david-napoleon-alps": { artboardW: 42, artboardH: 58, anchorX: 21, anchorY: 54 },
};

/** Screen-pixel hit box matching scaled artboard (anchor at pin origin). */
export function artworkMarkerHitRect(pinId: ArtworkPinId) {
  const m = ARTWORK_PIN_METRICS[pinId];
  const s = artworkMapDisplaySize(pinId) / m.artboardW;
  return {
    x: -m.anchorX * s,
    y: -m.anchorY * s,
    width: m.artboardW * s,
    height: m.artboardH * s,
  };
}