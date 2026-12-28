#!/usr/bin/env python3
"""
Builds a genuine Apple-compiled macOS Desktop application (`~/Desktop/Prakriyā.app`)
using macOS built-in `osacompile` + `sips` + `iconutil` (identical to Vyutpatti.app).

- Uses AppleScript `osacompile` to produce a real native Mach-O applet binary
  (never blocked silently like raw bash shell wrappers).
- Embeds Prakriyā's custom Obsidian & Champagne-Gold four-fold endless-knot lotus icon (`applet.icns`).
- Double-clicking `Prakriyā.app` silently invokes `start_prakriya.py` and opens
  http://127.0.0.1:3199 in the browser without opening a Terminal window.
"""

from __future__ import annotations

import os
import plistlib
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
APP_NAME = "Prakriyā"
DESKTOP_APP = Path.home() / "Desktop" / f"{APP_NAME}.app"
SOURCE_ICON = PROJECT_ROOT / "client" / "public" / "macos-app-icon.png"
FALLBACK_ICON = PROJECT_ROOT / "client" / "public" / "icon-512.png"


def build_icns(src_img: Path, out_icns: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        iconset = Path(tmp) / "applet.iconset"
        iconset.mkdir()
        sizes = [
            (16, "icon_16x16.png"),
            (32, "icon_16x16@2x.png"),
            (32, "icon_32x32.png"),
            (64, "icon_32x32@2x.png"),
            (128, "icon_128x128.png"),
            (256, "icon_128x128@2x.png"),
            (256, "icon_256x256.png"),
            (512, "icon_256x256@2x.png"),
            (512, "icon_512x512.png"),
            (1024, "icon_512x512@2x.png"),
        ]
        for px, fname in sizes:
            subprocess.run(
                ["sips", "-z", str(px), str(px), "-s", "format", "png", str(src_img), "--out", str(iconset / fname)],
                stdout=subprocess.DEVNULL,
                stderr=subprocess.DEVNULL,
                check=True,
            )
        subprocess.run(
            ["iconutil", "-c", "icns", str(iconset), "-o", str(out_icns)],
            check=True,
        )


def main() -> None:
    if sys.platform != "darwin":
        print("此腳本專用於 macOS 建立原生 Prakriyā.app。")
        sys.exit(1)

    icon_src = SOURCE_ICON if SOURCE_ICON.exists() else FALLBACK_ICON
    if not icon_src.exists():
        raise FileNotFoundError(f"找不到圖標檔：{icon_src}")

    if DESKTOP_APP.exists():
        shutil.rmtree(DESKTOP_APP)

    py_exec = sys.executable or "/usr/bin/python3"
    starter = str(PROJECT_ROOT / "start_prakriya.py")

    # 1. Compile genuine native macOS Mach-O applet via `osacompile`
    applescript = (
        f'do shell script "export PATH=\\"/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH\\"; '
        f'\\"{py_exec}\\" \\"{starter}\\" >/dev/null 2>&1 &"'
    )
    subprocess.run(
        ["osacompile", "-o", str(DESKTOP_APP), "-e", applescript],
        check=True,
    )

    # 2. Replace applet.icns with Prakriyā custom high-res emblem
    res_dir = DESKTOP_APP / "Contents" / "Resources"
    build_icns(icon_src, res_dir / "applet.icns")

    # 3. Update Info.plist cleanly
    plist_path = DESKTOP_APP / "Contents" / "Info.plist"
    with open(plist_path, "rb") as f:
        plist = plistlib.load(f)
    plist["CFBundleName"] = APP_NAME
    plist["CFBundleDisplayName"] = APP_NAME
    plist["CFBundleIdentifier"] = "org.leonieguo.prakriya"
    plist["CFBundleIconFile"] = "applet"
    plist["LSUIElement"] = True
    with open(plist_path, "wb") as f:
        plistlib.dump(plist, f)

    # 4. Clear any quarantine flags & refresh LaunchServices / Finder icon cache
    subprocess.run(["xattr", "-cr", str(DESKTOP_APP)], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=False)
    subprocess.run(["touch", str(DESKTOP_APP)], check=False)
    subprocess.run(
        [
            "/System/Library/Frameworks/CoreServices.framework/Frameworks/LaunchServices.framework/Support/lsregister",
            "-f",
            str(DESKTOP_APP),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=False,
    )

    print(f"✓ 已透過 macOS 原生 osacompile 建立：{DESKTOP_APP}")
    print(f"  專案本體位置：{PROJECT_ROOT}（桌面只保留這一個乾淨的 Prakriyā App 圖標）")


if __name__ == "__main__":
    main()
