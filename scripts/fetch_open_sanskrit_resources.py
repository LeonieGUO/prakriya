#!/usr/bin/env python3
"""
Fetch and build offline Prakriyā datasets from four open-source Sanskrit philology repositories:
1. hrishikeshrt/chanda -> client/src/data/chanda_meters.json (200+ Samavṛtta / Ardhasamavṛtta / Mātrāvṛtta meters)
2. UniversalDependencies/UD_Sanskrit-UFAL (Pañcatantra),
   UniversalDependencies/UD_Sanskrit-Vedic (Vedic prose & verse), and
   OliverHellwig/sanskrit (DCS: Abhidharmakośa, Aṣṭasāhasrikā, Avadānaśataka)
   -> client/src/data/sanskrit_corpus_treebank.json
"""

from __future__ import annotations

import csv
import io
import json
import subprocess
import urllib.parse
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = PROJECT_ROOT / "client" / "src" / "data"


def fetch_text(url: str) -> str:
    return subprocess.check_output(
        ["curl", "-4", "-fsSL", "--max-time", "25", "-A", "Mozilla/5.0", url],
        text=True,
    )


def dev_lg_to_ascii(s: str) -> str:
    out = []
    for ch in s.strip():
        if ch == "ग":
            out.append("G")
        elif ch == "ल":
            out.append("L")
        elif ch in ("L", "G"):
            out.append(ch)
    return "".join(out)


def build_chanda_meters() -> dict:
    base = "https://raw.githubusercontent.com/hrishikeshrt/chanda/master/chanda/data"
    meters = []
    seen = set()

    # 1. Samavṛtta (all 4 pādas share the same L/G pattern)
    sama_csv = fetch_text(f"{base}/chanda_sama.csv")
    reader = csv.reader(io.StringIO(sama_csv))
    header = next(reader, None)
    for row in reader:
        if len(row) < 6:
            continue
        name_dev = row[0].strip()
        gana_dev = row[2].strip()
        lg_raw = row[3].strip()
        pattern = dev_lg_to_ascii(lg_raw)
        if not name_dev or not pattern:
            continue
        syllables = int(row[4]) if row[4].strip().isdigit() else len(pattern)
        matras = int(row[5]) if row[5].strip().isdigit() else (pattern.count("L") + 2 * pattern.count("G"))
        yati = row[6].strip() if len(row) > 6 else ""
        key = ("sama", name_dev, pattern)
        if key in seen:
            continue
        seen.add(key)
        meters.append(
            {
                "nameDev": name_dev,
                "class": "sama",
                "ganaDev": gana_dev,
                "pattern": pattern,
                "syllables": syllables,
                "matras": matras,
                "yati": yati,
            }
        )

    # 2. Ardhasamavṛtta (odd pādas patternA, even pādas patternB)
    ardha_csv = fetch_text(f"{base}/chanda_ardhasama.csv")
    reader = csv.reader(io.StringIO(ardha_csv))
    next(reader, None)
    for row in reader:
        if len(row) < 5:
            continue
        name_dev = row[0].strip()
        # Format varies slightly; look for columns containing ग/ल patterns
        lg_cols = [dev_lg_to_ascii(c) for c in row[2:] if dev_lg_to_ascii(c) and len(dev_lg_to_ascii(c)) >= 4]
        if not name_dev or len(lg_cols) < 2:
            continue
        p_odd, p_even = lg_cols[0], lg_cols[1]
        key = ("ardhasama", name_dev, p_odd, p_even)
        if key in seen:
            continue
        seen.add(key)
        meters.append(
            {
                "nameDev": name_dev,
                "class": "ardhasama",
                "ganaDev": row[2].strip(),
                "pattern": p_odd,
                "patternEven": p_even,
                "syllables": len(p_odd),
                "matras": p_odd.count("L") + 2 * p_odd.count("G"),
                "yati": "",
            }
        )

    return {
        "source": "hrishikeshrt/chanda (Chandojñānam)",
        "sourceUrl": "https://github.com/hrishikeshrt/chanda",
        "license": "GPL-3.0 / Open Academic Dataset",
        "total": len(meters),
        "meters": meters,
    }


