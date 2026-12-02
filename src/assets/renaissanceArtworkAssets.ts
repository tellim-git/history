import type { RenaissanceArtworkPinId } from "../data/historicalEvents/types";
import { publicAssetUrl } from "../utils/publicAssetUrl";

export interface ArtworkImageSet {
  /** Primary image (paintings / sculpture) */
  main: string;
  /** Second panel for dual / triple pins & sidebar */
  secondary?: string;
  tertiary?: string;
  attribution: string;
}

export const RENAISSANCE_ARTWORK_IMAGES: Record<RenaissanceArtworkPinId, ArtworkImageSet> = {
  "botticelli-venus": {
    main: "birth-of-venus.jpg",
    attribution: "Sandro Botticelli, The Birth of Venus — Wikimedia Commons (public domain)",
  },
  "leonardo-dual": {
    main: "last-supper.jpg",
    secondary: "mona-lisa.jpg",
    attribution:
      "Leonardo da Vinci, The Last Supper & Mona Lisa — Wikimedia Commons (public domain)",
  },
  "van-eyck-arnolfini": {
    main: "arnolfini-portrait.jpg",
    attribution: "Jan van Eyck, The Arnolfini Portrait — Wikimedia Commons (public domain)",
  },
  "donatello-david": {
    main: "donatello-david.webp",
    attribution: "Donatello, David (bronze) — Wikimedia Commons (public domain)",
  },
  "michelangelo-triple": {
    main: "michelangelo-david.webp",
    secondary: "creation-of-adam.jpg",
    tertiary: "last-judgment.jpg",
    attribution: "Michelangelo — David, Creation of Adam, Last Judgment — Wikimedia Commons",
  },
  "raphael-school-athens": {
    main: "school-of-athens.jpg",
    attribution: "Raphael, The School of Athens — Wikimedia Commons (public domain)",
  },
  "titian-venus-urbino": {
    main: "venus-of-urbino.jpg",
    attribution: "Titian, Venus of Urbino — Wikimedia Commons (public domain)",
  },
  "bruegel-tower-babel": {
    main: "tower-of-babel.jpg",
    attribution: "Pieter Bruegel the Elder, The Tower of Babel (1563) — Wikimedia Commons",
  },
};

export function artworkPublicSrc(fileName: string): string {
  return publicAssetUrl(`assets/artworks/${fileName}`);
}

export function artworkPreviewSrc(fileName: string): string {
  return `./assets/artworks/${fileName}`;
}

export function artworkSrcForPin(pinId: RenaissanceArtworkPinId, which: "main" | "secondary" = "main") {
  const set = RENAISSANCE_ARTWORK_IMAGES[pinId];
  const file = which === "secondary" && set.secondary ? set.secondary : set.main;
  return artworkPublicSrc(file);
}