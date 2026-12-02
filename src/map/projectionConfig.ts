/**
 * Geographic view / Atlantic compression settings.
 * Must stay in sync with scripts/generate-map-data.mjs MAP_CONFIG.bounds
 * when regenerating SVG paths.
 */
export const displayBounds = {
  west: -26,
  east: 24,
  south: 32.5,
  north: 64.5,
} as const;

export const priorityCountryNames = [
  "Spain",
  "Portugal",
  "France",
  "Germany",
  "United Kingdom",
  "Czechia",
] as const;