def parse_conllu_blocks(raw: str, max_blocks: int = 80) -> list[dict]:
    blocks = []
    for chunk in raw.strip().split("\n\n"):
        if len(blocks) >= max_blocks:
            break
        lines = [l for l in chunk.splitlines() if l.strip()]
        meta: dict[str, str] = {}
        tokens = []
        for line in lines:
            if line.startswith("#"):
                body = line.lstrip("#").strip()
                if "=" in body:
                    k, v = body.split("=", 1)
                    meta[k.strip()] = v.strip()
                elif ":" in body:
                    k, v = body.split(":", 1)
                    meta[k.strip()] = v.strip()
                continue
            cols = line.split("\t")
            if len(cols) < 10:
                continue
            tid = cols[0].strip()
            if "-" in tid or "." in tid:
                continue
            misc_map: dict[str, str] = {}
            if cols[9] != "_":
                for kv in cols[9].split("|"):
                    if "=" in kv:
                        mk, mv = kv.split("=", 1)
                        misc_map[mk] = mv
            tokens.append(
                {
                    "id": int(tid),
                    "form": cols[1],
                    "lemma": cols[2],
                    "upos": cols[3],
                    "feats": "" if cols[5] == "_" else cols[5],
                    "head": int(cols[6]) if cols[6].isdigit() else 0,
                    "deprel": "" if cols[7] == "_" else cols[7],
                    "translit": misc_map.get("Translit", ""),
                    "ltranslit": misc_map.get("LTranslit", ""),
                    "gloss": misc_map.get("Gloss", ""),
                    "unsandhied": misc_map.get("Unsandhied", ""),
                    "lemmaId": misc_map.get("LemmaId", ""),
                }
            )
        if tokens:
            blocks.append({"meta": meta, "tokens": tokens})
    return blocks


