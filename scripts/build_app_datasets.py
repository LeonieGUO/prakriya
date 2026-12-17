#!/usr/bin/env python3
"""
Build production JSON datasets for the Prakriyā web app:
1. app/src/data/sanskrit_lexicon.json (merged Maurer L1-14 + Bandeng L1-24 with 722 MP3 links + Mahāvyutpatti Tibetan bridges)
2. app/src/data/devanagari_cards.json (471 Vr̥ddhi cards with Devanāgarī, ISO-15919, IAST, IPA, tags)
3. app/src/data/curriculum_roadmap.json (Phase 2 master 6-track, 39-unit roadmap)
"""

import json
import os
import re
import shutil
import unicodedata

MAURER_PATH = "/home/antigravity/prakriya/data/extracted/maurer_vocab_l1_14.json"
BANDENG_PATH = "/home/antigravity/prakriya/data/extracted/bandeng_l1_24_lexicon_audio.json"
AUDIO_MAP_PATH = "/home/antigravity/prakriya/data/extracted/bandeng_audio_url_map.json"
VRDDHI_PATH = "/home/antigravity/prakriya/data/extracted/vrddhi_devanagari_cards.json"
ROADMAP_PATH = "/home/antigravity/prakriya/data/curriculum_roadmap.json"
APP_DATA_DIR = "/home/antigravity/prakriya/client/src/data"

# High-frequency Sanskrit -> Classical Tibetan Mahāvyutpatti cross-links
SA_BO_BRIDGE = {
    "ācārya": ("སློབ་དཔོན", "slob dpon", "阿闍梨／軌範師"),
    "jana": ("སྐྱེ་བོ", "skye bo", "眾生／世人"),
    "dhana": ("ནོར", "nor", "財寶／資財"),
    "nṛpa": ("རྒྱལ་པོ", "rgyal po", "國王"),
    "mārga": ("ལམ", "lam", "道／途徑"),
    "mānuṣa": ("མི", "mi", "人"),
    "yajña": ("མཆོད་སྦྱིན", "mchod sbyin", "祭祀／供施"),
    "vana": ("ནགས་ཚལ", "nags tshal", "森林／園林"),
    "sukha": ("བདེ་བ", "bde ba", "樂／安樂"),
    "duḥkha": ("སྡུག་བསྔལ", "sdug bsngal", "苦"),
    "sthāna": ("གནས", "gnas", "處所／住處"),
    "svarga": ("མཐོ་རིས", "mtho ris", "天界／善趣"),
    "dharma": ("ཆོས", "chos", "法"),
    "buddha": ("སངས་རྒྱས", "sangs rgyas", "佛陀／覺者"),
    "karma": ("ལས", "las", "業／行為"),
    "karman": ("ལས", "las", "業／行為"),
    "jñāna": ("ཡེ་ཤེས", "ye shes", "智／智慧"),
    "prajñā": ("ཤེས་རབ", "shes rab", "般若／慧"),
    "manas": ("ཡིད", "yid", "意／心意"),
    "citta": ("སེམས", "sems", "心"),
    "ātman": ("བདག", "bdag", "我／自性"),
    "loka": ("འཇིག་རྟེན", "ʼjig rten", "世間"),
    "deva": ("ལྷ", "lha", "天／天人"),
    "guru": ("བླ་མ", "bla ma", "上師／師長"),
    "muni": ("ཐུབ་པ", "thub pa", "牟尼／能仁"),
    "satya": ("བདེན་པ", "bden pa", "諦／真實"),
    "phala": ("འབྲས་བུ", "ʼbras bu", "果／果報"),
    "kāla": ("དུས", "dus", "時／時間"),
    "rāja": ("རྒྱལ་པོ", "rgyal po", "王"),
    "rājan": ("རྒྱལ་པོ", "rgyal po", "王"),
    "putra": ("བུ", "bu", "子"),
    "pitṛ": ("ཕ", "pha", "父"),
    "mātṛ": ("མ", "ma", "母"),
    "agni": ("མེ", "me", "火"),
    "jala": ("ཆུ", "chu", "水"),
    "vāyu": ("རླུང", "rlung", "風"),
    "sūrya": ("ཉི་མ", "nyi ma", "日／太陽"),
    "candra": ("ཟླ་བ", "zla ba", "月"),
    "pṛthivī": ("ས", "sa", "地／大地"),
    "ākāśa": ("ནམ་མཁའ", "nam mkhaʼ", "虛空"),
    "dāna": ("སྦྱིན་པ", "sbyin pa", "布施／施予"),
    "śīla": ("ཚུལ་ཁྲིམས", "tshul khrims", "戒律／品行"),
    "kṣānti": ("བཟོད་པ", "bzod pa", "忍辱"),
    "vīrya": ("བརྩོན་འགྲུས", "brtson ʼgrus", "精進"),
    "dhyāna": ("བསམ་གཏན", "bsam gtan", "禪定"),
    "vidyā": ("རིག་པ", "rig pa", "明／知識"),
    "avidyā": ("མ་རིག་པ", "ma rig pa", "無明"),
    "gam": ("འགྲོ་བ", "ʼgro ba", "行／去"),
    "bhū": ("འབྱུང་བ", "ʼbyung ba", "成為／生起"),
    "vad": ("སྨྲ་བ", "smra ba", "說／宣說"),
    "sthā": ("གནས་པ", "gnas pa", "住／立"),
    "dṛś": ("མཐོང་བ", "mthong ba", "見／觀看"),
    "śru": ("ཐོས་པ", "thos pa", "聞／聽"),
    "jñā": ("ཤེས་པ", "shes pa", "知／了知"),
    "kṛ": ("བྱེད་པ", "byed pa", "作／造作"),
    "dā": ("སྦྱིན་པ", "sbyin pa", "給與／施"),
    "tyaj": ("སྤོང་བ", "spong ba", "捨棄／斷除"),
    "yuj": ("སྦྱོར་བ", "sbyor ba", "結合／相應"),
    "bandh": ("འཆིང་བ", "ʼching ba", "繫縛／束縛"),
    "muc": ("གྲོལ་བ", "grol ba", "解脫／釋放"),
}

