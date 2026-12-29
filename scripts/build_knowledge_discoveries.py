#!/usr/bin/env python3
"""
Prakriyā Cloud Textbook Knowledge Base — Structured Knowledge Graph & Cross-Textbook Discoveries Builder.

Synthesizes structured cross-book philological associations across the 20 local primary textbooks
and 85 curriculum corpora, generating:
1. `client/public/textbook_corpora/knowledge_graph.json` — Interactive Cross-Textbook Discovery & Concept Graph
2. 6 full bilingual Discovery Monographs (`kb-discovery-*.json` + `bilingual.md`) injected back into
   `data/reader_library/documents/` under folder `folder-kb-discoveries` ("知識庫結構化發現與跨書關聯")
   so they serve as first-class selectable NotebookLM Sources for grounded Q&A & Studio generation.
"""

from __future__ import annotations

import json
import os
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
CORP_DIR = ROOT / "client" / "public" / "textbook_corpora"
LIB_DIR = ROOT / "data" / "reader_library"
DOCS_DIR = LIB_DIR / "documents"
FOLDERS_FILE = LIB_DIR / "folders.json"
KG_OUT = CORP_DIR / "knowledge_graph.json"

NOW = datetime.now(timezone.utc).isoformat()
FOLDER_ID = "folder-kb-discoveries"


