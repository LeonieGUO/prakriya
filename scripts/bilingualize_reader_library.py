#!/usr/bin/env python3
"""
Prakriyā Cloud Textbook Knowledge Base — OCR Ingestion & Full Bilingual Translation Pipeline.

1. Ingests OCR JSON results produced by `scripts/macos_vision_pdf_ocr.m` for scanned PDFs
   (Samuels Colloquial Tibetan, Maurer Vol. 1, Zhou Jiwen, Lhasa Spoken Reader) into
   `data/reader_library/documents/<id>/doc.json`, replacing placeholder blocks with real
   page-anchored paragraphs & detected chapter outlines.
2. Translates all untranslated paragraphs across every textbook in `data/reader_library/documents/`:
   - English / German textbooks -> Traditional Chinese (zh-TW)
   - Chinese textbooks -> English (en)
   Uses concurrent chunked batch translation with delimiter verification, automatic fallback,
   and atomic per-book checkpointing.
"""

from __future__ import annotations

import argparse
import concurrent.futures
import http.cookiejar
import json
import os
import re
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DOCS_DIR = ROOT / "data" / "reader_library" / "documents"
OCR_CACHE_DIR = ROOT / "data" / "reader_library" / "ocr_cache"

SCANNED_BOOKS = {
    "book-lh-samuels": {
        "lang_mode": "en",
        "source_lang": "en",
        "citation": "Routledge Colloquial Series, 2014 (Apple Vision OCR + 雙語對照版).",
    },
    "book-sa-maurer-vol1": {
        "lang_mode": "en",
        "source_lang": "en",
        "citation": "Routledge (Revised ed.), Lessons 1–28 + Devanāgarī & Syntax (Apple Vision OCR + 雙語對照版).",
    },
    "book-lh-zhou-jiwen": {
        "lang_mode": "zh",
        "source_lang": "zh",
        "citation": "拉薩話聲母、韻母、高低聲調與拼讀規律經典教材（140 頁 · Apple Vision OCR + 中英雙語版）。",
    },
    "book-lh-reader": {
        "lang_mode": "zh",
        "source_lang": "zh",
        "citation": "現代拉薩藏語日常會話、句型與口語讀物（385 頁 · Apple Vision OCR + 中英雙語版）。",
    },
}

HEADING_RE = re.compile(
    r"^(?:UNIT|LESSON|CHAPTER|PART|SECTION|APPENDIX|INTRODUCTION|PREFACE|CONTENTS|"
    r"GRAMMAR|VOCABULARY|EXERCISES|DIALOGUE|KEY TO EXERCISES|"
    r"第[一二三四五六七八九十百零\d]+[課章節單元編部講]|前\s*言|目\s*錄|附\s*錄|緒\s*論)\b",
    re.IGNORECASE,
)


def atomic_write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".json.tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


def clean_ocr_page(raw: str) -> str:
    text = raw.replace("\x00", "").replace("\r\n", "\n")
    lines = [ln.strip() for ln in text.split("\n")]
    cleaned_lines: list[str] = []
    for ln in lines:
        if not ln:
            if cleaned_lines and cleaned_lines[-1] != "":
                cleaned_lines.append("")
            continue
        cleaned_lines.append(ln)
    return "\n".join(cleaned_lines).strip()


def group_ocr_page_into_blocks(text: str, dense: bool = False) -> list[str]:
    cleaned = clean_ocr_page(text)
    if len(cleaned) < 12:
        return []
    if dense:
        return [cleaned]
    raw_paras = [p.strip() for p in re.split(r"\n{2,}", cleaned) if len(p.strip()) >= 4]
    if len(raw_paras) == 1 and len(cleaned) > 1200:
        lines = [ln.strip() for ln in cleaned.split("\n") if ln.strip()]
        out: list[str] = []
        buf: list[str] = []
        acc = 0
        for ln in lines:
            buf.append(ln)
            acc += len(ln) + 1
            if acc >= 850 or (re.search(r"[.!?。！？]$", ln) and acc >= 380):
                out.append("\n".join(buf))
                buf = []
                acc = 0
        if buf:
            out.append("\n".join(buf))
        return out
    return raw_paras


