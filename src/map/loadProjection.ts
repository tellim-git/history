import { mapPaths } from "../data/map/mapData";
import { parseProjectionFromMeta, type MapProjectionParams } from "./geoProjection";

export function getMapProjection(): MapProjectionParams {
  const projection = parseProjectionFromMeta(mapPaths.meta);
  if (!projection) {
    throw new Error(
      "Missing meta.projection in territoryPaths.json — run: npm run generate-map"
    );
  }
  return projection;
}