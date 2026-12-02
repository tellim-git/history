import type { BaroqueArtworkPinId } from "../data/historicalEvents/types";

export interface BaroqueArtworkImageSet {
  main: string;
  attribution: string;
}

export const BAROQUE_ARTWORK_IMAGES: Record<BaroqueArtworkPinId, BaroqueArtworkImageSet> = {
  "caravaggio-calling-matthew": {
    main: "calling-of-saint-matthew.jpg",
    attribution: "Caravaggio, The Calling of Saint Matthew — Wikimedia Commons (public domain)",
  },
  "rubens-descent-cross": {
    main: "rubens-descent-from-cross.jpg",
    attribution: "Peter Paul Rubens, The Descent from the Cross — Wikimedia Commons (public domain)",
  },
  "rembrandt-night-watch": {
    main: "night-watch.jpg",
    attribution: "Rembrandt, The Night Watch — Wikimedia Commons (public domain)",
  },
  "velazquez-las-meninas": {
    main: "las-meninas.jpg",
    attribution: "Diego Velázquez, Las Meninas — Wikimedia Commons (public domain)",
  },
  "vermeer-girl-pearl": {
    main: "girl-with-pearl-earring.jpg",
    attribution: "Johannes Vermeer, Girl with a Pearl Earring — Wikimedia Commons (public domain)",
  },
};