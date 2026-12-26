#!/usr/bin/env python3
"""Build offline Indo-European Comparative Linguistics dataset for Prakriyā
from the open-source IE-CoR (Indo-European Cognate Relationships) CLDF database.

Source:
  Heggarty, Paul, Cormac Anderson & Matthew Scarborough (2024).
  Indo-European Cognate Relationships database (IE-CoR v1.1).
  Max Planck Institute for Evolutionary Anthropology, Leipzig.
  Repository: https://github.com/lexibank/iecor
  Web: https://iecor.clld.org
  License: CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/)
"""

from __future__ import annotations

import csv
import io
import json
import re
import unicodedata
import urllib.request
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = PROJECT_ROOT / "client" / "src" / "data" / "ie_comparative.json"
LEXICON_PATH = PROJECT_ROOT / "client" / "src" / "data" / "sanskrit_lexicon.json"

IECOR_RAW_BASE = "https://raw.githubusercontent.com/lexibank/iecor/master/cldf"

# Traditional Chinese glosses for the 170 IE-CoR core concepts (Jena 170)
CONCEPT_ZH: dict[str, str] = {
    "ash": "灰燼",
    "back": "背部",
    "bad": "壞、惡",
    "bark": "樹皮",
    "belly": "腹部",
    "big": "大",
    "bird": "鳥",
    "bite": "咬",
    "black": "黑",
    "blood": "血",
    "bone": "骨",
    "chest": "胸膛",
    "breathe": "呼吸",
    "burn": "燃燒",
    "cloud": "雲",
    "cold": "寒冷",
    "come": "來",
    "count": "數、計算",
    "day": "白晝、日",
    "die": "死",
    "dig": "挖掘",
    "dirty": "髒污",
    "dog": "犬、狗",
    "drink": "飲、喝",
    "dry": "乾燥",
    "dust": "塵土",
    "ear": "耳",
    "earth": "大地、土壤",
    "eat": "食、吃",
    "egg": "卵、蛋",
    "eye": "眼",
    "fall": "墜落",
    "far": "遙遠",
    "fear": "畏懼",
    "feather": "羽毛",
    "fight": "戰鬥",
    "nail": "指甲、爪",
    "fire": "火",
    "fish": "魚",
    "five": "五",
    "flower": "花",
    "fly_V": "飛翔",
    "fog": "霧",
    "foot": "足、腳",
    "four": "四",
    "freeze": "結冰、凝固",
    "fruit": "果實",
    "full": "滿、盈",
    "give": "給予",
    "good": "善、好",
    "grass": "草",
    "green": "綠、青",
    "hair": "毛髮",
    "hand": "手",
    "head": "頭、首",
    "hear": "聽聞",
    "heart": "心臟",
    "heavy": "重",
    "hit": "擊打",
    "horn": "角（獸角）",
    "hunt": "狩獵",
    "ice": "冰",
    "kill": "殺害",
    "knee": "膝",
    "know": "知曉",
    "lake": "湖泊",
    "laugh": "笑",
    "leaf": "葉",
    "left": "左",
    "leg": "腿、脛",
    "live": "活、生存",
    "liver": "肝臟",
    "long": "長",
    "louse": "蝨",
    "man": "男子、人",
    "meat": "肉",
    "moon": "月",
    "mountain": "山",
    "mouth": "口",
    "name": "名、名稱",
    "narrow": "狹窄",
    "near": "近",
    "neck": "頸",
    "new": "新",
    "night": "夜",
    "nose": "鼻",
    "old": "老、舊",
    "one": "一",
    "play": "遊戲、玩耍",
    "pull": "拉、牽引",
    "push": "推",
    "rain": "雨",
    "red": "紅、赤",
    "right": "右",
    "river": "河流",
    "root": "根",
    "rotten": "腐爛",
    "round": "圓",
    "salt": "鹽",
    "sand": "沙",
    "say": "說、言",
    "sea": "海",
    "see": "見、看",
    "seed": "種子",
    "sew": "縫紉",
    "sharp": "銳利",
    "short": "短",
    "sing": "歌唱",
    "sit": "坐",
    "skin": "皮膚",
    "sky": "天空",
    "sleep": "睡眠",
    "small": "小",
    "smell": "嗅、聞",
    "smoke": "煙",
    "smooth": "光滑",
    "snake": "蛇",
    "snow": "雪",
    "stand": "站立",
    "star": "星",
    "stick": "木杖、枝條",
    "stone": "石",
    "straight": "直",
    "sun": "日、太陽",
    "swell": "膨脹、腫",
    "swim": "游泳",
    "tail": "尾",
    "thick": "厚、粗",
    "think": "思考、思維",
    "three": "三",
    "throw": "投擲",
    "tie": "繫、綁",
    "tongue": "舌",
    "tooth": "齒、牙",
    "tree": "樹",
    "turn": "轉動",
    "two": "二",
    "vomit": "嘔吐",
    "hot": "熱",
    "wash": "洗滌",
    "water": "水",
    "wet": "濕潤",
    "white": "白",
    "wide": "寬廣",
    "wind": "風",
    "wing": "翼、翅",
    "woman": "女子、婦人",
    "forest": "森林",
    "worm": "蟲、蠕蟲",
    "year": "年、歲",
    "yellow": "黃",
    "ant": "蟻",
    "thigh": "大腿、股",
    "navel": "臍",
    "fly_N": "蠅",
    "yesterday": "昨日",
    "shadow": "陰影",
    "house": "房屋、舍",
    "bitter": "苦",
    "hard": "堅硬",
    "sweet": "甘甜",
    "go": "行、去",
    "run": "奔跑",
    "carry": "攜帶、運載",
    "take": "取、拿",
    "hide": "隱藏",
    "cry": "哭泣",
    "do": "作、為",
    "grind": "研磨",
    "claw": "爪",
}

