#!/usr/bin/env python3
"""Local server for Shift At Midnight WebGL build.

Unity WebGL builds require Cross-Origin-Opener-Policy and
Cross-Origin-Embedder-Policy headers (for SharedArrayBuffer/multithreading),
so this server sets them. file:// will NOT work.
"""
import http.server
import socketserver

PORT = 8000


class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "require-corp")
        super().end_headers()


with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Serving Shift At Midnight at http://localhost:{PORT}")
    print("Open http://localhost:8000/index.html and click PLAY FREE DEMO")
    httpd.serve_forever()
