#!/usr/bin/env python3
"""
Expand Prakriyā's unified Sanskrit Master Lexicon by extracting the complete
32-page alphabetical glossary from 03/SKT 2025.pdf (pages 292-323) and merging
cleanly with existing Maurer L1-14 + Bandeng L1-24 MP3 entries.
- Regenerates pure NFC Devanāgarī via indic_transliteration.sanscript
- Preserves all 722 Bandeng MP3 audio links and Maurer English glosses
- Extracts embedded Classical Tibetan equivalents (e.g. (ལྷག་པར།)) into tibetanBridge!
- Assigns unitIds across sa-u03..sa-u16 using lesson tags in the glossary.
"""

import json
import os
import re
import unicodedata

import pymupdf
from indic_transliteration import sanscript
from indic_transliteration.sanscript import transliterate

SKT_PDF = "/home/antigravity/prakriya/raw_materials/sanskrit_2026/03/SKT 2025.pdf"
LEXICON_PATH = "/home/antigravity/prakriya/client/src/data/sanskrit_lexicon.json"

POS_MAP = {
    "阳": "noun", "阴": "noun", "中": "noun",
    "动": "verb", "形": "adjective", "副": "adverb",
    "代": "pronoun", "叹": "particle", "连": "conjunction",
    "介": "indeclinable", "前缀": "preverb", "数": "numeral",
    "不变": "indeclinable", "助": "particle",
}

TIB_RE = re.compile(r"([\u0F00-\u0FFF]+(?:\s*[\u0F00-\u0FFF]+)*)")


def strip_diacritics(s: str) -> str:
    nfd = unicodedata.normalize("NFD", s.lower())
    return "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn")


def iast_to_dev(iast: str, is_verb: bool = False) -> str:
    clean = unicodedata.normalize("NFC", iast).strip()
    if not clean:
        return ""
    clean_core = clean.lstrip("√").rstrip("-")
    try:
        dev = unicodedata.normalize("NFC", transliterate(clean_core, sanscript.IAST, sanscript.DEVANAGARI))
        if is_verb:
            if clean_core and clean_core[-1] not in "aāiīuūṛṝḷeēoōḥṃ" and not dev.endswith("्"):
                dev += "्"
            return f"√{dev}"
        if clean.endswith("-"):
            return f"{dev}-"
        return dev
    except Exception:
        return clean


def map_skt_lesson_to_unit(lesson_num: int | None) -> str:
    if not lesson_num:
        return "sa-u11"
    if lesson_num <= 2: return "sa-u03"
    if lesson_num == 3: return "sa-u04"
    if lesson_num <= 5: return "sa-u05"
    if lesson_num <= 10: return "sa-u06"
    if lesson_num <= 12: return "sa-u07"
    if lesson_num <= 16: return "sa-u08"
    if lesson_num <= 21: return "sa-u09"
    if lesson_num <= 26: return "sa-u10"
    if lesson_num <= 32: return "sa-u11"
    if lesson_num <= 35: return "sa-u12"
    if lesson_num <= 41: return "sa-u13"
    if lesson_num <= 45: return "sa-u14"
    return "sa-u15"