def ingest_ocr_json(doc_id: str) -> bool:
    ocr_file = OCR_CACHE_DIR / f"{doc_id}.json"
    doc_file = DOCS_DIR / doc_id / "doc.json"
    if not ocr_file.exists() or not doc_file.exists():
        print(f"[SKIP OCR INGEST] Missing {ocr_file} or {doc_file}")
        return False

    with ocr_file.open("r", encoding="utf-8") as f:
        ocr_data = json.load(f)
    with doc_file.open("r", encoding="utf-8") as f:
        doc = json.load(f)

    pages: list[str] = ocr_data.get("pages", [])
    total_pages = len(pages)
    if total_pages == 0:
        return False

    # Preserve any existing TOC headings by page if present in doc.outline (e.g. Maurer Vol. 1 has real PDF TOC!)
    existing_toc_by_page: dict[int, list[dict[str, Any]]] = {}
    for ol in doc.get("outline") or []:
        if ol.get("source") == "pdf_toc" and ol.get("page"):
            pg = max(1, int(ol["page"]))
            existing_toc_by_page.setdefault(pg, []).append(ol)

    spec = SCANNED_BOOKS.get(doc_id, {})
    if spec.get("citation"):
        doc["citation"] = spec["citation"]

    size_mb = (doc.get("pdfMeta") or {}).get("sizeMb", "?")
    paragraphs: list[dict[str, Any]] = []
    outline: list[dict[str, Any]] = []
    idx = 0

    intro_src = (
        f"**{doc['title']}** — {doc.get('authors', '')}\n\n"
        f"{doc.get('citation', '')}\n\n"
        f"共 **{total_pages} 頁**（{size_mb} MB）· 已完成全書 OCR 文本提取與中英雙語對照，"
        f"點擊任一段落頁碼徽章或上方「文本＋PDF／原書 PDF」即可與原書高清掃描版面即時對照。"
    )
    paragraphs.append(
        {
            "id": f"{doc_id}-intro",
            "index": idx,
            "kind": "paragraph",
            "source": intro_src,
            "translation": "",
            "pageRange": "書目總覽",
            "pageNumber": 1,
        }
    )
    idx += 1

    dense = total_pages > 350
    non_empty_pages = 0

    for pno, raw_page in enumerate(pages):
        page_num = pno + 1
        page_label = f"第 {page_num} 頁"

        # Insert preserved real PDF TOC headings anchored on this page
        for te in existing_toc_by_page.get(page_num, []):
            lvl = min(4, max(1, int(te.get("level", 1))))
            title = str(te.get("title", "")).strip()
            if not title:
                continue
            hid = f"{doc_id}-toc-{idx}"
            paragraphs.append(
                {
                    "id": hid,
                    "index": idx,
                    "kind": "heading",
                    "headingLevel": min(4, lvl + 1),
                    "source": f"{'#' * min(4, lvl + 1)} {title}",
                    "translation": "",
                    "pageRange": page_label,
                    "pageNumber": page_num,
                }
            )
            outline.append(
                {
                    "id": f"ol-{hid}",
                    "paragraphId": hid,
                    "paragraphIndex": idx,
                    "title": title,
                    "level": lvl,
                    "page": page_num,
                    "source": "pdf_toc",
                }
            )
            idx += 1

        blocks = group_ocr_page_into_blocks(raw_page or "", dense=dense)
        if not blocks:
            continue
        non_empty_pages += 1
        for blk in blocks:
            pid = f"{doc_id}-p-{idx}"
            first_line = blk.split("\n", 1)[0].strip()
            paragraphs.append(
                {
                    "id": pid,
                    "index": idx,
                    "kind": "paragraph",
                    "source": blk,
                    "translation": "",
                    "pageRange": page_label,
                    "pageNumber": page_num,
                }
            )
            if (
                not existing_toc_by_page
                and len(outline) < 120
                and 4 <= len(first_line) <= 85
                and HEADING_RE.match(first_line)
            ):
                outline.append(
                    {
                        "id": f"ol-{pid}",
                        "paragraphId": pid,
                        "paragraphIndex": idx,
                        "title": first_line,
                        "level": 1,
                        "page": page_num,
                        "source": "heuristic",
                    }
                )
            idx += 1

    # Fallback navigation outline every ~15 pages if heuristic found very few headings
    if len(outline) < 5:
        step = max(10, total_pages // 18)
        for p in paragraphs:
            pg = p.get("pageNumber") or 1
            if p["id"].endswith("-intro"):
                continue
            if (pg - 1) % step == 0 and not any(o.get("page") == pg for o in outline):
                first_ln = p["source"].split("\n", 1)[0].strip()[:48]
                outline.append(
                    {
                        "id": f"ol-{p['id']}",
                        "paragraphId": p["id"],
                        "paragraphIndex": p["index"],
                        "title": f"p.{pg} · {first_ln}",
                        "level": 1,
                        "page": pg,
                        "source": "heuristic",
                    }
                )

    doc["paragraphs"] = paragraphs
    doc["outline"] = outline
    if "pdfMeta" in doc and isinstance(doc["pdfMeta"], dict):
        doc["pdfMeta"]["needsOcr"] = False
        doc["pdfMeta"]["totalPages"] = total_pages
    doc["updatedAt"] = datetime.now(timezone.utc).isoformat()

    atomic_write_json(doc_file, doc)
    print(
        f"[OCR INGESTED] {doc_id}: {non_empty_pages}/{total_pages} OCR pages -> "
        f"{len(paragraphs)} paras, {len(outline)} outline items"
    )
    return True


_BING_LOCK = threading.Lock()
_BING_STATE: dict[str, Any] = {"opener": None, "ig": "", "iid": "", "token": "", "key": "", "ts": 0.0}
_GTX_COOLDOWN_UNTIL = 0.0
_BATCH_COOLDOWN_UNTIL = 0.0


def _refresh_bing_session(force: bool = False) -> dict[str, Any]:
    with _BING_LOCK:
        now = time.time()
        if not force and _BING_STATE["opener"] and now - _BING_STATE["ts"] < 420:
            return _BING_STATE
        cj = http.cookiejar.CookieJar()
        op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))
        op.addheaders = [
            (
                "User-Agent",
                "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
                "(KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
            ),
            ("Referer", "https://www.bing.com/translator"),
        ]
        html = op.open("https://www.bing.com/translator", timeout=15).read().decode("utf-8", errors="ignore")
        ig = re.search(r'IG:"([A-Za-z0-9]+)"', html)
        tok = re.search(r'params_AbusePreventionHelper\s*=\s*\[(\d+),"([^"]+)"', html)
        iid = re.search(r'data-iid="([^"]+)"', html)
        if not ig or not tok:
            raise RuntimeError("Could not acquire Bing Translator session tokens")
        _BING_STATE.update(
            {
                "opener": op,
                "ig": ig.group(1),
                "iid": iid.group(1) if iid else "translator.5024",
                "key": tok.group(1),
                "token": tok.group(2),
                "ts": now,
            }
        )
        return _BING_STATE