ZH_POS_MAP = {
    "名詞": "noun",
    "名词": "noun",
    "陽": "noun",
    "陰": "noun",
    "中": "noun",
    "動詞": "verb",
    "动词": "verb",
    "形容詞": "adjective",
    "形容词": "adjective",
    "副詞": "adverb",
    "副词": "adverb",
    "代詞": "pronoun",
    "代词": "pronoun",
    "不變詞": "indeclinable",
    "不变词": "indeclinable",
    "連詞": "conjunction",
    "连词": "conjunction",
    "前綴": "preverb",
    "前缀": "preverb",
    "數詞": "numeral",
    "数词": "numeral",
}

GANA_ZH_MAP = {
    "第一類": 1, "第一类": 1,
    "第二類": 2, "第二类": 2,
    "第三類": 3, "第三类": 3,
    "第四類": 4, "第四类": 4,
    "第五類": 5, "第五类": 5,
    "第六類": 6, "第六类": 6,
    "第七類": 7, "第七类": 7,
    "第八類": 8, "第八类": 8,
    "第九類": 9, "第九类": 9,
    "第十類": 10, "第十类": 10,
}


def strip_diacritics(s: str) -> str:
    nfd = unicodedata.normalize("NFD", s.lower())
    return "".join(ch for ch in nfd if unicodedata.category(ch) != "Mn")


def normalize_lemma_key(iast: str, pos: str) -> str:
    # Take first word (for Bandeng verb entries like "gam gacchati" -> "gam")
    clean = unicodedata.normalize("NFC", iast).strip()
    clean = re.sub(r"[√\(\)\[\],;]", "", clean).strip()
    first = clean.split()[0] if clean else ""
    first = re.sub(r"[ःḥ]$", "", first)
    return f"{pos}:{first.lower()}"


def map_maurer_lesson_to_unit(lessons: list[int]) -> list[str]:
    units = set()
    for l in lessons:
        if l in (1, 2): units.add("sa-u03")
        elif l in (3, 4): units.add("sa-u04")
        elif l in (5, 6): units.add("sa-u05")
        elif l in (7, 8): units.add("sa-u06")
        elif l in (9, 10): units.add("sa-u08")
        elif l in (11, 12): units.add("sa-u09")
        elif l in (13, 14): units.add("sa-u10")
    return sorted(units) or ["sa-u03"]


