"""Serve the repaired copy on localhost.

Differences from python3 -m http.server, and why:
- Only the homepage was saved. pricing.html, interviews/dsa.html and the rest
  are Next.js router prefetch payloads the saver stored under page names, not
  pages. They are never served as pages; /pricing gets a 404 that says so.
- The saver stored the three /_next/image logo responses as WebP files named
  _next/image*.html and lost which URL each came from. SAVED_IMAGES maps them
  back (identified by eye, 30 Nov 2026).
- The page's analytics script posts events to /hgm/. Those are accepted and
  dropped (204) so nothing leaves the machine and the console stays readable.

Usage: python3 tools/serve.py <repaired-copy-dir> [port]
"""
import http.server
import os
import sys
from urllib.parse import parse_qs, urlsplit

SAVED_IMAGES = {
    "/brand/google-for-startups.png": "_next/image.html",
    "/brand/microsoft-for-startups.png": "_next/image-21d18db35d72.html",
    "/brand/cartesia-startups.png": "_next/image-d797b0f7d56a4.html",
}

NOT_SAVED = """<!doctype html><meta charset="utf-8"><title>Not saved</title>
<body style="font:16px system-ui;padding:40px;max-width:560px">
<h1 style="font-size:20px">Not in this copy</h1>
<p>Only the homepage was saved. %(path)s exists on the live site but not here.</p>
<p><a href="/">Back to the homepage</a></p></body>"""


class Handler(http.server.SimpleHTTPRequestHandler):
    def send_head(self):
        parts = urlsplit(self.path)
        path = parts.path
        if path == "/_next/image":
            saved = SAVED_IMAGES.get(parse_qs(parts.query).get("url", [""])[0])
            if saved:
                return self._send_file(os.path.join(self.directory, saved), "image/webp")
        if path in ("/", "/index.html"):
            return super().send_head()
        local = self.translate_path(self.path)
        if path.endswith(".html") or os.path.isdir(local) or not os.path.exists(local):
            return self._not_saved()
        return super().send_head()

    def _send_file(self, local, content_type):
        f = open(local, "rb")
        self.send_response(200)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(os.fstat(f.fileno()).st_size))
        self.end_headers()
        return f

    def _not_saved(self):
        body = (NOT_SAVED % {"path": self.path.split("?", 1)[0]}).encode()
        self.send_response(404)
        self.send_header("Content-Type", "text/html; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)
        return None

    def do_POST(self):
        self.send_response(204)
        self.end_headers()


def make_server(directory, port):
    directory = os.path.realpath(directory)

    def handler(*args, **kwargs):
        return Handler(*args, directory=directory, **kwargs)

    return http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)


def main():
    if len(sys.argv) < 2:
        sys.exit("usage: python3 tools/serve.py <repaired-copy-dir> [port]")
    port = int(sys.argv[2]) if len(sys.argv) > 2 else 4101
    server = make_server(sys.argv[1], port)
    print(f"Serving {os.path.realpath(sys.argv[1])} at http://localhost:{port}")
    server.serve_forever()


if __name__ == "__main__":
    main()