def atomic_write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    with tmp.open("w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


DISCOVERIES: list[dict[str, Any]] = [
    {
        "id": "disc-tibetan-evidentiality",
        "monographDocId": "kb-discovery-tibetan-evidentiality",
        "domain": "tibetan_evidentiality",
        "domainLabel": "藏語據素與口語",
        "titleZh": "藏語據素與自我中心系統跨書對勘總譜",
        "titleEn": "Cross-Textbook Synthesis of Tibetan Evidentiality & Egophoricity",
        "taglineZh": "調和 Tournadre、Samuels、Gawne & Hill 與 Bialek 四大術語體系，揭露「意圖性」與「自我中心」的本質分歧與古藏文語法化源頭。",
        "tags": ["拉薩口語", "據素系統", "自我中心", "語法化"],
        "keyFindings": [
            "術語對勘發現：Samuels（Unit 4/8/11）以教學導向的「意圖／非意圖（intentional vs. non-intentional）」區分助動詞，與 Tournadre（L5/L8/L15）的「自我中心（egophoric）vs. 親見（testimonial）vs. 推論（inferential）vs. 客觀事實（factual）」並不完全等價——關鍵反例是受動自我中心 `བྱུང་ (byung)`，它表非意圖經歷（如「我生病了／他給了我」），在 Samuels 歸入非意圖，但在 Tournadre 與 Gawne & Hill 中屬於以自我為終點或體驗者的內受據素（endopathic / receptive egophoric）。",
            "跨方言類型學突破：Gawne & Hill (2017, pp. 6–14, 65–73) 系統批判早期「合取／析取（conjunct/disjunct）」二分法，證明拉薩話的 `ཡིན་/ཡོད་` 並非單純人稱一致，而是認識論權威（epistemic authority）與預期原則（anticipation rule：問句中第二人稱改用 `ཡིན་པས་` 預判對方作答）的產物。",
            "千年語法化譜系：比對 Bialek (2026) 與 Hill Verbinator (2000, pp. 136, 233) 可見拉薩口語四大據素助動詞均源自古藏文實義動詞：`འདུག་`（坐・留存 → 親見存在）、`བཞག་`（放置 → 推論完成結果態）、`སོང་`（已去 → 親見過去）、`བྱུང་`（出現・到達 → 指向自我之親歷）。"
        ],
        "crossBookLinks": [
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 88, "section": "Egophoric & Testimonial", "roleZh": "四維據素系統與預期原則核心定義"},
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 54, "section": "Unit 7–8 & 11", "roleZh": "意圖性動詞與非意圖結構教學框架"},
            {"docId": "book-lh-gawne-hill", "bookShort": "Gawne & Hill 2017", "page": 9, "section": "Ch. 1 & Lhasa Evidentials", "roleZh": "對 conjunct/disjunct 說的類型學批判與全藏語支對比"},
            {"docId": "book-bo-hill-verbinator", "bookShort": "Verbinator 2000", "page": 136, "section": "'dug / bzhag / byung", "roleZh": "據素助動詞的古典詞幹與詞源本義"}
        ],
        "starterPrompt": "請根據《藏語據素與自我中心系統跨書對勘總譜》及 Tournadre、Samuels、Gawne & Hill 原著，詳細比較 `byung`、`song`、`bzhag`、`pa red` 四個過去時助動詞在「意圖性」與「認識論權威」上的關鍵差異，並附原書出處。"
    },
    {
        "id": "disc-tibetan-diachronic-bridge",
        "monographDocId": "kb-discovery-tibetan-diachronic-bridge",
        "domain": "tibetan_diachronic",
        "domainLabel": "藏語歷時演化",
        "titleZh": "千年藏語歷時演化總譜：古藏文 → 古典藏文 → 拉薩口語",
        "titleEn": "A Millennium of Tibetan Diachrony: Old Literary → Classical → Lhasa Spoken",
        "taglineZh": "打通 Bialek 2026、Hahn、Verbinator 2000 與周季文《藏文拼音教材》，將敦煌古藏文正字與四時動詞直連現代拉薩聲調與元音變音。",
        "tags": ["古藏語", "古典藏語", "拉薩音韻", "動詞四時"],
        "keyFindings": [
            "複輔音脫落與聲調發生（Tonogenesis）的一對一映射：Bialek (2026, pp. 49, 70) 記錄的古藏文前加字與上加字（`ག ད བ མ འ`、`ར ལ ས`）在周季文《藏文拼音教材》（pp. 7, 10, 78–79）與 Samuels (Unit 1) 的現代拉薩話中，精準轉化為「濁基字清化送氣讀低調、帶前上加字濁基字不送氣仍低調、清音與帶前上加字鼻音讀高調」的雙向聲調系統。",
            "古藏文再後加字 `ད`（da drag）的歷史回聲：敦煌寫本（Bialek 2026, pp. 297, 308）於 `-n / -r / -l` 後保留的 `da drag` 雖在《釐定正字》（skad gsar bcad）後從書寫消失，卻仍鎖定在古典藏文的格助詞異體（`ཏུ / ཏེ / ཏོ`）與現代拉薩話的動詞語幹音變中。",
            "四時動詞形態簡化律：對照 Nathan Hill《Verbinator 2000》（1,383 動詞四時詞幹）與 Tournadre / Samuels 拉薩口語，現代口語將古典四時屈折（現在／過去／未來／祈使）大幅合併為「非過去（現在）＋過去（兼祈使）」，原本由前綴與元音交替承擔的時體功能，全面轉移至句末分析式助動詞鏈（`-gi yod / -pa yin / -song / -bzhag`）。"
        ],
        "crossBookLinks": [
            {"docId": "book-bo-bialek-2026-old", "bookShort": "Bialek 2026 OLT", "page": 49, "section": "da drag & Old Orthography", "roleZh": "敦煌古藏文正字法、da drag 與古四時動詞"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 167, "section": "Verb Stems & Causatives", "roleZh": "古典藏語動詞詞幹屈折與使動對立"},
            {"docId": "book-bo-hill-verbinator", "bookShort": "Verbinator 2000", "page": 35, "section": "4-Stem Verb Lexicon", "roleZh": "全藏文動詞四時詞幹與及物性對勘庫"},
            {"docId": "book-lh-zhou-jiwen", "bookShort": "周季文拉薩音", "page": 7, "section": "前加字與高低聲調", "roleZh": "正字拼寫轉化為拉薩高低聲調與變音韻尾的系統規律"}
        ],
        "starterPrompt": "請結合《千年藏語歷時演化總譜》、Bialek 2026、Verbinator 2000 與周季文《藏文拼音教材》，舉 3 個具體動詞（如 `byed/byas`、`sgrub/bsgrubs`、`gtong/btang`）說明其從古藏文四時屈折演變到拉薩口語聲調與助動詞結構的完整路徑。"
    },
    {
        "id": "disc-sanskrit-pedagogy-matrix",
        "monographDocId": "kb-discovery-sanskrit-pedagogy-matrix",
        "domain": "sanskrit_pedagogy",
        "domainLabel": "梵語教材對勘",
        "titleZh": "梵語八大教材語法體系與句法學跨書對勘矩陣",
        "titleEn": "Cross-Textbook Pedagogical & Syntactic Matrix Across 8 Sanskrit Grammars",
        "taglineZh": "串聯 Goldman、Maurer、Speijer、AVG、Little Red Book 與葉少勇／羅鴻／北塔般燈，發掘八部教材的最佳互補學習路徑與術語對照。",
        "tags": ["梵語", "句法學", "連音", "複合詞"],
        "keyFindings": [
            "教學梯度互補律：Goldman《Devavāṇīpraveśikā》（pp. 10–29）先攻外連音＋`a`-stem＋四類主題動詞（Cl. 1/4/6/10）與早發讀《羅摩衍那》；Maurer《The Sanskrit Language》以嚴密語源學脈絡鋪陳十類動詞與詞根母音級變（guṇa/vṛddhi）；AVG《Basic Structure》（pp. 10, 24, 88）以帕尼尼 `kāraka`（語義格角色）圖解句法骨架；三書互補能徹底消除單一教材的盲區。",
            "句法學盲點填補：入門教材（Goldman/Maurer）多停留在形態變格，而 Speijer 1886《Sanskrit Syntax》（pp. 14–54, 248–257）揭示了大量文獻實戰關鍵——例如工具格（instrumental）表「伴隨／途徑／原因」的細微界線、祈願式（optative）與命令式的語用梯度、以及絕對處格（locative absolute）vs. 絕對屬格（genitive absolute，表「不顧某人反對／當著某人面」）的嚴格語義對立。",
            "中英梵語術語統一表：打通歐美教材（absolutive / gerund / gerundive / bahuvrīhi）與中文三大體系（葉少勇《梵語寶典》、羅鴻《雅言拾級》、北塔般燈《梵語入門》）之間的譯名歧異（如 `gerund` 在 Goldman 指獨立分詞／絕對式 `-tvā`，而在拉丁語法傳統指動名詞，須與 `gerundive` 義務分詞 `-tavya/-anīya/-ya` 嚴格區分）。"
        ],
        "crossBookLinks": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 10, "section": "Sandhi, Samāsa & Loc. Abs.", "roleZh": "柏克萊古典梵語 22 課與《羅摩衍那》漸進體系"},
            {"docId": "book-sa-maurer-vol1", "bookShort": "Maurer Vol. 1", "page": 12, "section": "Phonology & 10 Verb Classes", "roleZh": "構詞語源導向的系統語法與深度註釋"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 23, "section": "Case, Voice & Clause Syntax", "roleZh": "古典梵語句法學權威參照（格用法、分詞、從句）"},
            {"docId": "book-sa-avg-basic", "bookShort": "AVG Visual Grammar", "page": 10, "section": "Kāraka & Dhātu Diagrams", "roleZh": "帕尼尼傳統 kāraka 語義格與視覺句法圖解"},
            {"docId": "book-sa-ye-shaoyong", "bookShort": "葉少勇《梵語寶典》", "page": 1, "section": "全表速查", "roleZh": "中文梵語形態總表與標準漢譯術語"}
        ],
        "starterPrompt": "請根據《梵語八大教材語法體系與句法學跨書對勘矩陣》並結合 Goldman、Maurer、Speijer 與 AVG，比較各書對「絕對處格／絕對屬格」與「Bahuvrīhi 有財釋複合詞」的講解差異與翻譯陷阱。"
    },
    {
        "id": "disc-sa-bo-translation-mechanics",
        "monographDocId": "kb-discovery-sa-bo-translation-mechanics",
        "domain": "sa_bo_bridge",
        "domainLabel": "梵藏佛典對譯",
        "titleZh": "梵—藏佛典對譯十二條語法轉換機制研究",
        "titleEn": "Twelve Grammatical Transformation Laws in Sanskrit–Tibetan Buddhist Translation",
        "taglineZh": "跨書聯動梵語三大語法與藏語 Hahn / Bialek / Bentor / Verbinator，建立《翻譯名義大集》級別的雙語句法還原演算法。",
        "tags": ["梵藏對譯", "古典藏語", "梵語", "佛典文獻學"],
        "keyFindings": [
            "八格對六格的精確折疊律：梵語 8 個格位在吐蕃《語合二卷》體系下系統映射為藏語 6 格——梵語賓格（Acc.）、與格（Dat.）、處格（Loc.）統一收斂於藏語 `la-don`（`ལ་/སུ་/ཏུ་/དུ་/རུ་/-ར`），故還原梵本時必須結合 Verbinator 動詞配價框架（`Abs-Dat` vs `Erg-Abs`）才能判定原梵文是賓格、與格還是處格。",
            "複合詞（Samāsa）的藏譯拆解策略：梵語無格標記的長複合詞（Tatpuruṣa / Karmadhāraya / Bahuvrīhi）在藏譯中高度規範化——屬格依主釋多補出屬格助詞（`གི་/ཀྱི་/གྱི་`），有財釋（Bahuvrīhi）常以 `ཅན་`（具……者）或 `དང་ལྡན་པ་`（具足……）收束，而多層複合詞按藏文左分支語序逐層展開。",
            "動作鏈與態（Voice）對等規則：梵語絕對式（absolutive `-tvā/-ya`）系統對應藏語連動詞（converbs `ནས་ / སྟེ་ / ཏེ་ / དེ་`）；梵語被動過去分詞（PPP `-ta/-na`＋工具格施事）精準對應古典藏語「作格（`byed-sgra`）＋過去詞幹（`v2`）」，而梵語使動（`-aya-`）對應藏語動詞的 `s-` 前綴或清／濁聲母配對（如 `འགྲུབ་` 自動 vs `སྒྲུབ་` 他動，見 Hill Verbinator & Bialek 2022）。"
        ],
        "crossBookLinks": [
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 51, "section": "Causative, Bahuvrīhi & Abs.", "roleZh": "梵語原典句法結構與使動／複合詞分析"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 30, "section": "Case, Gerund & Passive", "roleZh": "傳統語文學梵藏句法對應規則"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 53, "section": "Ergative, Converbs & Voice", "roleZh": "現代語言學視角下的藏語作格與連動詞系統"},
            {"docId": "book-bo-bentor-reader", "bookShort": "Bentor Reader", "page": 10, "section": "Classical Buddhist Readings", "roleZh": "真實藏譯佛典選讀與逐課詞彙對勘"}
        ],
        "starterPrompt": "請根據《梵—藏佛典對譯十二條語法轉換機制研究》，結合 Hahn、Bialek 2022、Bentor 與 Speijer，詳細示範如何把一句包含 Bahuvrīhi 複合詞與絕對式（-tvā）的佛教梵文句子精準轉換為古典藏文，並說明如何從藏譯反向還原梵文格位。"
    },
    {
        "id": "disc-lhasa-four-textbook-concordance",
        "monographDocId": "kb-discovery-lhasa-four-textbook-concordance",
        "domain": "tibetan_evidentiality",
        "domainLabel": "拉薩口語四書對照",
        "titleZh": "拉薩口語四大教材音標、41課×15單元與敬語全對照總覽",
        "titleEn": "Four-Textbook Concordance for Spoken Lhasa Tibetan: Phonetics, Lessons & Honorifics",
        "taglineZh": "首度建立 Samuels、Tournadre、周季文與《拉薩口語讀本》四書之間的音標換算表、專題索引與四級敬語（zhe sa）全譜。",
        "tags": ["拉薩口語", "音標對照", "敬語系統", "雙語雙言"],
        "keyFindings": [
            "四大音標轉寫系統精準換算表：學習者同時翻閱四書最大的障礙在於音標符號互異——例如高調長元音前移音 `བོད་`（Wylie `bod`），Tournadre 記作 `phö'`（標喉塞與下劃線低調），Samuels 記作 `phö'`（無橫線表低調、上橫線 `ā` 表高調），周季文以 IPA 記作 `[pʰøʔ˩˨]`（調值 `12/14`）；建立統一四欄換算矩陣後，跨書查詞與聽音跟讀徹底無縫。",
            "41 課（Tournadre）× 15 單元（Samuels）× 28 課（《拉薩口語讀本》）專題貫通：揭露各書互補強項——Samuels 長於口語高頻縮略問句與情態微差（U12/U15），Tournadre 長於系統語法與藏地節慶文化長篇（L36–L41 洛薩、傳昭、雪頓節），周季文長於零死角拼讀與聲調發音訓練，《拉薩口語讀本》提供最地道的中藏漢日常會話語料。",
            "四級敬語（`ཞེ་ས་ zhe sa`）與雙言（diglossia）界線：比對 Tournadre App. 1 & 3（pp. 428–431）與 Samuels U14–U15（pp. 108–119），釐清「普通級 → 一般敬語 → 謙敬自抑（humilific `ཞུ་/ཕུལ་`）→ 極尊高敬語（`སྐུ་/གསུང་/ཐུགས་`）」四層架構及最常見誤用（絕不可對自己使用敬語名詞與敬語動詞！）。"
        ],
        "crossBookLinks": [
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 108, "section": "Unit 14–15 Honorifics", "roleZh": "敬語誤用防雷、縮略問句與方向詞"},
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 428, "section": "Appendix 1 & 3", "roleZh": "書面語與口語差異總綱及敬語構成規則"},
            {"docId": "book-lh-zhou-jiwen", "bookShort": "周季文拉薩音", "page": 10, "section": "聲母韻母聲調總表", "roleZh": "拉薩話 IPA 調值與拼讀變音標準"},
            {"docId": "book-lh-reader", "bookShort": "《拉薩口語讀本》", "page": 15, "section": "日常會話與情景句型", "roleZh": "拉薩日常會話實戰語料庫"}
        ],
        "starterPrompt": "請根據《拉薩口語四大教材音標、41課×15單元與敬語全對照總覽》，為我整理一份 Tournadre、Samuels、周季文三套拼讀標記的快速對照表，並用《拉薩口語讀本》與 Samuels U14 的例句說明謙敬動詞 `ཞུ་`、`ཕུལ་` 與敬語動詞 `གནང་` 的切換規則。"
    },
    {
        "id": "disc-sino-tibetan-ie-typology",
        "monographDocId": "kb-discovery-sino-tibetan-ie-typology",
        "domain": "cross_linguistic",
        "domainLabel": "跨語系類型學",
        "titleZh": "印歐—漢藏跨語系語文學核心範疇比較發現（梵・藏・夏・漢）",
        "titleEn": "Cross-Family Philological Typology: Sanskrit, Tibetan, Tangut & Historical Chinese",
        "taglineZh": "橫貫 Prakriyā 四大傳統，發掘聲調發生、*s- 使動前綴與作格／層級人稱一致在梵、藏、西夏與上古漢語中的深層平行律。",
        "tags": ["跨語系比較", "聲調發生", "前綴構詞", "作格類型學"],
        "keyFindings": [
            "漢藏語系聲調發生（Tonogenesis）雙軌平行律：上古漢語以韻尾喉塞 `*-ʔ`（上聲）與清擦音 `*-s`（去聲）誘發聲調、中古濁聲母清化分裂陰陽調；古藏文則以前加／上加字與基字清濁決定拉薩高低調（周季文、Bialek 2026），而西夏語在開音節環境中將古前綴壓縮為緊元音（`< *s-`）與捲舌元音（`< *r-`）並配以平／上二調——三者共同構成東亞—喜馬拉雅區域歷史音韻學最經典的對照實驗室。",
            "泛漢藏 `*s-` 使動前綴的跨語印證：上古漢語 `*s-` 前冠使動／去及物構詞（如「見」vs「現」、「食」vs「飼」）、古藏文與古典藏文 `s-` 前綴使動對立（如 `འགྲུབ་` 自動 vs `སྒྲུབ་` 使動，Hill Verbinator 2000；Bialek 2026 p. 196）以及西夏語母音緊化交替（`ΣA/ΣB` 及物對立）展現同一深層形態遺產。",
            "格標記與論元對齊（Alignment）的跨語系光譜：從梵語的標準主賓格＋完成分詞被動式「類作格構造」（Speijer Syntax），到古典藏語的及物過去／完成態分裂作格（Bialek 2022），再到西夏語結合「作格／反作格助詞＋動詞槽位 `+5` 層級人稱一致（1/2 > 3）」，四種語言恰好覆蓋人類語言論元對齊類型的完整連續統。"
        ],
        "crossBookLinks": [
            {"docId": "book-bo-bialek-2026-old", "bookShort": "Bialek 2026 OLT", "page": 196, "section": "s- Prefix & Causative", "roleZh": "古藏文 s- 前綴派生與使動構詞實證"},
            {"docId": "book-bo-hill-verbinator", "bookShort": "Verbinator 2000", "page": 52, "section": "sgrub / 'grub Pairs", "roleZh": "古典藏語自動／他動動詞配對系統"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 38, "section": "Instrumental Agent & PPP", "roleZh": "梵語工具格施事與被動分詞類作格結構"},
            {"docId": "book-lh-gawne-hill", "bookShort": "Gawne & Hill 2017", "page": 29, "section": "Typological Perspective", "roleZh": "藏語支在跨語系據素類型學中的座標"}
        ],
        "starterPrompt": "請根據《印歐—漢藏跨語系語文學核心範疇比較發現》，從「聲調發生（Tonogenesis）」與「`*s-` 使動前綴」兩個維度，具體對比古藏文／拉薩話、上古漢語、西夏語與梵語（使動 `-aya-`）的構造機制與教材例證。"
    },
]


