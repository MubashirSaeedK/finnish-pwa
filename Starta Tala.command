#!/bin/sh
exec /usr/bin/env python3 - "$0" <<'PY'
import errno
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import sys
import webbrowser

ROOT = Path(sys.argv[1]).resolve().parent
FILES = {
    "text/html; charset=utf-8": ("index.html", "fraser.html"),
    "text/css; charset=utf-8": ("styles.css",),
    "text/javascript; charset=utf-8": (
        "app.js", "tasks.js", "art.js", "topic-art.js", "service-worker.js",
        "player.js", "clips.js",
    ),
    "application/manifest+json": ("manifest.webmanifest",),
    "image/png": ("icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"),
}
ROUTES = {"/" + name: (ROOT / name, mime) for mime, names in FILES.items() for name in names}
ROUTES["/"] = ROUTES["/index.html"]


def audio_route(path):
    # Recheck the allowlist after new recordings are generated.
    match = re.fullmatch(r"/audio/fraser(?:-[0-9]+)?/(y[0-9]+)\.mp3", path)
    if not match:
        match = re.fullmatch(r"/audio/yki/([abr][0-9]{2}_q|s[0-9]{2}_t[0-9]+(?:_a[123])?)\.mp3", path)
    manifest = ROOT / "clips.js"
    if not match or manifest.resolve() != manifest:
        return None
    try:
        script = manifest.read_text(encoding="utf-8").strip()
        if not script.startswith("const CLIPS = ") or not script.endswith(";"):
            return None
        clips = json.loads(script[len("const CLIPS = "):-1])
    except (OSError, ValueError):
        return None
    paths = clips.get(match[1]) if isinstance(clips, dict) else None
    if isinstance(paths, list) and path[1:] in paths:
        return ROOT / path[1:], "audio/mpeg"


class Tala(BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.partition("?")[0]
        route = ROUTES.get(path) or audio_route(path)
        if not route:
            return self.send_error(404)
        file, mime = route
        try:
            if file.resolve() != file:
                return self.send_error(404)
            data = file.read_bytes()
        except OSError:
            return self.send_error(404)
        size = len(data)
        status = 200
        content_range = None
        if mime == "audio/mpeg" and self.command == "GET":
            match = re.fullmatch(r"bytes=([0-9]{0,20})-([0-9]{0,20})",
                                 self.headers.get("Range", "").strip(), re.I)
            if match and any(match.groups()):
                first, last = match.groups()
                start = int(first) if first else max(0, size - int(last))
                end = min(size - 1, int(last)) if first and last else size - 1
                if start > end:
                    status = 416
                    content_range = f"bytes */{size}"
                    data = b""
                else:
                    status = 206
                    content_range = f"bytes {start}-{end}/{size}"
                    data = data[start:end + 1]
        self.send_response(status)
        if mime == "audio/mpeg":
            self.send_header("Accept-Ranges", "bytes")
        if content_range:
            self.send_header("Content-Range", content_range)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-cache")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(data)

    do_HEAD = do_GET

    def log_message(self, *args):
        pass


try:
    server = ThreadingHTTPServer(("127.0.0.1", 8080), Tala)
except OSError as exc:
    if exc.errno != errno.EADDRINUSE:
        sys.exit(f"Kunde inte starta Tala. {exc}")
    server = ThreadingHTTPServer(("127.0.0.1", 0), Tala)

with server:
    url = f"http://127.0.0.1:{server.server_port}/"
    print(f"Tala körs på {url}")
    print("Låt fönstret vara öppet. Tryck Ctrl+C för att avsluta.")
    webbrowser.open(url)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nTala har stängts av.")
PY
