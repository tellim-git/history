/** Fixed map-SVG layout for the Reformation person archive (page b, Atlantic left). */
export const REFORMATION_ARCHIVE_LAYOUT = {
  columnX: 175,
  titleBlockY: 68,
  /** Portrait frame centers (72px frame + labels, 128px pitch) */
  portraitCenterYs: [188, 316, 444] as const,
  portraitSize: 72,
  sealRadius: 42,
  portraitGap: 128,
} as const;