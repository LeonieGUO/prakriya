#!/usr/bin/env python3
"""Smart macOS desktop launcher for Prakriyā with automatic GitHub self-update.

Behavior on every launch (e.g., double-clicking ~/Desktop/Prakriyā.app):
1. Loads macOS system proxy settings (via `scutil --proxy`) if env proxies are unset.
2. Checks `origin/main` (15s offline-safe timeout) and logs full diagnostics to `data/prakriya_server.log`.
3. If new commits exist on GitHub:
   - Shows a native macOS notification while updating.
   - Clears stale `client/tsconfig.tsbuildinfo`, runs `git pull --ff-only origin main`
     (user progress in `data/` is gitignored & preserved).
   - Runs `npm install` only if `client/package.json` or `server/package.json` changed.
   - Rebuilds `client/` and `server/` via `npm run build`.
   - Gracefully stops any previously running server via `/api/shutdown` and starts the new build.
4. If already up to date and the matching server is running on port 3199, opens it immediately.
5. Otherwise starts `server/dist/index.js` detached in the background and opens `http://127.0.0.1:3199`.
"""

from __future__ import annotations

import datetime
import glob
import json
import os
import re
import shutil
import socket
import subprocess
import sys
import time
import urllib.request
import webbrowser
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
PREFERRED_PORT = 3199
GIT_TIMEOUT_SEC = 15


def log_line(log_file, msg: str) -> None:
    ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    log_file.write(f"[{ts}] {msg}\n")
    log_file.flush()


def read_package_version() -> str:
    try:
        pkg = json.loads((PROJECT_ROOT / "package.json").read_text(encoding="utf-8"))
        return str(pkg.get("version") or "1.0.0")
    except Exception:
        return "1.0.0"


def notify_macos(message: str, title: str = "Prakriyā") -> None:
    if sys.platform != "darwin":
        return
    safe_msg = message.replace("\\", "\\\\").replace('"', '\\"')
    safe_title = title.replace("\\", "\\\\").replace('"', '\\"')
    try:
        subprocess.run(
            ["osascript", "-e", f'display notification "{safe_msg}" with title "{safe_title}"'],
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            timeout=3,
            check=False,
        )
    except Exception:
        pass


def inject_macos_proxy_env(env: dict[str, str], log_file) -> None:
    """When launched via macOS AppleScript (.app), ~/.zshrc proxy env vars aren't loaded.
    Read active macOS system HTTP/HTTPS proxy via `scutil --proxy` so `git fetch` works behind proxies."""
    if sys.platform != "darwin":
        return
    if env.get("HTTPS_PROXY") or env.get("https_proxy") or env.get("ALL_PROXY") or env.get("all_proxy"):
        return
    try:
        out = subprocess.check_output(["scutil", "--proxy"], text=True, timeout=3)
        https_enable = re.search(r"HTTPSEnable\s*:\s*1", out)
        https_host = re.search(r"HTTPSProxy\s*:\s*(\S+)", out)
        https_port = re.search(r"HTTPSPort\s*:\s*(\d+)", out)
        if https_enable and https_host and https_port:
            proxy_url = f"http://{https_host.group(1)}:{https_port.group(1)}"
            env["HTTPS_PROXY"] = proxy_url
            env["https_proxy"] = proxy_url
            log_line(log_file, f"[Prakriyā proxy] Detected macOS HTTPS proxy {proxy_url}")
        http_enable = re.search(r"HTTPEnable\s*:\s*1", out)
        http_host = re.search(r"HTTPProxy\s*:\s*(\S+)", out)
        http_port = re.search(r"HTTPPort\s*:\s*(\d+)", out)
        if http_enable and http_host and http_port:
            proxy_url = f"http://{http_host.group(1)}:{http_port.group(1)}"
            env["HTTP_PROXY"] = proxy_url
            env["http_proxy"] = proxy_url
    except Exception:
        pass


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


def find_npm(node_bin: str) -> str:
    sibling = str(Path(node_bin).parent / "npm")
    if os.path.isfile(sibling) and os.access(sibling, os.X_OK):
        return sibling
    return shutil.which("npm") or "npm"


def find_git() -> str | None:
    for path in ["/opt/homebrew/bin/git", "/usr/local/bin/git", "/usr/bin/git", shutil.which("git") or ""]:
        if path and os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    return None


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
    for _ in range(25):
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


