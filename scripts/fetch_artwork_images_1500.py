#!/usr/bin/env python3
"""Download 1500-era artwork assets (Wikimedia Commons, public domain)."""
import json
import shutil
import time
import urllib.parse
import urllib.request
from pathlib import Path

try:
    from PIL import Image
except ImportError:
    Image = None

UA = "Mozilla/5.0 (compatible; RenaissanceMap/1.0)"
API = "https://commons.wikimedia.org/w/api.php"
ROOT = Path(__file__).resolve().parents[1]
OUT_PUBLIC = ROOT / "public/assets/artworks"
OUT_PREVIEW = ROOT / "preview/assets/artworks"

# Exact Wikimedia File: page titles only (no search).
FILES = [
    ("michelangelo-david.jpg", "File:'David' by Michelangelo JBU05.JPG"),
    ("creation-of-adam.jpg", "File:Michelangelo - Creation of Adam (cropped).jpg"),
    ("last-judgment.jpg", "File:Last Judgement (Michelangelo).jpg"),
    ("school-of-athens.jpg", "File:Raphael School of Athens.jpg"),
    ("venus-of-urbino.jpg", "File:Tizian 041.jpg"),
    (
        "tower-of-babel.jpg",
        "File:Pieter Bruegel the Elder - The Tower of Babel (Vienna) - Google Art Project.jpg",
    ),
]


def api(params):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def thumb_for_exact_title(title: str, width=1100):
    time.sleep(2.0)
    info = api(
        {
            "action": "query",
            "titles": title,
            "prop": "imageinfo",
            "iiprop": "url",
            "iiurlwidth": width,
        }
    )
    page = next(iter(info["query"]["pages"].values()))
    if "missing" in page or "imageinfo" not in page:
        raise RuntimeError(f"Missing image: {title}")
    url = (page["imageinfo"][0].get("thumburl") or page["imageinfo"][0].get("url", "")).split("?")[0]
    return title, url


def download(url: str, dest: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        dest.write_bytes(r.read())


def cutout_michelangelo_david(jpg: Path, webp: Path) -> None:
    if Image is None:
        return
    im = Image.open(jpg).convert("RGBA")
    px = im.load()
    w, h = im.size
    for y in range(h):
        for x in range(w):
            r, g, b, a = px[x, y]
            lum = 0.299 * r + 0.587 * g + 0.114 * b
            sat = max(r, g, b) - min(r, g, b)
            if lum > 215 and sat < 40:
                px[x, y] = (0, 0, 0, 0)
            elif lum > 190 and sat < 32:
                px[x, y] = (r, g, b, max(0, 255 - int((lum - 190) * 5)))
    bbox = im.getbbox()
    if bbox:
        im = im.crop(bbox)
    im.thumbnail((520, 780), Image.LANCZOS)
    im.save(webp, quality=88, method=6)


def main():
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    OUT_PREVIEW.mkdir(parents=True, exist_ok=True)

    for fname, title in FILES:
        dest = OUT_PUBLIC / fname
        title, url = thumb_for_exact_title(title)
        print(f"Downloading {fname} <- {title}")
        download(url, dest)
        shutil.copy2(dest, OUT_PREVIEW / fname)

    david_jpg = OUT_PUBLIC / "michelangelo-david.jpg"
    david_webp = OUT_PUBLIC / "michelangelo-david.webp"
    if david_jpg.exists() and Image:
        cutout_michelangelo_david(david_jpg, david_webp)
        shutil.copy2(david_webp, OUT_PREVIEW / "michelangelo-david.webp")

    print("Done.")


if __name__ == "__main__":
    main()