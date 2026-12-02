export const TIMELINE_YEARS = [1400, 1500, 1600, 1700] as const;
export type YearKey = (typeof TIMELINE_YEARS)[number];
export const DEFAULT_YEAR: YearKey = 1400;

export function isYearKey(n: number): n is YearKey {
  return (TIMELINE_YEARS as readonly number[]).includes(n);
}

export function clampYear(n: number): YearKey {
  if (n <= TIMELINE_YEARS[0]) return TIMELINE_YEARS[0];
  if (n >= TIMELINE_YEARS[TIMELINE_YEARS.length - 1]) {
    return TIMELINE_YEARS[TIMELINE_YEARS.length - 1];
  }
  const snapped = TIMELINE_YEARS.reduce((prev, curr) =>
    Math.abs(curr - n) < Math.abs(prev - n) ? curr : prev
  );
  return snapped;
}

export function stepYear(current: YearKey, delta: number): YearKey {
  const idx = TIMELINE_YEARS.indexOf(current);
  const next = Math.max(0, Math.min(TIMELINE_YEARS.length - 1, idx + delta));
  return TIMELINE_YEARS[next];
}