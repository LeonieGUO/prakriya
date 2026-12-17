#!/usr/bin/env python3
"""
Layout-aware parser for Maurer 'Important Vocabulary' PDFs (Lessons 1-14).

Because the embedded Devanāgarī font in these PDFs uses a corrupted ToUnicode CMap
for conjuncts/repha (e.g. प्रभाव -> मभाव), we extract the clean Unicode IAST column
as the source of truth and deterministically regenerate NFC Unicode Devanāgarī
using indic_transliteration.sanscript.
"""

import glob
import json
import os
import re
import unicodedata
from typing import Any

import pymupdf
from indic_transliteration import sanscript
from indic_transliteration.sanscript import transliterate

INPUT_DIR = "/home/antigravity/prakriya/raw_materials/vocab_pdfs"
OUTPUT_FILE = "/home/antigravity/prakriya/data/extracted/maurer_vocab_l1_14.json"

SECTION_MAP = {
    "Nouns:": "noun",
    "Adjectives:": "adjective",
    "Adverbs:": "adverb",
    "Adverb:": "adverb",
    "Pronouns:": "pronoun",
    "Conjunctions:": "conjunction",
    "Verbs:": "verb",
    "Indeclinables:": "indeclinable",
    "Particles:": "particle",
    "Numerals:": "numeral",
}

ROMAN_TO_INT = {
    "I": 1, "II": 2, "III": 3, "IV": 4, "V": 5,
    "VI": 6, "VII": 7, "VIII": 8, "IX": 9, "X": 10,
}


def iast_to_devanagari(iast: str) -> str:
    """Convert clean IAST (including slash variants or hyphenated prefixes) to NFC Devanāgarī."""
    text = unicodedata.normalize("NFC", iast.strip())
    if not text:
        return ""
    # Handle slash variants like "bharati/bibharti" or "a/b"
    if "/" in text:
        return "/".join(iast_to_devanagari(part) for part in text.split("/"))
    # Preserve prefix hyphen like "ā-car" -> "आ-चर्" or "ava-gam" -> "अव-गम्"
    parts = text.split("-")
    converted_parts = []
    for part in parts:
        p = part.strip()
        if not p:
            continue
        # Remove parenthetical annotations if any slipped in
        dev = transliterate(p, sanscript.IAST, sanscript.DEVANAGARI)
        converted_parts.append(unicodedata.normalize("NFC", dev))
    return "-".join(converted_parts)


def strip_diacritics(s: str) -> str:
    nfd = unicodedata.normalize("NFD", s.lower())
    return "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn")


def group_spans_by_row(page: pymupdf.Page, y_tol: float = 4.5) -> list[dict[str, Any]]:
    """Group all text spans on a page into horizontal visual rows."""
    raw_spans = []
    for block in page.get_text("dict")["blocks"]:
        if block["type"] != 0:
            continue
        for line in block["lines"]:
            for span in line["spans"]:
                txt = span["text"]
                if not txt.strip():
                    continue
                x0, y0, x1, y1 = span["bbox"]
                # Skip footer legend line near bottom of page (y > 765)
                if y0 > 765:
                    continue
                raw_spans.append({
                    "x0": x0,
                    "y0": y0,
                    "x1": x1,
                    "text": txt,
                    "font": span["font"],
                })

    raw_spans.sort(key=lambda s: (s["y0"], s["x0"]))
    rows: list[dict[str, Any]] = []
    for sp in raw_spans:
        if rows and abs(sp["y0"] - rows[-1]["y"]) <= y_tol:
            rows[-1]["spans"].append(sp)
        else:
            rows.append({"y": sp["y0"], "spans": [sp]})

    for r in rows:
        r["spans"].sort(key=lambda s: s["x0"])
    return rows


def extract_lesson_range(filename: str) -> list[int]:
    nums = [int(n) for n in re.findall(r"\d+", os.path.basename(filename))]
    return nums