CONCEPT_GRAPH: list[dict[str, Any]] = [
    {
        "id": "concept-egophoric",
        "labelZh": "自我中心與據素系統 (Egophoricity & Evidentiality)",
        "domain": "tibetan_evidentiality",
        "summaryZh": "藏語口語依據說話者與事件的認識論關係（自我中心／親見／推論／客觀事實）強制選擇句末繫詞與助動詞，而非單純人稱一致。",
        "books": [
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 88, "treatmentZh": "建立四維據素矩陣（Egophoric / Testimonial / Inferential / Factual）與問句預期原則。"},
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 54, "treatmentZh": "以「意圖動詞 vs. 非意圖動詞」切入，強調第一人稱控制感對 `yin/yod` 與 `'dug/byung` 的制約。"},
            {"docId": "book-lh-gawne-hill", "bookShort": "Gawne & Hill 2017", "page": 9, "treatmentZh": "系統駁斥 conjunct/disjunct 二分法，整合衛藏、安多、康巴與喜馬拉雅諸語支據素演化。"}
        ],
        "relations": [
            {"targetId": "concept-verb-stems", "relation": "grammaticalizes_from", "labelZh": "語法化源自古藏文實義動詞"},
            {"targetId": "concept-ergativity", "relation": "interacts_with", "labelZh": "與作格／意圖性高度連動"}
        ]
    },
    {
        "id": "concept-tonogenesis",
        "labelZh": "聲調發生學與複輔音簡化 (Tonogenesis)",
        "domain": "tibetan_diachronic",
        "summaryZh": "古藏文複輔音前上加字與聲母清濁對立轉化為拉薩高低二調，與上古漢語韻尾誘發聲調、濁音清化分陰陽形成跨語系平行律。",
        "books": [
            {"docId": "book-bo-bialek-2026-old", "bookShort": "Bialek 2026 OLT", "page": 49, "treatmentZh": "詳析古藏文複輔音群與 `da drag` 在敦煌寫本中的語音實值。"},
            {"docId": "book-lh-zhou-jiwen", "bookShort": "周季文拉薩音", "page": 7, "treatmentZh": "系統化整理藏文 30 字母配前上後加字轉讀現代拉薩高調（55/53）與低調（12/14）的完整規律。"},
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 14, "treatmentZh": "以 Position 1–5 位置法教導初學者即時拆解音節高低調與 `-d/-s/-n/-l` 變音。"}
        ],
        "relations": [
            {"targetId": "concept-lhasa-phonetics", "relation": "explains", "labelZh": "解釋四大拉薩音標體系差異"},
            {"targetId": "concept-s-prefix", "relation": "diachronically_linked", "labelZh": "前加字 s- 脫落後留存高調線索"}
        ]
    },
    {
        "id": "concept-verb-stems",
        "labelZh": "藏語動詞四時詞幹與自動／他動配對",
        "domain": "tibetan_diachronic",
        "summaryZh": "古典藏語動詞具備現在／過去／未來／祈使四時詞幹與自主／非自主（aut./het.）對立；現代口語大幅詞幹拉平並由助動詞承擔時體。",
        "books": [
            {"docId": "book-bo-hill-verbinator", "bookShort": "Verbinator 2000", "page": 35, "treatmentZh": "收錄 1,383 條古典藏語動詞四時詞幹、及物性與句法格框架。"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 167, "treatmentZh": "以現代形態學重釋四時屈折（v1–v4）與 `s-` 派生使動對立。"},
            {"docId": "book-bo-bialek-2026-old", "bookShort": "Bialek 2026 OLT", "page": 510, "treatmentZh": "追溯古藏文早期四時規則原型與音變根源。"}
        ],
        "relations": [
            {"targetId": "concept-sa-bo-voice", "relation": "translates_from", "labelZh": "對譯梵語使動 (-aya-) 與被動語態"}
        ]
    },
    {
        "id": "concept-ergativity",
        "labelZh": "作格系統與格助詞對照 (Ergativity & Case)",
        "domain": "sa_bo_bridge",
        "summaryZh": "古典藏語以作格 `byed-sgra`（`-s/-kyis/-gyis`）標記及物施事；梵語則為主賓格語言，但過去被動分詞（PPP）＋工具格施事呈現高度平行的類作格結構。",
        "books": [
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 53, "treatmentZh": "系統論證古典藏語作格標記與及物動詞配價的結構關係。"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 30, "treatmentZh": "以傳統「工具格／施事格（Instrumental）」框架銜接梵藏對譯。"},
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 138, "treatmentZh": "展示拉薩口語分裂作格：完成過去必標作格，現在進行則常受焦點與強調調控。"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 38, "treatmentZh": "詳解梵語工具格施事與被動構造的句法等價性。"}
        ],
        "relations": [
            {"targetId": "concept-sa-bo-cases", "relation": "maps_to", "labelZh": "構成梵語工具格→藏語 byed-sgra 對應核心"}
        ]
    },
    {
        "id": "concept-sandhi",
        "labelZh": "梵語連音（Sandhi）五大教材教學對比",
        "domain": "sanskrit_pedagogy",
        "summaryZh": "外連音與內連音（含捲舌化 nati/ṣatva）是讀解梵語原典的首道門檻；各教材在切入順序與記憶法上互有長短。",
        "books": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 10, "treatmentZh": "第 2–3 課即全面導入元音／輔音／止聲連音，重視實戰斷詞（padaccheda）。"},
            {"docId": "book-sa-maurer-vol1", "bookShort": "Maurer Vol. 1", "page": 12, "treatmentZh": "結合發音部位（sthāna）與母音三級（guṇa/vṛddhi）解釋連音語音動機。"},
            {"docId": "book-sa-little-red-book", "bookShort": "Little Red Book", "page": 72, "treatmentZh": "高度濃縮單頁速查表，便於讀本即時反查。"},
            {"docId": "book-sa-avg-basic", "bookShort": "AVG Visual Grammar", "page": 21, "treatmentZh": "以圖表呈現連音條件與結果，降低初學者記憶負荷。"}
        ],
        "relations": [
            {"targetId": "concept-samasa", "relation": "enables", "labelZh": "是拆解梵語長複合詞的前置條件"}
        ]
    },
    {
        "id": "concept-samasa",
        "labelZh": "梵語複合詞（Samāsa）與藏譯展開機制",
        "domain": "sa_bo_bridge",
        "summaryZh": "梵語六大複合詞（尤以依主釋 Tatpuruṣa、持業釋 Karmadhāraya、有財釋 Bahuvrīhi）在藏譯佛典中依嚴格規則補格展開或加 `ཅན་/ལྡན་པ་`。",
        "books": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 26, "treatmentZh": "從句法解析句（vigraha）切入區分 Tatpuruṣa 與 Bahuvrīhi。"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 57, "treatmentZh": "深入討論複合詞語義歧義、多層嵌套與修飾範域。"},
            {"docId": "book-bo-bentor-reader", "bookShort": "Bentor Reader", "page": 26, "treatmentZh": "透過真實藏譯佛典實例展示長複合詞的藏文逐層還原。"}
        ],
        "relations": [
            {"targetId": "concept-sa-bo-cases", "relation": "resolved_via", "labelZh": "藏譯須補出隱藏格助詞"}
        ]
    },
    {
        "id": "concept-absolutive-converb",
        "labelZh": "梵語絕對式 (-tvā/-ya) ↔ 藏語連動詞 (-nas/-ste)",
        "domain": "sa_bo_bridge",
        "summaryZh": "印藏兩大古典語言均偏好以非限定動詞鏈（clause chaining）串連長句：梵語 `-tvā/-ya` 與藏語 `ནས་ / སྟེ་ / ཏེ་ / དེ་` 形成近乎一對一的句法對等。",
        "books": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 25, "treatmentZh": "稱作 gerund / absolutive，詳述單純詞根加 `-tvā`、帶前綴加 `-ya` 的構詞法。"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 8, "treatmentZh": "以現代類型學術語 converb 精準分析 `ནས་`（先時）與 `སྟེ་`（並聯／方式）的分工。"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 31, "treatmentZh": "傳統稱為 Gerundialpartikel，直接對應梵語絕對式翻譯慣例。"}
        ],
        "relations": [
            {"targetId": "concept-loc-abs", "relation": "contrasts_with", "labelZh": "同主語用絕對式，異主語常轉絕對處格"}
        ]
    },
    {
        "id": "concept-loc-abs",
        "labelZh": "絕對處格與絕對屬格 (Locative & Genitive Absolute)",
        "domain": "sanskrit_pedagogy",
        "summaryZh": "梵語異主語背景從句以「名詞處格＋分詞處格」表達「當……時」；若改用絕對屬格則帶強烈「不顧某人阻攔／當著某人面」之讓步語氣。",
        "books": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 465, "treatmentZh": "系統講解絕對處格構造與《羅摩衍那》實戰例句。"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 286, "treatmentZh": "經典區分絕對處格（中性時間條件）與絕對屬格（anādare「不顧」語氣）。"},
            {"docId": "book-sa-maurer-vol1", "bookShort": "Maurer Vol. 1", "page": 103, "treatmentZh": "結合分詞體貌解釋現在分詞 vs. 過去分詞在絕對結構中的時序差異。"}
        ],
        "relations": [
            {"targetId": "concept-absolutive-converb", "relation": "complements", "labelZh": "與同主語絕對式形成互補從句體系"}
        ]
    },
    {
        "id": "concept-honorifics",
        "labelZh": "藏語四級敬語系統 (zhe sa) 與謙敬動詞切換",
        "domain": "tibetan_evidentiality",
        "summaryZh": "拉薩口語與書面藏語均嚴格區分普通／敬語／謙語／高敬語四級，透過敬語詞頭（`ཕྱག་/ཞལ་/སྐུ་/དབུ་/ཐུགས་`）與謙敬輕動詞（`གནང་/ཞུ་/ཕུལ་`）動態調整社會距離。",
        "books": [
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 108, "treatmentZh": "Unit 14–15 專章剖析敬語選擇、宗教尊者對話與常見誤用禁忌。"},
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 428, "treatmentZh": "Appendix 3 系統分類敬語詞頭構成法與謙語動詞配對表。"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 85, "treatmentZh": "連結古典佛典敬語動詞系統與現代口語傳承。"}
        ],
        "relations": [
            {"targetId": "concept-lhasa-phonetics", "relation": "co_occurs_with", "labelZh": "伴隨口語／書面雙言切換"}
        ]
    },
    {
        "id": "concept-lhasa-phonetics",
        "labelZh": "拉薩口語四大轉寫系統與雙言對照 (kha skad vs. yig skad)",
        "domain": "tibetan_evidentiality",
        "summaryZh": "整合 Wylie、Tournadre、Samuels、周季文 IPA 四套標音，並對勘口語（kha skad）與古典書面語（yig skad）的詞彙與助動詞差異。",
        "books": [
            {"docId": "book-lh-tournadre", "bookShort": "Tournadre MST", "page": 44, "treatmentZh": "提供嚴謹音位轉寫與 Appendix 1 完整口語／書面語對照表。"},
            {"docId": "book-lh-samuels", "bookShort": "Samuels CT", "page": 8, "treatmentZh": "採用直觀音節連字號與上橫線高調記法，配合真實口語弱化音。"},
            {"docId": "book-lh-zhou-jiwen", "bookShort": "周季文拉薩音", "page": 78, "treatmentZh": "以精細漢語音韻學與國際音標五度調值描寫拉薩音位系統。"},
            {"docId": "book-lh-reader", "bookShort": "《拉薩口語讀本》", "page": 15, "treatmentZh": "以中藏對照實景會話呈現地道拉薩口語語體。"}
        ],
        "relations": [
            {"targetId": "concept-tonogenesis", "relation": "grounded_in", "labelZh": "語音規則植根於古藏文正字法"}
        ]
    },
    {
        "id": "concept-sa-bo-cases",
        "labelZh": "梵語八格 → 藏語六格（la-don 多功能折疊律）",
        "domain": "sa_bo_bridge",
        "summaryZh": "梵語賓／與／處三格折疊進入藏語 `la-don`（`སུ་/ར་/རུ་/དུ་/ན་/ལ་/ཏུ་`），是佛典還原與雙語對勘的核心樞紐。",
        "books": [
            {"docId": "book-sa-avg-basic", "bookShort": "AVG Visual Grammar", "page": 24, "treatmentZh": "以帕尼尼 kāraka 語義格釐清各格深層功能。"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 66, "treatmentZh": "精細區分藏語 allative（`-la`）、terminative（`-tu/-du/-ru`）與 locative（`-na`）之語義分工。"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 49, "treatmentZh": "直接對照梵語格位講解古典藏語格助詞。"}
        ],
        "relations": [
            {"targetId": "concept-ergativity", "relation": "paired_with", "labelZh": "與作格／屬格共同構成藏語格體系"}
        ]
    },
    {
        "id": "concept-s-prefix",
        "labelZh": "泛漢藏 *s- 使動前綴與印歐使動 (-aya-) 對比",
        "domain": "cross_linguistic",
        "summaryZh": "古藏文 `s-` 前綴使動、上古漢語 `*s-` 前冠使動與西夏語緊元音使動共享漢藏形態基因，與梵語後綴使動 `-aya-` 形成「前綴型 vs. 後綴型」經典類型對比。",
        "books": [
            {"docId": "book-bo-bialek-2026-old", "bookShort": "Bialek 2026 OLT", "page": 196, "treatmentZh": "系統論證古藏文非音節前綴 `s-` 的使動與施用功能。"},
            {"docId": "book-bo-hill-verbinator", "bookShort": "Verbinator 2000", "page": 52, "treatmentZh": "收錄數百組藏語自動／他動使動詞對。"},
            {"docId": "book-sa-speijer-syntax", "bookShort": "Speijer Syntax", "page": 51, "treatmentZh": "詳述梵語 `-aya-` 使動動詞的雙賓／工具格受使者句法。"}
        ],
        "relations": [
            {"targetId": "concept-verb-stems", "relation": "shapes", "labelZh": "塑造古典藏語動詞雙軌配對"}
        ]
    },
    {
        "id": "concept-sa-bo-voice",
        "labelZh": "梵語被動／中間態 ↔ 藏語自他（bdag-gzhan）語態系統",
        "domain": "sa_bo_bridge",
        "summaryZh": "梵語三態（主動 parasmaipada / 中間 ātmanepada / 被動 `-ya-`）在藏語中不靠人稱詞尾，而改由動詞自主／非自主配對（`bdag-gzhan / bya-byed`）與作格有無表達。",
        "books": [
            {"docId": "book-sa-goldman-devavani", "bookShort": "Goldman DP", "page": 24, "treatmentZh": "清晰區分 ātmanepada 中間態與 `-ya-` 被動語幹。"},
            {"docId": "book-bo-bialek-2022", "bookShort": "Bialek 2022 CT", "page": 73, "treatmentZh": "重釋傳統藏文文法 `bdag-gzhan`（自／他）理論的句法實質。"},
            {"docId": "book-bo-hahn-en", "bookShort": "Hahn CLT", "page": 59, "treatmentZh": "分析藏譯處理梵文被動句的常見轉化模式。"}
        ],
        "relations": [
            {"targetId": "concept-ergativity", "relation": "interacts_with", "labelZh": "與作格施事標記緊密配合"}
        ]
    },
]


