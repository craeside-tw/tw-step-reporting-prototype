#!/usr/bin/env python3
"""Static dev server that never caches.

Plain `python3 -m http.server` lets the browser cache styles.css and app.js,
so edits do not show up on reload without a hard refresh. This server sends
no-store headers on every response so a normal reload always gets the latest
files. Use it for local review; GitHub Pages serves the files as-is.

Usage: python3 serve.py [port]   (default 4599)
"""

import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4599
    server = ThreadingHTTPServer(("127.0.0.1", port), NoCacheHandler)
    print(f"Serving (no-cache) on http://localhost:{port} — Ctrl+C to stop")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == "__main__":
    main()
