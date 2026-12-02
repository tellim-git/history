import type { CSSProperties } from "react";

function stableHash(eventId: string): number {
  let hash = 0;
  for (let i = 0; i < eventId.length; i++) {
    hash = (Math.imul(31, hash) + eventId.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/** Stable duration (3.5–4.5s) and delay for per-pin float desync. */
export function pinFloatMotionStyle(eventId: string): CSSProperties {
  const h = stableHash(eventId);
  const duration = 3.5 + (h % 11) / 10;
  const delay = ((h % 97) / 100) * 1.15;
  return {
    ["--pin-float-duration" as string]: `${duration}s`,
    ["--pin-float-delay" as string]: `${delay}s`,
  };
}