# Representative anchor languages ordered by comparative philological priority
# Tuple: (language_name_in_iecor, branch_key, branch_label_zh, short_label, is_historical)
ANCHOR_LANGUAGES: list[tuple[str, str, str, str, bool]] = [
    # Indo-Iranic (excluding Vedic which is the headword)
    ("Pali", "Indo-Iranic", "印度-伊朗語族", "Pāli", True),
    ("Avestan: Younger", "Indo-Iranic", "印度-伊朗語族", "Avestan", True),
    ("Old Persian", "Indo-Iranic", "印度-伊朗語族", "Old Persian", True),
    ("Khotanese", "Indo-Iranic", "印度-伊朗語族", "Khotanese", True),
    ("Sogdian", "Indo-Iranic", "印度-伊朗語族", "Sogdian", True),
    ("Hindi", "Indo-Iranic", "印度-伊朗語族", "Hindi", False),
    ("Persian: Tehran", "Indo-Iranic", "印度-伊朗語族", "Persian", False),
    # Anatolian
    ("Hittite", "Anatolian", "安那托利亞語族", "Hittite", True),
    ("Luvian", "Anatolian", "安那托利亞語族", "Luvian", True),
    # Tocharian (Silk Road Buddhist philology!)
    ("Tocharian A", "Tocharian", "吐火羅語族", "Tocharian A", True),
    ("Tocharian B", "Tocharian", "吐火羅語族", "Tocharian B", True),
    # Hellenic
    ("Greek: Ancient", "Hellenic", "希臘語族", "Ancient Greek", True),
    ("Greek: Mycenaean", "Hellenic", "希臘語族", "Mycenaean", True),
    # Italic
    ("Latin", "Italic", "義大利語族", "Latin", True),
    ("French", "Italic", "義大利語族", "French", False),
    ("Spanish", "Italic", "義大利語族", "Spanish", False),
    # Germanic
    ("Gothic", "Germanic", "日耳曼語族", "Gothic", True),
    ("Old English", "Germanic", "日耳曼語族", "Old English", True),
    ("Old High German", "Germanic", "日耳曼語族", "OHG", True),
    ("Old Icelandic", "Germanic", "日耳曼語族", "Old Norse", True),
    ("English", "Germanic", "日耳曼語族", "English", False),
    ("German", "Germanic", "日耳曼語族", "German", False),
    # Balto-Slavic
    ("Lithuanian", "Balto-Slavic", "波羅的-斯拉夫語族", "Lithuanian", False),
    ("Old Prussian", "Balto-Slavic", "波羅的-斯拉夫語族", "Old Prussian", True),
    ("Old Church Slavonic", "Balto-Slavic", "波羅的-斯拉夫語族", "OCS", True),
    ("Russian", "Balto-Slavic", "波羅的-斯拉夫語族", "Russian", False),
    # Celtic
    ("Old Irish", "Celtic", "凱爾特語族", "Old Irish", True),
    ("Old Welsh", "Celtic", "凱爾特語族", "Old Welsh", True),
    # Armenian
    ("Armenian: Classical", "Armenian", "亞美尼亞語族", "Class. Armenian", True),
    # Albanian
    ("Albanian: Tosk", "Albanian", "阿爾巴尼亞語族", "Albanian", False),
    ("Albanian: Gheg", "Albanian", "阿爾巴尼亞語族", "Albanian (Gheg)", False),
]

