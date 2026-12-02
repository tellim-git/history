import type { MapMarker } from "./types";

/**
 * Page 1400 (pageId "a") only — verify year-as-page pin layers.
 * Delete this file or set ENABLE_TEST_CITY_PINS = false when done.
 */
export const TEST_CITY_PINS: MapMarker[] = [
  { id: "test-london", pageId: "a", lon: -0.1278, lat: 51.5074, label: "London" },
  { id: "test-paris", pageId: "a", lon: 2.3522, lat: 48.8566, label: "Paris" },
  { id: "test-lisbon", pageId: "a", lon: -9.1393, lat: 38.7223, label: "Lisbon" },
  { id: "test-madrid", pageId: "a", lon: -3.7038, lat: 40.4168, label: "Madrid" },
  { id: "test-berlin", pageId: "a", lon: 13.405, lat: 52.52, label: "Berlin" },
  { id: "test-prague", pageId: "a", lon: 14.4378, lat: 50.0755, label: "Prague" },
];

export const ENABLE_TEST_CITY_PINS = false;