#!/usr/bin/env python3
"""
Smart macOS / Cross-Platform Desktop Launcher for Prakriyā (Port 3199).
Mirroring start_vyutpatti.py:
- Serves the built static Prakriyā web app (app/dist/) on http://127.0.0.1:3199
  using Python's built-in HTTP server (zero Node.js runtime required after build!).
- If already running on port 3199, opens the browser immediately.
- Supports installing as a standalone desktop PWA with the custom Prakriyā icon.
"""

from __future__ import annotations

import http.server
import os
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
DIST_DIR = PROJECT_ROOT / "app" / "dist"
PREFERRED_PORT = 3199


def is_running(port: int) -> bool:
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/manifest.webmanifest", timeout=0.6) as r:
            return r.status == 200
    except Exception:
        return False


def serve_forever(port: int) -> None:
    os.chdir(str(DIST_DIR))

    class SpaHandler(http.server.SimpleHTTPRequestHandler):
        def end_headers(self):
            self.send_header("Cache-Control", "no-cache")
            super().end_headers()

        def log_message(self, format, *args):
            pass

    with http.server.ThreadingHTTPServer(("127.0.0.1", port), SpaHandler) as httpd:
        httpd.serve_forever()


def main() -> None:
    if len(sys.argv) > 1 and sys.argv[1] == "--serve":
        port = int(sys.argv[2]) if len(sys.argv) > 2 else PREFERRED_PORT
        serve_forever(port)
        return

    if not (DIST_DIR / "index.html").exists():
        app_dir = PROJECT_ROOT / "app"
        if not (app_dir / "node_modules").exists():
            print("首次啟動，正在安裝前端依賴 (npm install)...")
            subprocess.run(["npm", "install"], cwd=str(app_dir), check=True)
        print("正在建置 Prakriyā 前端 (npm run build)...")
        subprocess.run(["npm", "run", "build"], cwd=str(app_dir), check=True)

    if is_running(PREFERRED_PORT):
        webbrowser.open(f"http://127.0.0.1:{PREFERRED_PORT}")
        return

    port = PREFERRED_PORT
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        if s.connect_ex(("127.0.0.1", port)) == 0:
            s2 = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            s2.bind(("127.0.0.1", 0))
            port = int(s2.getsockname()[1])
            s2.close()

    subprocess.Popen(
        [sys.executable, str(Path(__file__).resolve()), "--serve", str(port)],
        cwd=str(PROJECT_ROOT),
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        start_new_session=True,
    )

    url = f"http://127.0.0.1:{port}"
    for _ in range(30):
        if is_running(port):
            break
        time.sleep(0.15)
    webbrowser.open(url)
    print(f"Prakriyā is running at {url}")


if __name__ == "__main__":
    main()
