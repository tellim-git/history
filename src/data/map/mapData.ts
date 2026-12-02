import territoryPathsJson from "./territoryPaths.json";

export type TerritoryPath = {
  id: string;
  name: string;
  path: string;
};

export type MapProjectionMeta = {
  lat_stretch: number;
  layout_bleed: number;
  padding: { left: number; right: number; top: number; bottom: number };
  projected_bounds: { x0: number; x1: number; y0: number; y1: number };
  scale: number;
  translate: { tx: number; ty: number };
  lon_transform: {
    europe_west: number;
    atlantic_mid: number;
    america_west: number;
    atlantic_span: number;
    america_span: number;
    america_lead: number;
  };
};

export type MapPathsFile = {
  meta: {
    source: string;
    viewBox: string;
    width: number;
    height: number;
    frame: {
      west: number;
      east: number;
      south: number;
      north: number;
    };
    projection?: MapProjectionMeta;
  };
  territories: TerritoryPath[];
};

/** Pre-generated SVG path data (Natural Earth 50m) */
export const mapPaths = territoryPathsJson as MapPathsFile;