#!/usr/bin/env python3
"""
Natural Earth countries → simplified SVG paths for Western/Central Europe focus.
Composition is fitted to a fixed geographic frame (like the reference mockup), not
world-extent outliers (e.g. US fragments).
"""
from __future__ import annotations

import json
import ssl
import urllib.request
from pathlib import Path

from shapely.geometry import shape
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "src" / "data" / "map" / "territoryPaths.json"

NE_GEOJSON_URL = (
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/"
    "master/geojson/ne_110m_admin_0_countries.geojson"
)

MAP = {
    "view_width": 1000,
    "view_height": 713,
    # Padding inside viewBox — narrow Atlantic strip left, land flush on other sides
    "pad_left": 22,
    "pad_right": 0,
    "pad_top": 2,
    "pad_bottom": 2,
    "layout_bleed": 1.006,
    # Display frame: Atlantic (no Americas land) → Czechia / UK / Med
    "frame": {"west": -26, "east": 24, "south": 32, "north": 65},
    "simplify_deg": 0.11,
    "min_pixel_area": 28,
    "lat_stretch": 1.22,
}

PRIORITY_COUNTRIES = frozenset({
    "Portugal",
    "Spain",
    "France",
    "United Kingdom",
    "Germany",
    "Czechia",
})

# Layout fit: core Europe + nearby context (drives scale/position in the viewBox)
LAYOUT_FIT_COUNTRIES = PRIORITY_COUNTRIES | frozenset({
    "Ireland",
    "Norway",
    "Sweden",
    "Denmark",
    "Italy",
    "Morocco",
    "Algeria",
    "Poland",
})

# Left-edge land chunks to omit (Atlantic should stay water-only)
EXCLUDED_TERRITORIES = frozenset({
    "Canada",
    "Greenland",
    "United States of America",
    "Bermuda",
    "Saint Pierre and Miquelon",
    "Bahamas",
    "Cuba",
})


def transform_lon(lon: float) -> float:
    """Compress Atlantic / Americas; keep European relative shape."""
    europe_west = -10.2
    atlantic_mid = -48.0
    america_west = MAP["frame"]["west"]

    if lon >= europe_west:
        return lon

    if lon >= atlantic_mid:
        t = (lon - atlantic_mid) / (europe_west - atlantic_mid)
        atlantic_start = europe_west - 16.5
        return atlantic_start + t * 16.5

    t = (lon - america_west) / (atlantic_mid - america_west)
    america_end = europe_west - 16.5 - 3.0
    america_start = america_end - 2.8
    return america_start + t * 2.8


def project_lonlat(lon: float, lat: float) -> tuple[float, float]:
    stretch = MAP["lat_stretch"]
    return transform_lon(lon), -lat * stretch


def fetch_geojson() -> dict:
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(NE_GEOJSON_URL, context=ctx, timeout=120) as resp:
        return json.loads(resp.read().decode("utf-8"))


def frame_polygon():
    f = MAP["frame"]
    return shape({
        "type": "Polygon",
        "coordinates": [[
            [f["west"], f["south"]],
            [f["east"], f["south"]],
            [f["east"], f["north"]],
            [f["west"], f["north"]],
            [f["west"], f["south"]],
        ]],
    })


def path_from_ring(points: list[tuple[float, float]]) -> str:
    chunks = []
    for i, (x, y) in enumerate(points):
        chunks.append(f"{'M' if i == 0 else 'L'}{x:.2f},{y:.2f}")
    chunks.append("Z")
    return "".join(chunks)


def geom_to_paths(geom, to_xy) -> list[str]:
    paths: list[str] = []
    polys = [geom] if geom.geom_type == "Polygon" else list(geom.geoms) if geom.geom_type == "MultiPolygon" else []

    for poly in polys:
        exterior = [to_xy(lon, lat) for lon, lat in poly.exterior.coords]
        if len(exterior) >= 3:
            paths.append(path_from_ring(exterior))
        for interior in poly.interiors:
            hole = [to_xy(lon, lat) for lon, lat in interior.coords]
            if len(hole) >= 3:
                paths.append(path_from_ring(hole))
    return paths


def ring_area(points: list[tuple[float, float]]) -> float:
    if len(points) < 3:
        return 0.0
    area = 0.0
    for i in range(len(points)):
        x1, y1 = points[i]
        x2, y2 = points[(i + 1) % len(points)]
        area += x1 * y2 - x2 * y1
    return abs(area) / 2.0


