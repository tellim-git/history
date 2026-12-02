import type { YearPageId } from "../../pages/yearPages";

/** Symbolic course points ahead of the ship (WGS84), drawn from ship position outward. */
export interface VoyageRouteDef {
  pageId: YearPageId;
  eventId: string;
  outward: Array<{ latitude: number; longitude: number }>;
}

/** Symbolic outward voyages on the 1400 map (Atlantic waters only). */
export const VOYAGE_ROUTES: VoyageRouteDef[] = [
  {
    pageId: "a",
    eventId: "columbus-indies-1492",
    outward: [
      { latitude: 42.0, longitude: -31.0 },
      { latitude: 41.6, longitude: -34.5 },
      { latitude: 40.8, longitude: -38.0 },
    ],
  },
  {
    pageId: "a",
    eventId: "dias-cape-1488",
    outward: [
      { latitude: 35.2, longitude: -22.5 },
      { latitude: 33.4, longitude: -23.0 },
      { latitude: 31.5, longitude: -23.5 },
    ],
  },
  {
    pageId: "a",
    eventId: "gama-india-1498",
    outward: [
      { latitude: 33.2, longitude: -15.8 },
      { latitude: 31.8, longitude: -16.8 },
      { latitude: 30.2, longitude: -17.5 },
    ],
  },
  {
    pageId: "b",
    eventId: "magellan-circumnavigation-1519",
    outward: [
      { latitude: 40.2, longitude: -33.5 },
      { latitude: 38.8, longitude: -36.5 },
      { latitude: 37.2, longitude: -39.0 },
    ],
  },
  {
    pageId: "c",
    eventId: "mayflower-compact-1620",
    outward: [
      { latitude: 50.14, longitude: -8.0 },
      { latitude: 50.06, longitude: -9.6 },
      { latitude: 49.98, longitude: -11.2 },
    ],
  },
];