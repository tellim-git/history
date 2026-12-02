/** Map stroke — colors come from year theme CSS variables */
export const mapStyle = {
  borderWidth: 1.35,
} as const;

export const mapLayout = {
  /** Default fallback; live value comes from territoryPaths.json meta */
  aspectRatio: 1000 / 713,
} as const;