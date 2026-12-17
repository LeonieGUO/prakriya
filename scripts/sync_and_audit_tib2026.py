#!/usr/bin/env python3
"""
Wait briefly for Google Drive Desktop sync of 'Tib 2026' (~272.3 MB) to finish,
download all files/subfolders into raw_materials/tib_2026/, and audit all PDFs/archives.
"""

import json
import os
import subprocess
import time
import zipfile
from collections import Counter

import pymupdf

FOLDER_ID = "1rD1b95kTwhZOlWS5JaNwG-PAhMSTNHOq"
DEST_ROOT = "/home/antigravity/prakriya/raw_materials/tib_2026"
AUDIT_OUT = "/home/antigravity/prakriya/data/raw_outlines/tib_2026_full_audit.json"


def run_gdrive_json(args: list[str]):
    cmd = ["gdrive", "readonly"] + args + ["--json"]
    res = subprocess.run(cmd, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def list_recursive(folder_id: str, prefix: str = "") -> list[dict]:
    items = run_gdrive_json(["ls", folder_id])
    out = []
    for it in items:
        rel = os.path.join(prefix, it["name"]) if prefix else it["name"]
        if it.get("mimeType") == "application/vnd.google-apps.folder":
            out.extend(list_recursive(it["id"], rel))
        else:
            out.append({
                "id": it["id"],
                "name": it["name"],
                "rel_path": rel,
                "size": int(it.get("size", 0)),
                "mime": it.get("mimeType", ""),
            })
    return out


def wait_for_sync_complete(max_wait_sec: int = 90):
    print("Checking Tib 2026 Drive sync completeness...", flush=True)
    last_sig = None
    stable_checks = 0
    start = time.time()
    while True:
        files = list_recursive(FOLDER_ID)
        total_mb = round(sum(f["size"] for f in files) / 1048576, 2)
        sig = (len(files), sum(f["size"] for f in files))
        print(f"  [{int(time.time()-start):2d}s] files={len(files)}, total={total_mb} MB", flush=True)
        if total_mb >= 260.0 and sig == last_sig:
            return files
        if sig == last_sig:
            stable_checks += 1
            if stable_checks >= 3:
                return files
        else:
            stable_checks = 0
        last_sig = sig
        if time.time() - start >= max_wait_sec:
            return files
        time.sleep(8)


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

    previews = []
    for pno in range(min(15, pages)):
        txt = " | ".join(l.strip() for l in doc[pno].get_text().splitlines() if l.strip())
        if txt:
            previews.append({"page": pno + 1, "snippet": txt[:260]})
        if len(previews) >= 4:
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


def main():
    files = wait_for_sync_complete(90)
    print(f"\nSync ready: {len(files)} files ({sum(f['size'] for f in files)/1048576:.2f} MB). Downloading...", flush=True)
    os.makedirs(DEST_ROOT, exist_ok=True)

    report = {"folder_id": FOLDER_ID, "total_files": len(files), "total_mb": round(sum(f["size"] for f in files)/1048576, 2), "files": []}
    for it in sorted(files, key=lambda x: x["rel_path"]):
        out_path = os.path.join(DEST_ROOT, it["rel_path"])
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        if not (os.path.exists(out_path) and it["size"] > 0 and os.path.getsize(out_path) == it["size"]):
            print(f"Downloading {it['rel_path']} ({it['size']/1048576:.2f} MB)...", flush=True)
            subprocess.run(["gdrive", "readonly", "download", it["id"], "--out", out_path], check=True)
        else:
            print(f"Cached: {it['rel_path']}", flush=True)

        entry = dict(it)
        entry["abs_path"] = out_path
        entry["size_mb"] = round(os.path.getsize(out_path) / 1048576, 2)
        ext = os.path.splitext(out_path)[1].lower()
        if ext == ".pdf":
            entry["pdf_audit"] = audit_pdf(out_path)
            pa = entry["pdf_audit"]
            print(f"[PDF] {it['rel_path']} ({entry['size_mb']} MB) | {pa['pages']}p | avg={pa['avg_chars_sampled']}ch | OCR={'YES' if pa['needs_ocr'] else 'no'} | TOC={pa['toc_count']}")
        elif zipfile.is_zipfile(out_path):
            with zipfile.ZipFile(out_path, "r") as z:
                names = z.namelist()
                exts = Counter(os.path.splitext(n)[1].lower() or "(no_ext)" for n in names)
                entry["zip_audit"] = {"entries": len(names), "exts": dict(exts.most_common(15)), "sample": names[:20]}
            print(f"[ZIP] {it['rel_path']} ({entry['size_mb']} MB) | entries={len(names)} | exts={entry['zip_audit']['exts']}")
        else:
            print(f"[OTHER] {it['rel_path']} ({entry['size_mb']} MB)")
        report["files"].append(entry)

    os.makedirs(os.path.dirname(AUDIT_OUT), exist_ok=True)
    with open(AUDIT_OUT, "w", encoding="utf-8") as f:
        json.dump(report, f, ensure_ascii=False, indent=2)
    print(f"\nSaved Tib 2026 audit to {AUDIT_OUT}")


if __name__ == "__main__":
    main()