BRANCH_ORDER = [
    "Anatolian",
    "Tocharian",
    "Indo-Iranic",
    "Hellenic",
    "Italic",
    "Celtic",
    "Germanic",
    "Balto-Slavic",
    "Armenian",
    "Albanian",
]

BRANCH_ZH = {
    "Anatolian": "安那托利亞",
    "Tocharian": "吐火羅",
    "Indo-Iranic": "印度-伊朗",
    "Hellenic": "希臘",
    "Italic": "義大利/拉丁",
    "Celtic": "凱爾特",
    "Germanic": "日耳曼",
    "Balto-Slavic": "波羅的-斯拉夫",
    "Armenian": "亞美尼亞",
    "Albanian": "阿爾巴尼亞",
}


def fetch_csv(name: str) -> list[dict[str, str]]:
    url = f"{IECOR_RAW_BASE}/{name}"
    req = urllib.request.Request(url, headers={"User-Agent": "Prakriya-IE-Builder/1.0"})
    with urllib.request.urlopen(req, timeout=30) as resp:
        return list(csv.DictReader(io.StringIO(resp.read().decode("utf-8"))))


def clean_justification(raw: str) -> str:
    if not raw:
        return ""
    # Replace markdown citation links like [EWAia](src-172) -> EWAia
    text = re.sub(r"\[([^\]]+)\]\(src-\d+\)", r"\1", raw)
    # Collapse excessive whitespace
    text = re.sub(r"\s+", " ", text).strip()
    return text


def norm_skt(s: str) -> str:
    if not s:
        return ""
    s = unicodedata.normalize("NFD", s.lower())
    # Strip Vedic acute/grave/circumflex accents & normalize r̥ (r + U+0325) -> ṛ (r + U+0323)
    s = s.replace("\u0301", "").replace("\u0300", "").replace("\u0302", "")
    s = s.replace("r\u0325", "r\u0323").replace("l\u0325", "l\u0323")
    s = unicodedata.normalize("NFC", s)
    s = re.sub(r"[()\[\]—–\-\s,.;:!?√]+", "", s)
    return s