def bing_translate_text(text: str, sl: str, tl: str) -> str:
    if not text.strip():
        return ""
    if len(text) > 950:
        parts: list[str] = []
        lines = text.split("\n")
        cur: list[str] = []
        acc = 0
        for ln in lines:
            if acc + len(ln) > 880 and cur:
                parts.append("\n".join(cur))
                cur = [ln]
                acc = len(ln)
            else:
                cur.append(ln)
                acc += len(ln) + 1
        if cur:
            parts.append("\n".join(cur))
        return "\n".join(bing_translate_text(p, sl, tl) for p in parts)

    from_map = {"zh-CN": "zh-Hans", "zh-TW": "zh-Hant", "en": "en", "de": "de"}
    to_map = {"zh-TW": "zh-Hant", "zh-CN": "zh-Hans", "en": "en", "de": "de"}
    b_sl = from_map.get(sl, sl)
    b_tl = to_map.get(tl, tl)

    for attempt in range(2):
        st = _refresh_bing_session(force=(attempt > 0))
        url = f"https://www.bing.com/ttranslatev3?isVertical=1&IG={st['ig']}&IID={st['iid']}.1"
        data = urllib.parse.urlencode(
            {
                "fromLang": b_sl,
                "to": b_tl,
                "text": text,
                "token": st["token"],
                "key": st["key"],
            }
        ).encode("utf-8")
        req = urllib.request.Request(
            url,
            data=data,
            headers={
                "Content-Type": "application/x-www-form-urlencoded",
                "Origin": "https://www.bing.com",
                "Referer": "https://www.bing.com/translator",
            },
        )
        try:
            raw = st["opener"].open(req, timeout=15).read().decode("utf-8")
            parsed = json.loads(raw)
            if isinstance(parsed, list) and parsed and "translations" in parsed[0]:
                return str(parsed[0]["translations"][0]["text"]).strip()
            raise RuntimeError(f"Unexpected Bing payload: {raw[:120]}")
        except Exception:
            if attempt == 1:
                raise
            time.sleep(0.5)
    return ""


