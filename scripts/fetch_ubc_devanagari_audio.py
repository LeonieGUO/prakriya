#!/usr/bin/env python3
"""
Download the 46 Devanāgarī phonology chart pronunciation MP3s (13 vowels + 33 consonants)
from UBC Sanskrit Learning Tools (https://ubcsanskrit.ca/lesson1/devan%C4%81gar%C4%AB.html,
recorded by Prof. Adheesh Sathaye) into client/public/audio/devanagari/ using ASCII-safe filenames.
"""

from __future__ import annotations

import concurrent.futures
import json
import os
import subprocess
import time
import urllib.parse
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = PROJECT_ROOT / "client" / "public" / "audio" / "devanagari"

# (devanagari, ubc_iast, ascii_slug)
LETTERS: list[tuple[str, str, str]] = [
    # 13 Svara (Vowels)
    ("अ", "a", "a"),
    ("आ", "ā", "aa"),
    ("इ", "i", "i"),
    ("ई", "ī", "ii"),
    ("उ", "u", "u"),
    ("ऊ", "ū", "uu"),
    ("ऋ", "ṛ", "rv"),
    ("ॠ", "ṝ", "rrv"),
    ("ऌ", "ḷ", "lv"),
    ("ए", "e", "e"),
    ("ऐ", "ai", "ai"),
    ("ओ", "o", "o"),
    ("औ", "au", "au"),
    # 33 Vyañjana (Consonants)
    ("क", "ka", "ka"),
    ("ख", "kha", "kha"),
    ("ग", "ga", "ga"),
    ("घ", "gha", "gha"),
    ("ङ", "ṅa", "nga"),
    ("ह", "ha", "ha"),
    ("च", "ca", "ca"),
    ("छ", "cha", "cha"),
    ("ज", "ja", "ja"),
    ("झ", "jha", "jha"),
    ("ञ", "ña", "nya"),
    ("य", "ya", "ya"),
    ("श", "śa", "sha"),
    ("ट", "ṭa", "tta"),
    ("ठ", "ṭha", "ttha"),
    ("ड", "ḍa", "dda"),
    ("ढ", "ḍha", "ddha"),
    ("ण", "ṇa", "nna"),
    ("र", "ra", "ra"),
    ("ष", "ṣa", "ssa"),
    ("त", "ta", "ta"),
    ("थ", "tha", "tha"),
    ("द", "da", "da"),
    ("ध", "dha", "dha"),
    ("न", "na", "na"),
    ("ल", "la", "la"),
    ("स", "sa", "sa"),
    ("प", "pa", "pa"),
    ("फ", "pha", "pha"),
    ("ब", "ba", "ba"),
    ("भ", "bha", "bha"),
    ("म", "ma", "ma"),
    ("व", "va", "va"),
]


def is_valid_mp3(data: bytes) -> bool:
    if len(data) < 512:
        return False
    # ID3 tag or MPEG frame sync (0xFF 0xE0..0xFF)
    if data.startswith(b"ID3"):
        return True
    return data[0] == 0xFF and (data[1] & 0xE0) == 0xE0


def download_one(item: tuple[str, str, str]) -> tuple[str, str, str, int]:
    dev, iast, slug = item
    target = OUT_DIR / f"{slug}.mp3"
    if target.exists() and is_valid_mp3(target.read_bytes()):
        return (dev, iast, slug, target.stat().st_size)

    url = "https://ubcsanskrit.ca/sounds/" + urllib.parse.quote(f"as-{iast}.mp3")
    last_err = ""
    for attempt in range(5):
        tmp = target.with_suffix(".tmp")
        proc = subprocess.run(
            [
                "curl",
                "-4",
                "-fsSL",
                "--max-time",
                "15",
                "-A",
                "Mozilla/5.0",
                "-o",
                str(tmp),
                url,
            ],
            capture_output=True,
            text=True,
        )
        if proc.returncode == 0 and tmp.exists():
            raw = tmp.read_bytes()
            if is_valid_mp3(raw):
                tmp.replace(target)
                return (dev, iast, slug, len(raw))
            last_err = f"Invalid MP3 header ({len(raw)} bytes)"
        else:
            last_err = proc.stderr.strip() or f"curl exit {proc.returncode}"
        if tmp.exists():
            tmp.unlink()
        time.sleep(0.8 * (attempt + 1))

    raise RuntimeError(f"Failed to download {dev} ({iast}) from {url}: {last_err}")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    results = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        for res in pool.map(download_one, LETTERS):
            results.append(res)
            dev, iast, slug, size = res
            print(f"OK  {dev}  {iast:4s} -> {slug}.mp3 ({size} bytes)")

    manifest = {
        "source": "UBC Sanskrit Learning Tools (Prof. Adheesh Sathaye)",
        "sourceUrl": "https://ubcsanskrit.ca/lesson1/devan%C4%81gar%C4%AB.html",
        "count": len(results),
        "byDevanagari": {dev: f"/audio/devanagari/{slug}.mp3" for dev, _, slug, _ in results},
    }
    manifest_path = OUT_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    total_kb = sum(r[3] for r in results) / 1024.0
    print(f"\nDownloaded {len(results)}/46 MP3 files ({total_kb:.1f} KB total) to {OUT_DIR}")


if __name__ == "__main__":
    main()
