import type { RococoArtworkPinId } from "../data/historicalEvents/types";

export interface RococoArtworkImageSet {
  main: string;
  attribution: string;
}

export const ROCOCO_ARTWORK_IMAGES: Record<RococoArtworkPinId, RococoArtworkImageSet> = {
  "boucher-pompadour": {
    main: "boucher-pompadour.jpg",
    attribution:
      "François Boucher, Madame de Pompadour (1756) — Alte Pinakothek, Wikimedia Commons (public domain)",
  },
  "fragonard-swing": {
    main: "fragonard-swing.jpg",
    attribution: "Jean-Honoré Fragonard, The Swing — Wallace Collection, Wikimedia Commons (public domain)",
  },
  "david-napoleon-alps": {
    main: "david-napoleon-alps.jpg",
    attribution:
      "Jacques-Louis David, Napoleon Crossing the Alps (1801) — Château de Malmaison, Wikimedia Commons (public domain)",
  },
};