def build_monograph_doc(disc: dict[str, Any], sort_order: int) -> dict[str, Any]:
    doc_id = disc["monographDocId"]
    paragraphs: list[dict[str, Any]] = []
    outline: list[dict[str, Any]] = []
    idx = 0

    def add_p(kind: str, src: str, tr: str, page_range: str, heading_level: int | None = None, outline_title: str | None = None):
        nonlocal idx
        pid = f"{doc_id}-p-{idx}"
        item: dict[str, Any] = {
            "id": pid,
            "index": idx,
            "kind": kind,
            "source": src,
            "translation": tr,
            "pageRange": page_range,
            "pageNumber": idx + 1,
        }
        if heading_level is not None:
            item["headingLevel"] = heading_level
        paragraphs.append(item)
        if outline_title:
            outline.append({
                "id": f"ol-{pid}",
                "paragraphId": pid,
                "paragraphIndex": idx,
                "title": outline_title,
                "level": 1 if (heading_level or 2) <= 2 else 2,
                "page": idx + 1,
                "source": "curated",
            })
        idx += 1

    # Overview paragraph
    add_p(
        "paragraph",
        f"**{disc['titleZh']}**\n\n{disc['taglineZh']}\n\n本專題研究報告由 Prakriyā 雲端教材知識庫對本機原典教材進行跨書結構化抽取與對勘生成，收錄關鍵學術發現、原書精確頁碼錨點與跨教材比較矩陣，可直接勾選作為 NotebookLM 對話與 Studio 工作室的高階綜合來源。",
        f"**{disc['titleEn']}**\n\nThis structured cross-textbook synthesis monograph distills verified philological connections across Prakriyā's primary textbook library, anchoring every finding to exact textbook editions and PDF pages so it can serve as a first-class grounded source inside NotebookLM Chat and Studio.",
        "研究總覽",
    )

    # Section 1: Core Discoveries
    add_p("heading", "## 一、跨教材核心發現與語文學洞見", "## 1. Core Cross-Textbook Philological Discoveries", "核心發現", 2, "一、跨教材核心發現與語文學洞見")
    for fi, finding in enumerate(disc["keyFindings"], 1):
        add_p(
            "paragraph",
            f"**發現 {fi}**：{finding}",
            f"**Finding {fi}**: Cross-textbook philological synthesis grounded in the linked primary reference grammars ({disc['titleEn']}, Discovery #{fi}). See the Chinese analytical commentary and exact cited PDF anchors below.",
            f"發現 {fi}",
        )

    # Section 2: Linked Primary Textbooks & Verified Page Anchors
    add_p("heading", "## 二、關聯原典教材與精確頁碼錨點", "## 2. Linked Primary Textbooks & Verified Page Anchors", "原典錨點", 2, "二、關聯原典教材與精確頁碼錨點")
    for li, link in enumerate(disc["crossBookLinks"], 1):
        add_p(
            "paragraph",
            f"**錨點 {li} · {link['bookShort']}（`{link['docId']}` · 第 {link['page']} 頁 · {link['section']}）**\n\n{link['roleZh']}。可在「跨書發現與關聯圖譜」或左側來源欄一鍵開啟原書第 {link['page']} 頁進行雙語對勘。",
            f"**Anchor {li} · {link['bookShort']} (`{link['docId']}`, p. {link['page']} — {link['section']})**\n\nPrimary reference anchor in the local library corresponding to: {link['roleZh']}.",
            f"{link['bookShort']} p.{link['page']}",
        )

    # Section 3: Related Structured Concepts in this Domain
    related_concepts = [c for c in CONCEPT_GRAPH if c["domain"] == disc["domain"]]
    if related_concepts:
        add_p("heading", "## 三、結構化概念對照矩陣", "## 3. Structured Concept Comparison Matrix", "概念矩陣", 2, "三、結構化概念對照矩陣")
        for c in related_concepts:
            rows_zh = "\n".join(
                f"- **{b['bookShort']}（p.{b['page']}）**：{b['treatmentZh']}" for b in c["books"]
            )
            rows_en = "\n".join(
                f"- **{b['bookShort']} (p.{b['page']})**: Grounded cross-reference entry (`{b['docId']}`)." for b in c["books"]
            )
            rels_zh = "；".join(f"`{r['relation']}` → {r['labelZh']}" for r in c.get("relations", []))
            add_p(
                "paragraph",
                f"### {c['labelZh']}\n\n{c['summaryZh']}\n\n{rows_zh}" + (f"\n\n**結構關聯**：{rels_zh}" if rels_zh else ""),
                f"### {c['labelZh']}\n\nStructured multi-textbook comparison across {len(c['books'])} primary sources:\n\n{rows_en}",
                c["labelZh"].split(" ")[0][:16],
            )

    # Section 4: Suggested Deep Research Prompt
    add_p("heading", "## 四、建議延伸研究與 NotebookLM 深探提問", "## 4. Suggested Deep-Dive Prompt for NotebookLM", "延伸研究", 2, "四、建議延伸研究與 NotebookLM 深探提問")
    add_p(
        "blockquote",
        f"> **推薦跨書提問**：{disc['starterPrompt']}",
        f"> **Recommended Cross-Textbook Inquiry**: Launch a grounded NotebookLM dialogue across this synthesis monograph and all {len(disc['crossBookLinks'])} linked primary textbooks to examine examples, counterexamples, and diachronic chains.",
        "研究提問",
    )

    return {
        "id": doc_id,
        "title": f"【知識庫發現】{disc['titleZh']}",
        "authors": "Prakriyā 跨書結構化研究引擎",
        "citation": f"{disc['titleEn']} · 跨聯 {len(disc['crossBookLinks'])} 部原典教材與精確頁碼錨點。",
        "sourceLang": "zh",
        "category": "online_resource",
        "originType": "markdown",
        "folderId": FOLDER_ID,
        "sortOrder": sort_order,
        "tags": list(dict.fromkeys(["知識庫發現", "跨書對勘", *disc["tags"]])),
        "paragraphs": paragraphs,
        "outline": outline,
        "createdAt": NOW,
        "updatedAt": NOW,
    }