def detect_sound_laws(proto_root: str, vedic_form: str, justification: str) -> list[str]:
    laws: list[str] = []
    r = proto_root or ""
    v = norm_skt(vedic_form or "")
    j = (justification or "").lower()

    # 1. Satem / Palatovelars (*k̑, *g̑, *g̑ʰ, *ḱ, *ǵ, *ǵʰ)
    if any(tok in r for tok in ("k̑", "g̑", "ḱ", "ǵ", "ć", "ź")) or ("ś" in v and any(c in r for c in ("k", "ḱ", "k̑"))):
        laws.append("satem")
    # 2. Labiovelars / Law of Palatals (*kʷ, *gʷ, *gʷʰ, *kᵘ̯, *gᵘ̯)
    if any(tok in r for tok in ("kʷ", "gʷ", "kᵘ", "gᵘ")) or ("c" in v and "k" in r.lower()):
        laws.append("palatal")
    # 3. Laryngeals (*h₁, *h₂, *h₃, *H)
    if any(tok in r for tok in ("h₁", "h₂", "h₃", "H", "h1", "h2", "h3")):
        laws.append("laryngeal")
    # 4. Vowel merger (*e, *o -> a) & Brugmann's Law
    if any(ch in r for ch in ("e", "o", "ē", "ō", "é", "ó")) and ("a" in v or "ā" in v):
        laws.append("vowel_merger")
    # 5. Syllabic resonants (*m̥, *n̥, *r̥, *l̥)
    if any(tok in r for tok in ("m̥", "n̥", "r̥", "l̥", "ṛ", "ṃ", "ṇ")) or "ṛ" in v:
        laws.append("syllabic_resonant")
    # 6. RUKI (*s -> ṣ)
    if "ṣ" in v and ("s" in r or "ruki" in j):
        laws.append("ruki")
    # 7. Grassmann's Law (aspirate dissimilation)
    if (r.count("ʰ") >= 2) or "grassmann" in j:
        laws.append("grassmann")
    # 8. Bartholomae's Law
    if "bartholomae" in j or ("dʰ" in r and "dh" in v and "t" in r):
        laws.append("bartholomae")
    # 9. Retroflexion (Fortunatov / ṇatva / ṣṭ)
    if any(ch in v for ch in ("ṭ", "ḍ", "ṇ")) or "ṣṭ" in v:
        laws.append("retroflex")
    # 10. Ablaut / Guṇa-Vṛddhi alternation
    if any(tok in r for tok in ("ei", "eu", "oi", "ou", "eṷ", "eḭ", "eu̯", "ei̯", "ou̯", "oi̯")) and any(ch in v for ch in ("e", "o", "ay", "av", "āy", "āv")):
        laws.append("ablaut")

    return laws


