/** Visual-only pin offsets (canonical WGS84 in event data is unchanged). */
export const PIN_DISPLAY_PIXEL_OFFSET = {
  "east-india-company-1600": { dx: 10, dy: -8 },
  "thirty-years-war-1618": { dx: 6, dy: -10 },
  "mayflower-compact-1620": { dx: 12, dy: 4 },
  "war-austrian-succession-1740": { dx: -8, dy: 10 },
  "seven-years-war-1756": { dx: 10, dy: -8 },
  "monarch-peter-the-great": { dx: -200, dy: 45 },
  "monarch-catherine-ii": { dx: -162, dy: 108 },
  "monarch-maria-theresa-1700": { dx: 26, dy: -24 },
  "monarch-frederick-ii": { dx: -24, dy: 20 },
  "artwork-leonardo-1400": { dx: 6, dy: 8 },
  "artwork-botticelli-venus-1400": { dx: -32, dy: 12 },
  "artwork-donatello-david-1400": { dx: 46, dy: 50 },
  "artwork-van-eyck-arnolfini-1400": { dx: -6, dy: 8 },
};

export function applyPinPixelOffset(eventId, x, y) {
  const offset = PIN_DISPLAY_PIXEL_OFFSET[eventId];
  if (!offset) return { x, y };
  return { x: x + offset.dx, y: y + offset.dy };
}