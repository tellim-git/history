/** Centered scale transform for map marker artwork. */
export function markerIconTransform(size: number, designSize: number, cx: number, cy: number): string {
  const s = size / designSize;
  return `translate(${-cx * s}, ${-cy * s}) scale(${s})`;
}