def main() -> None:
    print("Fetching IE-CoR v1.1 CLDF tables from lexibank/iecor (CC BY 4.0)...")
    langs = fetch_csv("languages.csv")
    params = fetch_csv("parameters.csv")
    cogsets = fetch_csv("cognatesets.csv")
    forms = fetch_csv("forms.csv")
    cogs = fetch_csv("cognates.csv")

    lang_by_id = {l["ID"]: l for l in langs}
    param_by_id = {p["ID"]: p for p in params}
    cs_by_id = {c["ID"]: c for c in cogsets}
    form_by_id = {f["ID"]: f for f in forms}

    anchor_by_name = {row[0]: row for row in ANCHOR_LANGUAGES}
    anchor_priority = {row[0]: idx for idx, row in enumerate(ANCHOR_LANGUAGES)}

    # Index cognates
    form_to_cs: dict[str, list[str]] = {}
    cs_to_forms: dict[str, list[str]] = {}
    for row in cogs:
        fid = row["Form_ID"]
        csid = row["Cognateset_ID"]
        form_to_cs.setdefault(fid, []).append(csid)
        cs_to_forms.setdefault(csid, []).append(fid)

    # Load Prakriya Sanskrit lexicon for cross-linking
    lex_entries = json.loads(LEXICON_PATH.read_text(encoding="utf-8")).get("entries", [])
    lex_by_norm: dict[str, list[str]] = {}
    for entry in lex_entries:
        candidates = set()
        for raw in (entry.get("headIast", ""), entry.get("iast", "")):
            for part in re.split(r"[,;/]", raw):
                cleaned = norm_skt(part)
                if cleaned:
                    candidates.add(cleaned)
                    # Also strip trailing hyphen / root mark
                    if len(cleaned) >= 2:
                        candidates.add(cleaned)
        for c in candidates:
            lex_by_norm.setdefault(c, []).append(entry["id"])

    # Locate Vedic: Early
    vedic_lang = next((l for l in langs if l["Name"] == "Vedic: Early"), None)
    if not vedic_lang:
        raise RuntimeError("Could not find 'Vedic: Early' in IE-CoR languages.csv")
    vedic_lid = vedic_lang["ID"]

    vedic_forms = [f for f in forms if f["Language_ID"] == vedic_lid]
    entries = []
    seen_concepts: set[str] = set()

    for vf in vedic_forms:
        pid = vf["Parameter_ID"]
        p = param_by_id.get(pid, {})
        concept_en = p.get("Name", "")
        if not concept_en or pid in seen_concepts:
            continue
        seen_concepts.add(pid)

        csids = form_to_cs.get(vf["ID"], [])
        primary_csid = csids[0] if csids else ""
        cs = cs_by_id.get(primary_csid, {})

        proto_root = (cs.get("Root_Form") or cs.get("Root_Form_calc") or "").strip()
        proto_lang = (cs.get("Root_Language") or cs.get("Root_Language_calc") or "").strip()
        justification = clean_justification(cs.get("Justification") or cs.get("Comment") or "")

        # Gather all cognates in this cognate set
        rel_fids = cs_to_forms.get(primary_csid, []) if primary_csid else []
        all_branches: set[str] = set()
        all_lang_ids: set[str] = set()
        cog_records: list[tuple[int, dict]] = []
        seen_anchor_langs: set[str] = set()

        for fid in rel_fids:
            rf = form_by_id.get(fid)
            if not rf:
                continue
            lid = rf["Language_ID"]
            if lid == vedic_lid:
                all_branches.add("Indo-Iranic")
                all_lang_ids.add(lid)
                continue
            linfo = lang_by_id.get(lid)
            if not linfo:
                continue
            top_branch = (linfo.get("Clade") or "").split(";")[0].strip()
            if top_branch:
                all_branches.add(top_branch)
            all_lang_ids.add(lid)

            lname = linfo["Name"]
            if lname in anchor_by_name and lname not in seen_anchor_langs:
                seen_anchor_langs.add(lname)
                _, br_key, br_zh, short_lbl, is_hist = anchor_by_name[lname]
                cog_records.append(
                    (
                        anchor_priority[lname],
                        {
                            "language": short_lbl,
                            "fullLanguage": lname,
                            "branch": br_key,
                            "branchZh": br_zh,
                            "form": rf.get("Form") or rf.get("Value") or "",
                            "nativeScript": rf.get("native_script") or "",
                            "ipa": rf.get("Segments") or "",
                            "historical": is_hist,
                        },
                    )
                )

        # If a branch exists in IE-CoR cognateset but wasn't covered by ANCHOR_LANGUAGES, include one representative
        covered_branches = {rec["branch"] for _, rec in cog_records}
        for fid in rel_fids:
            rf = form_by_id.get(fid)
            if not rf or rf["Language_ID"] == vedic_lid:
                continue
            linfo = lang_by_id.get(rf["Language_ID"])
            if not linfo:
                continue
            top_branch = (linfo.get("Clade") or "").split(";")[0].strip()
            if top_branch and top_branch not in covered_branches and top_branch in BRANCH_ZH:
                covered_branches.add(top_branch)
                cog_records.append(
                    (
                        999,
                        {
                            "language": linfo["Name"],
                            "fullLanguage": linfo["Name"],
                            "branch": top_branch,
                            "branchZh": BRANCH_ZH.get(top_branch, top_branch),
                            "form": rf.get("Form") or rf.get("Value") or "",
                            "nativeScript": rf.get("native_script") or "",
                            "ipa": rf.get("Segments") or "",
                            "historical": linfo.get("historical") == "true",
                        },
                    )
                )

        cog_records.sort(key=lambda pair: pair[0])
        cognates_list = [rec for _, rec in cog_records]

        # Match against Prakriya's sanskrit_lexicon.json
        vedic_form = (vf.get("Form") or vf.get("Value") or "").strip()
        vedic_dev = (vf.get("native_script") or "").strip()
        matched_lex_ids: list[str] = []
        stem_candidates: set[str] = set()
        for part in re.split(r"[,;/]", vedic_form):
            base = norm_skt(part)
            if not base:
                continue
            stem_candidates.add(base)
            # Nominative / citation form to Prakriya stem heuristics
            for suf, repl in (
                ("aḥ", "a"),
                ("am", "a"),
                ("āḥ", "ā"),
                ("iḥ", "i"),
                ("uḥ", "u"),
                ("īḥ", "ī"),
                ("ūḥ", "ū"),
                ("ḥ", ""),
                ("m", ""),
                ("n", ""),
                ("ā", "an"),
                ("ā", "ar"),
            ):
                if base.endswith(suf) and len(base) > len(suf) + 1:
                    stem_candidates.add(base[: -len(suf)] + repl)
        for cand in stem_candidates:
            for lid_match in lex_by_norm.get(cand, []):
                if lid_match not in matched_lex_ids:
                    matched_lex_ids.append(lid_match)

        sound_laws = detect_sound_laws(proto_root, vedic_form, justification)

        entries.append(
            {
                "id": f"iecor-{pid}",
                "parameterId": pid,
                "conceptEn": concept_en.replace("_V", " (v.)").replace("_N", " (n.)"),
                "conceptZh": CONCEPT_ZH.get(concept_en, concept_en),
                "concepticonGloss": p.get("Concepticon_Gloss") or "",
                "vedic": {
                    "form": vedic_form,
                    "devanagari": vedic_dev,
                    "ipa": (vf.get("Segments") or "").strip(),
                    "comment": (vf.get("Comment") or "").strip(),
                },
                "protoRoot": proto_root,
                "protoLanguage": proto_lang,
                "cognateSetId": primary_csid,
                "iecorUrl": f"https://iecor.clld.org/cognatesets/{primary_csid}" if primary_csid else "https://iecor.clld.org/",
                "justification": justification,
                "branches": [b for b in BRANCH_ORDER if b in all_branches],
                "branchCount": len(all_branches),
                "totalCognateLanguages": len(all_lang_ids),
                "soundLaws": sound_laws,
                "cognates": cognates_list,
                "lexiconIds": matched_lex_ids[:4],
            }
        )

    # Sort primarily by multi-branch richness (most illuminating IE cognates first), then alphabetically
    entries.sort(key=lambda e: (-e["branchCount"], -len(e["cognates"]), e["conceptEn"]))

    payload = {
        "meta": {
            "source": "IE-CoR v1.1 (lexibank/iecor)",
            "citation": "Heggarty, Paul, Cormac Anderson & Matthew Scarborough (2024). Indo-European Cognate Relationships database (IE-CoR version 1.1). Leipzig: Max Planck Institute for Evolutionary Anthropology. (Science 2023; Scientific Data 2025, DOI: 10.1038/s41597-025-05445-3)",
            "license": "CC BY 4.0",
            "repoUrl": "https://github.com/lexibank/iecor",
            "webUrl": "https://iecor.clld.org/",
            "totalEntries": len(entries),
            "multiBranchCount": sum(1 for e in entries if e["branchCount"] >= 2),
            "pieRootCount": sum(1 for e in entries if e["protoLanguage"] == "Proto-Indo-European"),
            "lexiconLinkedCount": sum(1 for e in entries if len(e["lexiconIds"]) > 0),
        },
        "entries": entries,
    }

    OUT_PATH.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {OUT_PATH} ({OUT_PATH.stat().st_size / 1024:.1f} KB)")
    print(f"  Total Vedic entries: {payload['meta']['totalEntries']}")
    print(f"  Multi-branch IE cognates: {payload['meta']['multiBranchCount']}")
    print(f"  Direct PIE reconstructions: {payload['meta']['pieRootCount']}")
    print(f"  Cross-linked to Prakriyā lexicon: {payload['meta']['lexiconLinkedCount']}")


if __name__ == "__main__":
    main()