def select_curated_corpus() -> dict:
    entries = []

    # --- A. UD_Sanskrit-UFAL (Pañcatantra, Classical Sanskrit) ---
    ufal_raw = fetch_text(
        "https://raw.githubusercontent.com/UniversalDependencies/UD_Sanskrit-UFAL/master/sa_ufal-ud-test.conllu"
    )
    ufal_blocks = parse_conllu_blocks(ufal_raw, max_blocks=120)
    # Pick pedagogically clean sentences (4 to 14 tokens, with root & glosses)
    ufal_candidates = [
        b
        for b in ufal_blocks
        if 3 <= len([t for t in b["tokens"] if t["upos"] != "PUNCT"]) <= 14
        and any(t["deprel"] == "root" for t in b["tokens"])
        and any(t["gloss"] for t in b["tokens"])
    ]
    ufal_unit_assign = ["sa-u03", "sa-u04", "sa-u05", "sa-u06", "sa-u07", "sa-u08", "sa-u09", "sa-u10", "sa-u12", "sa-u16"]
    for idx, blk in enumerate(ufal_candidates[:10]):
        m = blk["meta"]
        entries.append(
            {
                "id": f"ud-ufal-{m.get('sent_id', idx)}",
                "corpus": "UD_Sanskrit-UFAL",
                "repo": "UniversalDependencies/UD_Sanskrit-UFAL",
                "repoUrl": "https://github.com/UniversalDependencies/UD_Sanskrit-UFAL",
                "sourceWork": "Pañcatantra《五卷書》",
                "sentId": m.get("sent_id", f"ufal-{idx+1}"),
                "unitId": ufal_unit_assign[idx % len(ufal_unit_assign)],
                "text": m.get("text", ""),
                "translit": m.get("translit", ""),
                "translation": m.get("text_en", "") or m.get("text_fr", ""),
                "hasDependencies": True,
                "tokens": blk["tokens"],
            }
        )

    # --- B. UD_Sanskrit-Vedic (Vedic Prose & Verse) ---
    vedic_raw = fetch_text(
        "https://raw.githubusercontent.com/UniversalDependencies/UD_Sanskrit-Vedic/master/sa_vedic-ud-dev.conllu"
    )
    vedic_blocks = parse_conllu_blocks(vedic_raw, max_blocks=120)
    vedic_candidates = [
        b
        for b in vedic_blocks
        if 4 <= len(b["tokens"]) <= 12
        and any(t["deprel"] == "root" for t in b["tokens"])
        and any(t["upos"] == "VERB" for t in b["tokens"])
    ]
    vedic_units = ["sa-u11", "sa-u13", "sa-u14", "sa-u15", "sa-u16", "sa-u16"]
    for idx, blk in enumerate(vedic_candidates[:6]):
        m = blk["meta"]
        cite = f"{m.get('citation_text', 'Vedic')} {m.get('citation_chapter', '')}".strip()
        entries.append(
            {
                "id": f"ud-vedic-{m.get('sent_id', idx)}",
                "corpus": "UD_Sanskrit-Vedic",
                "repo": "UniversalDependencies/UD_Sanskrit-Vedic",
                "repoUrl": "https://github.com/UniversalDependencies/UD_Sanskrit-Vedic",
                "sourceWork": f"吠陀語料 · {cite}",
                "sentId": m.get("sent_id", f"vedic-{idx+1}"),
                "unitId": vedic_units[idx % len(vedic_units)],
                "text": m.get("text", ""),
                "translit": m.get("text", ""),
                "translation": "",
                "hasDependencies": True,
                "tokens": blk["tokens"],
            }
        )

    # --- C. OliverHellwig/sanskrit (DCS: Buddhist & Classical Gold Sandhi-Split Corpus) ---
    dcs_files = [
        (
            "Abhidharmakośa《阿毘達磨俱舍論》Ch. 1",
            "https://raw.githubusercontent.com/OliverHellwig/sanskrit/master/dcs/data/conllu/files/"
            + urllib.parse.quote("Abhidharmakośa/Abhidharmakośa-0000-AbhidhKo, 1-7024.conllu"),
            ["sa-u04", "sa-u12", "sa-u16"],
            3,
        ),
        (
            "Aṣṭasāhasrikā《八千頌般若經》Ch. 1",
            "https://raw.githubusercontent.com/OliverHellwig/sanskrit/master/dcs/data/conllu/files/"
            + urllib.parse.quote("Aṣṭasāhasrikā/Aṣṭasāhasrikā-0000-ASāh, 1-10745.conllu"),
            ["sa-u07", "sa-u09", "sa-u10"],
            3,
        ),
        (
            "Avadānaśataka《百業經／譬喻百事》Ch. 1",
            "https://raw.githubusercontent.com/OliverHellwig/sanskrit/master/dcs/data/conllu/files/"
            + urllib.parse.quote("Avadānaśataka/Avadānaśataka-0000-AvŚat, 1-10654.conllu"),
            ["sa-u06", "sa-u08"],
            2,
        ),
    ]
    for work_title, url, units_for_work, limit in dcs_files:
        raw = fetch_text(url)
        blks = parse_conllu_blocks(raw, max_blocks=40)
        picked = [
            b
            for b in blks
            if 3 <= len(b["tokens"]) <= 18 and any(t["lemma"] != "_" for t in b["tokens"])
        ][:limit]
        for idx, blk in enumerate(picked):
            m = blk["meta"]
            has_deps = any(t["deprel"] for t in blk["tokens"])
            entries.append(
                {
                    "id": f"dcs-{m.get('sent_id', f'{len(entries)}')}",
                    "corpus": "DCS",
                    "repo": "OliverHellwig/sanskrit",
                    "repoUrl": "https://github.com/OliverHellwig/sanskrit",
                    "sourceWork": f"DCS · {work_title}",
                    "sentId": m.get("sent_id", f"dcs-{len(entries)+1}"),
                    "unitId": units_for_work[idx % len(units_for_work)],
                    "text": m.get("text", ""),
                    "translit": m.get("text", ""),
                    "translation": "",
                    "hasDependencies": has_deps,
                    "tokens": blk["tokens"],
                }
            )

    return {
        "sources": [
            {
                "name": "Digital Corpus of Sanskrit (DCS)",
                "repo": "OliverHellwig/sanskrit",
                "url": "https://github.com/OliverHellwig/sanskrit",
            },
            {
                "name": "UD Sanskrit-UFAL (Pañcatantra)",
                "repo": "UniversalDependencies/UD_Sanskrit-UFAL",
                "url": "https://github.com/UniversalDependencies/UD_Sanskrit-UFAL",
            },
            {
                "name": "UD Sanskrit-Vedic",
                "repo": "UniversalDependencies/UD_Sanskrit-Vedic",
                "url": "https://github.com/UniversalDependencies/UD_Sanskrit-Vedic",
            },
        ],
        "total": len(entries),
        "entries": entries,
    }


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    chanda = build_chanda_meters()
    (OUT_DIR / "chanda_meters.json").write_text(
        json.dumps(chanda, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote chanda_meters.json: {chanda['total']} meters from hrishikeshrt/chanda")

    corpus = select_curated_corpus()
    (OUT_DIR / "sanskrit_corpus_treebank.json").write_text(
        json.dumps(corpus, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    print(f"Wrote sanskrit_corpus_treebank.json: {corpus['total']} authentic CoNLL-U sentences")


if __name__ == "__main__":
    main()
