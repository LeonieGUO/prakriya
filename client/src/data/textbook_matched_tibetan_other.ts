import type { UnitTextbookBundle } from './textbook_matched_types';

/**
 * Multi-Textbook Matched Examples, Readings & Exercises for:
 * - Old Literary Tibetan (bo-ot-u01..u20) — Joanna Bialek《Old Literary Tibetan》(Brill, 2026, Ch. 1–20)
 * - Modern Lhasa Spoken Tibetan (bo-lh-u01..u15) — Samuels《Colloquial Tibetan》U1–U15, Tournadre & Dorje《Manual of Standard Tibetan》, Gawne & Hill (2017), 周季文《拉薩音》
 * - Sanskrit–Tibetan Bridge (bridge-u01..u02) — LuoHong, Bandeng_SKT2025, Bialek2022, Bentor
 */
export const TEXTBOOK_MATCHED_TIBETAN_OTHER: Record<string, UnitTextbookBundle> = {
  // =========================================================================
  // OLD LITERARY TIBETAN (bo-ot-u01..u20 — BIALEK 2026 CH. 1–20)
  // =========================================================================
  'bo-ot-u01': {
    unitId: 'bo-ot-u01',
    examples: [
      {
        id: 'boot1-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 1 Manuscripts & Microstructure p.25–59 (PDF p.61)',
        readerPage: 61,
        script: 'OTA-I (PT 1288 + IOL Tib J 750) · OTA-II (Or.8212/187) · OTA-III (Dx 12851v) · 結尾公式 ལོ་གཆིག (lo gčig)',
        translit: 'PT 1288 (641–655) + IOL Tib J 750 (655–747) · Or.8212/187 (743–765) · Dx 12851v',
        translationZh: '《吐蕃大事紀年》三大傳本系統與每年條目固定結語「計一年」',
        analysisZh: 'Bialek 2026 第 1 章透過互校四件敦煌寫本，證明 OTA 並非單人著作，而是跨越 114 年的吐蕃官署逐年檔案彙編成 α-version 母本後再經地方抄寫。',
      },
    ],
    readings: [
      {
        id: 'boot1-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 1–2 Old Tibetan Annals PT 1288 (PDF p.78)',
        readerPage: 78,
        titleZh: 'Bialek 2026 吐蕃《大事紀年》開篇官職與古正字實演（PT 1288）',
        linkedTopics: ['OTA-I 編年格式', 'da drag 存古', '吐蕃大相頭銜'],
        rawGloss: `\\num (OT1.B1)
\\ex 敦煌吐蕃《大事紀年》(PT 1288 · Bialek 2026 語料)
\\gla བཙན་པོ་ ཁྲི་སྲོང་རྩན་ གྱྀས་ བློན་ཆེ་ མགར་སྟོང་རྩན་ ཡུལ་ཟུང་ བསྐོསད་ ཏོ །
\\glb btsan.po khri.srong.rtsan gyIs blon.che mgar.stong.rtsan yul.zung bskosd to |
\\glc 贊普 赤松贊 ERG 大相 噶爾東贊 域松 任命.PST SFP |
\\ft 贊普松贊干布任命噶爾·東贊域松為大相。`,
        walkthroughZh: '在單句吐蕃史料裡一次辨認三項古寫本指紋：① 反寫 gi gu（`gyIs`）；② 顯性 `da drag`（`bskosd`）支配 `to`；③ 吐蕃專有官職 `bcan po`（贊普）與 `blon čhe`（大論）。',
      },
    ],
    exercises: [
      {
        id: 'boot1-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 1 Stemma & Dating Check (PDF p.95)',
        readerPage: 95,
        kind: 'mcq',
        linkedTopicZh: 'OTA 三大傳本寫本編號辨識',
        promptZh: '《吐蕃大事紀年》第二傳本（OTA-II，記載 743–765 CE）的英國圖書館寫本編號是？',
        options: ['Or.8212/187', 'PT 1288', 'IOL Tib J 750', 'Dx 12851v'],
        answer: 'Or.8212/187',
        explanationZh: 'PT 1288 + IOL Tib J 750 屬 OTA-I；Or.8212/187 屬 OTA-II；Dx 12851v 屬 OTA-III。',
      },
    ],
  },

  'bo-ot-u02': {
    unitId: 'bo-ot-u02',
    examples: [
      {
        id: 'boot2-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 2 PT 1288 ll.11–12 p.63 (PDF p.100)',
        readerPage: 100,
        script: 'བཙན་མོ་མུན་ཆང་ཀོང་ཅོ། མགར་སྟོང་རྩན་ཡུལ་ཟུང་གྱྀས་སྤྱན་དྲངས་ཏེ་བོད་ཡུལ་དུ་གཤེགས་སོ།',
        translit: 'bcan+mo mun_čhaṅ koṅ_čo / mgar stoṅ_rcan yul_zuṅ=gyīs spyan+draṅste bod+yul=du gśegso /',
        translationZh: '（642/3 年）贊蒙文成公主由噶爾·東贊域松迎請，蒞臨吐蕃之地。',
        analysisZh: '完整對照 Bialek 第 2 章五種語素界標：`bcan+mo`（`+` 派生幹）、`mun_čhaṅ`（`_` 單一專名）、`yul_zuṅ=gyīs`（`=` 附著詞素）、`gśegso`（`:` 融合終結尾）。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot2-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 2 Morphological Annotation Conventions (PDF p.98)',
        readerPage: 98,
        kind: 'parse',
        linkedTopicZh: '解讀 Bialek 2026 形態標注語素界標',
        promptZh: '說明 Bialek 第 2 章標注 `bśīg=go` 與 `bkumo` (`pfv:kill:fnl`) 兩者在符號上分別標示了什麼拼寫差異？',
        stimulusScript: 'བཤྀག་གོ (bśīg=go) vs. བཀུམོ (bkumo)',
        answer: 'bśīg=go 以音節點分寫（附著 `=`），bkumo 則將動詞尾 -m 與終結附著 -o 連寫融合（`:`）',
        explanationZh: 'Bialek 用 `=` 標明獨立分寫的附著詞素，用 `:` 標明書寫上已融合為單一音節的形態邊界！',
      },
    ],
  },

  'bo-ot-u03': {
    unitId: 'bo-ot-u03',
    examples: [
      {
        id: 'boot3-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 3 Text Grammar Introduction p.157–163 (PDF p.193)',
        readerPage: 193,
        script: '「人們既不那樣說話，也不那樣思考，他們只是那樣書寫。」(Goody 2000: 113)',
        translit: 'Text Grammar = Corpus-driven systemic description of Old Literary Tibetan',
        translationZh: '文本語法：立足真實傳世書面語料，揭示音、詞、句、篇的有機關聯',
        analysisZh: '第 3 章確立全書 Part 2 治學總綱：書面語擁有獨立於口語的結構規範，研究死語言必須以封閉真實語料（OTA）為唯一出發點。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot3-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 3 Methodology Review (PDF p.195)',
        readerPage: 195,
        kind: 'mcq',
        linkedTopicZh: '文本語法的系統觀',
        promptZh: 'Bialek 2026 引用 Givón「語法子系統猶如生物體器官」的比喻，意在強調？',
        options: [
          '音韻、形態、句法與篇章彼此高度連動，不可割裂孤立描寫',
          '古藏語語法只須背誦單詞表',
          '所有藏語方言的語法完全一致',
          '語法研究不必參考原始寫本',
        ],
        answer: '音韻、形態、句法與篇章彼此高度連動，不可割裂孤立描寫',
        explanationZh: '例如 `da drag` 同時關聯正字（Ch.5）、形態音位（Ch.8）與動詞完成幹（Ch.11）。',
      },
    ],
  },

  'bo-ot-u04': {
    unitId: 'bo-ot-u04',
    examples: [
      {
        id: 'boot4-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 4 Script & Phonetics p.164, 253 (PDF p.200, 290)',
        readerPage: 200,
        script: '晚期笈多／悉曇體藍本 → 820s 始定型 30 字母序（w 插入 ཛ 與 ཞ 間）',
        translit: 'PT 2169 / PT 3601 foliation (820s–840s) → terminus ante quem for Sum ču pa 30-letter order',
        translationZh: '從敦煌《大般若經》葉碼序考訂《三十頌》三十字母定型於 9 世紀 20 年代',
        analysisZh: '此考證直接打破「吞彌桑布扎於 7 世紀一次寫定《三十頌》」的傳統傳說，展示古文書學對語法史的強大檢證力。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot4-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 4 Alphabet Ordering Drill (PDF p.289)',
        readerPage: 289,
        kind: 'mcq',
        linkedTopicZh: '古藏文字母來源與排序演變',
        promptZh: 'Bialek 第 4 章指出藏文字母創制的直接印度文字模型是？',
        options: ['晚期笈多體與悉曇體（Late Gupta & Siddhamātṛkā）', '現代天城體（Devanāgarī）', '南印度泰米爾文', '波斯阿拉伯字母'],
        answer: '晚期笈多體與悉曇體（Late Gupta & Siddhamātṛkā）',
        explanationZh: '參見 van Schaik (2011) 與 Bialek 2026 Ch. 4 p.164，7 世紀吐蕃直接取法北印度晚期笈多／悉曇體。',
      },
    ],
  },

  'bo-ot-u05': {
    unitId: 'bo-ot-u05',
    examples: [
      {
        id: 'boot5-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 5 Table 68 OLT vs. CT Orthography p.282 (PDF p.319)',
        readerPage: 291,
        script: 'གཆིག (CT གཅིག) · མྱི་ / མྱེད (CT མི་ / མེད) · མདའད (CT མདད) · གྱུརད་ཏོ (CT གྱུར་ཏོ)',
        translit: 'gčhig · myi / myed · mdaɣd · gyurd to · phagi (CT phag gi)',
        translationZh: 'Bialek Table 68 典型古藏語正字標本（前加配送氣、唇音顎化、-ɣ 後加綴、da drag、附著連寫）',
        analysisZh: '第 5 章系統論證：古藏語並非「拼寫混亂」，而是遵循一套比古典藏語更貼近早期吐蕃語音的嚴整正字規範！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot5-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 5 Orthography Conversion Drill (PDF p.318)',
        readerPage: 318,
        kind: 'transform',
        linkedTopicZh: '古藏語寫本拼寫 → 標準古典藏語轉寫',
        promptZh: '將下列敦煌古藏語詞形還原為標準古典藏語拼寫：`མྱི་མྱེད་པ`、`གསོལད་ཏོ`、`བསྟནད་པ`、`དམྱིག`',
        stimulusScript: 'མྱི་མྱེད་པ · གསོལད་ཏོ · བསྟནད་པ · དམྱིག',
        answer: 'མི་མེད་པ · གསོལ་ཏོ · བསྟན་པ · མིག',
        answerScript: 'མི་མེད་པ · གསོལ་ཏོ · བསྟན་པ · མིག',
        explanationZh: '去唇音顎化 `my- → m-`（並去掉古前加 `d-` 於 `dmyig → mig`），刪去已不書寫的 `da drag` `-d`（古典 `gsol to` 仍遺留 `to`）。',
      },
    ],
  },

  'bo-ot-u06': {
    unitId: 'bo-ot-u06',
    examples: [
      {
        id: 'boot6-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 6 Phonology & Table 82 p.310–311 (PDF p.347)',
        readerPage: 347,
        script: 'ཀོང་ཅོ (MC 公主) · ཁ་གན (OTurk 可汗) · ག་ཏུན (OTurk 可敦) · 中古伊朗語尾 -ɣ → OLT -g',
        translit: 'koṅ čo · kha gan · ga tun · MI -ɣ → OLT -g',
        translationZh: 'OTA 外來專名對音（中古漢語、古突厥語、中古伊朗語）與韻尾 -ɣ 零音值證據',
        analysisZh: '透過 Table 82 跨語系對音，不僅能重建 7–8 世紀吐蕃音位系統，更一舉證明音節尾 `-ɣ` 純作開音節佔位符號！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot6-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 6 Loanword Phonotactics Check (PDF p.348)',
        readerPage: 348,
        kind: 'mcq',
        linkedTopicZh: '外來人名破例音群',
        promptZh: '在 OTA 中，為了盡量貼近外語原音，哪類外來詞最常出現藏語本土絕不容許的罕見複輔音群（如 `ɣgw-`, `hyw-`, `myw-`）？',
        options: ['外來人名（Personal Names）', '日常飲食普通名詞', '本土動詞詞根', '格附著詞素'],
        answer: '外來人名（Personal Names）',
        explanationZh: 'Bialek §6.4.2 指出：地名與族稱較快同化於本土音節配列，唯獨人名力求忠實摹寫外語讀音而破例出現超常輔音群！',
      },
    ],
  },

  'bo-ot-u07': {
    unitId: 'bo-ot-u07',
    examples: [
      {
        id: 'boot7-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 7 Word Classes & Clitics p.342–346 (PDF p.382)',
        readerPage: 382,
        script: '敬語類詞：སྤྱན (spyan) · ཕྱག (phyag) · དབུ (dbu) ｜ 附著詞素：=gyis, =la, =du, =ni',
        translit: 'Honorific Classifiers + Transcategorial Case Clitics & Discourse Clitics',
        translationZh: '古藏語敬語類詞與跨範疇附著詞素系統',
        analysisZh: 'Bialek 強調格附著詞素（Case Clitics）掛在整個 NP 末尾（群屈折），絕不改變名詞自身詞形，且能直接接於動詞充當副動詞標記。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot7-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 7 Clitics Classification (PDF p.383)',
        readerPage: 383,
        kind: 'mcq',
        linkedTopicZh: '格附著詞素 vs. 篇章附著詞素',
        promptZh: '在 Bialek 2026 第 7 章的詞類分類中，`=ni`（焦點/話題）與 `=kyaṅ`（添加）歸屬於哪一類？',
        options: ['篇章附著詞素（Discourse Clitics）', '動詞四幹屈折詞綴', '敬語類詞（Honorific Classifiers）', '數詞量詞'],
        answer: '篇章附著詞素（Discourse Clitics）',
        explanationZh: '第 7 章 §7.10 將附著詞素清晰二分：格附著詞素（Case Clitics）與篇章附著詞素（Discourse Clitics）。',
      },
    ],
  },

  'bo-ot-u08': {
    unitId: 'bo-ot-u08',
    examples: [
      {
        id: 'boot8-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 8 Morphonology Summary p.370 (PDF p.407)',
        readerPage: 407,
        script: '響音尾 (-ŋ/-n/-m/-r/-l/-V/-ɣ) → =źiṅ / =gyi ｜ 阻音尾 (-g/-d/-b/-s) → =čiṅ / =śiṅ / =kyi',
        translit: 'Sonorants vs. Obstruents boundary + complete assimilation after -s (=su, =śiṅ)',
        translationZh: '附著詞素形態音位同化大律：響音 vs. 阻音分界與 -s 尾完全同化',
        analysisZh: '掌握響音 vs. 阻音這條總分水嶺，再記住 `-ɣ` 表現完全等同元音，古藏語幾乎所有助詞變體都能推導而非死記！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot8-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 8 Clitic Assimilation Quiz (PDF p.406)',
        readerPage: 406,
        kind: 'mcq',
        linkedTopicZh: '韻尾 `-s` 與 `-ɣ` 的形態音位表現',
        promptZh: '依 Bialek 2026 第 8 章（p.370），開音節後加 `-ɣ`（如 `mdaɣ`, `bkaɣ`）在決定後方附著詞素變體時表現如同哪一類音？',
        options: ['純元音（歸入響音組）', '清阻音 `-s`', '清塞音 `-g`', '雙唇塞音 `-b`'],
        answer: '純元音（歸入響音組）',
        explanationZh: 'Bialek 指出凡有資料可驗之處，詞尾 `-ɣ` 皆觸發與開音節元音完全相同的形態音位變化，反駁其具輔音 `[ɣ]` 音值之說。',
      },
    ],
  },

  'bo-ot-u09': {
    unitId: 'bo-ot-u09',
    examples: [
      {
        id: 'boot9-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 9 Non-syllabic Derivation p.374–436 (PDF p.407, 473)',
        readerPage: 410,
        script: 'འཁོར (自動：旋轉) ↔ སྐོར (他動：使旋轉) · འགྱུར (變) ↔ སྒྱུར (翻譯) · སྲས (sras < *s+ᶰra+s 環綴)',
        translit: 'ɣkhor ↔ skor · ɣgyur ↔ sgyur · sras (< √ra + circumfix s—s)',
        translationZh: '使動前綴 s-、自動前綴 ɣ- 與名詞化環綴 s—s 經典構詞標本',
        analysisZh: 'Bialek 第 9 章詳析前綴、後綴與 5 個古老 `s—s` 環綴名詞（`sras`, `sdiṅs`, `smos`, `sribs`, `srubs`），為漢藏歷史比較提供珍貴化石！',
      },
    ],
    readings: [
      {
        id: 'boot9-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 9 Derivational Morphology (PDF p.450)',
        readerPage: 450,
        titleZh: 'Bialek 2026 古藏語 `s-` 使動 vs. `ɣ-` 自動同根對比原典例句',
        linkedTopics: ['前綴 s- 使動派生', '前綴 ɣ- 自動／減價', 'da drag 過去幹'],
        rawGloss: `\\num (OT9.B1)
\\ex 古藏語自他動詞語素對照（Bialek 2026）
\\gla བདག་ གྱྀས་ འཁོར་ལོ་ བསྐོརད་ པས་ འཁོར་ལོ་ རང་ འཁོར་ ཏོ །
\\glb bdag gyIs ʼkhor.lo bskord pas ʼkhor.lo rang ʼkhor to |
\\glc 我 ERG 輪.ABS 轉動.CAUS.PST CONV 輪.ABS 自 旋轉.INTR SFP |
\\ft 因我轉動法輪，法輪遂自行旋轉。`,
        walkthroughZh: '同根雙形同句現身：他動使役 `bskord`（帶上加 `s-` ＋ 過去前加 `b-` ＋ `da drag`）支配作格主語 `bdag gyIs`；自動不及物 `ʼkhor`（帶 `ɣ-`）則配通格主語 `ʼkhor lo`！',
      },
    ],
    exercises: [
      {
        id: 'boot9-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 9 Causative s-Prefix Quiz (PDF p.420)',
        readerPage: 420,
        kind: 'mcq',
        linkedTopicZh: '古藏語 `s-` 使動前綴形態交替',
        promptZh: '下列哪一組動詞展示了古藏語「`ɣ-`（自動）↔ `s-`（使動他動）」的歷史形態派生？',
        options: [
          'འགྲུབ (ɣgrub 自行成就) ↔ སྒྲུབ (sgrub 修持使成)',
          'ཡིན (yin 是) ↔ ཡོད (yod 有)',
          'བདག (bdag 我) ↔ ཁྱོད (khyod 你)',
          'ཆོས (chos 法) ↔ དགེ (dge 善)',
        ],
        answer: 'འགྲུབ (ɣgrub 自行成就) ↔ སྒྲུབ (sgrub 修持使成)',
        explanationZh: '漢藏語系古老的 `*s-` 使動前綴在藏語中完美保存於上加字 `ས (s-)`：`ɣgrub`（事成）→ `sgrub`（使之成）。',
      },
    ],
  },

  'bo-ot-u10': {
    unitId: 'bo-ot-u10',
    examples: [
      {
        id: 'boot10-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 10 Other Derivations & Borrowings p.437–470 (PDF p.506)',
        readerPage: 506,
        script: 'བག་མ (bag ma「新娘」< 借詞 bag + 詞綴 =ma) · དབྱར་འདུན (dbyar+ɣdun「夏盟」偏正複合)',
        translit: 'bag ma (only confirmed common-noun borrowing in OTA) · dbyar+ɣdun (compound)',
        translationZh: 'OTA 複合構詞與唯一確認的普通名詞借詞 `bag ma`',
        analysisZh: '吐蕃時代官書詞彙以本土派生與複合為主，`kha gan`、`ga tun` 僅作專名頭銜，`bag ma` 是難得融入普通名詞系統的借詞例。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot10-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 10 Derivation Types Check (PDF p.485)',
        readerPage: 485,
        kind: 'mcq',
        linkedTopicZh: '古藏語音節派生與複合詞',
        promptZh: '古藏語名詞 `bcan+po`（贊普）與 `bcan+mo`（王妃／贊蒙）屬於 Bialek 第 10 章哪種構詞方式？',
        options: ['音節派生（Syllabic Derivation，藉 =po / =mo 標示陰陽性）', '非音節環綴 s—s', '外來語音譯', '重疊構詞'],
        answer: '音節派生（Syllabic Derivation，藉 =po / =mo 標示陰陽性）',
        explanationZh: '相較第 9 章無元音輔音前／後綴，`=po / =mo / =pa / =ma` 屬於獨立成音節的音節派生詞綴（§10.1）。',
      },
    ],
  },

  'bo-ot-u11': {
    unitId: 'bo-ot-u11',
    examples: [
      {
        id: 'boot11-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 11 Inflexion & Table 148 p.471, 518 (PDF p.507, 555)',
        readerPage: 555,
        script: '√ʑag: འཇོག / བཞག / གཞག / ཞོགས · √ʦal: འཚོལ / བཙལད / བཙལ / ཚོལད',
        translit: 'ɣǰog / bźag / gźag / †źogs · ɣchol / bcald / bcal / chold (Table 148)',
        translationZh: 'Bialek Table 148 動詞四幹屈折（v1–v4）與元音交替模式 4',
        analysisZh: 'OTA 中零分析式動詞結構，所有體與祈使功能全由四幹屈折直接承擔；注意 `bcald`、`chold` 忠實保留 `da drag` `-d`！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot11-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 11 Verb Stems Check (PDF p.554)',
        readerPage: 554,
        kind: 'mcq',
        linkedTopicZh: '古藏語動詞四幹（v1/v2/v3/v4）對應功能',
        promptZh: '依 Bialek 2026 第 11 章的標準四幹代碼，`v1 / v2 / v3 / v4` 分別對應哪四個動詞詞幹？',
        options: [
          'v1 未完成 (npfv) / v2 完成 (pfv) / v3 未來義務 / v4 祈使 (imp)',
          'v1 單數 / v2 雙數 / v3 複數 / v4 敬語',
          'v1 第一人稱 / v2 第二人稱 / v3 第三人稱 / v4 無人稱',
          'v1 自知 / v2 親見 / v3 推斷 / v4 傳聞',
        ],
        answer: 'v1 未完成 (npfv) / v2 完成 (pfv) / v3 未來義務 / v4 祈使 (imp)',
        explanationZh: 'Bialek 用中性標號 `v1–v4` 取代容易誤導的印歐時態名，精準刻畫藏語動詞以「體（pfv vs. npfv）」為核心的屈折系統。',
      },
    ],
  },

  'bo-ot-u12': {
    unitId: 'bo-ot-u12',
    examples: [
      {
        id: 'boot12-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 12 Event Nominalisation p.603 (PDF p.640)',
        readerPage: 640,
        script: 'བྲུང་པ་སེང་གོ་མོན་བུ་བཆུག་པའྀ་རྩིས (ITJ 750: 211–212)',
        translit: 'bruṅ+pa seṅ_go mon_bu bčhug=paɣī rcis',
        translationZh: '關於任命牧官僧果蒙布一事之計帳清冊',
        analysisZh: '典型吐蕃檔案事件名詞化結構：整句動詞謂語 `bčhug` 加上名詞化 `=pa` 與屬格 `=ɣī`，整體作為定語修飾中心名詞 `rcis`（計帳）！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot12-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 12 Case Distinction Quiz (PDF p.570)',
        readerPage: 570,
        kind: 'mcq',
        linkedTopicZh: '離格（Elative `=nas`）vs. 界格（Delative `=las`）',
        promptZh: '在 Bialek 2026 第 12 章的精細格位分類中，`=nas` 與 `=las` 分別命名為何？',
        options: [
          '`=nas` 離格（Elative，從內部而出）／ `=las` 界格（Delative，從表面分離與比較基準）',
          '兩者全稱作格（Ergative）',
          '`=nas` 屬格 ／ `=las` 終點格',
          '兩者僅用於現代拉薩口語',
        ],
        answer: '`=nas` 離格（Elative，從內部而出）／ `=las` 界格（Delative，從表面分離與比較基準）',
        explanationZh: 'Bialek 透過空間語義精準區分 Elative（內部出離 `=nas`）與 Delative（表面分離與比較 `=las`），遠較統稱「從格」精確。',
      },
    ],
  },

  'bo-ot-u13': {
    unitId: 'bo-ot-u13',
    examples: [
      {
        id: 'boot13-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 13 Compound Verbs p.679 (PDF p.716)',
        readerPage: 716,
        script: 'དཀུ་འཔེལ (顯露) · མཇལ་དུམ (會盟和解) · བསྣན་བསྐྱེད (增添) · ཕྱི་དལ (遲延)',
        translit: 'dku ɣpel · mǰal dum · bsnan bskyed · phyi dal (only 4 true compound verbs in OLT)',
        translationZh: '古藏語 394 個複合詞中僅存的 4 個真正複合動詞',
        analysisZh: '前三者源自副動詞從屬凝結（如 `*mǰald čiṅ ɣdum > mǰal dum`），第四個 `phyi dal` 則屬並列複合。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot13-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 13 Light Verbs & Incorporation (PDF p.702)',
        readerPage: 702,
        kind: 'mcq',
        linkedTopicZh: '輕動詞結構（Light Verb Construction）',
        promptZh: 'PT 1288 序篇中的 `bkyon phab`（「嚴加斥責」，字面「降下責難」）中，`phab`（降下）屬於哪一類動詞用法？',
        options: ['輕動詞（Light Verb, LV），與名詞 `bkyon` 共同構成複合謂詞', '現代拉薩示證助動詞', '自動不及物繫詞', '外來借用動詞'],
        answer: '輕動詞（Light Verb, LV），與名詞 `bkyon` 共同構成複合謂詞',
        explanationZh: 'Bialek 在 Ch. 2 與 §13.7 中將此類語義虛化、承擔謂語句法框架的動詞專門標注為 `LV`（Light Verb）。',
      },
    ],
  },

  'bo-ot-u14': {
    unitId: 'bo-ot-u14',
    examples: [
      {
        id: 'boot14-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 14 Simple Clause & Valency p.680–745 (PDF p.716)',
        readerPage: 738,
        script: 'རྒྱལ་པོས་བློན་པོ་ལ་ཡུལ་གནང་ངོ་། ། (三價雙及物句 [ERG – ALL – ABS])',
        translit: 'rgyal pos blon po la yul gnang ngo /',
        translationZh: '國王將封地賞賜給大臣。',
        analysisZh: 'Bialek 第 14 章嚴格劃分簡單句七大陳述句型，其中雙及物授與句為 `[ERG – ALL – ABS]`，無人稱句則完全無需虛設主語！',
      },
    ],
    readings: [
      {
        id: 'boot14-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 14–16 Grammatical Relations & Inscriptions (PDF p.740)',
        readerPage: 740,
        titleZh: 'Bialek 2026 古藏語及物句格局：拉薩《唐蕃會盟碑》盟誓名句（821–823 CE）',
        linkedTopics: ['作格施事 ERG', '伴隨並列主語 COM', '及物完成句'],
        rawGloss: `\\num (OT14.B1)
\\ex 拉薩大昭寺前《唐蕃會盟碑》名句（Bialek 2026 碑銘語料）
\\gla བོད་ དང་ རྒྱ་ གཉིས་ ཀྱིས་ མཛའ་བ་ ཆེན་པོ་ བཙུགས་ ཏེ །
\\glb bod dang rgya gnyis kyis mdzaʼ.ba chen.po btsugs te |
\\glc 吐蕃 COM 唐朝 二 ERG 友好盟誓 大 建立.PST CONV |
\\ft 吐蕃與大唐兩國締結大盟，永敦和好……`,
        walkthroughZh: '碑銘體精練嚴整：`bod dang rgya gnyis`（伴隨格並列主語）整體掛上作格 `kyis`（群屈折！），支配通格受事 `mdzaʼ ba chen po` 與過去幹 `btsugs`！',
      },
    ],
    exercises: [
      {
        id: 'boot14-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 14 Valency Frame Exercise (PDF p.739)',
        readerPage: 739,
        kind: 'mcq',
        linkedTopicZh: '古藏語雙及物動詞配價框架',
        promptZh: '古藏語授與類雙及物動詞（如 `scol` 賜予、`phul` 呈獻）的標準格位配價框架是？',
        options: [
          '[ERG（施事）– ALL（領受者 =la）– ABS（所贈物 ∅）]',
          '[ABS – ABS – ABS]',
          '[GEN – EL – DEL]',
          '[INESS – ERG – TERM]',
        ],
        answer: '[ERG（施事）– ALL（領受者 =la）– ABS（所贈物 ∅）]',
        explanationZh: '施事者帶作格（ERG），領受對象帶向格 `=la`（ALL），所交付的具體事物保持零標記通格（ABS）。',
      },
    ],
  },

  'bo-ot-u15': {
    unitId: 'bo-ot-u15',
    examples: [
      {
        id: 'boot15-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 15 Autocausative vs. Causative p.766 (PDF p.803)',
        readerPage: 803,
        script: 'དབྱར་འདུན་ཟུ་སྤུག་དུ་འདུས། (ITJ 750:100) · པོ་བྲང་འཕོས་ཏེ། (ITJ 750:163) · འཚལ ↔ སྩོལ',
        translit: 'dbyar+ɣdun zu_spug=du ɣdus / · po_braṅ ɣphoste / · ɣchal (2-val) ↔ scol (3-val)',
        translationZh: '夏盟聚於祖布。· 王庭遷徙。· 二價自致 ɣchal（祈求）↔ 三價使動 scol（賜予）',
        analysisZh: '三句真實 OTA 語料集中示範 `ɣ-` 自致構式（減價、無外力施事）與 `s-` 使動構式（增價引入外部施事）的鏡像對稱！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot15-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 15 Applicative Construction Check (PDF p.798)',
        readerPage: 798,
        kind: 'mcq',
        linkedTopicZh: '施用構式（Applicative）與增價機制',
        promptZh: '在 Bialek 2026 第 15 章的五大配價改變構式中，哪一種專門把「外圍狀語（如地點／受益成分）」提升納入動詞核心論元結構中成為賓語？',
        options: ['施用構式（Applicative）', '被動構式（Passive）', '反被動構式（Antipassive）', '自致構式（Autocausative）'],
        answer: '施用構式（Applicative）',
        explanationZh: '被動、反被動、自致皆為減價；使動引入新施事主語，施用（Applicative）則引入外圍狀語成為施用賓語！',
      },
    ],
  },

  'bo-ot-u16': {
    unitId: 'bo-ot-u16',
    examples: [
      {
        id: 'boot16-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 16 Mapping Hierarchy p.800 (PDF p.837)',
        readerPage: 837,
        script: '語法關係：Subject > Object > Indirect Object > Oblique ｜ 語義角色：AGT > STIM > EXP > REC/BEN > PAT',
        translit: 'Context-dependent mapping of Semantic Roles to Grammatical Relations in OLT',
        translationZh: '古藏語語義角色→語法關係的經驗映射總律',
        analysisZh: '語法關係的指派具「語境相依性」：同一語義角色（如 REC）在有無 AGT 共存時，會對應不同的語法關係槽位！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot16-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 16 Subjecthood Diagnostics (PDF p.805)',
        readerPage: 805,
        kind: 'mcq',
        linkedTopicZh: '古藏語主語（Subject）的句法判準',
        promptZh: '即使古藏語動詞沒有人稱一致且採作格標記，Bialek 第 16 章仍藉哪項核心句法現象證實古藏語具備「主語（Subject）」範疇？',
        options: [
          '跨小句同指省略（零回指）與副動詞分句控制中，及物施事 A 與不及物主語 S 表現高度一致',
          '每個句子都必須加上英語 it 般的虛設主語',
          '主語永遠不可帶作格 `=gyis`',
          '主語永遠放在動詞之後',
        ],
        answer: '跨小句同指省略（零回指）與副動詞分句控制中，及物施事 A 與不及物主語 S 表現高度一致',
        explanationZh: '形態作格（A=ERG, S/P=ABS）並不妨礙句法層面存在由 A 與 S 共同擔綱的主語樞紐（Subject pivot）！',
      },
    ],
  },

  'bo-ot-u17': {
    unitId: 'bo-ot-u17',
    examples: [
      {
        id: 'boot17-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 17 Complex Clauses & Nested Quotation p.886 (PDF p.923)',
        readerPage: 839,
        script: 'སླར་མའྀ་གན་དུ་འོངས་ནས … ད་དུང་ཚོལ་དུ་འགྲོ་དགོས་ཀྱིས … ཆེས་མཆི་ནས',
        translit: 'slar ma=ɣī gan=du ɣoṅs=nas … da_duṅ chol=du ɣgro dgos=kyis … =čes mčhi=nas',
        translationZh: '回到母親身邊之後，說道：「……我還必須再去尋找……」說罷……',
        analysisZh: '單一敦煌長句內串聯了 `=nas` 順承小句鏈、`chol=du ɣgro` 目的從句、`dgos=kyis` 原因副動詞與雙層嵌套引語 `=čhes zer … =čes mčhi`！',
      },
    ],
    readings: [
      {
        id: 'boot17-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 17 & PT 1287 Old Tibetan Chronicle (PDF p.850)',
        readerPage: 850,
        titleZh: 'Bialek 2026 敦煌《吐蕃贊普傳記》（PT 1287）史料複句精讀',
        linkedTopics: ['副動詞小句鏈 =nas', '古藏語主語轉換', '吐蕃崩逝委婉語'],
        rawGloss: `\\num (OT17.B1)
\\ex 敦煌《吐蕃編年傳記》(PT 1287 · 經典古藏語複句)
\\gla བཙན་པོ་ དགུང་ དུ་ གཤེགས་ ནས་ སྲས་ གཅུང་ གྱྀས་ རྒྱལ་སྲྀད་ བཟུང་ ངོ་ །
\\glb btsan.po dgung du gshegs nas sras gcung gyIs rgyal.srId bzung ngo |
\\glc 贊普 天穹 TERM 逝去.HON CONV 王子 幼弟 ERG 王政 執掌.PST SFP |
\\ft 贊普賓天（崩逝）之後，幼子繼承執掌了吐蕃王政。`,
        walkthroughZh: '觀察吐蕃宮廷委婉語 `dgung du gshegs`（歸天穹＝崩逝），經由 `=nas` 順承分句切換至新主語 `sras gcung gyIs`（主語轉換以顯性作格標出）！',
      },
    ],
    exercises: [
      {
        id: 'boot17-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 17 Purposive Clause Drill (PDF p.904)',
        readerPage: 904,
        kind: 'mcq',
        linkedTopicZh: '古藏語目的從句（Purposive Clause）標記',
        promptZh: '敦煌古藏語例句 `chol=du ɣgro`（「去尋找」）中，連接「尋找」與「去」的目的從句標記是哪個格附著詞素？',
        options: ['終點格 `=du`（Terminative）', '作格 `=gyis`（Ergative）', '伴隨格 `=daṅ`（Comitative）', '界格 `=las`（Delative）'],
        answer: '終點格 `=du`（Terminative）',
        explanationZh: '跨範疇附著詞素 `=du` 接於名詞表終點，接於動詞直接構成目的從句（Purposive Clause, §17.5）！',
      },
    ],
  },

  'bo-ot-u18': {
    unitId: 'bo-ot-u18',
    examples: [
      {
        id: 'boot18-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 18 Discourse & Table 189 p.888, 952 (PDF p.925, 989)',
        readerPage: 925,
        script: 'བོད་བོད་ཡུལ་ན་སྐྱིད། རྒྱ་རྒྱ་ཡུལ་ན་སྐྱིད། · 話題焦點 =ni · 篇章延續 =ste / =źiṅ / =nas / =na',
        translit: 'bod bod yul na skyid / rgya rgya yul na skyid / (Parallel topic-comment discourse)',
        translationZh: '蕃人於蕃土安樂，漢人於漢土安樂。（典型古藏語篇章對仗與話題前置）',
        analysisZh: '第 18 章揭示古藏語「主語顯著＋話題顯著」雙重體質，並透過 Table 189 完整映射四大連接詞（`=ste, =źiṅ, =nas, =na`）在同指延續與主語轉換中的角色。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot18-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 18 Discourse Analysis Exercise (PDF p.960)',
        readerPage: 960,
        kind: 'translate_to_zh',
        linkedTopicZh: '《唐蕃會盟碑》經典古藏語對仗篇章翻譯',
        promptZh: '翻譯並解析會盟碑結語名句：`བོད་བོད་ཡུལ་ན་སྐྱིད། རྒྱ་རྒྱ་ཡུལ་ན་སྐྱིད།`',
        stimulusScript: 'བོད་བོད་ཡུལ་ན་སྐྱིད། རྒྱ་རྒྱ་ཡུལ་ན་སྐྱིད།',
        stimulusTranslit: 'bod bod yul na skyid / rgya rgya yul na skyid /',
        answer: '蕃人於蕃土安樂，漢人於漢土安樂。',
        explanationZh: '高度精練的古藏語話題對仗句：`na` 表內位格（Inessive），謂語形容詞 `skyid` 直接收尾，省略繫詞以顯銘文莊嚴。',
      },
    ],
  },

  'bo-ot-u19': {
    unitId: 'bo-ot-u19',
    examples: [
      {
        id: 'boot19-ex1',
        grammarBlockIndex: 1,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 19 Pragmatics & Red Tallies p.953–967 (PDF p.1004)',
        readerPage: 1004,
        script: 'ཁྲམ་དམར་པོ (紅冊／特級機要木牘) vs. ཁྲམ་སྐྱ (素冊／常規檔冊) · ཞུགས་ལོང་དམར་པོ (紅烽燧)',
        translit: 'khram dmar po vs. khram skya · źugs loṅ dmar po',
        translationZh: '紅冊 vs. 素冊 · 紅烽燧（古藏語顏色文化範疇化）',
        analysisZh: '中亞出土塗紅吐蕃實物文書與文本記載互證：`dmar po`（紅）是標示最高機要／危機警報的文化標記，`skya` 則表無標常規。',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot19-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 19 Honorification vs. Humiliation (PDF p.990)',
        readerPage: 990,
        kind: 'mcq',
        linkedTopicZh: '古藏語敬語 vs. 謙語語用辨析',
        promptZh: '在吐蕃史料中，描述附庸部族向吐蕃朝廷「朝拜頂禮」寫作 `pyag ɣcal`，而描述王妃或贊普「蒞臨」寫作 `gśegs`，兩者分別體現？',
        options: [
          '`pyag ɣcal` 屬謙語化（Humiliation，下對上），`gśegs` 屬敬語化（Honorification，尊稱上位者）',
          '兩者全屬現代拉薩口語粗俗語',
          '`gśegs` 是謙語，`ɣcal` 是無尊卑中性詞',
          '兩者皆無語用尊卑色彩',
        ],
        answer: '`pyag ɣcal` 屬謙語化（Humiliation，下對上），`gśegs` 屬敬語化（Honorification，尊稱上位者）',
        explanationZh: '第 19 章強調敬語（抬高施事／尊長）與謙語（降抑下位者對上位之動作）是兩套方向互補的語用機制！',
      },
    ],
  },

  'bo-ot-u20': {
    unitId: 'bo-ot-u20',
    examples: [
      {
        id: 'boot20-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 20 Lexicology & Phraseology p.969, 988 (PDF p.1006, 1025)',
        readerPage: 1006,
        script: 'གཡུལ་སྤྲད (交戰) · མདའད་བཏང (辦國葬) · བག་མར་བཏང (嫁女和親) · འ་ཞ་ཡུལ (吐谷渾地)',
        translit: 'g.yul sprad · mda(ɣ)d btaṅ · bag mar btaṅ · ɣa źa → ɣa źa yul',
        translationZh: '《大事紀年》四大核心固定搭配與「族稱＋yul」地名構造律',
        analysisZh: '搭配第 20 章職官（`bcan po`、`blon čhen po`、`źaṅ`）與附錄 1–2（外來專名構擬、藏語方言分類），即具備直接研讀全篇吐蕃編年史與碑銘的完整素養！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'boot20-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 20 Phraseology Translation Drill (PDF p.1006)',
        readerPage: 1006,
        kind: 'parse',
        linkedTopicZh: '吐蕃《大事紀年》高頻搭配詞組精準釋義',
        promptZh: '寫出以下四個 OTA 高頻固定搭配的準確史學漢譯：`g.yul sprad`、`mda(ɣ)d btaṅ`、`bro scal`、`blon čhen phor bčug`',
        stimulusScript: 'གཡུལ་སྤྲད · མདའད་བཏང · བྲོ་སྩལ · བློན་ཆེན་ཕོར་བཅུག',
        answer: '交戰（開戰）· 舉行喪葬儀式（國葬）· 盟誓宣誓 · 任命／拜為大論（大相）',
        explanationZh: '這四組見於 Bialek 2026 §20.1 p.969，在《大事紀年》各年條目中反覆出現，必須整組熟記不可拆字直譯！',
      },
    ],
  },

  // =========================================================================
  // MODERN LHASA SPOKEN TIBETAN (bo-lh-u01..u15 — SAMUELS U1–U15 + TOURNADRE)
  // =========================================================================
  'bo-lh-u01': {
    unitId: 'bo-lh-u01',
    examples: [
      {
        id: 'bolh1-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 1 Alphabet & Syllables p.1–20',
        script: 'ཀ (ká 高平) vs. ག (kha 低升) · གངས (khang 低降) vs. བསྒྲུབས (trup 高降)',
        translit: 'ka [ká 高調] vs. ga [kʰà 低調] · gangs [kʰàŋ] vs. bsgrubs [ʈúp 高降]',
        translationZh: '拉薩話聲調生成示範：清基字→高調，單寫濁基字→低調送氣，帶前／上加字的濁基字→低調不送氣',
        analysisZh: 'Samuels U1 拼讀核心三律：① 清輔音基字（`ཀ ཁ ཅ ཆ ཏ ཐ པ ཕ`）一律讀**高調**；② 鼻音單寫為低調（`ང་ ngà`），加上／前加字立刻拉成**高調**（`ལྔ་ ngá`「五」、`སྣ་ ná`「鼻」）；③ 韻尾 `-d / -s / -l / -n` 觸發**元音前移變音（umlaut：a→ä, o→ö, u→ü）**。',
      },
      {
        id: 'bolh1-ex2',
        grammarBlockIndex: 1,
        source: 'LhasaReader',
        sourceRef: '周季文《藏文拼音教材・拉薩音》& Tournadre App. 1',
        readerDocId: 'book-lh-zhou-jiwen',
        script: 'བོད → phö̀ (西藏) · ཆོས → chö́ (法) · ལྷ་ས → lhäsa / lhása (拉薩) · དགེ་འདུན → ge-ndün (僧伽)',
        translit: 'bod [pʰø̀ʔ] · chos [tɕʰǿʔ] · lha sa [l̥ása] · dge ʼdun [gendỹ]',
        translationZh: '西藏 · 佛法 · 拉薩 · 僧伽（詞中浮動鼻音 ʼ- 向前音節補尾！）',
        analysisZh: 'Tournadre 與周季文共同強調的連讀關鍵：雙音節詞中，第二音節的 `འ / མ / ར` 前加字會化作第一音節的鼻尾音或邊音（`dge ʼdun → gendün`、`bcu gnyis → chugnyi`），絕不可逐字僵讀！',
      },
    ],
    readings: [
      {
        id: 'bolh1-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre《Manual of Standard Tibetan》Phonology & L1 p.35–78',
        readerPage: 78,
        titleZh: 'Samuels U1 × Tournadre L1 拼讀實演：拉薩日常問候與地名讀音',
        linkedTopics: ['高／低調辨識', '前加字靜音與變音', '拉薩語序 SOV'],
        rawGloss: `\\num (LH1.T1)
\\ex Samuels U1 × Tournadre L1 拉薩入門拼讀句
\\gla བཀྲ་ཤིས་ བདེ་ལེགས ། ཁྱེད་རང་ ག་ནས་ ཡིན་ པ ། ང་ ལྷ་ས་ ནས་ ཡིན །
\\glb bkra.shis bde.legs | khyed.rang ga.nas yin pa | nga lha.sa nas yin |
\\glc 吉祥(trashi) 安樂(dele) | 您(khyerang) 何處-從(khane) 是.EGO Q | 我(nga) 拉薩(lhasa) 從 是.EGO |
\\ft 扎西德勒（您好）！請問您是哪裡人？——我是拉薩人。`,
        walkthroughZh: '逐音節聽出拼寫與讀音的規則轉換：`bkra`（前加 `b-` 靜音，`k+r` 捲舌化讀 `tra` 高調）、`shis`（尾 `-s` 使 `i` 拉長讀 `shi:`）、`bde`（前加 `b-` 使濁 `d` 不送氣讀低調 `de`）、`legs`（讀 `le:`）！',
      },
    ],
    exercises: [
      {
        id: 'bolh1-exer1',
        source: 'Tournadre',
        sourceRef: 'Tournadre p.52 Tone & Umlaut Prediction Quiz',
        readerPage: 52,
        kind: 'mcq',
        linkedTopicZh: '拉薩話高／低調與元音變音（Umlaut）推導',
        promptZh: '依拉薩音拼讀規則，`ང་ (nga「我」)` 與 `ལྔ་ (lnga「五」)` 在現代拉薩話中的聲調分別是？',
        options: [
          'ང་ 為低調（ngà），ལྔ་ 因加上加字 ལ 變為高調（ngá）',
          '兩者皆為高調',
          '兩者皆為低調',
          'ང་ 為高調，ལྔ་ 為低調',
        ],
        answer: 'ང་ 為低調（ngà），ལྔ་ 因加上加字 ལ 變為高調（ngá）',
        explanationZh: '鼻音（`ང ཉ ན མ`）單寫天生低調，但只要戴上任何上加字或前加字（`ལྔ`、`སྣ`、`དམར`），聲帶立刻繃緊轉為**高調**！',
      },
    ],
  },

  'bo-lh-u02': {
    unitId: 'bo-lh-u02',
    examples: [
      {
        id: 'bolh2-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 2 Hello. Are you well? p.21–33',
        script: 'ང་སློབ་ཕྲུག་ཡིན། (Ego 自我) · ཁོང་དགེ་རྒན་རེད། (Factual 客觀) · བདེ་པོ་ཡིན་པས། (您好嗎？)',
        translit: 'nga slob phrug yin / · khong dge rgan red / · bde po yin pas /',
        translationZh: '我是學生。他是老師。您好嗎？',
        analysisZh: 'Samuels 第 2 課核心：判斷繫詞 `yin`（自知 Egophoric，否定 `min`）vs. `red`（客觀事實 Factual，否定 `ma red`）。切記口語「您」說 `ཁྱེད་རང (khyed rang)`，切勿用古典書面語的 `ཁྱོད (khyod)`！',
      },
      {
        id: 'bolh2-ex2',
        grammarBlockIndex: 1,
        source: 'GawneHill2017',
        sourceRef: 'Tournadre L1–L2 & Gawne & Hill 2017 Ch. 7 (Anticipation Rule) p.194',
        readerPage: 194,
        script: 'ཁྱེད་རང་བོད་པ་ཡིན་པས། → ལགས་ཡིན། ང་བོད་པ་ཡིན།',
        translit: 'khyed rang bod pa yin pas / → lags yin / nga bod pa yin /',
        translationZh: '請問您是藏族嗎？——是的，我是藏族。',
        analysisZh: '拉薩話最迷人的**預期規則（Anticipation Rule）**：向第二人稱「您」提問時，須預先使用對方回答時會用的自知繫詞 **`yin pas`**（而非 *red pas）！',
      },
    ],
    readings: [
      {
        id: 'bolh2-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre《Manual of Standard Tibetan》L1–L2 Greeting & Copulas p.78–86',
        readerPage: 82,
        titleZh: 'Tournadre L1–L2 會話對讀：初次見面問候與身份介紹',
        linkedTopics: ['判斷繫詞 yin / red', '預期規則 yin pas', '稱謂後綴 lags'],
        rawGloss: `\\num (LH2.T1)
\\ex Tournadre L1–2 實境問候（p.82 改編對讀）
\\gla བཀྲ་ཤིས་ བདེ་ལེགས ། ཁྱེད་རང་ བདེ་པོ་ ཡིན་ པས ། ལགས་ ཡིན ། ཁོང་ དགེ་རྒན་ རེད་ པས །
\\glb bkra.shis bde.legs | khyed.rang bde.po yin pas | lags yin | khong dge.rgan red pas |
\\glc 吉祥 安樂 | 您 健康 COP.EGO Q | 敬語 COP.EGO | 他(敬) 老師 COP.FACT Q |
\\ft 您好！請問您身體好嗎？——挺好的。請問那位是老師嗎？`,
        walkthroughZh: '同段話精準對比兩個問句：直接問「您」用預期規則 `yin pas`；詢問第三人稱「那位」則回歸客觀事實繫詞 `red pas`！',
      },
    ],
    exercises: [
      {
        id: 'bolh2-exer1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L2 Anticipation Rule Drill',
        readerPage: 85,
        kind: 'mcq',
        linkedTopicZh: '預期規則（Anticipation Rule）繫詞選擇',
        promptZh: '當面禮貌詢問一位新認識的藏族朋友「您是老師嗎？」，句尾應選哪組繫詞？',
        options: ['ཡིན་པས། (yin pas)', 'རེད་པས། (red pas)', 'འདུག་གས། (ʼdug gas)', 'ཡིན་ནོ། (yin no)'],
        answer: 'ཡིན་པས། (yin pas)',
        explanationZh: '對方回答「我是老師」會用自知繫詞 `yin`，故提問時必須用 `yin pas`；`yin no` 則是純古典書面語終結助詞，口語絕不說！',
      },
    ],
  },

  'bo-lh-u03': {
    unitId: 'bo-lh-u03',
    examples: [
      {
        id: 'bolh3-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 3 Where are you from? p.34–46',
        script: 'ཁྱེད་རང་ག་ནས་ཡིན། · ངའི་མིང་ལ་བཀྲ་ཤིས་ཟེར་གྱི་ཡོད། · དེ་རིང་གཟའ་ཟླ་བ་རེད།',
        translit: 'khyed rang ga nas yin / · ngaʼi ming la bkra shis zer gyi yod / · de ring gzaʼ zla ba red /',
        translationZh: '您是哪裡人？· 我的名字叫扎西。· 今天是星期一。',
        analysisZh: 'Samuels 第 3 課四大要點：從格 `ག་ནས (ga nas)` 問籍貫、屬格 `ངའི (ngaʼi)` 表領屬、口語疑問詞 `ག་རེ (ga re「什麼」)` 取代古典 `ཅི (ci)`，以及星期七日（`གཟའ་ཟླ་བ` 月曜＝週一至 `གཟའ་ཉི་མ` 日曜＝週日）。',
      },
      {
        id: 'bolh3-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre《Manual of Standard Tibetan》L3–L4 Pronouns & Numerals p.88–98',
        readerPage: 92,
        script: 'ང་ཚོ (我們) · ཁྱེད་རང་ཚོ (你們) · ཁོང་ཚོ (他們) ← 口語複數一律加 ཚོ (tsho)，不用古典 རྣམས (rnams)！',
        translit: 'nga tsho · khyed rang tsho · khong tsho',
        translationZh: '我們 · 你們 · 他們（現代拉薩口語人稱複數）',
        analysisZh: 'Tournadre 特別提醒初學者：現代口語名詞與代詞的複數後綴是 **`ཚོ (tsho)`**；古典佛典裡的 `རྣམས (rnams)`、`དག (dag)`、`ཅག (cag)` 在日常對話中會顯得像說文言文！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh3-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 3 Question Words & Register Quiz',
        kind: 'mcq',
        linkedTopicZh: '口語疑問詞 `ག་རེ` vs. 古典 `ཅི`',
        promptZh: '在拉薩街頭問「這是什麼？」，最自然道地的口語說法是？',
        options: ['འདི་ག་རེ་རེད། (ʼdi ga re red)', 'འདི་ཅི་ཡིན་ནམ། (ʼdi ci yin nam)', 'འདི་གང་ཡིན་ནོ།', 'འདི་ཇི་ལྟར་རེད།'],
        answer: 'འདི་ག་རེ་རེད། (ʼdi ga re red)',
        explanationZh: '口語「什麼」必說 `ག་རེ (ga re)`；`ཅི་ཡིན་ནམ (ci yin nam)` 是純古典書面疑問句！',
      },
    ],
  },

  'bo-lh-u04': {
    unitId: 'bo-lh-u04',
    examples: [
      {
        id: 'bolh4-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 4 Where is Tashi? p.47–61',
        script: 'ང་ལ་དེབ་ཡོད། (我有書 · 自知) · ཅོག་ཙེའི་སྒང་ལ་དེབ་འདུག (親眼看到桌上有書) · བོད་ལ་གཡག་མང་པོ་ཡོད་རེད། (常識：西藏有很多犛牛)',
        translit: 'nga la deb yod / · cog tseʼi sgang la deb ʼdug / · bod la g.yag mang po yod red /',
        translationZh: '我有書。· 桌上有書（我親眼見）。· 西藏有很多犛牛（客觀常識）。',
        analysisZh: 'Samuels 第 4 課導入拉薩話最核心的存在繫詞三分法：`ཡོད (yod)` 自知／個人領屬、`འདུག (ʼdug)` 當下親見感官、`ཡོད་རེད (yod red)` 普遍事實常識！',
      },
      {
        id: 'bolh4-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L5–L6 Oblique -la & Locative Postpositions p.104–116',
        readerPage: 109,
        script: 'ནང་ལ (裡面) · སྒང་ལ (上面) · འོག་ལ (下面) · མདུན་ལ (前面) · རྒྱབ་ལ (後面) · འཁྲིས་ལ (旁邊)',
        translit: 'nang la · sgang la · ʼog la · mdun la · rgyab la · ʼkhris la',
        translationZh: '在……裡面／上面／下面／前面／後面／旁邊（口語萬用方位結構：N + 屬格 + 方位詞 + la）',
        analysisZh: '相較古典書面語多樣的終點格（`su/tu/du/ru/-r`），現代拉薩口語幾乎全由 **`ལ (la)`** 一統天下，配六大方位詞即可描述所有空間位置！',
      },
    ],
    readings: [
      {
        id: 'bolh4-tr1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 4 Evidential Contrast Dialogue',
        titleZh: 'Samuels 第 4 課對讀：目擊發現 `ʼdug` vs. 自我領屬 `yod`',
        linkedTopics: ['目擊感官 ʼdug', '否定 mi ʼdug / med', '方位詞 nang la'],
        rawGloss: `\\num (LH4.S1)
\\ex Samuels U4 示證存在對比會話
\\gla དཀར་ཡོལ་ ནང་ ལ་ ཇ་ འདུག་ གས ། ལགས་ མི་འདུག ། དཀར་ཡོལ་ སྟོང་པ་ རེད །
\\glb dkar.yol nang la ja ʼdug gas | lags mi.ʼdug | dkar.yol stong.pa red |
\\glc 茶碗 內 LOC 茶 EX.SENS Q | 敬語 NEG.EX.SENS | 茶碗 空 COP.FACT |
\\ft （看一眼）茶碗裡有茶嗎？——沒有（我看到空了），茶碗是空的。`,
        walkthroughZh: '看茶碗裡有沒有茶需要「親眼看一眼」，因此問句用 `ʼdug gas`、回答「看過了沒有」用 `mi ʼdug`（絕不用表示個人長期沒有的 `med`）！',
      },
    ],
    exercises: [
      {
        id: 'bolh4-exer1',
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 7 Evidential Selection Quiz',
        readerPage: 205,
        kind: 'mcq',
        linkedTopicZh: '存在繫詞 `yod / ʼdug / yod red` 精準辨析',
        promptZh: '推開朋友房門突然看到窗台上有兩隻貓（當下親眼新發現），句尾存在繫詞應選？',
        options: ['འདུག (ʼdug · 目擊感官)', 'ཡོད (yod · 自我領屬)', 'ཡོད་རེད (yod red · 普遍常識)', 'ཡིན (yin · 自知判斷)'],
        answer: 'འདུག (ʼdug · 目擊感官)',
        explanationZh: '透過當下五官親見的新發現一律用 `འདུག (ʼdug)`；若是你自己養的貓，才用自知繫詞 `ཡོད (yod)`。',
      },
    ],
  },

  'bo-lh-u05': {
    unitId: 'bo-lh-u05',
    examples: [
      {
        id: 'bolh5-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 5 At the guesthouse p.62–73',
        script: 'ཁང་མིག་སྟོང་པ་ཡོད་པས། · བཞུགས་རོགས་གནང་། (請坐) · ག་ལེར་ཕེབས། (慢走) · ག་ལེར་བཞུགས། (留步)',
        translit: 'khang mig stong pa yod pas / · bzhugs rogs gnang / · ga ler phebs / · ga ler bzhugs /',
        translationZh: '有空房嗎？· 請坐。· 慢走（對離開者說）。· 留步／再見（對留下者說）。',
        analysisZh: 'Samuels 第 5 課三大實用口語：禮貌請求萬用尾 **`རོགས་གནང (rogs gnang)`**、形容詞比較級 **`ལས (las「比…」)`**，以及藏語道別黃金分工——離開的人說 `ག་ལེར་བཞུགས`（請留步），留下的人說 `ག་ལེར་ཕེབས`（請慢走）！',
      },
      {
        id: 'bolh5-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L4 & L19 Adjectives & Comparatives p.102, 234',
        readerPage: 234,
        script: 'ཁང་མིག་འདི་དེ་ལས་ཆེ་བ་འདུག (這間房比那間大) · ཆེན་པོ (大) → ཆེ་བ (更大)',
        translit: 'khang mig ʼdi de las che ba ʼdug / · chen po → che ba',
        translationZh: '（我看過了）這間房比那間更大。',
        analysisZh: '口語比較句公式：`A + B + ལས (las) + 形容詞詞幹 + བ/པ (ba/pa) + 示證詞`；注意看房親眼比較用 `འདུག`！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh5-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 5 Leave-taking Drill',
        kind: 'mcq',
        linkedTopicZh: '藏語道別語（離開者 vs. 留下者）',
        promptZh: '你作客完畢準備起身離開藏族朋友家，你應該對留在屋裡的主人說哪句道別語？',
        options: ['ག་ལེར་བཞུགས། (ga ler bzhugs — 請您留步)', 'ག་ལེར་ཕེབས། (ga ler phebs — 請您慢走)', 'ཕེབས་པར་དགའ་བསུ་ཞུ།', 'གཟིམ་འཇགས་གནང་།'],
        answer: 'ག་ལེར་བཞུགས། (ga ler bzhugs — 請您留步)',
        explanationZh: '`bzhugs` 是「坐／留」的敬語，所以離開的人要對留下來的主人說 `ga ler bzhugs`；主人則回送 `ga ler phebs`（慢走）！',
      },
    ],
  },

  'bo-lh-u06': {
    unitId: 'bo-lh-u06',
    examples: [
      {
        id: 'bolh6-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 6 Likes and dislikes p.74–88',
        script: 'ང་བོད་ཇ་ལ་དགའ་པོ་ཡོད། (我喜歡酥油茶) · བོད་ཇ་ཞིམ་པོ་ཞེ་དྲགས་འདུག (這杯酥油茶真好喝！)',
        translit: 'nga bod ja la dgaʼ po yod / · bod ja zhim po zhe drags ʼdug /',
        translationZh: '我喜歡酥油茶。· 這酥油茶好喝極了！',
        analysisZh: 'Samuels 第 6 課口語精髓：表達「喜歡 X」用 `X + ལ + དགའ་པོ་ཡོད`；程度副詞「非常」口語說 **`ཞེ་དྲགས (zhe drags)`** 且必須放在**形容詞之後**（古典書面語的 `ཤིན་ཏུ shin tu` 置於形容詞前，口語不用）！',
      },
      {
        id: 'bolh6-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L5 & L9 Endopathic States & Temporal Clauses p.108, 152',
        readerPage: 152,
        script: 'དགུན་ཁ་སླེབས་དུས་ལྷ་ས་གྲང་མོ་ཡོད་རེད། (冬天來的時候，拉薩很冷)',
        translit: 'dgun kha slebs dus lha sa grang mo yod red /',
        translationZh: '冬天來的時候，拉薩（通常）很冷。',
        analysisZh: '口語時間從句「當……的時候」直接用動詞詞幹後接 **`དུས (dus)`**（讀 `tü:`）；描述當地季節常識用 `yod red`，若此刻你正凍得發抖則說 `grang mo ʼdug`！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh6-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 6 Degree Adverb Order Quiz',
        kind: 'mcq',
        linkedTopicZh: '拉薩口語程度副詞 `ཞེ་དྲགས (zhe drags)` 語序',
        promptZh: '用道地拉薩話稱讚「這道菜非常好吃（當下剛嚐一口）」，哪一句語序與示證詞都完全正確？',
        options: [
          'ཁ་ལག་འདི་ཞིམ་པོ་ཞེ་དྲགས་འདུག (zhim po zhe drags ʼdug)',
          'ཁ་ལག་འདི་ཤིན་ཏུ་ཞིམ་པོ་ཡིན་ནོ།',
          'ཁ་ལག་འདི་ཞེ་དྲགས་ཞིམ་པོ་ཡོད།',
          'ཟས་འདི་རབ་ཏུ་ཞིམ་མོ།',
        ],
        answer: 'ཁ་ལག་འདི་ཞིམ་པོ་ཞེ་དྲགས་འདུག (zhim po zhe drags ʼdug)',
        explanationZh: '飯菜口語說 `kha lag`（不說古典 `zas`），`zhe drags` 置於形容詞 `zhim po` 之後，當下嚐到的味覺感官配 `ʼdug`！',
      },
    ],
  },

  'bo-lh-u07': {
    unitId: 'bo-lh-u07',
    examples: [
      {
        id: 'bolh7-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 7 Banter at the teahouse p.89–101',
        script: 'ངས་ཁ་སང་ཁ་ལག་བཟས་པ་ཡིན། (我昨天吃了飯 · 自主) · ཁོང་ཇ་ཁང་ལ་ཕེབས་སོང་། (親眼看到他進茶館了)',
        translit: 'ngas kha sang kha lag bzas pa yin / · khong ja khang la phebs song /',
        translationZh: '我昨天吃飯了。· 他去茶館了（我親眼見）。',
        analysisZh: 'Samuels 第 7 課切入拉薩口語過去時核心框架：第一人稱自主做完用 **`པ་ཡིན (pa yin)`**，親眼目睹他人動作完成用 **`སོང (song)`**，客觀獲知他人做過用 **`པ་རེད (pa red)`**；及物過去句主語加作格（`ང་→ངས`）！',
      },
      {
        id: 'bolh7-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L7–L8 Ergative & Past Auxiliaries p.125–145',
        readerPage: 134,
        script: 'ཁ་སང་ང་གྲོགས་པོ་དང་མཉམ་དུ་ཇ་ཁང་ལ་ཕྱིན་པ་ཡིན། (不及物動作「去」主語不加作格！)',
        translit: 'kha sang nga grogs po dang mnyam du ja khang la phyin pa yin /',
        translationZh: '昨天我和朋友一起去茶館了。',
        analysisZh: 'Tournadre L7 重點：不及物位移動詞 `ཕྱིན (phyin「去」)` 的主語維持通格 `ང་ (nga)`；「和某人一起」口語必背固定片語 **`དང་མཉམ་དུ (dang mnyam du)`**！',
      },
    ],
    readings: [
      {
        id: 'bolh7-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L11 Past Evidential Shift p.178',
        readerPage: 178,
        titleZh: 'Samuels U7 × Tournadre L11 對讀：自主過去 `pa yin` vs. 痕跡推斷 `bzhag`',
        linkedTopics: ['pa yin 自我自主過去', 'bzhag 結果推斷', '不及物主語通格'],
        rawGloss: `\\num (LH7.T1)
\\ex Tournadre L11 過去示證切換短篇
\\gla ཁ་སང་ ང་ ཁྲོམ་ ལ་ ཕྱིན་ པ་ཡིན ། དེ་རིང་ ཕྱི་ལོགས་ ལ་ གངས་ མང་པོ་ བབས་ བཞག །
\\glb kha.sang nga khrom la phyin pa.yin | de.ring phyi.logs la gangs mang.po babs bzhag |
\\glc 昨天 我 市場 DAT 去.PST PST.EGO | 今天 外面 LOC 雪 很多 降.PST PST.INFER |
\\ft 昨天我去市場了（我自己主動去的）；今天外面（一看滿地白雪）下了好大的雪啊！`,
        walkthroughZh: '對比同一段口語中的兩種過去示證：昨天自己去逛街是自主親歷 → `phyin pa yin`；今早看到滿地白雪推斷夜裡下雪 → `babs bzhag`！',
      },
    ],
    exercises: [
      {
        id: 'bolh7-exer1',
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 5–6 Past Evidentials Quiz',
        readerPage: 168,
        kind: 'mcq',
        linkedTopicZh: '過去時示證助動詞 `pa yin / song / pa red / bzhag` 選擇',
        promptZh: '你在茶館裡親眼看見朋友扎西剛喝完甜茶起身走了，向旁邊的人說「扎西走了」，句尾該用？',
        options: ['ཕྱིན་སོང་། (phyin song · 親眼目睹)', 'ཕྱིན་པ་ཡིན། (phyin pa yin · 自己自主)', 'ཕྱིན་བྱུང་། (phyin byung · 朝向我)', 'ཕྱིན་ཏོ། (phyin to · 古典書面)'],
        answer: 'ཕྱིན་སོང་། (phyin song · 親眼目睹)',
        explanationZh: '親眼看見第三人稱動作發生並完成，拉薩口語必用目擊過去助動詞 `སོང (song)`！',
      },
    ],
  },

  'bo-lh-u08': {
    unitId: 'bo-lh-u08',
    examples: [
      {
        id: 'bolh8-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 8 At what time? Making arrangements p.102–116',
        script: 'ཆུ་ཚོད་ག་ཚོད་རེད། (現在幾點？) · ང་ལས་ཀ་བྱེད་ཀྱི་ཡོད། (我正在工作) · སང་ཉིན་ང་འགྲོ་གི་ཡིན། (明天我要去)',
        translit: 'chu tshod ga tshod red / · nga las ka byed kyi yod / · sang nyin nga ʼgro gi yin /',
        translationZh: '現在幾點？· 我正在工作。· 明天我會去。',
        analysisZh: 'Samuels 第 8 課一次串起現在進行（`གི་ཡོད / གི་འདུག`）與將來計劃（`གི་ཡིན / གི་རེད`），並引入口語最高頻原因連詞 **`ཙང (tsang「因為」)`**（不要在口語說古典書面的 `པས / ཕྱིར`）！',
      },
      {
        id: 'bolh8-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L8–L9 Imperfective & Future Negatives p.140–158',
        readerPage: 146,
        script: '肯定：འགྲོ་གི་ཡིན (我要去) → 否定：འགྲོ་གི་མིན (我不去) · འགྲོ་གི་འདུག (他正去) → འགྲོ་གི་མི་འདུག',
        translit: 'ʼgro gi yin → ʼgro gi min · ʼgro gi ʼdug → ʼgro gi mi ʼdug',
        translationZh: '我要去 ↔ 我不去 · （看見）他在去 ↔ 他沒在去',
        analysisZh: '口語進行體與將來體的否定全部落在**句尾助動詞**上：`yin→min`, `red→ma red`, `yod→med`, `ʼdug→mi ʼdug`，前面的 `gi / kyi / gyi` 依動詞韻尾變化但口語常統一讀作輕音 `ki`！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh8-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 8 Causal Conjunction Drill',
        kind: 'mcq',
        linkedTopicZh: '現代口語原因連詞 `ཙང (tsang)` vs. 古典書面',
        promptZh: '拉薩口語說「因為今天有事（ལས་ཀ་ཡོད），我不能去」，連接原因子句最道地的口語連詞是？',
        options: ['ཙང (tsang — ལས་ཀ་ཡོད་ཙང་…)', 'པའི་ཕྱིར (paʼi phyir — 佛典書面)', 'སླད་དུ (slad du — 古雅書面)', 'ཏེ (te — 古典順承)'],
        answer: 'ཙང (tsang — ལས་ཀ་ཡོད་ཙང་…)',
        explanationZh: '`ཙང (tsang)` 是拉薩口語獨有的「因為……所以……」標記（可直接接於 `yod / red / ʼdug` 之後），說出口立刻像母語者！',
      },
    ],
  },

  'bo-lh-u09': {
    unitId: 'bo-lh-u09',
    examples: [
      {
        id: 'bolh9-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 9 Food and restaurants p.117–130',
        script: 'ང་ལ་བོད་ཇ་གཅིག་དགོས། (我要一杯酥油茶) · མོག་མོག་ཟ་གར་འགྲོ་གི་ཡིན། (我要去吃藏式餃子)',
        translit: 'nga la bod ja gcig dgos / · mog mog za gar ʼgro gi yin /',
        translationZh: '我要一杯酥油茶。· 我要去吃莫莫（藏式餃子）。',
        analysisZh: 'Samuels 第 9 課點餐神器：① 表想要／需要某物用 `ང་ལ + N + དགོས (dgos)`；② 表「去／來做某事（目的連動）」在動詞後接 **`གར (gar / kar)`** 再加 `འགྲོ / ཡོང`（如 `ཟ་གར་འགྲོ` 去吃、`ཉོ་གར་འགྲོ` 去買）！',
      },
      {
        id: 'bolh9-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L8 & L15 Tibetan Cuisine & Modal dgos p.148, 206',
        readerPage: 206,
        script: 'ཞལ་ལག་ (飯菜 HON ← ཁ་ལག) · གསོལ་ཇ (茶 HON ← ཇ) · རྩམ་པ (糌粑) · ཐུག་པ (麵湯)',
        translit: 'zhal lag · gsol ja · rtsam pa · thug pa',
        translationZh: '飯菜（敬）· 茶（敬）· 糌粑 · 藏麵／湯麵',
        analysisZh: '藏人好客，去別人家做客時主人會不斷添茶說 `གསོལ་ཇ་བཞེས་རོགས་གནང`（請多喝茶），不想再喝記得客氣說 `འགྲིག་སོང་ཐུགས་རྗེ་ཆེ`（夠了謝謝）並留半碗茶！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh9-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 9 Purposive -gar Construction Drill',
        kind: 'transform',
        linkedTopicZh: '目的連動句 `V + གར (gar) + འགྲོ`',
        promptZh: '把「吃飯 `ཁ་ལག་ཟ`」與「去 `འགྲོ`」組合成拉薩口語「我正要去吃飯」：',
        stimulusScript: 'ང་ + ཁ་ལག་ཟ + འགྲོ',
        answer: 'ང་ཁ་ལག་ཟ་གར་འགྲོ་གི་ཡོད།',
        answerScript: 'ང་ཁ་ལག་ཟ་གར་འགྲོ་གི་ཡོད།',
        answerTranslit: 'nga kha lag za gar ʼgro gi yod /',
        explanationZh: '動詞詞幹後接目的後綴 `གར (gar)`（表「為了去做…」），再接位移主動詞 `ʼgro gi yod`（正在去）！',
      },
    ],
  },

  'bo-lh-u10': {
    unitId: 'bo-lh-u10',
    examples: [
      {
        id: 'bolh10-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 10 Shopping p.131–146',
        script: 'འདི་གོང་ག་ཚོད་རེད། (這多少錢？) · གོང་ཏོག་ཙམ་ཆག་རོགས་གནང་། (請便宜一點) · འདི་གོང་ཆེ་དྲགས་འདུག (這太貴了！)',
        translit: 'ʼdi gong ga tshod red / · gong tog tsam chag rogs gnang / · ʼdi gong che drags ʼdug /',
        translationZh: '這多少錢？· 請便宜一點。· 這太貴了！',
        analysisZh: 'Samuels 第 10 課市集實戰三寶：口語「一點點」必說 **`ཏོག་ཙམ (tog tsam)`**（勿說古典 `ཅུང་ཟད cung zad`）；「太……了（過度）」在形容詞詞幹後直接加 **`དྲགས (drags)`**（`ཆེ་དྲགས` 太大／太貴、`མང་དྲགས` 太多）！',
      },
      {
        id: 'bolh10-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L22–L23 Market & Shopping Dialogue p.256',
        readerPage: 256,
        script: 'རྒྱ་མ་གཅིག་ལ་སྒོར་མོ་བཞི་རེད། · ག་ཚོད་བཞེས་ག (您要買多少？)',
        translit: 'rgya ma gcig la sgor mo bzhi red / · ga tshod bzhes ga /',
        translationZh: '一斤四塊錢。· 您要買多少？',
        analysisZh: '拉薩市集計價固定格式：`[計量單位] + ལ (la) + [價格] + རེད`；攤販問顧客「買」一律用敬語動詞 `བཞེས (bzhes)`！',
      },
    ],
    readings: [
      {
        id: 'bolh10-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L22–L23 Market & Shopping Dialogue p.256',
        readerPage: 256,
        titleZh: 'Tournadre 拉薩市集實境對讀：買蘋果問價與敬語交際（p.256 原典）',
        linkedTopics: ['市集日常敬語', '計量與價格表達', '敬語買 bzhes'],
        rawGloss: `\\num (LH10.T1)
\\ex Tournadre p.256 市集實境會話（Lobzang 與攤販）
\\gla ཨ་ཅག་ལགས ། ཀུ་ཤུ་ ག་ཚོད་ རེད ། རྒྱ་མ་ གཅིག་ ལ་ སྒོར་མོ་ བཞི་ རེད ། ག་ཚོད་ བཞེས་ ག །
\\glb a.cag.lags | ku.shu ga.tshod red | rgya.ma gcig la sgor.mo bzhi red | ga.tshod bzhes ga |
\\glc 大姊-HON | 蘋果 多少 COP.FACT | 斤 一 DAT 元 四 COP.FACT | 多少 買.HON FUT.Q |
\\ft 大姊您好，蘋果多少錢？——四塊錢一斤。您要買多少？`,
        walkthroughZh: '地道拉薩市集會話：稱呼女性攤販用親切敬稱 **`ཨ་ཅག་ལགས (a cag lags)`**，賣家問顧客「買」用萬能敬語 `བཞེས (bzhes)`！',
      },
    ],
    exercises: [
      {
        id: 'bolh10-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 10 Excessive -drags Drill',
        kind: 'mcq',
        linkedTopicZh: '「太……（過度）」後綴 `དྲགས (drags)` 與口語「一點點」',
        promptZh: '在八廓街買東西想說「太貴了，請便宜一點點」，下列哪個組合全為道地拉薩口語？',
        options: [
          'གོང་ཆེ་དྲགས་འདུག ཏོག་ཙམ་ཆག་རོགས་གནང་། (che drags / tog tsam)',
          'གོང་ཤིན་ཏུ་ཆེའོ། ཅུང་ཟད་ཆག་པར་མཛོད།',
          'གོང་ཆེན་པོ་རྣམས་འདུག',
          'གོང་ཅི་ཙམ་ཡིན་ནམ།',
        ],
        answer: 'གོང་ཆེ་དྲགས་འདུག ཏོག་ཙམ་ཆག་རོགས་གནང་། (che drags / tog tsam)',
        explanationZh: '`che drags`（太貴）＋ `tog tsam`（一點點）＋ `rogs gnang`（請）是八廓街逛街最高頻黃金句型！',
      },
    ],
  },

  'bo-lh-u11': {
    unitId: 'bo-lh-u11',
    examples: [
      {
        id: 'bolh11-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 11 Arenʼt you well? p.147–162',
        script: 'ངའི་མགོ་ན་བྱུང་། (我頭疼了 · 非自主) · ཁོང་གིས་ང་ལ་སྨན་གནང་བྱུང་། (他給了我藥 · 動作指向我)',
        translit: 'ngaʼi mgo na byung / · khong gis nga la sman gnang byung /',
        translationZh: '我頭疼了。· 他給了我藥。',
        analysisZh: 'Samuels 第 11 課與 Gawne & Hill 2017 Ch. 6 共同聚焦 **`བྱུང (byung)`**：凡「非自主身體感受發生在我身上」（`ན་བྱུང` 生病了、`ཆམ་པ་ཕོག་བྱུང` 感冒了）或「他人動作指向我」（給我、告訴我），過去助動詞必用 `byung`，絕不可用表自主行為的 `pa yin`！',
      },
      {
        id: 'bolh11-ex2',
        grammarBlockIndex: 1,
        source: 'GawneHill2017',
        sourceRef: 'Tournadre L8 & L34–L35 · Gawne & Hill 2017 Ch. 6 (byung vs. song) p.168',
        readerPage: 168,
        script: 'ཁོང་གིས་ང་ལ་དེབ་གཅིག་གནང་བྱུང་། (給我 → byung) vs. ཁོང་གིས་བཀྲ་ཤིས་ལ་དེབ་གཅིག་གནང་སོང་། (給別人 → song)',
        translit: 'khong gis nga la deb gcig gnang byung / vs. khong gis bkra shis la deb gcig gnang song /',
        translationZh: '他送了我一本書（向心用 byung）vs. 他送了扎西一本書（我目擊他給別人用 song）',
        analysisZh: '記住這組最小對立對：`byung` 永遠帶「朝向說話者（我）」的方向箭頭，而 `song` 則是「向外／他者親見」！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh11-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 11 Non-Volitional byung Quiz',
        kind: 'mcq',
        linkedTopicZh: '非自主動詞與向心助動詞 `བྱུང (byung)`',
        promptZh: '你想告訴醫生「我昨天感冒了（ཆམ་པ་ཕོག）」，句尾為什麼不能用 `པ་ཡིན (pa yin)`，而必須用哪一個助動詞？',
        options: [
          'བྱུང (byung — 感冒是非自主發生在自己身上的體驗)',
          'པ་ཡིན (pa yin — 因為主語是「我」)',
          'སོང (song — 因為是昨天發生的)',
          'གི་ཡིན (gi yin — 表達將來意圖)',
        ],
        answer: 'བྱུང (byung — 感冒是非自主發生在自己身上的體驗)',
        explanationZh: '說 `*champa phok pa yin` 會聽起來像「我昨天**故意**讓自己感冒的」！生病、忘記、跌倒等非自主經歷第一人稱一律用 **`བྱུང (byung)`**！',
      },
    ],
  },

  'bo-lh-u12': {
    unitId: 'bo-lh-u12',
    examples: [
      {
        id: 'bolh12-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 12 Travel p.163–179',
        script: 'ཐུབ (能力能) · ཤེས (會某技能) · ཆོག (被允許可以) · སང་ཉིན་ཆར་པ་བབས་ན་ང་འགྲོ་གི་མིན། (明天如果下雨我就不去)',
        translit: 'thub · shes · chog · sang nyin char pa babs na nga ʼgro gi min /',
        translationZh: '能（力所能及）· 會（習得技能）· 可以（許可）· 如果明天下雨我就不去了。',
        analysisZh: 'Samuels 第 12 課旅行核心語法：區分中文一個「能／會」對應的三個藏語情態動詞——`ཐུབ (thub)` 體力客觀能力、`ཤེས (shes)` 學來的技能（會說藏語）、`ཆོག (chog)` 規則許可（可以拍照嗎）；條件從句一律用動詞後接 **`ན (na)`**！',
      },
      {
        id: 'bolh12-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L29–L30 Epistemic Modality & Doubt (a yod / sa red) p.312',
        readerPage: 312,
        script: 'དེ་རིང་གངས་འབབ་ས་རེད། (看天色今天大概會下雪) · ཁོང་ཕེབས་ཨ་ཡོང་། (他會來嗎？大概不會吧)',
        translit: 'de ring gangs ʼbab sa red / · khong phebs a yong /',
        translationZh: '今天看樣子要下雪了。· 他會不會來呢？（表懷疑不太確定）',
        analysisZh: 'Tournadre L29 語氣進階：`ས་རེད (sa red)` 表「很有可能／看來要……」，疑問前綴 **`ཨ (a-)`**（`ཨ་ཡོད / ཨ་ཡོང`）則帶強烈的修辭懷疑感（「難道真有嗎？」）！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh12-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 12 Three Kinds of "Can" Quiz',
        kind: 'mcq',
        linkedTopicZh: '三種「能／會／可以」（`thub / shes / chog`）辨析',
        promptZh: '進入寺院想禮貌問「這裡可以拍照（པར་རྒྱག）嗎？」，應該選哪個情態動詞？',
        options: ['ཆོག (chog — 允許／可以)', 'ཤེས (shes — 懂得技術)', 'ཐུབ (thub — 體力勝任)', 'དགོས (dgos — 必須)'],
        answer: 'ཆོག (chog — 允許／可以)',
        explanationZh: '詢問規則是否允許用 `ཆོག (chog)`（`འདིར་པར་བརྒྱབ་ན་ཆོག་གི་རེད་པས།`）；若用 `shes` 則變成問「我懂不懂怎麼按快門」！',
      },
    ],
  },

  'bo-lh-u13': {
    unitId: 'bo-lh-u13',
    examples: [
      {
        id: 'bolh13-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 13 What did he say? p.180–196',
        script: 'ཁོང་སང་ཉིན་ཕེབས་ཀྱི་རེད་ཟེར། (聽說他明天會來) · བོད་སྐད་བསླབ་མཁན་གྱི་སློབ་ཕྲུག (學藏語的學生)',
        translit: 'khong sang nyin phebs kyi red zer / · bod skad bslab mkhan gyi slob phrug /',
        translationZh: '聽說他明天會來。· 學藏語的學生（施事關係從句 `མཁན mkhan`）。',
        analysisZh: 'Samuels 第 13 課三大中高級里程碑：① 口語轉述／傳聞標記 **`ཟེར (zer)` / `ཟ (za)` / `ལོ (lo)`**（取代古典書面 `ཞེས zhes`）；② 關係名詞化詞綴 **`མཁན (mkhan)`**（指人／施事）、**`ས (sa)`**（指地點／受事）、**`ཡག (yag)`**（指事物／工具）；③ 比較單純過去 `song` vs. 結果推斷 `bzhag`！',
      },
      {
        id: 'bolh13-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L20 & L32 Reported Speech & Asking Meanings p.244, 345',
        readerPage: 244,
        script: 'ཚིག་འདིའི་དོན་དག་ག་རེ་རེད། (這個詞是什麼意思？) · འདི་བོད་སྐད་ལ་ག་རེ་ཟེར་གྱི་རེད། (這個用藏語怎麼說？)',
        translit: 'tshig ʼdiʼi don dag ga re red / · ʼdi bod skad la ga re zer gyi red /',
        translationZh: '這個詞的意思是什麼？· 這個用藏語叫什麼？',
        analysisZh: '自學藏語最萬能的兩句救命問句：問詞義用 `དོན་དག་ག་རེ་རེད`，問某事物藏語怎麼說用 `བོད་སྐད་ལ་ག་རེ་ཟེར་གྱི་རེད`！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh13-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 13 Relative Clauses (-mkhan / -sa / -yag) Quiz',
        kind: 'mcq',
        linkedTopicZh: '口語三大關係詞綴 `mkhan / sa / yag`',
        promptZh: '拉薩口語中，「吃飯的地方（餐廳）」與「寫字用的東西（筆）」應分別用哪組關係詞綴構成？',
        options: [
          '地方用 ས (sa：ཟ་ས) · 事物／工具用 ཡག (yag：འབྲི་ཡག)',
          '地方用 མཁན (mkhan) · 事物用 ས (sa)',
          '兩者一律用古典的 བྱ་བ (bya ba)',
          '兩者一律用 རྣམས (rnams)',
        ],
        answer: '地方用 ས (sa：ཟ་ས) · 事物／工具用 ཡག (yag：འབྲི་ཡག)',
        explanationZh: '拉薩口語關係化三劍客：`མཁན (mkhan)` 指「做動作的人」、`ས (sa)` 指「地點／對象」、`ཡག (yag)` 指「未完成動作的事物或工具」；後兩者是純口語核心，古典書面語幾乎不見 `yag`！',
      },
    ],
  },

  'bo-lh-u14': {
    unitId: 'bo-lh-u14',
    examples: [
      {
        id: 'bolh14-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 14 Respectfully p.197–215',
        script: 'ཕེབས (去/來 HON ← འགྲོ/ཡོང) · བཞེས (吃/喝/拿 HON ← ཟ/འཐུང) · གསུངས (說 HON ← བཤད) · གཟིགས (看 HON ← ལྟ)',
        translit: 'phebs · bzhes · gsungs · gzigs',
        translationZh: '蒞臨／前往 · 享用／購買 · 宣說 · 閱覽（拉薩四大核心敬語動詞）',
        analysisZh: 'Samuels 第 14 課系統講解拉薩話敬語（`ཞེ་ས zhe sa`）與謙語（`དམའ་འབེབས`）：對上師、長輩與客人的行為必用敬語，而自己對尊長所作之動作（如奉茶、致謝、請問）則用謙語動詞 **`ཞུ (zhu)`** / **`ཕུལ (phul)`**（如 `ཐུགས་རྗེ་ཆེ་ཞུ` 謹致謝忱）！',
      },
      {
        id: 'bolh14-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre L16–L22 Honorificizers (sku/phyag/zhal/gsung/thugs) p.212–250',
        readerPage: 215,
        script: 'སྐུ་གཟུགས (身) · ཕྱག་དེབ (書) · ཞལ་ལག (飯) · གསུང་སྐད (語) · ཐུགས་རྗེ (心/恩) · + གནང (萬能敬語輕動詞)',
        translit: 'sku gzugs · phyag deb · zhal lag · gsung skad · thugs rje · + gnang',
        translationZh: '六大敬語詞頭與萬能敬語動詞 `གནང (gnang)` 構詞法',
        analysisZh: '掌握五大敬語前綴（`sku` 身、`phyag` 手/器物、`zhal` 口/面、`gsung` 語、`thugs` 心）加萬能動詞 `གནང (gnang)`，即可舉一反三批量理解與生成 80% 以上的拉薩敬語詞彙！',
      },
    ],
    readings: [],
    exercises: [
      {
        id: 'bolh14-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels Unit 14 Plain → Honorific Transformation Drill',
        kind: 'transform',
        linkedTopicZh: '普通語 → 拉薩敬語（zhe sa）替換練習',
        promptZh: '把普通說法改寫成對尊長使用的敬語句：`ཁྱེད་རང་ཇ་འཐུང་གི་ཡིན་པས།`（您要喝茶嗎？）',
        stimulusScript: 'ཁྱེད་རང་ཇ་འཐུང་གི་ཡིན་པས།',
        answer: 'ཁྱེད་རང་གསོལ་ཇ་བཞེས་ཀྱི་ཡིན་པས།',
        answerScript: 'ཁྱེད་རང་གསོལ་ཇ་བཞེས་ཀྱི་ཡིན་པས།',
        answerTranslit: 'khyed rang gsol ja bzhes kyi yin pas /',
        explanationZh: '「茶」`ja` → 敬語 `གསོལ་ཇ (gsol ja)`；「喝」`ʼthung` → 敬語 `བཞེས (bzhes)`；`bzhes` 尾音 `-s` 讓後方的助詞由 `gi` 變為 `kyi`！',
      },
    ],
  },

  'bo-lh-u15': {
    unitId: 'bo-lh-u15',
    examples: [
      {
        id: 'bolh15-ex1',
        grammarBlockIndex: 0,
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Unit 15 From another perspective... p.216–233',
        script: 'ངའི་བསམ་པར (依我看來) · ཕྱོགས་གཞན་དག་ནས་བལྟས་ན (從另一角度看) · ཡིན་དགོས (應該是…)',
        translit: 'ngaʼi bsam par · phyogs gzhan dag nas bltas na · yin dgos',
        translationZh: '依我之見 · 從另一個角度來看…… · （表達觀點與委婉立場）',
        analysisZh: 'Samuels 收官第 15 課聚焦高階交際：如何避免「對自己誤用敬語」的尷尬錯誤、用 `ངའི་བསམ་པར` 委婉陳述觀點、掌握口語縮略問句，以及靈活切換自己與他人的示證視角！',
      },
      {
        id: 'bolh15-ex2',
        grammarBlockIndex: 1,
        source: 'Tournadre',
        sourceRef: 'Tournadre Appendix 1 & L25 Literary vs. Spoken Tibetan p.262–275',
        readerPage: 262,
        script: '口語：ངས་དེབ་འདི་བཀླགས་པ་ཡིན།  ↔  書面：བདག་གིས་གླེགས་བམ་འདི་བཀླགས་སོ། །',
        translit: 'Spoken: ngas deb ʼdi bklags pa yin / ↔ Literary: bdag gis glegs bam ʼdi bklags so /',
        translationZh: '我讀了這本書（現代拉薩口語 ཁ་སྐད vs. 古典書面藏語 ཡིག་སྐད）',
        analysisZh: 'Tournadre 附錄一總結口書四大轉換：① 代詞 `nga ↔ bdag`、`khyed rang ↔ khyod`；② 複數 `tsho ↔ rnams/dag`；③ 詞彙 `deb ↔ glegs bam`、`kha lag ↔ zas`、`ga re ↔ ci`；④ 句尾示證助動詞 `pa yin / song ↔ 終結助詞 so/to/ngo`！',
      },
    ],
    readings: [
      {
        id: 'bolh15-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L25 & App. 1 Literary–Spoken Parallel Passage p.270',
        readerPage: 270,
        titleZh: 'Samuels U15 × Tournadre 附錄一：拉薩口語 ↔ 古典書面雙軌對讀',
        linkedTopics: ['口語助動詞 → 書面終結助詞', '複數 tsho ↔ rnams', '書面雅詞對譯'],
        rawGloss: `\\num (LH15.T1)
\\ex 拉薩口語與古典書面語同義轉換示範
\\gla བླ་མས་ ཆོས་ གསུངས་ ནས་ སློབ་མ་ ཚོ་ དགའ་པོ་ བྱུང་ སོང་ །
\\glb bla.ma-s chos gsungs nas slob.ma tsho dgaʼ.po byung song |
\\glc 上師-ERG 法 宣說.HON CONV 弟子 PL.COLL 歡喜 生起 PST.SENS |
\\ft （口語）上師說法之後，弟子們都很歡喜。（對應書面：བླ་མས་ཆོས་གསུངས་པས་སློབ་མ་རྣམས་དགའ་བར་གྱུར་ཏོ། །）`,
        walkthroughZh: '對照三個精準轉換點：複數口語 `ཚོ (tsho)` ↔ 書面 `རྣམས (rnams)`；形容詞 `དགའ་པོ (dgaʼ po)` ↔ 書面 `དགའ་བར (dgaʼ bar)`；句末口語 `byung song` ↔ 書面 `gyur to`！',
      },
    ],
    exercises: [
      {
        id: 'bolh15-exer1',
        source: 'Tournadre',
        sourceRef: 'Tournadre App. 1 Spoken-to-Literary Conversion Drill',
        readerPage: 272,
        kind: 'transform',
        linkedTopicZh: '拉薩口語 ↔ 古典書面雙軌互譯',
        promptZh: '將以下現代拉薩口語句改寫為典雅的古典書面藏語：`ཁོང་ཚོ་ལྷ་ས་ལ་ཕྱིན་སོང་།`（他們去拉薩了）',
        stimulusScript: 'ཁོང་ཚོ་ལྷ་ས་ལ་ཕྱིན་སོང་།',
        answer: 'དེ་དག་ལྷ་སར་ཕྱིན་ཏོ། །（或 དེ་རྣམས་ལྷ་ས་རུ་དོང་ངོ་། །）',
        answerScript: 'དེ་དག་ལྷ་སར་ཕྱིན་ཏོ། །',
        answerTranslit: 'de dag lha sar phyin to /',
        explanationZh: '`khong tsho`（口語「他們」）→ 書面 `de dag / de rnams`；口語萬用 `la` → 書面濃縮終點格 `-r`（`lha sar`）；口語目擊助動詞 `song` → 書面終結助詞 `to`（因 `phyin` 古帶 da drag！）',
      },
    ],
  },

  // =========================================================================
  // SANSKRIT–TIBETAN COMPARATIVE BRIDGE (bridge-u01..u02)
  // =========================================================================
  'bridge-u01': {
    unitId: 'bridge-u01',
    examples: [
      {
        id: 'br1-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》梵藏前綴與格位對照表',
        readerPage: 280,
        script: 'प्र- → རབ་ཏུ (rab tu) · सम्यक्- → ཡང་དག་པར (yang dag par) · अनु- → རྗེས་སུ (rjes su) · अभि- → མངོན་པར (mngon par)',
        translit: 'pra- ↔ rab tu · samyak- ↔ yang dag par · anu- ↔ rjes su · abhi- ↔ mngon par',
        translationZh: '吐蕃譯經院《語合二卷》欽定梵語前綴（Upasarga）→ 藏語標準譯詞',
        analysisZh: '掌握這批固定對應，看藏文佛經立刻就能反推出背後的梵語原詞：例如看到藏文 `mngon par rdzogs par sangs rgyas pa`，立刻還原出梵語 **`abhi-saṃ-buddha`**（現等覺）！',
      },
      {
        id: 'br1-ex2',
        grammarBlockIndex: 0,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》梵藏句法對勘註記',
        script: '梵：रामेण (INS) / रामाय (DAT) / रामात् (ABL) / रामस्य (GEN) / रामे (LOC) ↔ 藏：kyis / la / las·nas / kyi / na',
        translit: 'Skt. 7 Vibhaktis ↔ Tib. rnam dbye bdun (Traditional Tibetan 7-Case Mapping)',
        translationZh: '藏文傳統聲明學（Sum cu pa）將藏語格助詞精準對應梵語八格',
        analysisZh: '譯經師用藏語「前詞加屬格」還原梵語屬格依主釋（如 `bodhi-citta → byang chub kyi sems`），並用藏語 `can / ldan` 還原梵語多財釋與領屬後綴 `-vat / -mat`（如 `bhagavat → bcom ldan ʼdas`）！',
      },
    ],
    readings: [
      {
        id: 'br1-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 Traditional Tibetan Grammatical Framework',
        titleZh: '梵藏語法轉換實演：《般若心經》「五蘊皆空」逐詞雙語對勘',
        linkedTopics: ['前綴對譯 vi- / sam-', '複合詞拆解對應', '副動詞 ↔ 獨立式'],
        rawGloss: `\\num (BR1.1)
\\ex 《般若波羅蜜多心經》梵藏逐素對照
\\gla ཕུང་པོ་ ལྔ་ པོ་ དེ་དག་ ཀྱང་ རང་བཞིན་ གྱིས་ སྟོང་པར་ རྣམ་པར་ ཡང་དག་པར་ རྗེས་སུ་ བལྟའོ །
\\glb phung.po lnga po de.dag kyang rang.bzhin gyis stong.par rnam.par yang.dag.par rjes.su blta-ʼo |
\\glc 蘊 五 COLL 彼等 亦 自性 INS 空.TERM vi- sam- anu- 觀照.PRS-SFP |
\\ft 照見彼五蘊亦皆自性空。（梵原詞：pañca skandhās tāṃś ca svabhāva-śūnyān vy-ava-lokayati sma）`,
        walkthroughZh: '親眼見證吐蕃譯師的「零遺漏前綴對譯法」：梵語一個動詞帶三個前綴，藏譯就忠實並列 `rnam par` (`vi-`) + `yang dag par` (`sam-`) + `rjes su` (`anu-`) + 動詞 `blta`！',
        parallelText: {
          label: '梵語原典對應句',
          script: 'पञ्च स्कन्धास्तांश्च स्वभावशून्यान् व्यवलोकयति स्म ।',
          translit: 'pañca skandhās tāṃś ca svabhāva-śūnyān vyavalokayati sma |',
        },
      },
    ],
    exercises: [
      {
        id: 'br1-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》梵藏前綴反推練習',
        kind: 'mcq',
        linkedTopicZh: '從藏譯反推梵語前綴與語法結構',
        promptZh: '在藏譯佛典中看到 `རྣམ་པར་ཤེས་པ (rnam par shes pa「識」)`，其對應的梵語原詞（前綴＋詞根）是？',
        options: [
          'विज्ञान (vi-jñāna)',
          'प्रज्ञान (pra-jñāna)',
          'अज्ञान (a-jñāna)',
          'संज्ञान (saṃ-jñāna)',
        ],
        answer: 'विज्ञान (vi-jñāna)',
        explanationZh: '`rnam par` 是梵語前綴 `vi-`（分別）的欽定譯詞，`shes pa` 對應 `jñāna`（知），合起來正是唯識學核心術語 `vijñāna`（識）！',
      },
    ],
  },

  'bridge-u02': {
    unitId: 'bridge-u02',
    examples: [
      {
        id: 'br2-ex1',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor Buddhist Terminology Glossary & Mahāvyutpatti',
        script: 'བྱང་ཆུབ་ཀྱི་སེམས = bodhicitta · རྟེན་ཅིང་འབྲེལ་བར་འབྱུང་བ = pratītyasamutpāda · སྟོང་པ་ཉིད = śūnyatā',
        translit: 'byang chub kyi sems = bodhicitta · rten cing ʼbrel bar ʼbyung ba = pratītyasamutpāda · stong pa nyid = śūnyatā',
        translationZh: '菩提心 · 緣起 · 空性（抽象後綴 `-tā / -tva` 一律譯作 `ཉིད nyid`！）',
        analysisZh: '佛典雙語對勘核心規律：凡梵語抽象名詞後綴 `-tā / -tva`（`śūnyatā`, `tathatā`, `dharmatā`），藏譯一律對應 **`ཉིད (nyid)`**（`stong pa nyid`, `de bzhin nyid`, `chos nyid`）！',
      },
    ],
    readings: [
      {
        id: 'br2-tr1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》梵藏佛典平行句對勘',
        titleZh: '龍樹《中論》（Mūlamadhyamakakārikā）歸敬頌梵藏平行精讀',
        linkedTopics: ['八不中道否定前綴 a-/an- ↔ med pa', '複合詞拆解對應', '梵藏雙語萊比錫標註'],
        rawGloss: `\\num (BR2.1)
\\ex 龍樹《根本中論》開篇八不歸敬頌（藏譯平行句）
\\gla གང་ གིས་ རྟེན་ཅིང་ འབྲེལ་བར་ འབྱུང་ ། འགག་པ་ མེད་པ་ སྐྱེ་ མེད་པ ། ཆད་པ་ མེད་པ་ རྟག་ མེད་པ །
\\glb gang gis rten.cing ʼbrel.bar ʼbyung | ʼgag.pa med.pa skye med.pa | chad.pa med.pa rtag med.pa |
\\glc REL ERG 依緣 連結 生起 | 滅 無 生 無 | 斷 無 常 無 |
\\ft 宣說緣起法——不滅亦不生，不斷亦不常……`,
        walkthroughZh: '比較梵語精巧的 `a-` 否定多財釋（`anirodham anutpādam anucchedam aśāśvatam`）與藏譯整齊的 `V + med pa` 七音節偈頌，同時觀察 K-Y-T 關係代詞 `yaḥ` 精準對應藏語 `gang gis`！',
        parallelText: {
          label: '梵語《中論》原頌',
          script: 'अनिरोधमनुत्पादमनुच्छेदमशाश्वतम् । अनेकार्थमनानार्थमनागममनिर्गमम् ॥',
          translit: 'anirodham anutpādam anucchedam aśāśvatam | anekārtham anānārtham anāgamam anirgamam ||',
        },
      },
    ],
    exercises: [
      {
        id: 'br2-exer1',
        source: 'Bentor',
        sourceRef: 'Bentor Glossary & Mahāvyutpatti Cross-Check',
        kind: 'parse',
        linkedTopicZh: '佛典核心術語梵藏雙向還原',
        promptZh: '將以下 4 個藏譯佛學名相還原為標準梵語原詞（IAST）：`ཆོས་ཉིད (chos nyid)`、`དེ་བཞིན་གཤེགས་པ (de bzhin gshegs pa)`、`སྙིང་རྗེ་ཆེན་པོ (snying rje chen po)`、`བཅོམ་ལྡན་འདས (bcom ldan ʼdas)`',
        stimulusScript: 'ཆོས་ཉིད · དེ་བཞིན་གཤེགས་པ · སྙིང་རྗེ་ཆེན་པོ · བཅོམ་ལྡན་འདས',
        answer: 'dharmatā · tathāgata · mahākaruṇā · bhagavat',
        answerTranslit: 'dharmatā (法性) · tathāgata (如來) · mahākaruṇā (大悲) · bhagavat (世尊)',
        explanationZh: '`nyid` 還原 `-tā`（法性 `dharmatā`）；`de bzhin` (`tathā`) + `gshegs pa` (`gata` 敬語「逝／來」) = `tathāgata`；`bcom ldan ʼdas` 為吐蕃對 `bhagavat` 的詞源學意譯（「摧毀四魔、具足六德、超出輪涅」）。',
      },
    ],
  },
};