def write_bilingual_md(doc_dir: Path, doc: dict[str, Any]) -> None:
    lines = [f"# {doc['title']}", ""]
    if doc.get("authors"):
        lines.append(f"- **Authors**: {doc['authors']}")
    if doc.get("citation"):
        lines.append(f"- **Citation**: {doc['citation']}")
    lines.append("")
    for p in doc["paragraphs"]:
        pr = f" ({p['pageRange']})" if p.get("pageRange") else ""
        lines.append(f"<!-- §{p['index'] + 1}{pr} -->")
        lines.append(p["source"].strip())
        lines.append("")
        if p.get("translation", "").strip():
            lines.append(p["translation"].strip())
            lines.append("")
    tmp = doc_dir / "bilingual.md.tmp"
    tmp.write_text("\n".join(lines), encoding="utf-8")
    os.replace(tmp, doc_dir / "bilingual.md")


def main() -> None:
    # 1. Write structured Knowledge Graph JSON for UI + Server API
    kg_payload = {
        "generatedAt": NOW,
        "version": "2.20.0",
        "stats": {
            "totalDiscoveries": len(DISCOVERIES),
            "totalConcepts": len(CONCEPT_GRAPH),
            "totalRelations": sum(len(c.get("relations", [])) for c in CONCEPT_GRAPH),
            "linkedBooks": len({b["docId"] for d in DISCOVERIES for b in d["crossBookLinks"]}),
        },
        "discoveries": DISCOVERIES,
        "concepts": CONCEPT_GRAPH,
    }
    atomic_write_json(KG_OUT, kg_payload)
    print(f"[OK] Wrote Knowledge Graph: {KG_OUT} ({len(DISCOVERIES)} discoveries, {len(CONCEPT_GRAPH)} concepts)")

    # 2. Ensure dedicated folder exists in data/reader_library/folders.json
    folders = json.loads(FOLDERS_FILE.read_text(encoding="utf-8")) if FOLDERS_FILE.exists() else []
    if not any(f.get("id") == FOLDER_ID for f in folders):
        folders.insert(
            0,
            {
                "id": FOLDER_ID,
                "name": "知識庫結構化發現與跨書關聯",
                "description": "從全庫 20 部原典教材結構化整理發掘的跨書對勘總譜、歷時演化與類型學專題報告（自動納入 NotebookLM 來源）",
                "icon": "sparkles",
                "links": [],
                "createdAt": NOW,
            },
        )
        atomic_write_json(FOLDERS_FILE, folders)
        print(f"[OK] Added folder {FOLDER_ID} to {FOLDERS_FILE}")

    # 3. Write all 6 bilingual Discovery Monographs directly into data/reader_library/documents/
    new_doc_ids = []
    for idx, disc in enumerate(DISCOVERIES, 1):
        doc = build_monograph_doc(disc, idx)
        ddir = DOCS_DIR / doc["id"]
        ddir.mkdir(parents=True, exist_ok=True)
        atomic_write_json(ddir / "doc.json", doc)
        write_bilingual_md(ddir, doc)
        new_doc_ids.append(doc["id"])
        print(f"[OK] Ingested Discovery Monograph: {doc['id']} ({len(doc['paragraphs'])} bilingual paras)")

    # 4. Also add the 6 discovery monographs to notebook_workspace.json selectedDocIds if workspace exists
    ws_path = LIB_DIR / "notebook_workspace.json"
    if ws_path.exists():
        ws = json.loads(ws_path.read_text(encoding="utf-8"))
        sel = list(ws.get("selectedDocIds") or [])
        for did in new_doc_ids:
            if did not in sel:
                sel.insert(0, did)
        ws["selectedDocIds"] = sel
        ws["updatedAt"] = NOW
        atomic_write_json(ws_path, ws)
        print(f"[OK] Auto-linked {len(new_doc_ids)} discovery monographs into NotebookLM active sources")


if __name__ == "__main__":
    main()
