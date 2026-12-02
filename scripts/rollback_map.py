#!/usr/bin/env python3
"""Restore map to a saved backup (default: before last slight zoom)."""
from __future__ import annotations

import argparse
import json
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src" / "data" / "map"
BACKUPS = DATA / "backups"

PRESETS = {
    "before-slight-zoom": {
        "paths": BACKUPS / "territoryPaths.before-slight-zoom.json",
        "layout": BACKUPS / "MAP.before-slight-zoom.json",
    },
}


def main() -> None:
    parser = argparse.ArgumentParser(description="Rollback map SVG data from backup.")
    parser.add_argument(
        "--preset",
        default="before-slight-zoom",
        choices=sorted(PRESETS.keys()),
        help="Which backup to restore",
    )
    args = parser.parse_args()
    preset = PRESETS[args.preset]
    src = preset["paths"]
    if not src.is_file():
        raise SystemExit(f"Backup not found: {src}")

    dest = DATA / "territoryPaths.json"
    shutil.copy2(src, dest)
    print(f"Restored {dest.relative_to(ROOT)} ← {src.name}")

    layout_file = preset["layout"]
    gen_script = ROOT / "scripts" / "generate_map_data.py"
    if layout_file.is_file() and gen_script.is_file():
        layout = json.loads(layout_file.read_text(encoding="utf-8"))
        bleed = layout["map"]["layout_bleed"]
        text = gen_script.read_text(encoding="utf-8")
        text, n = re.subn(
            r'"layout_bleed":\s*[\d.]+',
            f'"layout_bleed": {bleed}',
            text,
            count=1,
        )
        if n:
            gen_script.write_text(text, encoding="utf-8")
            print(f"Restored scripts/generate_map_data.py layout_bleed → {bleed}")
    print("미리보기 페이지를 새로고침하세요.")


if __name__ == "__main__":
    main()