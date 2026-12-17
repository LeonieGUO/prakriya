#!/usr/bin/env python3
"""
Creates a native macOS Desktop application bundle `~/Desktop/Prakriyā.app`
with the custom Prakriyā endless-knot stūpa icon (`AppIcon.icns`).

Double-clicking `Prakriyā.app` silently runs `start_prakriya.py` (no Terminal window)
and opens Prakriyā in the default browser. You can also drag `Prakriyā.app` to the Dock.
"""

from __future__ import annotations

import os
import shutil
import stat
import subprocess
import sys
import tempfile
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent
APP_NAME = "Prakriyā"
DESKTOP_APP = Path.home() / "Desktop" / f"{APP_NAME}.app"
SOURCE_ICON = PROJECT_ROOT / "app" / "public" / "icon-512.png"
FALLBACK_ICON = PROJECT_ROOT / "app" / "public" / "prakriya-icon.jpeg"


def build_icns(src_png: Path, out_icns: Path) -> None:
    with tempfile.TemporaryDirectory() as tmp:
        iconset = Path(tmp) / "AppIcon.iconset"
        iconset.mkdir()
        # Generate all required macOS iconset sizes using built-in `sips`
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
                ["sips", "-z", str(px), str(px), "-s", "format", "png", str(src_png), "--out", str(iconset / fname)],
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
        print("此腳本專為 macOS 建立桌面 .app 圖標使用。")
        sys.exit(1)

    icon_src = SOURCE_ICON if SOURCE_ICON.exists() else FALLBACK_ICON
    if not icon_src.exists():
        raise FileNotFoundError(f"找不到圖標來源檔：{icon_src}")

    if DESKTOP_APP.exists():
        shutil.rmtree(DESKTOP_APP)

    macos_dir = DESKTOP_APP / "Contents" / "MacOS"
    res_dir = DESKTOP_APP / "Contents" / "Resources"
    macos_dir.mkdir(parents=True, exist_ok=True)
    res_dir.mkdir(parents=True, exist_ok=True)

    # 1. Build native macOS .icns icon
    build_icns(icon_src, res_dir / "AppIcon.icns")

    # 2. Write Info.plist
    info_plist = f"""<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key>
  <string>{APP_NAME}</string>
  <key>CFBundleDisplayName</key>
  <string>{APP_NAME}</string>
  <key>CFBundleIdentifier</key>
  <string>org.leonieguo.prakriya</string>
  <key>CFBundleVersion</key>
  <string>1.0.0</string>
  <key>CFBundleShortVersionString</key>
  <string>1.0.0</string>
  <key>CFBundleExecutable</key>
  <string>PrakriyaLauncher</string>
  <key>CFBundleIconFile</key>
  <string>AppIcon</string>
  <key>CFBundlePackageType</key>
  <string>APPL</string>
  <key>LSUIElement</key>
  <true/>
</dict>
</plist>
"""
    (DESKTOP_APP / "Contents" / "Info.plist").write_text(info_plist, encoding="utf-8")

    # 3. Write silent launcher executable
    launcher = macos_dir / "PrakriyaLauncher"
    py_exec = sys.executable or "/usr/bin/python3"
    launcher_script = f"""#!/bin/bash
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:$PATH"
exec "{py_exec}" "{PROJECT_ROOT / 'start_prakriya.py'}"
"""
    launcher.write_text(launcher_script, encoding="utf-8")
    launcher.chmod(launcher.stat().st_mode | stat.S_IXUSR | stat.S_IXGRP | stat.S_IXOTH)

    # 4. Touch bundle & nudge Finder to show the new icon immediately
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

    print(f"✓ 已在桌面建立原生 App 圖標：{DESKTOP_APP}")
    print("  現在可以直接雙擊桌面的「Prakriyā」圖標開啟，也可拖進底部 Dock！")


if __name__ == "__main__":
    main()