def map_bandeng_lesson_to_unit(lessons: list[int]) -> list[str]:
    units = set()
    for l in lessons:
        if l in (1, 2): units.add("sa-u03")
        elif l == 3: units.add("sa-u04")
        elif l in (4, 5): units.add("sa-u05")
        elif l in (6, 7, 8, 9, 10): units.add("sa-u06")
        elif l in (11, 12): units.add("sa-u07")
        elif l in (13, 14, 15, 16): units.add("sa-u08")
        elif l in (17, 18, 19, 20, 21): units.add("sa-u09")
        elif l in (22, 23, 24): units.add("sa-u10")
    return sorted(units) or ["sa-u03"]


def infer_bandeng_pos_gender(pos_zh: str, dev: str, gloss_zh: str):
    p = pos_zh.strip()
    genders = []
    if "陽" in p or "阳" in p or "m." in p: genders.append("m")
    if "陰" in p or "阴" in p or "f." in p: genders.append("f")
    if "中" in p or "n." in p: genders.append("n")

    pos = "noun"
    if "√" in dev or "動" in p or "动" in p:
        pos = "verb"
    else:
        for k, v in ZH_POS_MAP.items():
            if k in p:
                pos = v
                break
    ganas = []
    for k, g in GANA_ZH_MAP.items():
        if k in gloss_zh or k in p:
            ganas.append(g)
    return pos, genders, ganas