def auto_update_if_available(env: dict[str, str], node_bin: str, log_file) -> bool:
    """Pulls latest commits from origin/main and rebuilds automatically.

    Returns True if the local build was updated and the server must restart.
    """
    if os.environ.get("PRAKRIYA_NO_AUTO_UPDATE") == "1":
        return False
    if not (PROJECT_ROOT / ".git").exists():
        log_line(log_file, "[Prakriyā auto-update] No .git directory; skipping.")
        return False

    git_bin = find_git()
    if not git_bin:
        log_line(log_file, "[Prakriyā auto-update] git executable not found; skipping.")
        return False

    git_env = {**env, "GIT_TERMINAL_PROMPT": "0"}
    try:
        log_line(log_file, f"[Prakriyā auto-update] Checking origin/main in {PROJECT_ROOT}...")
        fetch = subprocess.run(
            [git_bin, "fetch", "origin"],
            cwd=str(PROJECT_ROOT),
            env=git_env,
            stdout=log_file,
            stderr=log_file,
            timeout=GIT_TIMEOUT_SEC,
            check=False,
        )
        if fetch.returncode != 0:
            log_line(log_file, f"[Prakriyā auto-update] git fetch failed (exit {fetch.returncode}).")
            return False

        local_sha = subprocess.check_output(
            [git_bin, "rev-parse", "HEAD"], cwd=str(PROJECT_ROOT), env=git_env, text=True
        ).strip()
        remote_sha = subprocess.check_output(
            [git_bin, "rev-parse", "origin/main"], cwd=str(PROJECT_ROOT), env=git_env, text=True
        ).strip()
        if not remote_sha or local_sha == remote_sha:
            log_line(log_file, f"[Prakriyā auto-update] Already up to date ({local_sha[:7]}).")
            return False

        changed_files = subprocess.check_output(
            [git_bin, "diff", "--name-only", f"{local_sha}..{remote_sha}"],
            cwd=str(PROJECT_ROOT),
            env=git_env,
            text=True,
        ).splitlines()

        log_line(log_file, f"[Prakriyā auto-update] Updating {local_sha[:7]} -> {remote_sha[:7]} ({len(changed_files)} files)")
        notify_macos("偵測到新版本，正在背景自動升級並重新編譯⋯")

        # Clear auto-generated lockfiles & TS build caches so macOS npm lock diffs never block fast-forward pull
        for rel in (
            "client/package-lock.json",
            "server/package-lock.json",
            "client/tsconfig.tsbuildinfo",
            "server/tsconfig.tsbuildinfo",
        ):
            subprocess.run(
                [git_bin, "checkout", "--", rel],
                cwd=str(PROJECT_ROOT),
                env=git_env,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=False,
            )

        pull = subprocess.run(
            [git_bin, "pull", "--ff-only", "origin", "main"],
            cwd=str(PROJECT_ROOT),
            env=git_env,
            stdout=log_file,
            stderr=log_file,
            timeout=45,
            check=False,
        )
        if pull.returncode != 0:
            log_line(log_file, f"[Prakriyā auto-update] git pull --ff-only failed (exit {pull.returncode}).")
            notify_macos("自動拉取失敗，請在應用程式內點擊「更新」或檢視日誌。")
            return False

        npm_bin = find_npm(node_bin)
        if any(f in ("client/package.json", "client/package-lock.json") for f in changed_files):
            subprocess.run(
                [npm_bin, "--prefix", "client", "install", "--no-audit", "--no-fund"],
                cwd=str(PROJECT_ROOT),
                env=env,
                stdout=log_file,
                stderr=log_file,
                check=True,
            )
        if any(f in ("server/package.json", "server/package-lock.json") for f in changed_files):
            subprocess.run(
                [npm_bin, "--prefix", "server", "install", "--no-audit", "--no-fund"],
                cwd=str(PROJECT_ROOT),
                env=env,
                stdout=log_file,
                stderr=log_file,
                check=True,
            )

        # Keep working tree clean after platform-specific npm install
        for lock_rel in ("client/package-lock.json", "server/package-lock.json"):
            subprocess.run(
                [git_bin, "checkout", "--", lock_rel],
                cwd=str(PROJECT_ROOT),
                env=git_env,
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=False,
            )

        subprocess.run(
            [npm_bin, "run", "build"],
            cwd=str(PROJECT_ROOT),
            env=env,
            stdout=log_file,
            stderr=log_file,
            check=True,
        )

        new_ver = read_package_version()
        log_line(log_file, f"[Prakriyā auto-update] Upgraded cleanly to v{new_ver}.")
        notify_macos(f"已自動升級至 v{new_ver}，正在為您開啟！")
        return True
    except Exception as exc:
        log_line(log_file, f"[Prakriyā auto-update] Skipped ({exc})")
        return False


def main() -> None:
    log_dir = PROJECT_ROOT / "data"
    log_dir.mkdir(parents=True, exist_ok=True)
    log_file = open(log_dir / "prakriya_server.log", "a", encoding="utf-8")

    node_bin = find_node()
    node_dir = str(Path(node_bin).parent)
    env = os.environ.copy()
    env["PATH"] = f"{node_dir}:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:" + env.get("PATH", "")
    inject_macos_proxy_env(env, log_file)

    # 1. Silently check GitHub & auto-update if newer commits exist
    updated = auto_update_if_available(env, node_bin, log_file)
    required_version = read_package_version()

    # 2. Check existing running server on port 3199
    st = get_health(PREFERRED_PORT)
    if st and st.get("app") == "prakriya":
        if not updated and st.get("version") == required_version:
            if os.environ.get("PRAKRIYA_NO_OPEN") != "1":
                webbrowser.open(f"http://127.0.0.1:{PREFERRED_PORT}")
            return
        shutdown_server(PREFERRED_PORT)

    # 3. Ensure build artifacts exist
    server_entry = PROJECT_ROOT / "server" / "dist" / "index.js"
    client_index = PROJECT_ROOT / "client" / "dist" / "index.html"
    if not server_entry.exists() or not client_index.exists():
        npm_bin = find_npm(node_bin)
        subprocess.run(
            [npm_bin, "run", "build"],
            cwd=str(PROJECT_ROOT),
            env=env,
            stdout=log_file,
            stderr=log_file,
            check=True,
        )

    # 4. Start Node.js server cleanly in background
    port = find_free_port(PREFERRED_PORT)
    env["PORT"] = str(port)
    subprocess.Popen(
        [node_bin, str(server_entry)],
        cwd=str(PROJECT_ROOT),
        env=env,
        stdout=log_file,
        stderr=log_file,
        start_new_session=True,
    )

    url = f"http://127.0.0.1:{port}"
    for _ in range(50):
        cur = get_health(port)
        if cur and cur.get("app") == "prakriya":
            break
        time.sleep(0.2)

    if os.environ.get("PRAKRIYA_NO_OPEN") != "1":
        webbrowser.open(url)


if __name__ == "__main__":
    main()
