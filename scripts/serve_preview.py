#!/usr/bin/env python3
"""Serve the project for static preview (preview/index.html + map JSON)."""
from __future__ import annotations

import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_PORT = 8765


class PreviewHTTPRequestHandler(SimpleHTTPRequestHandler):
    """Redirect site root to /preview/ so Vite index.html is not opened by mistake."""

    def do_GET(self) -> None:  # noqa: N802
        path = self.path.split("?", 1)[0]
        if path in ("", "/") or path == "/index.html":
            self.send_response(302)
            self.send_header("Location", "/preview/")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            return
        return super().do_GET()


def main() -> None:
    os.chdir(ROOT)
    port = int(os.environ.get("PORT", DEFAULT_PORT))
    handler = partial(PreviewHTTPRequestHandler, directory=str(ROOT))
    server = ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"Preview: http://127.0.0.1:{port}/preview/")
    print(f"(http://127.0.0.1:{port}/ redirects to preview — React app: npm run dev)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopped.")


if __name__ == "__main__":
    main()