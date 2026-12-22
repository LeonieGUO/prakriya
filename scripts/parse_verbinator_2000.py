#!/usr/bin/env python3
"""
Parse Nathan Hill's 'A Lexicon of Tibetan Verb Stems as Reported by the Grammatical Tradition'
(Verbinator 2000, 289 pages) into a clean, searchable JSON dataset for Prakriyā.
"""

import json
import os
import re
import unicodedata

import pyewts
import pymupdf

PDF_PATH = "/home/antigravity/prakriya/raw_materials/tib_2026/Hill 2000_Tibetan Verb Dictionary (Verbinator 2000) by Hill Nathan.pdf"
OUT_PATH = "/home/antigravity/prakriya/client/src/data/tibetan_verbinator.json"

CONV = pyewts.pyewts()

# Dictionary citation sigla in Hill (2000) to strip when extracting clean primary stem
SIGLA_RE = re.compile(
    r"\b(LZ|CD|ND|DK|DS|TC|NWH|BT|GY|Ja|Sch|Hoshi\s*\d+|Hackett\s*\d+|Denwood\s*\d+[^.)]*)\b"
)


def wylie_to_tib(w: str) -> str:
    w = w.strip()
    if not w or w == "-":
        return ""
    # Clean trailing punctuation
    clean = re.sub(r"[^a-zA-Z'ʼ\-\s]", "", w).replace("ʼ", "'").strip()
    if not clean:
        return ""
    try:
        tib = CONV.toUnicode(clean)
        return unicodedata.normalize("NFC", tib)
    except Exception:
        return ""


def extract_primary_stem(raw_field: str) -> str:
    if not raw_field:
        return ""
    txt = raw_field.strip()
    if txt.startswith("-"):
        return "—"
    # First Tibetan Wylie token before citation sigla (LZ, CD, ND, DK, DS, TC) or punctuation
    m = re.match(r"^([a-z'ʼ]+(?:\s+[a-z'ʼ]+)?)", txt)
    if not m:
        return ""
    cand = m.group(1).strip()
    # Strip accidental trailing uppercase sigla glued onto stem (e.g. "skyadDK" -> "skyad")
    return cand


def clean_meaning(raw: str) -> str:
    if not raw:
        return ""
    # Remove trailing "Note:..." if long
    txt = re.split(r"\bNote:", raw)[0]
    # Clean glued dictionary abbreviations
    txt = re.sub(r"\s*(LZ|CD|ND|DK|DS|TC|NWH)\b\.?", ";", txt)
    txt = re.sub(r"\s*;\s*;+", ";", txt)
    txt = re.sub(r"\s+", " ", txt).strip(" ;.")
    if len(txt) > 220:
        txt = txt[:217].rsplit(" ", 1)[0] + "…"
    return txt


def main():
    doc = pymupdf.open(PDF_PATH)
    # Concatenate text from page 10 onward (lexicon body starts around p.10)
    lines = []
    for pno in range(9, len(doc)):
        text = doc[pno].get_text()
        for ln in text.splitlines():
            s = ln.strip()
            # Skip standalone page numbers
            if re.fullmatch(r"\d+", s):
                continue
            lines.append(s)

    # Identify headword boundaries: a short lowercase Wylie line followed within 1-2 lines by "Present:"
    entries_raw = []
    cur_head = None
    cur_buf: list[str] = []

    head_re = re.compile(r"^[a-z'ʼ]{1,12}(?:\s+[a-z'ʼ]{1,10})?$")

    for i, ln in enumerate(lines):
        next_ln = lines[i + 1] if i + 1 < len(lines) else ""
        if head_re.match(ln) and (next_ln.startswith("Present:") or next_ln.startswith("Past:")):
            if cur_head is not None:
                entries_raw.append((cur_head, " ".join(cur_buf)))
            cur_head = ln.strip()
            cur_buf = []
        else:
            if cur_head is not None:
                cur_buf.append(ln)

    if cur_head is not None:
        entries_raw.append((cur_head, " ".join(cur_buf)))

    # Parse structured fields from each raw entry
    parsed = []
    seen = set()

    field_re = re.compile(
        r"(Present:|Past:|Future:|Imperative:|Voluntary:|Involuntary:|Transitive:|Intransitive:|Syntax:|Meaning:|Characteristic Example:|Causative of:|Resultative of:|Note:)"
    )

    for idx, (head, body) in enumerate(entries_raw):
        parts = field_re.split(body)
        fields: dict[str, str] = {}
        for j in range(1, len(parts) - 1, 2):
            k = parts[j].rstrip(":")
            v = parts[j + 1].strip()
            if k not in fields:
                fields[k] = v

        pres_w = extract_primary_stem(fields.get("Present", "")) or head
        past_w = extract_primary_stem(fields.get("Past", ""))
        fut_w = extract_primary_stem(fields.get("Future", ""))
        imp_w = extract_primary_stem(fields.get("Imperative", ""))

        # Volitionality
        vol = "unspecified"
        if "Voluntary" in fields and "Involuntary" in fields:
            vol = "mixed"
        elif "Voluntary" in fields:
            vol = "voluntary"
        elif "Involuntary" in fields:
            vol = "involuntary"

        # Transitivity
        trans = "unspecified"
        if "Transitive" in fields and "Intransitive" in fields:
            trans = "both"
        elif "Transitive" in fields:
            trans = "transitive"
        elif "Intransitive" in fields:
            trans = "intransitive"

        # Syntax bracket e.g. [Erg. Abs.]
        syn_raw = fields.get("Syntax", "")
        syn_m = re.search(r"(\[[^\]]+\])", syn_raw)
        syntax = syn_m.group(1) if syn_m else ""

        meaning = clean_meaning(fields.get("Meaning", ""))
        if not meaning:
            continue

        dedup_key = f"{head}|{pres_w}|{past_w}|{meaning[:30]}"
        if dedup_key in seen:
            continue
        seen.add(dedup_key)

        parsed.append({
            "id": f"hill-{len(parsed)+1:04d}",
            "headWylie": head,
            "headTib": wylie_to_tib(head),
            "presentWylie": pres_w,
            "presentTib": wylie_to_tib(pres_w),
            "pastWylie": past_w,
            "pastTib": wylie_to_tib(past_w),
            "futureWylie": fut_w,
            "futureTib": wylie_to_tib(fut_w),
            "impWylie": imp_w,
            "impTib": wylie_to_tib(imp_w),
            "volitionality": vol,
            "transitivity": trans,
            "syntax": syntax,
            "meaning": meaning,
        })

    os.makedirs(os.path.dirname(OUT_PATH), exist_ok=True)
    payload = {
        "source": "Nathan W. Hill — A Lexicon of Tibetan Verb Stems (Verbinator 2000)",
        "total": len(parsed),
        "verbs": parsed,
    }
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"Extracted {len(parsed)} Classical Tibetan verbs from Hill Verbinator 2000 -> {OUT_PATH}")
    for sample in parsed[:5]:
        print(" ", json.dumps(sample, ensure_ascii=False))
    # Verify common famous verbs are present
    for target in ["byed", "'gro", "sgrub", "mthong", "smra", "shes", "thos", "gtong"]:
        hits = [v for v in parsed if v["headWylie"] == target or v["presentWylie"] == target]
        print(f"  Check '{target}': {len(hits)} hit(s)", hits[0]["pastWylie"] if hits else "-")


if __name__ == "__main__":
    main()
