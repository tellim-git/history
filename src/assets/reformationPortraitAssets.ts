import type { PersonArchivePortrait } from "../data/historicalEvents/types";
import { publicAssetUrl } from "../utils/publicAssetUrl";

export interface PortraitAssetConfig {
  /** Path under `public/` (Vite) or `preview/assets/` for static preview */
  fileName: string;
  /** CSS object-position for map medal crop */
  mapObjectPosition: string;
  /** CSS object-position for sidebar frame crop */
  sidebarObjectPosition: string;
  attribution: string;
}

export const REFORMATION_PORTRAIT_ASSETS: Record<PersonArchivePortrait, PortraitAssetConfig> = {
  "martin-luther": {
    fileName: "martin-luther.jpg",
    mapObjectPosition: "50% 18%",
    sidebarObjectPosition: "50% 12%",
    attribution:
      "Lucas Cranach (I), Bildnis Martin Luthers (1532) — Wikimedia Commons (public domain)",
  },
  "john-calvin": {
    fileName: "john-calvin.jpg",
    mapObjectPosition: "38% 28%",
    sidebarObjectPosition: "42% 12%",
    attribution:
      "Portrait of John Calvin (16th c., anonymous) — Wikimedia Commons (public domain)",
  },
  "henry-viii": {
    fileName: "henry-viii.jpg",
    mapObjectPosition: "50% 20%",
    sidebarObjectPosition: "50% 8%",
    attribution:
      "After Hans Holbein the Younger, Portrait of Henry VIII — Wikimedia Commons (public domain)",
  },
  "elizabeth-i": {
    fileName: "elizabeth-i.jpg",
    mapObjectPosition: "50% 14%",
    sidebarObjectPosition: "50% 10%",
    attribution: "Elizabeth I when a Princess — Wikimedia Commons (public domain)",
  },
  "louis-xiv": {
    fileName: "louis-xiv.jpg",
    mapObjectPosition: "50% 12%",
    sidebarObjectPosition: "50% 6%",
    attribution: "Louis XIV of France — Wikimedia Commons (public domain)",
  },
  "philip-ii": {
    fileName: "philip-ii.jpg",
    mapObjectPosition: "50% 16%",
    sidebarObjectPosition: "50% 8%",
    attribution: "Philip II of Spain — Wikimedia Commons (public domain)",
  },
  "thomas-hobbes": {
    fileName: "thomas-hobbes.jpg",
    mapObjectPosition: "50% 12%",
    sidebarObjectPosition: "50% 8%",
    attribution: "Thomas Hobbes — Wikimedia Commons (public domain)",
  },
  "john-locke": {
    fileName: "john-locke.jpg",
    mapObjectPosition: "50% 10%",
    sidebarObjectPosition: "50% 6%",
    attribution: "John Locke — Wikimedia Commons (public domain)",
  },
  "jean-jacques-rousseau": {
    fileName: "jean-jacques-rousseau.jpg",
    mapObjectPosition: "50% 10%",
    sidebarObjectPosition: "50% 6%",
    attribution: "Jean-Jacques Rousseau — Wikimedia Commons (public domain)",
  },
};

export function portraitPublicSrc(portrait: PersonArchivePortrait): string {
  return publicAssetUrl(`assets/portraits/${REFORMATION_PORTRAIT_ASSETS[portrait].fileName}`);
}

export function portraitPreviewSrc(portrait: PersonArchivePortrait): string {
  return `./assets/portraits/${REFORMATION_PORTRAIT_ASSETS[portrait].fileName}`;
}