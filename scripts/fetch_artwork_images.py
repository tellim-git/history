#!/usr/bin/env python3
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
    ("birth-of-venus.jpg", "File:Sandro Botticelli 046.jpg"),
    ("last-supper.jpg", "File:The Last Supper Leonardo Da Vinci - High Resolution.jpg"),
    (
        "mona-lisa.jpg",
        "File:Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg",
    ),
    ("arnolfini-portrait.jpg", "File:Van Eyck - Arnolfini Portrait.jpg"),
    ("donatello-david.jpg", "File:Florence - David by Donatello.jpg"),
]


def api(params):
    url = API + "?" + urllib.parse.urlencode({**params, "format": "json"})
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


def thumb_for_title(title: str, width=1000):
    time.sleep(1.2)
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
    ii = page["imageinfo"][0]
    url = ii.get("thumburl") or ii.get("url")
    return title, url.split("?")[0]


def download(url, dest: Path):
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=120) as r:
        dest.write_bytes(r.read())


def main():
    OUT_PUBLIC.mkdir(parents=True, exist_ok=True)
    OUT_PREVIEW.mkdir(parents=True, exist_ok=True)
    lines = []
    for fname, title in FILES:
        dest = OUT_PUBLIC / fname
        if dest.exists() and dest.stat().st_size > 10_000:
            print(f"Skip {fname} (exists)")
            shutil.copy2(dest, OUT_PREVIEW / fname)
            lines.append(f"- {fname} — {title} — Wikimedia Commons (public domain)")
            continue
        title, url = thumb_for_title(title)
        print(f"Downloading {fname} <- {title}")
        download(url, dest)
        shutil.copy2(dest, OUT_PREVIEW / fname)
        lines.append(f"- {fname} — {title} — Wikimedia Commons (public domain)")
    (OUT_PUBLIC / "ATTRIBUTION.txt").write_text(
        "Renaissance artwork images (public domain via Wikimedia Commons):\n" + "\n".join(lines) + "\n",
        encoding="utf-8",
    )
    shutil.copy2(OUT_PUBLIC / "ATTRIBUTION.txt", OUT_PREVIEW / "ATTRIBUTION.txt")
    print("Done.")


if __name__ == "__main__":
    main()