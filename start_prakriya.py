#!/usr/bin/env python3
"""Smart macOS desktop launcher for Prakriyā (1:1 mirror of start_vyutpatti.py).

- Checks if Prakriyā is already running on port 3199; if so, opens it immediately.
- If an older version is running, gracefully stops it via /api/shutdown and restarts.
- Otherwise spawns the local Node.js server (`server/dist/index.js`) detached in the background,
  waits until `/api/health` responds, and opens `http://127.0.0.1:3199` in the default browser.
"""

from __future__ import annotations

import glob
import json
import os
import shutil
import socket
import subprocess
import time
import urllib.request
import webbrowser
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
PREFERRED_PORT = 3199


def read_package_version() -> str:
    try:
        pkg = json.loads((PROJECT_ROOT / "package.json").read_text(encoding="utf-8"))
        return str(pkg.get("version") or "1.0.0")
    except Exception:
        return "1.0.0"


REQUIRED_VERSION = read_package_version()


def find_node() -> str:
    nvm_bins = sorted(glob.glob(str(Path.home() / ".nvm/versions/node/*/bin/node")), reverse=True)
    candidates = [
        "/opt/homebrew/bin/node",
        "/usr/local/bin/node",
        *nvm_bins,
        shutil.which("node") or "",
    ]
    for path in candidates:
        if path and os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    raise RuntimeError("找不到 node 執行檔，請確認已安裝 Node.js。")


def get_health(port: int):
    try:
        with urllib.request.urlopen(f"http://127.0.0.1:{port}/api/health", timeout=0.8) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except Exception:
        return None


def shutdown_server(port: int) -> None:
    try:
        req = urllib.request.Request(
            f"http://127.0.0.1:{port}/api/shutdown",
            data=b"{}",
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=1.5):
            pass
    except Exception:
        pass
    for _ in range(20):
        if get_health(port) is None:
            return
        time.sleep(0.15)


def find_free_port(preferred: int) -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        if s.connect_ex(("127.0.0.1", preferred)) != 0:
            return preferred
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return int(s.getsockname()[1])


def main() -> None:
    st = get_health(PREFERRED_PORT)
    if st and st.get("app") == "prakriya":
        if st.get("version") == REQUIRED_VERSION:
            webbrowser.open(f"http://127.0.0.1:{PREFERRED_PORT}")
            return
        shutdown_server(PREFERRED_PORT)

    port = find_free_port(PREFERRED_PORT)
    log_dir = PROJECT_ROOT / "data"
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = open(log_dir / "prakriya_server.log", "a", encoding="utf-8")

    env = os.environ.copy()
    env["PORT"] = str(port)
    env["PATH"] = "/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:" + env.get("PATH", "")

    node_bin = find_node()
    server_entry = PROJECT_ROOT / "server" / "dist" / "index.js"
    client_index = PROJECT_ROOT / "client" / "dist" / "index.html"
    if not server_entry.exists() or not client_index.exists():
        npm_bin = str(Path(node_bin).parent / "npm")
        if not os.path.isfile(npm_bin):
            npm_bin = shutil.which("npm") or "npm"
        subprocess.run([npm_bin, "run", "build"], cwd=str(PROJECT_ROOT), env=env, check=True)

    subprocess.Popen(
        [node_bin, str(server_entry)],
        cwd=str(PROJECT_ROOT),
        env=env,
        stdout=log_file,
        stderr=log_file,
        start_new_session=True,
    )

    url = f"http://127.0.0.1:{port}"
    for _ in range(40):
        cur = get_health(port)
        if cur and cur.get("app") == "prakriya":
            break
        time.sleep(0.2)

    webbrowser.open(url)


if __name__ == "__main__":
    main()