def google_batchexecute_translate(text: str, sl: str, tl: str) -> str:
    global _BATCH_COOLDOWN_UNTIL
    if time.time() < _BATCH_COOLDOWN_UNTIL:
        raise RuntimeError("batchexecute cooling down")
    inner = json.dumps([[text, sl, tl, True], [None]], ensure_ascii=False)
    freq = json.dumps([[["MkEWBc", inner, None, "generic"]]], ensure_ascii=False)
    data = urllib.parse.urlencode({"f.req": freq}).encode("utf-8")
    req = urllib.request.Request(
        "https://translate.google.com/_/TranslateWebserverUi/data/batchexecute",
        data=data,
        headers={
            "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
            "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            raw = resp.read().decode("utf-8")
    except urllib.error.HTTPError as e:
        if e.code == 429:
            _BATCH_COOLDOWN_UNTIL = time.time() + 45.0
        raise

    for line in raw.splitlines():
        if "wrb.fr" in line and "MkEWBc" in line:
            outer = json.loads(line)
            payload_str = outer[0][2]
            payload = json.loads(payload_str)
            # payload[1][0][0][5] is list of translated sentence chunks
            segs = payload[1][0][0][5]
            return "".join(seg[0] for seg in segs if seg and seg[0]).strip()
    raise RuntimeError("Could not parse batchexecute response")


def gtx_translate_text(text: str, sl: str, tl: str, retries: int = 4) -> str:
    """Multi-provider resilient translator: Google batchexecute -> Bing Translator -> Google GTX."""
    global _GTX_COOLDOWN_UNTIL
    if not text.strip():
        return ""
    if len(text) > 3600:
        parts: list[str] = []
        lines = text.split("\n")
        cur: list[str] = []
        acc = 0
        for ln in lines:
            if acc + len(ln) > 3200 and cur:
                parts.append("\n".join(cur))
                cur = [ln]
                acc = len(ln)
            else:
                cur.append(ln)
                acc += len(ln) + 1
        if cur:
            parts.append("\n".join(cur))
        return "\n".join(gtx_translate_text(p, sl, tl, retries=retries) for p in parts)

    last_err: Exception | None = None
    for attempt in range(retries):
        # Provider 1: Google Web RPC batchexecute (fast, up to 3.6k chars/req)
        if time.time() >= _BATCH_COOLDOWN_UNTIL:
            try:
                out = google_batchexecute_translate(text, sl, tl)
                if out:
                    time.sleep(0.08)
                    return out
            except Exception as e:
                last_err = e

        # Provider 2: Bing Translator (very reliable, separate rate-limit pool!)
        try:
            out = bing_translate_text(text, sl, tl)
            if out:
                time.sleep(0.12)
                return out
        except Exception as e:
            last_err = e

        # Provider 3: Google GTX POST (auto-recovers after cooldown)
        if time.time() >= _GTX_COOLDOWN_UNTIL:
            try:
                payload = urllib.parse.urlencode(
                    {"client": "gtx", "sl": sl, "tl": tl, "dt": "t", "q": text}
                ).encode("utf-8")
                req = urllib.request.Request(
                    "https://translate.googleapis.com/translate_a/single",
                    data=payload,
                    headers={
                        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)",
                        "Content-Type": "application/x-www-form-urlencoded; charset=utf-8",
                    },
                )
                with urllib.request.urlopen(req, timeout=20) as resp:
                    data = json.loads(resp.read().decode("utf-8"))
                segs = data[0] if isinstance(data, list) and data else []
                out = "".join(seg[0] for seg in segs if isinstance(seg, list) and seg and seg[0]).strip()
                if out:
                    return out
            except urllib.error.HTTPError as e:
                if e.code == 429:
                    _GTX_COOLDOWN_UNTIL = time.time() + 60.0
                last_err = e
            except Exception as e:
                last_err = e

        time.sleep(min(10.0, 1.0 * (2**attempt)))

    raise RuntimeError(f"All translation providers failed after {retries} attempts: {last_err}")


def translate_batch(items: list[tuple[int, str]], sl: str, tl: str) -> dict[int, str]:
    """
    Translates a batch of (index, source_text) pairs.
    Joins multiple short paragraphs with a rare marker; falls back to per-item if split count mismatches.
    """
    if not items:
        return {}
    if len(items) == 1:
        idx, txt = items[0]
        return {idx: post_process_translation(txt, gtx_translate_text(txt, sl, tl), tl)}

    # Use a numeric-anchored delimiter line that Google Translate preserves reliably
    sep_blocks = []
    for idx, txt in items:
        sep_blocks.append(f"[[[PRK_{idx}]]]\n{txt}")
    joined = "\n\n".join(sep_blocks)

    try:
        translated_joined = gtx_translate_text(joined, sl, tl)
        # Parse markers back
        pattern = re.compile(r"\[\s*\[\s*\[\s*PRK[_\s-]*(\d+)\s*\]\s*\]\s*\]")
        matches = list(pattern.finditer(translated_joined))
        if len(matches) == len(items):
            parsed: dict[int, str] = {}
            ok = True
            for i, m in enumerate(matches):
                got_idx = int(m.group(1))
                exp_idx, orig_txt = items[i]
                if got_idx != exp_idx:
                    ok = False
                    break
                start = m.end()
                end = matches[i + 1].start() if i + 1 < len(matches) else len(translated_joined)
                seg = translated_joined[start:end].strip()
                if not seg:
                    ok = False
                    break
                parsed[exp_idx] = post_process_translation(orig_txt, seg, tl)
            if ok and len(parsed) == len(items):
                return parsed
    except Exception:
        pass

    # Clean fallback: translate individually
    out: dict[int, str] = {}
    for idx, txt in items:
        try:
            tr = gtx_translate_text(txt, sl, tl)
            out[idx] = post_process_translation(txt, tr, tl)
        except Exception as e:
            print(f"  [WARN] Item {idx} failed: {e}", file=sys.stderr)
            out[idx] = ""
    return out


def post_process_translation(orig: str, trans: str, tl: str) -> str:
    trans = trans.strip()
    if not trans:
        return ""
    # Preserve markdown heading prefix if original was a markdown heading
    m = re.match(r"^(#{1,4})\s+", orig.strip())
    if m and not trans.startswith("#"):
        trans = f"{m.group(1)} {trans.lstrip('#').strip()}"
    if tl.startswith("zh"):
        # Clean common minor MT artifacts for philological readability
        trans = trans.replace("梵文", "梵語") if "Sanskrit" in orig and "梵語" not in trans and len(orig) < 120 else trans
    return trans


def build_batches(
    pending: list[tuple[int, str]], max_chars: int = 3400, max_items: int = 8
) -> list[list[tuple[int, str]]]:
    batches: list[list[tuple[int, str]]] = []
    cur: list[tuple[int, str]] = []
    acc = 0
    for idx, txt in pending:
        cost = len(txt) + 24
        if cur and (acc + cost > max_chars or len(cur) >= max_items):
            batches.append(cur)
            cur = []
            acc = 0
        cur.append((idx, txt))
        acc += cost
    if cur:
        batches.append(cur)
    return batches


def translate_document(doc_id: str, workers: int = 8) -> tuple[int, int]:
    doc_file = DOCS_DIR / doc_id / "doc.json"
    if not doc_file.exists():
        return (0, 0)
    with doc_file.open("r", encoding="utf-8") as f:
        doc = json.load(f)

    paras = doc.get("paragraphs") or []
    src_lang = (doc.get("sourceLang") or "en").lower()
    if src_lang == "zh":
        sl, tl = "zh-CN", "en"
    elif src_lang == "de":
        sl, tl = "de", "zh-TW"
    else:
        sl, tl = "en", "zh-TW"

    pending: list[tuple[int, str]] = []
    for i, p in enumerate(paras):
        src = (p.get("source") or "").strip()
        tr = (p.get("translation") or "").strip()
        if src and not tr:
            # Intro card is written in Chinese even for English books -> translate intro to English!
            if p.get("id", "").endswith("-intro"):
                pending.append((i, src))
            else:
                pending.append((i, src))

    if not pending:
        return (0, len(paras))

    # Handle intro card separately (always Chinese -> English so even intro is bilingual)
    intro_items = [x for x in pending if paras[x[0]].get("id", "").endswith("-intro")]
    body_items = [x for x in pending if not paras[x[0]].get("id", "").endswith("-intro")]

    done_count = 0
    t0 = time.time()

    for idx, txt in intro_items:
        tr = gtx_translate_text(txt, "zh-TW", "en")
        if tr:
            paras[idx]["translation"] = tr
            done_count += 1

    batches = build_batches(body_items, max_chars=3200, max_items=8)
    print(
        f"[TRANSLATE] {doc_id} ({sl}->{tl}): {len(body_items)} pending paras in {len(batches)} batches..."
    )
    sys.stdout.flush()

    completed_batches = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=workers) as ex:
        fut_map = {ex.submit(translate_batch, b, sl, tl): b for b in batches}
        for fut in concurrent.futures.as_completed(fut_map):
            res = fut.result()
            for idx, tr in res.items():
                if tr:
                    paras[idx]["translation"] = tr
                    done_count += 1
            completed_batches += 1
            # Atomic checkpoint every 20 batches
            if completed_batches % 20 == 0 or completed_batches == len(batches):
                doc["updatedAt"] = datetime.now(timezone.utc).isoformat()
                atomic_write_json(doc_file, doc)
                elapsed = time.time() - t0
                print(
                    f"  {doc_id}: {completed_batches}/{len(batches)} batches "
                    f"({done_count}/{len(pending)} paras, {elapsed:.1f}s)"
                )
                sys.stdout.flush()

    doc["updatedAt"] = datetime.now(timezone.utc).isoformat()
    atomic_write_json(doc_file, doc)
    return (done_count, len(paras))


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--ingest-ocr", action="store_true", help="Ingest OCR cache JSONs into doc.json")
    parser.add_argument("--translate", action="store_true", help="Translate untranslated paragraphs")
    parser.add_argument("--docs", nargs="*", help="Specific doc IDs to process (default: all)")
    parser.add_argument("--workers", type=int, default=8, help="Concurrent HTTP translation workers")
    args = parser.parse_args()

    target_ids = args.docs if args.docs else sorted(
        d.name for d in DOCS_DIR.iterdir() if d.is_dir() and (d / "doc.json").exists()
    )

    if args.ingest_ocr:
        for doc_id in target_ids:
            if doc_id in SCANNED_BOOKS:
                ingest_ocr_json(doc_id)

    if args.translate:
        total_done = 0
        t_start = time.time()
        for doc_id in target_ids:
            done, total = translate_document(doc_id, workers=args.workers)
            total_done += done
        print(f"\n[ALL DONE] Translated {total_done} paragraphs in {time.time() - t_start:.1f}s")


if __name__ == "__main__":
    main()