def parse_pdf(pdf_path: str) -> list[dict[str, Any]]:
    doc = pymupdf.open(pdf_path)
    lesson_nums = extract_lesson_range(pdf_path)
    lesson_label = "&".join(str(n) for n in lesson_nums)
    source_file = os.path.basename(pdf_path)

    entries: list[dict[str, Any]] = []
    current_pos: str | None = None
    current_entry: dict[str, Any] | None = None
    current_verb: dict[str, Any] | None = None

    def flush_current():
        nonlocal current_entry, current_verb
        if current_entry is not None:
            entries.append(current_entry)
            current_entry = None
        if current_verb is not None:
            entries.append(current_verb)
            current_verb = None

    for page_idx, page in enumerate(doc):
        rows = group_spans_by_row(page)
        for row in rows:
            full_text = "".join(s["text"] for s in row["spans"]).strip()
            if not full_text:
                continue
            if full_text.startswith("Important Vocabulary"):
                continue

            # Check section heading
            if full_text in SECTION_MAP:
                flush_current()
                current_pos = SECTION_MAP[full_text]
                continue

            if current_pos is None:
                continue

            # Split row spans into 3 columns depending on whether we're in Verbs or non-Verbs
            if current_pos == "verb":
                col1_max, col2_max = 145.0, 275.0
            else:
                col1_max, col2_max = 115.0, 248.0

            def join_col(spans):
                if not spans:
                    return ""
                out = [spans[0]["text"]]
                for prev, cur in zip(spans, spans[1:]):
                    gap = cur["x0"] - prev["x1"]
                    if gap > 2.0 and not out[-1].endswith(" ") and not cur["text"].startswith(" "):
                        out.append(" ")
                    out.append(cur["text"])
                return "".join(out).strip()

            col1 = join_col([s for s in row["spans"] if s["x0"] < col1_max])
            col2 = join_col([s for s in row["spans"] if col1_max <= s["x0"] < col2_max])
            col3 = join_col([s for s in row["spans"] if s["x0"] >= col2_max])

            # Clean stray Private Use Area arrows (\uf0e0 -> →)
            col3 = col3.replace("\uf0e0", "→")

            # Check for standalone note lines (like "hence: योग → yoga...")
            if full_text.lower().startswith("hence:") or (not col2 and not col3 and col1):
                target = current_verb or current_entry
                if target is not None:
                    note_txt = full_text.replace("\uf0e0", "→")
                    target["notes"] = (target["notes"] + " " + note_txt).strip()
                continue

            # Continuation line in col3 only (no col1, no col2)
            if not col1 and not col2 and col3:
                target = current_verb or current_entry
                if target is not None:
                    if target["gloss_en"] and not col3.startswith("(") and not col3.startswith("["):
                        target["gloss_en"] = (target["gloss_en"] + " " + col3).strip()
                    else:
                        target["notes"] = (target["notes"] + " " + col3).strip()
                continue

            # Parse lesson sub-badge (e.g., "1", "2", "1+2") from col2 prefix
            sub_lessons = list(lesson_nums)
            clean_col2 = col2
            m_badge = re.match(r"^(\d+(?:\+\d+)?)\s*(.*)$", clean_col2)
            if m_badge and m_badge.group(2):
                sub_lessons = [int(n) for n in re.findall(r"\d+", m_badge.group(1))]
                clean_col2 = m_badge.group(2).strip()

            is_additional = "[" in col1 and "]" in col1

            if current_pos == "verb":
                # Check if this row starts a new verbal root (col1 contains √ or roman class)
                is_root_row = ("√" in col1) or bool(re.search(r"\([IVX]+(?:/[IVX]+)*\)", col1))
                if is_root_row:
                    flush_current()
                    # Extract verb class(es) from col1 e.g. (I), (I/III), (VII)
                    class_match = re.search(r"\(([IVX/]+)\)", col1)
                    ganas = []
                    if class_match:
                        for rom in class_match.group(1).split("/"):
                            if rom in ROMAN_TO_INT:
                                ganas.append(ROMAN_TO_INT[rom])
                    root_iast = clean_col2.strip()
                    # For Devanāgarī root display, add halanta if consonant-final
                    root_dev = iast_to_devanagari(root_iast)
                    if root_iast and root_iast[-1] not in "aāiīuūṛṝḷeēoōḥṃ" and not root_dev.endswith("्"):
                        root_dev += "्"
                    current_verb = {
                        "iast": root_iast,
                        "devanagari": f"√{root_dev}" if "-" not in root_iast else root_dev.replace("-", "-√"),
                        "search_key": strip_diacritics(root_iast),
                        "pos": "verb",
                        "gender": None,
                        "verb_info": {
                            "root_iast": root_iast,
                            "gana": ganas,
                            "forms": [],
                        },
                        "gloss_en": col3,
                        "notes": "",
                        "additional": is_additional,
                        "maurer_lessons": sub_lessons,
                        "source_file": source_file,
                        "source_tag": f"Maurer L{lesson_label}",
                        "page": page_idx + 1,
                    }
                else:
                    # Derived form row under current verb (e.g. 3.P.Sg. Pres., PPP, Gerund, Inf., etc.)
                    if current_verb is not None and clean_col2:
                        form_iast = clean_col2.strip()
                        form_dev = iast_to_devanagari(form_iast)
                        current_verb["verb_info"]["forms"].append({
                            "iast": form_iast,
                            "devanagari": form_dev,
                            "label": col3,
                        })
                        # Merge sub_lessons if form appears in both lessons
                        for sl in sub_lessons:
                            if sl not in current_verb["maurer_lessons"]:
                                current_verb["maurer_lessons"].append(sl)
                        current_verb["maurer_lessons"].sort()
            else:
                # Non-verb entry (Noun, Adjective, Adverb, Pronoun, Conjunction)
                if not clean_col2 and col3:
                    # Continuation line
                    if current_entry is not None:
                        current_entry["notes"] = (current_entry["notes"] + " " + col3).strip()
                    continue

                flush_current()
                gender = None
                iast_word = clean_col2
                m_gen = re.search(r"\(\s*([mfn./,\s]+)\s*\)\s*$", iast_word)
                if m_gen:
                    gender = m_gen.group(1).replace(" ", "").rstrip(".")
                    iast_word = iast_word[:m_gen.start()].strip()

                current_entry = {
                    "iast": unicodedata.normalize("NFC", iast_word),
                    "devanagari": iast_to_devanagari(iast_word),
                    "search_key": strip_diacritics(iast_word),
                    "pos": current_pos,
                    "gender": gender,
                    "verb_info": None,
                    "gloss_en": col3,
                    "notes": "",
                    "additional": is_additional,
                    "maurer_lessons": sub_lessons,
                    "source_file": source_file,
                    "source_tag": f"Maurer L{lesson_label}",
                    "page": page_idx + 1,
                }

    flush_current()
    return entries


