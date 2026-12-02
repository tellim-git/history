/**
 * WGS84 → SVG viewBox coordinates.
 * Must match scripts/generate_map_data.py (transform_lon, project_lonlat, layout fit).
 */

export interface LonTransformParams {
  europeWest: number;
  atlanticMid: number;
  americaWest: number;
  atlanticSpan: number;
  americaSpan: number;
  americaLead: number;
}

export interface MapProjectionParams {
  latStretch: number;
  scale: number;
  tx: number;
  ty: number;
  lonTransform: LonTransformParams;
}

export function transformLon(lon: number, p: LonTransformParams): number {
  const { europeWest, atlanticMid, americaWest, atlanticSpan, americaSpan, americaLead } = p;

  if (lon >= europeWest) return lon;

  if (lon >= atlanticMid) {
    const t = (lon - atlanticMid) / (europeWest - atlanticMid);
    const atlanticStart = europeWest - atlanticSpan;
    return atlanticStart + t * atlanticSpan;
  }

  const t = (lon - americaWest) / (atlanticMid - americaWest);
  const americaEnd = europeWest - atlanticSpan - americaSpan;
  const americaStart = americaEnd - americaLead;
  return americaStart + t * americaSpan;
}

export function projectLonLat(
  lon: number,
  lat: number,
  latStretch: number,
  lonTransform: LonTransformParams
): [number, number] {
  return [transformLon(lon, lonTransform), -lat * latStretch];
}

/** Geographic (lon, lat) → SVG user space (same as territory path coordinates). */
export function lonLatToSvg(
  lon: number,
  lat: number,
  projection: MapProjectionParams
): { x: number; y: number } {
  const [px, py] = projectLonLat(lon, lat, projection.latStretch, projection.lonTransform);
  return {
    x: px * projection.scale + projection.tx,
    y: py * projection.scale + projection.ty,
  };
}

export function parseProjectionFromMeta(meta: {
  projection?: {
    lat_stretch: number;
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
}): MapProjectionParams | null {
  const p = meta.projection;
  if (!p) return null;
  return {
    latStretch: p.lat_stretch,
    scale: p.scale,
    tx: p.translate.tx,
    ty: p.translate.ty,
    lonTransform: {
      europeWest: p.lon_transform.europe_west,
      atlanticMid: p.lon_transform.atlantic_mid,
      americaWest: p.lon_transform.america_west,
      atlanticSpan: p.lon_transform.atlantic_span,
      americaSpan: p.lon_transform.america_span,
      americaLead: p.lon_transform.america_lead,
    },
  };
}