def main() -> None:
    f = MAP["frame"]
    view_frame = frame_polygon()
    data = fetch_geojson()

    features_in_view = []
    priority_geoms = []

    for feat in data["features"]:
        name = feat.get("properties", {}).get("NAME") or feat.get("properties", {}).get("name") or ""
        if name in EXCLUDED_TERRITORIES:
            continue
        geom = shape(feat["geometry"])
        if geom.centroid.x < -12 and name not in PRIORITY_COUNTRIES:
            continue
        if not geom.is_valid:
            geom = geom.buffer(0)
        if not geom.intersects(view_frame):
            continue
        clipped = geom.intersection(view_frame)
        if clipped.is_empty:
            continue
        simplified = clipped.simplify(MAP["simplify_deg"], preserve_topology=True)
        features_in_view.append({
            "name": name,
            "id": str(feat.get("properties", {}).get("ISO_A3") or feat.get("id") or len(features_in_view)),
            "geometry": simplified,
        })
        if name in PRIORITY_COUNTRIES:
            priority_geoms.append(simplified)

    if len(priority_geoms) < len(PRIORITY_COUNTRIES):
        missing = PRIORITY_COUNTRIES - {x["name"] for x in features_in_view}
        raise SystemExit(f"Missing priority countries in frame: {missing}")

    # Fit layout bbox (core Europe): no top/bottom clip, land fills map width
    projected_land_xy: list[tuple[float, float]] = []
    for item in features_in_view:
        if item["name"] not in LAYOUT_FIT_COUNTRIES:
            continue
        g = item["geometry"]
        polys = [g] if g.geom_type == "Polygon" else list(g.geoms)
        for poly in polys:
            for lon, lat in poly.exterior.coords:
                projected_land_xy.append(project_lonlat(lon, lat))

    lx = [p[0] for p in projected_land_xy]
    ly = [p[1] for p in projected_land_xy]
    x0, x1 = min(lx), max(lx)
    y0, y1 = min(ly), max(ly)
    dx, dy = x1 - x0, y1 - y0

    view_width = MAP["view_width"]
    view_height = MAP["view_height"]
    pl = MAP["pad_left"]
    pr = MAP["pad_right"]
    pt = MAP["pad_top"]
    pb = MAP["pad_bottom"]
    scale = min((view_width - pl - pr) / dx, (view_height - pt - pb) / dy)
    scale *= MAP["layout_bleed"]
    ty = pt - y0 * scale
    tx = (view_width - pr) - x1 * scale
    if tx < pl:
        tx = pl - x0 * scale

    def to_xy(lon: float, lat: float) -> tuple[float, float]:
        px, py = project_lonlat(lon, lat)
        return px * scale + tx, py * scale + ty

    territories = []
    for item in features_in_view:
        ring_paths = geom_to_paths(item["geometry"], to_xy)
        if not ring_paths:
            continue
        pixel_rings = []
        polys = (
            [item["geometry"]]
            if item["geometry"].geom_type == "Polygon"
            else list(item["geometry"].geoms)
        )
        for poly in polys:
            pixel_rings.append([to_xy(lon, lat) for lon, lat in poly.exterior.coords])
        area = sum(ring_area(r) for r in pixel_rings)
        if area < MAP["min_pixel_area"] and item["name"] not in PRIORITY_COUNTRIES:
            continue
        territories.append({
            "id": item["id"],
            "name": item["name"],
            "path": " ".join(ring_paths),
        })

    # Priority countries must lie fully inside the geographic frame
    for item in features_in_view:
        if item["name"] not in PRIORITY_COUNTRIES:
            continue
        g = item["geometry"]
        minx, miny, maxx, maxy = g.bounds
        if (
            minx < f["west"] + 0.2
            or maxx > f["east"] - 0.2
            or miny < f["south"] + 0.2
            or maxy > f["north"] - 0.2
        ):
            raise SystemExit(
                f"Priority country {item['name']} exceeds frame; adjust MAP['frame']"
            )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    payload = {
        "meta": {
            "source": "Natural Earth 110m admin_0_countries (simplified, project-drawn SVG)",
            "viewBox": f"0 0 {MAP['view_width']} {MAP['view_height']}",
            "width": MAP["view_width"],
            "height": MAP["view_height"],
            "frame": MAP["frame"],
            "projection": {
                "lat_stretch": MAP["lat_stretch"],
                "layout_bleed": MAP["layout_bleed"],
                "padding": {
                    "left": pl,
                    "right": pr,
                    "top": pt,
                    "bottom": pb,
                },
                "projected_bounds": {
                    "x0": x0,
                    "x1": x1,
                    "y0": y0,
                    "y1": y1,
                },
                "scale": scale,
                "translate": {"tx": tx, "ty": ty},
                "lon_transform": {
                    "europe_west": -10.2,
                    "atlantic_mid": -48.0,
                    "america_west": MAP["frame"]["west"],
                    "atlantic_span": 16.5,
                    "america_span": 3.0,
                    "america_lead": 2.8,
                },
            },
        },
        "territories": territories,
    }
    OUT.write_text(json.dumps(payload), encoding="utf-8")
    print(f"Wrote {len(territories)} territories → {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()