def parse_skt_glossary() -> list[dict]:
    doc = pymupdf.open(SKT_PDF)
    raw_lines: list[str] = []
    # Glossary is pages 292..323 (0-indexed 291..322)
    for pno in range(291, len(doc)):
        page = doc[pno]
        # Two-column layout! Sort blocks by column (x < 290 vs x >= 290), then y
        blocks = page.get_text("blocks")
        left_col = sorted([b for b in blocks if b[0] < 270 and b[1] > 55 and b[1] < 765], key=lambda b: b[1])
        right_col = sorted([b for b in blocks if b[0] >= 270 and b[1] > 55 and b[1] < 765], key=lambda b: b[1])
        for col in (left_col, right_col):
            for b in col:
                for ln in b[4].splitlines():
                    s = ln.strip()
                    if not s or re.fullmatch(r"[aāiīuūṛeokgcjṭḍtdnpbmyrlvśṣsh]", s):
                        continue
                    if s.startswith(("总词汇表", "圆括号中", "动词词根后", "带前缀的")):
                        continue
                    raw_lines.append(s)

    # Merge wrapped lines: a new entry begins with IAST letters (or √) followed by [pos] or (num) or verb class digit
    entry_start_re = re.compile(r"^((?:√)?[a-zA-Zāīūṛṝḷēōṃḥṅñṭḍṇśṣ\-]{2,32})\s*(?:\([^)]+\)\s*)?(\[[^\]]+\]|\d+(?:[,，]\d+)*\s*[\[\(]|\[)")
    merged_lines: list[str] = []
    for ln in raw_lines:
        if entry_start_re.match(ln):
            merged_lines.append(ln)
        elif merged_lines:
            # Avoid appending standalone sub-entries with prefix unless clearly continuation
            if re.match(r"^[a-zA-Zāīūṛṝḷṃḥṅñṭḍṇśṣ\-]+\s+\[", ln):
                merged_lines.append(ln)
            else:
                merged_lines[-1] = merged_lines[-1] + " " + ln

    parsed = []
    for idx, line in enumerate(merged_lines):
        # Extract headword
        m = re.match(r"^((?:√)?[a-zA-Zāīūṛṝḷēōṃḥṅñṭḍṇśṣ\-]+)\s*(.*)$", line)
        if not m:
            continue
        head_raw, rest = m.group(1).strip(), m.group(2).strip()
        if len(head_raw) < 2 or not re.search(r"[\u4e00-\u9fff]", rest):
            continue

        # Check optional lesson ref like (26)
        lesson_num = None
        m_les = re.match(r"^\((\d+)\)\s*(.*)$", rest)
        if m_les:
            lesson_num = int(m_les.group(1))
            rest = m_les.group(2).strip()

        # Check verb class numbers before gloss (e.g. "√gam 1 去")
        is_verb = head_raw.startswith("√")
        ganas: list[int] = []
        if is_verb:
            m_g = re.match(r"^((?:[1-9]|10)(?:[,，/\s]+(?:[1-9]|10))*)\s+(.*)$", rest)
            if m_g:
                ganas = [int(n) for n in re.findall(r"\d+", m_g.group(1)) if 1 <= int(n) <= 10]
                rest = m_g.group(2).strip()

        # Extract [POS/Gender]
        pos = "verb" if is_verb else "noun"
        genders: list[str] = []
        m_pos = re.search(r"\[([^\]]+)\]", rest)
        if m_pos:
            tag = m_pos.group(1)
            if "阳" in tag: genders.append("m")
            if "阴" in tag: genders.append("f")
            if "中" in tag: genders.append("n")
            if not is_verb:
                for k, v in POS_MAP.items():
                    if k in tag:
                        pos = v
                        break
            gloss = rest.replace(m_pos.group(0), "").strip(" ；;，,")
        else:
            gloss = rest.strip()

        if not gloss or len(gloss) < 1:
            continue
        if len(gloss) > 140:
            gloss = gloss[:137] + "…"

        # Check if Tibetan equivalent appears in gloss!
        tib_bridge = None
        m_tib = TIB_RE.search(gloss)
        if m_tib:
            tib_str = m_tib.group(1).strip("། ")
            if len(tib_str) >= 2:
                tib_bridge = {"tibetan": tib_str, "wylie": "", "note": "教材總詞表對譯"}

        head_iast = head_raw.lstrip("√")
        parsed.append({
            "head_iast": head_iast,
            "is_verb": is_verb,
            "devanagari": iast_to_dev(head_raw, is_verb=is_verb),
            "pos": pos,
            "genders": genders,
            "ganas": ganas,
            "gloss_zh": gloss,
            "unit_id": map_skt_lesson_to_unit(lesson_num),
            "lesson_num": lesson_num,
            "tibetanBridge": tib_bridge,
        })

    return parsed


def main():
    existing = json.load(open(LEXICON_PATH, encoding="utf-8"))
    entries = existing["entries"]

    # Index existing entries by (pos, headIast.lower())
    by_key: dict[str, dict] = {}
    for e in entries:
        k = f"{e['pos']}:{e['headIast'].lower().lstrip('√')}"
        if k not in by_key:
            by_key[k] = e

    glossary_items = parse_skt_glossary()
    enriched = 0
    added = 0

    for idx, g in enumerate(glossary_items):
        k = f"{g['pos']}:{g['head_iast'].lower()}"
        if k in by_key:
            ex = by_key[k]
            if not ex.get("glossZh"):
                ex["glossZh"] = g["gloss_zh"]
                ex["searchKey"] = strip_diacritics(f"{ex['iast']} {ex['glossZh']} {ex.get('glossEn', '')}")
                enriched += 1
            if g["unit_id"] not in ex["unitIds"] and g["lesson_num"]:
                ex["unitIds"] = sorted(set(ex["unitIds"]) | {g["unit_id"]})
            if g["tibetanBridge"] and not ex.get("tibetanBridge"):
                ex["tibetanBridge"] = g["tibetanBridge"]
        else:
            new_entry = {
                "id": f"skt-gl-{idx+1:04d}",
                "language": "sa",
                "devanagari": g["devanagari"],
                "iast": g["head_iast"],
                "headIast": g["head_iast"],
                "searchKey": strip_diacritics(f"{g['head_iast']} {g['gloss_zh']}"),
                "pos": g["pos"],
                "posZh": "",
                "genders": g["genders"],
                "glossZh": g["gloss_zh"],
                "glossEn": "",
                "notes": "",
                "ganas": g["ganas"],
                "verbForms": [],
                "unitIds": [g["unit_id"]],
                "sourceTags": [{"book": "核心總詞表", "location": f"L{g['lesson_num']}" if g["lesson_num"] else "進階"}],
                "audio": [],
                "isAdditional": False,
            }
            if g["tibetanBridge"]:
                new_entry["tibetanBridge"] = g["tibetanBridge"]
            entries.append(new_entry)
            by_key[k] = new_entry
            added += 1

    existing["total"] = len(entries)
    existing["withAudioCount"] = sum(1 for e in entries if e.get("audio"))
    existing["withTibetanBridgeCount"] = sum(1 for e in entries if e.get("tibetanBridge"))
    existing["entries"] = entries

    with open(LEXICON_PATH, "w", encoding="utf-8") as f:
        json.dump(existing, f, ensure_ascii=False, indent=2)

    print(f"Parsed {len(glossary_items)} glossary items -> enriched {enriched} existing, added {added} new!")
    print(f"New Sanskrit Master Lexicon total: {existing['total']} entries | audio={existing['withAudioCount']} | tibetanBridge={existing['withTibetanBridgeCount']}")
    # Print unit distribution
    from collections import Counter
    uc = Counter(u for e in entries for u in e["unitIds"])
    print("Entries by unit:", sorted(uc.items()))


if __name__ == "__main__":
    main()
