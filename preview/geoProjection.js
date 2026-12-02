export function transformLon(lon, p) {
  const { europe_west: ew, atlantic_mid: am, america_west: aw, atlantic_span: asp, america_span: ams, america_lead: aml } = p;
  if (lon >= ew) return lon;
  if (lon >= am) {
    const t = (lon - am) / (ew - am);
    return (ew - asp) + t * asp;
  }
  const t = (lon - aw) / (am - aw);
  const americaEnd = ew - asp - ams;
  const americaStart = americaEnd - aml;
  return americaStart + t * ams;
}

export function lonLatToSvg(lon, lat, projection) {
  const lt = projection.lon_transform;
  const px = transformLon(lon, lt);
  const py = -lat * projection.lat_stretch;
  return {
    x: px * projection.scale + projection.translate.tx,
    y: py * projection.scale + projection.translate.ty,
  };
}