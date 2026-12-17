#!/usr/bin/env python3
"""
Phase 1: Download 'Sanskrit 2026' from Google Drive, run non-destructive APK inspection
& audio extraction, and index all PDFs (page count, OCR coverage, TOC, chapter samples).
"""

import json
import os
import subprocess
import zipfile
from collections import Counter

import pymupdf

FOLDER_ID = "1CDqPSzZ_nJs2utXNkvjvCO1A9W7ILLrF"
DEST_ROOT = "/home/antigravity/prakriya/raw_materials/sanskrit_2026"
APK_UNPACK_DIR = "/home/antigravity/prakriya/raw_materials/bandeng_apk_unpacked"
AUDIT_OUT = "/home/antigravity/prakriya/data/raw_outlines/sanskrit_2026_full_audit.json"


def run_gdrive_json(args: list[str]):
    cmd = ["gdrive", "readonly"] + args + ["--json"]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def sync_folder(folder_id: str, local_dir: str) -> list[dict]:
    os.makedirs(local_dir, exist_ok=True)
    items = run_gdrive_json(["ls", folder_id])
    downloaded = []
    for it in items:
        name = it["name"]
        fid = it["id"]
        mime = it.get("mimeType", "")
        if mime == "application/vnd.google-apps.folder":
            downloaded.extend(sync_folder(fid, os.path.join(local_dir, name)))
        else:
            out_path = os.path.join(local_dir, name)
            expected_size = int(it.get("size", 0))
            if not (os.path.exists(out_path) and expected_size > 0 and os.path.getsize(out_path) == expected_size):
                print(f"Downloading {name} ({expected_size / 1048576:.2f} MB)...", flush=True)
                subprocess.run(
                    ["gdrive", "readonly", "download", fid, "--out", out_path],
                    check=True,
                )
            else:
                print(f"Cached: {name}", flush=True)
            downloaded.append({
                "id": fid,
                "name": name,
                "rel_path": os.path.relpath(out_path, DEST_ROOT),
                "abs_path": out_path,
                "size_mb": round(os.path.getsize(out_path) / 1048576, 2),
                "mime": mime,
            })
    return downloaded


def audit_pdf(fp: str) -> dict:
    doc = pymupdf.open(fp)
    pages = len(doc)
    sample_idxs = sorted(set(
        i for i in [0, 1, 2, 3, 4, 5, 8, 12, 20, 40, pages // 3, pages // 2, (2 * pages) // 3, pages - 2, pages - 1]
        if 0 <= i < pages
    ))
    char_counts = [len(doc[i].get_text().strip()) for i in sample_idxs]
    avg_chars = round(sum(char_counts) / max(1, len(char_counts)), 1)
    nonempty_ratio = round(sum(1 for c in char_counts if c >= 40) / max(1, len(char_counts)), 2)

    toc = doc.get_toc()
    toc_formatted = [{"level": lvl, "title": title.strip(), "page": pg} for lvl, title, pg in toc]

    # Collect clean brief preview from first few non-empty pages (up to 6 pages, <= 240 chars each)
    previews = []
    for pno in range(min(15, pages)):
        txt = " | ".join(l.strip() for l in doc[pno].get_text().splitlines() if l.strip())
        if txt:
            previews.append({"page": pno + 1, "snippet": txt[:260]})
        if len(previews) >= 5:
            break

    return {
        "pages": pages,
        "avg_chars_sampled": avg_chars,
        "text_page_ratio": nonempty_ratio,
        "needs_ocr": nonempty_ratio < 0.5,
        "toc_count": len(toc_formatted),
        "toc": toc_formatted[:120],
        "early_previews": previews,
    }


def audit_and_unpack_apk(fp: str) -> dict:
    # Check magic bytes
    with open(fp, "rb") as f:
        magic = f.read(8).hex()
    is_zip = zipfile.is_zipfile(fp)
    info = {"magic_hex": magic, "is_valid_zip": is_zip}
    if not is_zip:
        return info

    os.makedirs(APK_UNPACK_DIR, exist_ok=True)
    ext_counts = Counter()
    audio_files = []
    data_files = []
    text_or_html = []

    with zipfile.ZipFile(fp, "r") as z:
        infos = z.infolist()
        info["total_entries"] = len(infos)
        for zi in infos:
            if zi.is_dir():
                continue
            ext = os.path.splitext(zi.filename)[1].lower() or "(no_ext)"
            ext_counts[ext] += 1
            if ext in (".mp3", ".ogg", ".wav", ".m4a", ".aac", ".amr", ".flac", ".opus"):
                audio_files.append({"path": zi.filename, "size_kb": round(zi.file_size / 1024, 1)})
            elif ext in (".db", ".sqlite", ".sqlite3", ".json", ".xml", ".csv", ".txt", ".html", ".htm", ".js"):
                if zi.filename.startswith(("assets/", "res/raw/")):
                    data_files.append({"path": zi.filename, "size_kb": round(zi.file_size / 1024, 1)})
                elif ext in (".html", ".htm", ".json", ".db", ".sqlite"):
                    text_or_html.append({"path": zi.filename, "size_kb": round(zi.file_size / 1024, 1)})
        z.extractall(APK_UNPACK_DIR)

    info["ext_counts"] = dict(ext_counts.most_common(20))
    info["audio_count"] = len(audio_files)
    info["audio_files"] = sorted(audio_files, key=lambda x: x["path"])
    info["assets_data_files"] = sorted(data_files, key=lambda x: x["path"])[:60]
    info["other_data_files"] = sorted(text_or_html, key=lambda x: x["path"])[:30]
    return info


def main():
    files = sync_folder(FOLDER_ID, DEST_ROOT)
    print(f"\nSynced {len(files)} files total. Running audit...\n", flush=True)

    report = {"folder_id": FOLDER_ID, "total_files": len(files), "files": []}
    for item in sorted(files, key=lambda x: x["rel_path"]):
        fp = item["abs_path"]
        ext = os.path.splitext(fp)[1].lower()
        entry = dict(item)
        if ext == ".pdf":
            entry["pdf_audit"] = audit_pdf(fp)
            pa = entry["pdf_audit"]
            print(f"[PDF] {item['rel_path']} ({item['size_mb']} MB) | {pa['pages']}p | avg={pa['avg_chars_sampled']}ch | OCR={'YES' if pa['needs_ocr'] else 'no'} | TOC={pa['toc_count']}")
        elif ".apk" in item["name"].lower() or zipfile.is_zipfile(fp):
            entry["apk_audit"] = audit_and_unpack_apk(fp)
            aa = entry["apk_audit"]
            print(f"[APK/ZIP] {item['rel_path']} ({item['size_mb']} MB) | entries={aa.get('total_entries')} | audio={aa.get('audio_count')} | exts={aa.get('ext_counts')}")
        elif ext in (".jpg", ".jpeg", ".png", ".webp"):
            # get image dimensions via pymupdf
            img_doc = pymupdf.open(fp)
            rect = img_doc[0].rect
            entry["image_audit"] = {"width": int(rect.width), "height": int(rect.height)}
            print(f"[IMG] {item['rel_path']} ({item['size_mb']} MB) | {int(rect.width)}x{int(rect.height)}")
        report["files"].append(entry)

    os.makedirs(os.path.dirname(AUDIT_OUT), exist_ok=True)
    with open(AUDIT_OUT, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(f"\nFull audit saved to {AUDIT_OUT}")


if __name__ == "__main__":
    main()
