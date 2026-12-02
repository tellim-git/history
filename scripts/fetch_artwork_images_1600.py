#!/usr/bin/env python3
"""Download 1600-era baroque artwork assets (Wikimedia Commons, public domain)."""
import json
import shutil
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = "Mozilla/5.0 (compatible; RenaissanceMap/1.0)"
API = "https://commons.wikimedia.org/w/api.php"
ROOT = Path(__file__).resolve().parents[1]
OUT_PUBLIC = ROOT / "public/assets/artworks"
OUT_PREVIEW = ROOT / "preview/assets/artworks"

FILES = [
    ("calling-of-saint-matthew.jpg", "File:The Calling of Saint Matthew-Caravaggo (1599-1600).jpg"),
    ("rubens-descent-from-cross.jpg", "File:Peter Paul Rubens 101.jpg"),
    ("night-watch.jpg", "File:The Nightwatch by Rembrandt - Rijksmuseum.jpg"),
    ("las-meninas.jpg", "File:Las Meninas (1656), by Velazquez.jpg"),
    ("girl-with-pearl-earring.jpg", "File:1665 Girl with a Pearl Earring.jpg"),
]


def api(params):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode("utf-8"))


def thumb_for_exact_title(title: str, width=1200):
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
    return url


def download(url: str, dest: Path) -> None:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        dest.write_bytes(r.read())


def main():
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    OUT_PREVIEW.mkdir(parents=True, exist_ok=True)
    for fname, title in FILES:
        dest = OUT_PUBLIC / fname
        url = thumb_for_exact_title(title)
        print(f"Downloading {fname}")
        download(url, dest)
        shutil.copy2(dest, OUT_PREVIEW / fname)
    print("Done.")


if __name__ == "__main__":
    main()