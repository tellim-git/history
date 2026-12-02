export type ArtworkFrameStyle = "renaissance" | "baroque" | "rococo";

export interface FramePalette {
  gold: string;
  goldDeep: string;
  goldHi: string;
  mat: string;
}

export const FRAME_PALETTES: Record<ArtworkFrameStyle, FramePalette> = {
  renaissance: {
    gold: "#C5A063",
    goldDeep: "#8A6B38",
    goldHi: "#E2C88E",
    mat: "#1E1812",
  },
  baroque: {
    gold: "#B08A3C",
    goldDeep: "#6E5528",
    goldHi: "#C9A24E",
    mat: "#16120E",
  },
  rococo: {
    gold: "#D4B878",
    goldDeep: "#B89A58",
    goldHi: "#F0E6C8",
    mat: "#1C1814",
  },
};

const BAROQUE_PIN_IDS = new Set([
  "caravaggio-calling-matthew",
  "rubens-descent-cross",
  "rembrandt-night-watch",
  "velazquez-las-meninas",
  "vermeer-girl-pearl",
]);

const ROCOCO_PIN_IDS = new Set(["boucher-pompadour", "fragonard-swing", "david-napoleon-alps"]);

export function frameStyleForPinId(pinId: string): ArtworkFrameStyle {
  if (BAROQUE_PIN_IDS.has(pinId)) return "baroque";
  if (ROCOCCO_PIN_IDS.has(pinId)) return "rococo";
  return "renaissance";
}