def main():
    os.makedirs(APP_DATA_DIR, exist_ok=True)
    maurer = json.load(open(MAURER_PATH, encoding="utf-8"))
    bandeng = json.load(open(BANDENG_PATH, encoding="utf-8"))
    audio_map = json.load(open(AUDIO_MAP_PATH, encoding="utf-8"))

    merged: dict[str, dict] = {}
    ordered_keys: list[str] = []

    # 1. Seed with Bandeng L1-24 (724 entries, Chinese glosses + 722 MP3s)
    for b in bandeng["entries"]:
        pos, genders, ganas = infer_bandeng_pos_gender(b["pos_zh"], b["devanagari"], b["gloss_zh"])
        iast_full = b["iast"].strip()
        dev_full = b["devanagari"].strip()
        # Extract headword & optional 3sg form if Bandeng has "gam gacchati"
        iast_tokens = iast_full.split()
        dev_tokens = dev_full.split()
        head_iast = iast_tokens[0] if iast_tokens else iast_full
        head_dev = dev_tokens[0] if dev_tokens else dev_full

        audio_list = []
        for a in b.get("audio", []):
            url = audio_map.get(a["filename"])
            if url:
                audio_list.append({
                    "src": url,
                    "speaker": "北塔般燈法師",
                    "originalFilename": a["filename"],
                })

        key = normalize_lemma_key(head_iast, pos)
        if key in merged:
            # Make unique key if homonym or variant form
            key = f"{key}#{b['id']}"

        entry = {
            "id": b["id"],
            "language": "sa",
            "devanagari": dev_full,
            "iast": iast_full,
            "headIast": head_iast,
            "searchKey": strip_diacritics(f"{iast_full} {b['gloss_zh']}"),
            "pos": pos,
            "posZh": b["pos_zh"],
            "genders": genders,
            "glossZh": b["gloss_zh"],
            "glossEn": "",
            "notes": "",
            "ganas": ganas,
            "verbForms": (
                [{"iast": " ".join(iast_tokens[1:]), "devanagari": " ".join(dev_tokens[1:]), "label": "現在式變位"}]
                if pos == "verb" and len(iast_tokens) > 1 else []
            ),
            "unitIds": map_bandeng_lesson_to_unit(b["lessons"]),
            "sourceTags": [{"book": "北塔般燈", "location": f"L{','.join(str(x) for x in b['lessons'])}" if b["lessons"] else "基礎"}],
            "audio": audio_list,
            "isAdditional": False,
        }
        # Attach Mahāvyutpatti bridge if available
        bare_head = head_iast.lower().lstrip("√").strip()
        if bare_head in SA_BO_BRIDGE:
            tib, wyl, note = SA_BO_BRIDGE[bare_head]
            entry["tibetanBridge"] = {"tibetan": tib, "wylie": wyl, "note": note}

        merged[key] = entry
        ordered_keys.append(key)

    # 2. Merge Maurer L1-14 (228 entries, English glosses + etymology + verb classes)
    matched_count = 0
    for m in maurer["entries"]:
        pos = m["pos"]
        head_iast = m["iast"].strip()
        key = normalize_lemma_key(head_iast, pos)
        unit_ids = map_maurer_lesson_to_unit(m["maurer_lessons"])
        source_tag = {"book": "Maurer", "location": f"L{'+'.join(str(x) for x in m['maurer_lessons'])}"}

        if key in merged:
            matched_count += 1
            ex = merged[key]
            ex["glossEn"] = m["gloss_en"]
            if m.get("notes"):
                ex["notes"] = (ex["notes"] + " " + m["notes"]).strip()
            if m.get("gender") and not ex["genders"]:
                ex["genders"] = [g for g in re.split(r"[/,\s]+", m["gender"]) if g in ("m", "f", "n")]
            if m.get("verb_info"):
                if m["verb_info"].get("gana") and not ex["ganas"]:
                    ex["ganas"] = m["verb_info"]["gana"]
                if m["verb_info"].get("forms"):
                    ex["verbForms"] = m["verb_info"]["forms"]
            ex["unitIds"] = sorted(set(ex["unitIds"]) | set(unit_ids))
            ex["sourceTags"].append(source_tag)
            ex["searchKey"] = strip_diacritics(f"{ex['iast']} {ex['glossZh']} {ex['glossEn']}")
        else:
            ganas = m["verb_info"]["gana"] if m.get("verb_info") else []
            vforms = m["verb_info"]["forms"] if m.get("verb_info") else []
            genders = [g for g in re.split(r"[/,\s]+", m["gender"]) if g in ("m", "f", "n")] if m.get("gender") else []
            entry = {
                "id": m["id"],
                "language": "sa",
                "devanagari": m["devanagari"],
                "iast": head_iast,
                "headIast": head_iast,
                "searchKey": strip_diacritics(f"{head_iast} {m['gloss_en']}"),
                "pos": pos,
                "posZh": "",
                "genders": genders,
                "glossZh": "",
                "glossEn": m["gloss_en"],
                "notes": m.get("notes", ""),
                "ganas": ganas,
                "verbForms": vforms,
                "unitIds": unit_ids,
                "sourceTags": [source_tag],
                "audio": [],
                "isAdditional": bool(m.get("additional")),
            }
            bare_head = head_iast.lower().lstrip("√").strip()
            if bare_head in SA_BO_BRIDGE:
                tib, wyl, note = SA_BO_BRIDGE[bare_head]
                entry["tibetanBridge"] = {"tibetan": tib, "wylie": wyl, "note": note}
            merged[key] = entry
            ordered_keys.append(key)

    final_entries = [merged[k] for k in ordered_keys]
    with_audio = sum(1 for e in final_entries if e["audio"])
    with_bridge = sum(1 for e in final_entries if e.get("tibetanBridge"))

    lex_out = os.path.join(APP_DATA_DIR, "sanskrit_lexicon.json")
    json.dump({
        "total": len(final_entries),
        "mergedOverlapCount": matched_count,
        "withAudioCount": with_audio,
        "withTibetanBridgeCount": with_bridge,
        "entries": final_entries,
    }, open(lex_out, "w", encoding="utf-8"), ensure_ascii=False, indent=2)

    shutil.copy2(VRDDHI_PATH, os.path.join(APP_DATA_DIR, "devanagari_cards.json"))
    shutil.copy2(ROADMAP_PATH, os.path.join(APP_DATA_DIR, "curriculum_roadmap.json"))

    print(f"Built sanskrit_lexicon.json: {len(final_entries)} unique entries ({matched_count} cross-matched Maurer+Bandeng, {with_audio} with MP3 audio, {with_bridge} with Tibetan bridge)")
    print("Copied devanagari_cards.json (471 cards) & curriculum_roadmap.json (39 units)")


if __name__ == "__main__":
    main()