def main():
    pdf_files = sorted(
        glob.glob(os.path.join(INPUT_DIR, "*.pdf")),
        key=lambda p: extract_lesson_range(p)[0],
    )
    all_entries: list[dict[str, Any]] = []
    per_file_stats = []

    for idx, pdf_path in enumerate(pdf_files):
        parsed = parse_pdf(pdf_path)
        for j, item in enumerate(parsed):
            item["id"] = f"maurer-{extract_lesson_range(pdf_path)[0]:02d}-{j+1:03d}"
        all_entries.extend(parsed)
        per_file_stats.append({
            "file": os.path.basename(pdf_path),
            "lessons": extract_lesson_range(pdf_path),
            "count": len(parsed),
            "verbs": sum(1 for x in parsed if x["pos"] == "verb"),
            "nouns": sum(1 for x in parsed if x["pos"] == "noun"),
        })

    os.makedirs(os.path.dirname(OUTPUT_FILE), exist_ok=True)
    payload = {
        "source": "Maurer — The Sanskrit Language (Important Vocabulary Sheets, Lessons 1-14)",
        "total_entries": len(all_entries),
        "stats_by_file": per_file_stats,
        "entries": all_entries,
    }
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Total extracted entries: {len(all_entries)}")
    for st in per_file_stats:
        print(f"  {st['file']:22s} | total={st['count']:3d} | nouns={st['nouns']:2d} | verbs={st['verbs']:2d}")
    print("\nSample entries:")
    for sample in all_entries[:5] + [e for e in all_entries if e["pos"] == "verb"][:3]:
        print(" ", json.dumps(sample, ensure_ascii=False))


if __name__ == "__main__":
    main()
