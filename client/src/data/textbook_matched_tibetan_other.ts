import type { UnitTextbookBundle } from './textbook_matched_types';

/**
 * Multi-Textbook Matched Examples, Readings & Exercises for:
 * - Old Literary Tibetan (bo-ot-u01..u04) — Joanna Bialek (2026)
 * - Modern Lhasa Spoken Tibetan (bo-lh-u01..u05) — Tournadre & Dorje, Gawne & Hill (2017), Samuels, 周季文/拉薩口語讀本
 * - Sanskrit–Tibetan Bridge (bridge-u01..u02) — LuoHong, Bandeng_SKT2025, Bialek2022, Bentor
 */
export const TEXTBOOK_MATCHED_TIBETAN_OTHER: Record<string, UnitTextbookBundle> = {
  // =========================================================================
  // OLD LITERARY TIBETAN (bo-ot-u01..u04)
  // =========================================================================
  'bo-ot-u01': {
    unitId: 'bo-ot-u01',
    examples: [
      {
        id: 'boot1-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 4–5 Script & Orthography p.201–319',
        readerPage: 250,
        script: 'གྱུརད་ཏོ (古典 གྱུར་ཏོ) · མྱི་ / མྱེད (古典 མི་ / མེད) · དམྱིག (古典 མིག) · གྱྀ / ནྀ (反寫 gi gu)',
        translit: 'gyurd to · myi / myed · dmyig · gyI / nI',
        translationZh: '成為了 · 人／沒有 · 眼睛 · 屬格／話題助詞（古寫本正字）',
        analysisZh: 'Bialek 2026 第 4–5 章系統論證：古藏語並非「拼寫不規範」，而是忠實記錄了吐蕃時期尚未脫落的語音特徵——例如 `da drag` (`-d`) 清楚解釋了為何古典藏語 `gyur`、`phyin`、`bstan` 後方接的終結助詞仍是 `to`（而非 *ro/*no）！',
      },
      {
        id: 'boot1-ex2',
        grammarBlockIndex: 0,
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 5 Palatalisation & ʼa chung p.295',
        readerPage: 295,
        script: 'བཙན་པོའ · དགའ་བའྀ · ཐམས་ཅད་ཀྱྀས',
        translit: 'btsan poʼ · dgaʼ baʼI · thams cad kyIs',
        translationZh: '贊普 · 歡喜之 · 一切（作格）',
        analysisZh: '吐蕃碑銘與敦煌卷子中，開音節詞尾常保留後加字 `འ (-ʼ)`（`btsan poʼ`），而唇音 `m` 遇前高元音 `i/e` 發生顎化記作 `my-`（`myi`, `myed`, `mying`）！',
      },
    ],
    readings: [
      {
        id: 'boot1-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 1 Old Tibetan Annals & Inscriptions p.62–90',
        readerPage: 78,
        titleZh: 'Bialek 2026 吐蕃編年史《大事紀年》開篇古正字精讀（PT 1288）',
        linkedTopics: ['da drag 存古', 'myi / myed 顎化', '吐蕃官職詞彙'],
        rawGloss: `\\num (OT1.B1)
\\ex 敦煌吐蕃《大事紀年》(PT 1288 · Bialek 2026 語料)
\\gla བཙན་པོ་ ཁྲི་སྲོང་རྩན་ གྱྀས་ བློན་ཆེ་ མགར་སྟོང་རྩན་ ཡུལ་ཟུང་ བསྐོསད་ ཏོ །
\\glb btsan.po khri.srong.rtsan gyIs blon.che mgar.stong.rtsan yul.zung bskosd to |
\\glc 贊普 赤松贊 ERG 大相 噶爾東贊 域松 任命.PST SFP |
\\ft 贊普松贊干布任命噶爾·東贊域松為大相。`,
        walkthroughZh: '在單句吐蕃史料裡同時觀察三項古正字特徵：① 屬／作格帶反寫 gi gu（`gyIs`）；② 動詞 `bskosd to` 顯性寫出 `da drag` (`-d`) 並支配後方終結助詞 `to`；③ 吐蕃專有頭銜 `btsan po`（贊普）與 `blon che`（大論／大相）。',
      },
    ],
    exercises: [
      {
        id: 'boot1-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 5 Orthography Conversion Drill',
        readerPage: 280,
        kind: 'transform',
        linkedTopicZh: '古藏語寫本拼寫 → 標準古典藏語轉寫',
        promptZh: '將下列敦煌古藏語詞形還原為標準古典藏語拼寫：`མྱི་མྱེད་པ`、`གསོལད་ཏོ`、`བསྟནད་པ`、`དམྱིག`',
        stimulusScript: 'མྱི་མྱེད་པ · གསོལད་ཏོ · བསྟནད་པ · དམྱིག',
        answer: 'མི་མེད་པ · གསོལ་ཏོ · བསྟན་པ · མིག',
        answerScript: 'མི་མེད་པ · གསོལ་ཏོ · བསྟན་པ · མིག',
        explanationZh: '去唇音顎化 `my- → m-`（並去掉古前加 `d-` 於 `dmyig → mig`），刪去已不書寫的 `da drag` `-d`（但留意古典藏語在 `gsol to` 中仍沿用 `to`！）。',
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
        sourceRef: 'Bialek 2026 Ch. 6–10 Phonology & Derivation p.320–507',
        readerPage: 410,
        script: 'འཁོར (自動：旋轉) ↔ སྐོར (他動：使旋轉) · འགྱུར (變為) ↔ སྒྱུར (翻譯／轉變之)',
        translit: 'ʼkhor (intr.) ↔ skor (tr., *s-khor) · ʼgyur (intr.) ↔ sgyur (tr., *s-gyur)',
        translationZh: '旋轉 ↔ 使旋轉（繞轉）· 變化 ↔ 使轉變／翻譯',
        analysisZh: 'Bialek 2026 第 8–10 章核心論題——**非音節派生（Non-Syllabic Derivation）**：古藏語藉由上加使動前綴 `s-` 把自動詞轉為他動使役動詞（`ʼgyur → sgyur`），同時引發聲母清濁與送氣的系統性音位交替！',
      },
    ],
    readings: [
      {
        id: 'boot2-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 9–10 Derivational Morphology p.450',
        readerPage: 450,
        titleZh: 'Bialek 2026 古藏語動詞配對與名物派生原典例句',
        linkedTopics: ['前綴 s- 使動派生', '前綴 ʼ- 自動／去及物化', '名詞化詞綴'],
        rawGloss: `\\num (OT2.B1)
\\ex 古藏語自他動詞語素對照（Bialek 2026）
\\gla བདག་ གྱྀས་ འཁོར་ལོ་ བསྐོརད་ པས་ འཁོར་ལོ་ རང་ འཁོར་ ཏོ །
\\glb bdag gyIs ʼkhor.lo bskord pas ʼkhor.lo rang ʼkhor to |
\\glc 我 ERG 輪.ABS 轉動.CAUS.PST CONV 輪.ABS 自 旋轉.INTR SFP |
\\ft 因我轉動法輪，法輪遂自行旋轉。`,
        walkthroughZh: '同根雙形同句現身：他動使役 `bskord`（帶上加 `s-` ＋ 過去前加 `b-` ＋ `da drag`）支配作格主語 `bdag gyIs`；自動不及物 `ʼkhor`（帶 `ʼ-`）則配通格主語 `ʼkhor lo`！',
      },
    ],
    exercises: [
      {
        id: 'boot2-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 8 Causative s-Prefix Quiz',
        readerPage: 420,
        kind: 'mcq',
        linkedTopicZh: '古藏語 `s-` 使動前綴形態交替',
        promptZh: '下列哪一組動詞展示了古藏語「`ʼ-`（自動）↔ `s-`（使動他動）」的歷史形態派生？',
        options: [
          'འགྲུབ (ʼgrub 自行成就) ↔ སྒྲུབ (sgrub 修持使成)',
          'ཡིན (yin 是) ↔ ཡོད (yod 有)',
          'བདག (bdag 我) ↔ ཁྱོད (khyod 你)',
          'ཆོས (chos 法) ↔ དགེ (dge 善)',
        ],
        answer: 'འགྲུབ (ʼgrub 自行成就) ↔ སྒྲུབ (sgrub 修持使成)',
        explanationZh: '漢藏語系古老的 `*s-` 使動前綴在藏語中完美保存於上加字 `ས (s-)`：`ʼgrub`（事成）→ `sgrub`（使之成＝修持成就）；`ʼgyur`（變）→ `sgyur`（使之變＝翻譯）。',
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
        sourceRef: 'Bialek 2026 Ch. 11–16 Simple Clause & Valency p.508–837',
        readerPage: 620,
        script: 'རྒྱལ་པོས་བློན་པོ་ལ་ཡུལ་གནང་ངོ་། ། (三價授與句 [ERG – DAT – ABS])',
        translit: 'rgyal pos blon po la yul gnang ngo /',
        translationZh: '國王將封地賞賜給大臣。',
        analysisZh: 'Bialek 2026 第 14–16 章將古藏語簡單句嚴格按配價（Valency）分類：一價 `[ABS]`、二價及物 `[ERG – ABS]`、二價體驗 `[ABS – DAT]` 與三價授與 `[ERG – DAT – ABS]`。',
      },
    ],
    readings: [
      {
        id: 'boot3-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 15–16 Grammatical Relations p.740',
        readerPage: 740,
        titleZh: 'Bialek 2026 古藏語配價格局：唐蕃會盟碑盟誓句（821–823 CE）',
        linkedTopics: ['作格施事 ERG', '配價框架', '古藏語句法關係'],
        rawGloss: `\\num (OT3.B1)
\\ex 拉薩大昭寺前《唐蕃會盟碑》名句（Bialek 2026 碑銘語料）
\\gla བོད་ དང་ རྒྱ་ གཉིས་ ཀྱིས་ མཛའ་བ་ ཆེན་པོ་ བཙུགས་ ཏེ །
\\glb bod dang rgya gnyis kyis mdzaʼ.ba chen.po btsugs te |
\\glc 吐蕃 COM 唐朝 二 ERG 友好盟誓 大 建立.PST CONV |
\\ft 吐蕃與大唐兩國締結大盟，永敦和好……`,
        walkthroughZh: '碑銘體精練嚴整：`bod dang rgya gnyis`（伴隨格並列主語）整體掛上作格 `kyis`，支配通格受事 `mdzaʼ ba chen po`（大友好盟約）與及物動詞過去幹 `btsugs`（建立）。',
      },
    ],
    exercises: [
      {
        id: 'boot3-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 14 Valency Frame Exercise',
        readerPage: 680,
        kind: 'mcq',
        linkedTopicZh: '古藏語三價動詞配價格框架',
        promptZh: '古藏語授與類三價動詞（如 `stsol` 賜予、`gtong` 派遣/贈送）的標準格位配價框架是？',
        options: [
          '[ERG（施事）– DAT（領受者 la）– ABS（所贈物 ∅）]',
          '[ABS – ABS – ABS]',
          '[GEN – EL – DEL]',
          '[LOC – ERG – TERM]',
        ],
        answer: '[ERG（施事）– DAT（領受者 la）– ABS（所贈物 ∅）]',
        explanationZh: '施事者帶作格（ERG），領受對象帶與格 `la`（DAT），而所交付的具體事物保持零標記通格（ABS）。',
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
        sourceRef: 'Bialek 2026 Ch. 17–20 Complex Sentences & Discourse p.838–1033',
        readerPage: 880,
        script: 'བོད་ཡུལ་དུ་བོད་སྐྱིད་རྒྱ་ཡུལ་དུ་རྒྱ་སྐྱིད་པར་བྱའོ། །',
        translit: 'bod yul du bod skyid rgya yul du rgya skyid par byaʼo /',
        translationZh: '使蕃人在蕃境安樂，唐人在唐土安樂。',
        analysisZh: '出自拉薩《唐蕃會盟碑》（821–823）千古名句！兩個對稱分句共用末端的分析式使動義務結構 `par byaʼo`（「應當使其如此」），是古藏語篇章對仗（parallelism）的巔峰範本。',
      },
    ],
    readings: [
      {
        id: 'boot4-tr1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 1–2 Textual Study & Annotation p.110',
        readerPage: 110,
        titleZh: 'Bialek 2026 敦煌《吐蕃贊普傳記》（PT 1287）史料篇章精讀',
        linkedTopics: ['複句篇章銜接', '古藏語萊比錫標註體例', '省略同指論元'],
        rawGloss: `\\num (OT4.B1)
\\ex 敦煌《吐蕃編年傳記》(PT 1287 · 經典古藏語複句)
\\gla བཙན་པོ་ དགུང་ དུ་ གཤེགས་ ནས་ སྲས་ གཅུང་ གྱྀས་ རྒྱལ་སྲྀད་ བཟུང་ ངོ་ །
\\glb btsan.po dgung du gshegs nas sras gcung gyIs rgyal.srId bzung ngo |
\\glc 贊普 天穹 TERM 逝去.HON CONV 王子 幼弟 ERG 王政 執掌.PST SFP |
\\ft 贊普賓天（崩逝）之後，幼子繼承執掌了吐蕃王政。`,
        walkthroughZh: '留意吐蕃宮廷史料專用委婉敬語：`dgung du gshegs`（字面「往歸天穹」＝贊普崩逝），透過順承副動詞 `nas` 銜接下一分句的新主語 `sras gcung gyIs`（主語轉換 switch-reference 在藏語中以顯性作格標出）！',
      },
    ],
    exercises: [
      {
        id: 'boot4-exer1',
        source: 'Bialek2026',
        sourceRef: 'Bialek 2026 Ch. 19 Discourse Analysis Exercise',
        readerPage: 960,
        kind: 'translate_to_zh',
        linkedTopicZh: '《唐蕃會盟碑》經典古藏語翻譯',
        promptZh: '翻譯並解析會盟碑結語名句：`བོད་བོད་ཡུལ་ན་སྐྱིད། རྒྱ་རྒྱ་ཡུལ་ན་སྐྱིད།`',
        stimulusScript: 'བོད་བོད་ཡུལ་ན་སྐྱིད། རྒྱ་རྒྱ་ཡུལ་ན་སྐྱིད།',
        stimulusTranslit: 'bod bod yul na skyid / rgya rgya yul na skyid /',
        answer: '蕃人於蕃土安樂，漢人於漢土安樂。',
        explanationZh: '高度精練的古藏語韻律對句：`na` 表處所位格，形容詞謂語 `skyid`（「安樂」）直接作句末謂詞，省略繫詞與終結助詞以強化銘文莊嚴感。',
      },
    ],
  },

  // =========================================================================
  // MODERN LHASA SPOKEN TIBETAN (bo-lh-u01..u05)
  // =========================================================================
  'bo-lh-u01': {
    unitId: 'bo-lh-u01',
    examples: [
      {
        id: 'bolh1-ex1',
        grammarBlockIndex: 0,
        source: 'Tournadre',
        sourceRef: 'Tournadre & Dorje《Manual of Standard Tibetan》p.35–58',
        readerPage: 44,
        script: 'ཀ (ká 高平) vs. ག (kha 低升) · གངས (khang 高降) vs. བསྒྲུབས (trup 高降)',
        translit: 'ka [ká 高調] vs. ga [kʰà 低調] · gangs [kʰàŋ] vs. bsgrubs [ʈúp 高降]',
        translationZh: '拉薩話聲調生成示範：清基字→高調，單寫濁基字→低調送氣，帶前後加字的濁基字→低調不送氣',
        analysisZh: 'Tournadre 拼讀核心三律：① 清輔音基字（如 `ཀ ཁ ཅ ཆ ཏ ཐ པ ཕ`）一律讀**高調**；② 鼻音與半元音單寫為低調（如 `ང་ ngà`），加上上／前加字立刻拉成**高調**（如 `ལྔ་ ngá`「五」、`སྣ་ ná`「鼻」）；③ 韻尾 `-d / -s / -l / -n` 會令元音發生**變音（umlaut：a→ä, o→ö, u→ü）**！',
      },
      {
        id: 'bolh1-ex2',
        grammarBlockIndex: 0,
        source: 'LhasaReader',
        sourceRef: '周季文《藏文拼音教材・拉薩音》p.25–68',
        readerDocId: 'book-lh-zhou-jiwen',
        script: 'བོད → phö̀ (西藏) · ཆོས → chö́ (法) · ལྷ་ས → lhäsa / lhása (拉薩) · སྐད → kä́ (語言)',
        translit: 'bod [pʰø̀ʔ] · chos [tɕʰǿʔ] · lha sa [l̥ása] · skad [kɛ́ʔ]',
        translationZh: '西藏 · 佛法 · 拉薩 · 語言',
        analysisZh: '周季文《拉薩音》必背變音四組：`a + d/s/n/l → ä/e`（`skad → kä́`）；`o + d/s/n/l → ö`（`bod → phö̀`, `chos → chö́`）；`u + d/s/n/l → ü`（`bdud → dǜ`）！',
      },
    ],
    readings: [
      {
        id: 'bolh1-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre《Manual of Standard Tibetan》L1 Greeting & Place Names p.76–79',
        readerPage: 78,
        titleZh: 'Tournadre 第 1 課拼音讀本：拉薩日常問候與地名發音實演',
        linkedTopics: ['高／低調辨識', '前加字靜音與變音', '拉薩語序 SOV'],
        rawGloss: `\\num (LH1.T1)
\\ex Tournadre L1 p.78 拉薩入門會話
\\gla བཀྲ་ཤིས་ བདེ་ལེགས ། ཁྱེད་རང་ ག་ནས་ ཡིན་ པ ། ང་ ལྷ་ས་ ནས་ ཡིན །
\\glb bkra.shis bde.legs | khyed.rang ga.nas yin pa | nga lha.sa nas yin |
\\glc 吉祥(trashi) 安樂(dele) | 您(khyerang) 何處-從(khane) 是.EGO Q | 我(nga) 拉薩(lhasa) 從 是.EGO |
\\ft 扎西德勒（您好）！請問您是哪裡人？——我是拉薩人。`,
        walkthroughZh: '逐音節聽出拼寫與讀音的規則轉換：`bkra`（前加 `b-` 靜音，`k+r` 捲舌化讀 `tra` 高調）、`shis`（尾 `-s` 使 `i` 拉長變調 `shi:`）、`bde`（前加 `b-` 使濁 `d` 不送氣讀低調 `de`）、`legs`（讀 `le:`）！',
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
      {
        id: 'bolh1-exer2',
        source: 'LhasaReader',
        sourceRef: '周季文《拉薩音》變音練習',
        readerDocId: 'book-lh-zhou-jiwen',
        kind: 'parse',
        linkedTopicZh: '韻尾 `-d / -s` 引發元音變音（a→ä, o→ö, u→ü）',
        promptZh: '寫出這四個超高頻詞在拉薩話中的實際發音特徵（聲調＋是否變音）：`བོད (bod)`、`སྐད (skad)`、`ཡུལ (yul)`、`ཆོས (chos)`',
        stimulusScript: 'བོད · སྐད · ཡུལ · ཆོས',
        answer: 'phö̀ (低調變音ö) · kä́ (高調變音ä) · yǜl (低調變音ü) · chö́ (高調變音ö)',
        explanationZh: '四個韻尾全屬於前化音 `d / s / l`，因此 `o→ö`, `a→ä`, `u→ü` 全部觸發變音；`བ` 單寫濁唇音讀低調送氣 `ph-`！',
      },
    ],
  },

  'bo-lh-u02': {
    unitId: 'bo-lh-u02',
    examples: [
      {
        id: 'bolh2-ex1',
        grammarBlockIndex: 0,
        source: 'Tournadre',
        sourceRef: 'Tournadre《Manual of Standard Tibetan》L2–L5 p.82–112',
        readerPage: 109,
        script: 'ང་སློབ་ཕྲུག་ཡིན། (Ego 自我) · ཁོང་དགེ་རྒན་རེད། (Factual 客觀) · ང་ལ་དེབ་ཡོད། (我有) · ཅོག་ཙེའི་སྒང་ལ་དེབ་འདུག (目擊桌上有書)',
        translit: 'nga slob phrug yin / · khong dge rgan red / · nga la deb yod / · cog tseʼi sgang la deb ʼdug /',
        translationZh: '我是學生。他是老師。我有書。桌上（我親眼看到）有本書。',
        analysisZh: 'Tournadre 第 1–5 課與 Gawne & Hill 2017 的示證四宮格：① 判斷繫詞：`yin`（自我已知）vs. `red`（客觀事實）；② 存在繫詞：`yod`（自我領屬／熟悉）vs. `ʼdug`（親眼目擊感官發現）vs. `yod red`（普遍常識，如「拉薩有很多寺院」）！',
      },
      {
        id: 'bolh2-ex2',
        grammarBlockIndex: 0,
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 3 & Ch. 7 (Anticipation Rule) p.194',
        readerPage: 194,
        script: 'ཁྱེད་རང་བོད་པ་ཡིན་པས། (問句預期對方答 yin，故問句先用 yin!) → ལགས་ཡིན། ང་བོད་པ་ཡིན།',
        translit: 'khyed rang bod pa yin pas / → lags yin / nga bod pa yin /',
        translationZh: '請問您是藏族嗎？——是的，我是藏族。',
        analysisZh: '拉薩話最迷人的**預期規則（Anticipation Rule）**：向第二人稱「你」提問時，問話者要站在對方的立場「預支」對方回答時會用的繫詞！因為對方會答 `yin`，所以問「你是嗎」也用 **`yin pas`**（不用 *red pas）！',
      },
    ],
    readings: [
      {
        id: 'bolh2-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L4–L5 Dialogue p.100–110',
        readerPage: 105,
        titleZh: 'Tournadre 第 4–5 課會話：自我介紹、國籍與示證繫詞實演',
        linkedTopics: ['判斷繫詞 yin / red', '預期規則 yin pas', '普遍常識 yod red'],
        rawGloss: `\\num (LH2.T1)
\\ex Tournadre L4–5 實境會話（p.105 改編對讀）
\\gla ངའི་ མིང་ ལ་ བཀྲ་ཤིས་ ཟེར་ གྱི་ཡོད ། ཕ་རན་སི་ ལ་ ལྷ་ས་ ནང་བཞིན་ གངས་རི་ མང་པོ་ ཡོད་རེད་ པས །
\\glb nga-ʼi ming la bkra.shis zer gyi.yod | pha.ran.si la lha.sa nang.bzhin gangs.ri mang.po yod.red pas |
\\glc 我-GEN 名字 DAT 扎西 稱呼 IPFV.EGO | 法國 LOC 拉薩 如 雪山 很多 EX.FACT Q |
\\ft 我的名字叫扎西。法國也像拉薩一樣有很多雪山嗎？`,
        walkthroughZh: '精準體驗三種示證選擇：說自己名字用自我已知 `gyi yod`；問法國的地理常識（既非親眼剛發現也非個人領屬）用普遍常識繫詞 **`yod red`**！',
      },
      {
        id: 'bolh2-tr2',
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Units 1–4',
        titleZh: 'Samuels《Colloquial Tibetan》第 3 單元：目擊發現 `ʼdug` vs. 自我領屬 `yod`',
        linkedTopics: ['目擊感官 ʼdug', '否定 mi ʼdug / med'],
        rawGloss: `\\num (LH2.S1)
\\ex Samuels Units 3–4 示證對比會話
\\gla དཀར་ཡོལ་ ནང་ ལ་ ཇ་ འདུག་ གས ། ལགས་ མི་འདུག ། དཀར་ཡོལ་ སྟོང་པ་ རེད །
\\glb dkar.yol nang la ja ʼdug gas | lags mi.ʼdug | dkar.yol stong.pa red |
\\glc 茶碗 內 LOC 茶 EX.SENS Q | 敬語 NEG.EX.SENS | 茶碗 空 COP.FACT |
\\ft （看看）茶碗裡面有茶嗎？——沒有呢（我看見空了），茶碗是空的。`,
        walkthroughZh: '茶碗裡有沒有茶需要「親眼看一眼才知道」，因此問句用 `ʼdug gas`、回答「看過了沒有」用 `mi ʼdug`（絕不用表示個人長期沒有的 `med`）！',
      },
    ],
    exercises: [
      {
        id: 'bolh2-exer1',
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 7 Evidential Selection Quiz',
        readerPage: 205,
        kind: 'mcq',
        linkedTopicZh: '四種存在繫詞（`yod / ʼdug / yod red / med`）情境選擇',
        promptZh: '你剛走進朋友的房間，突然發現桌上有兩隻貓（事前不知，親眼看見），應該用哪一個存在繫詞？',
        options: ['འདུག (ʼdug · 目擊感官)', 'ཡོད (yod · 自我領屬)', 'ཡོད་རེད (yod red · 普遍常識)', 'ཡིན (yin · 自我判斷)'],
        answer: 'འདུག (ʼdug · 目擊感官)',
        explanationZh: '透過當下五官直接目擊的新發現（mirative / testimonial）在拉薩話裡一律用 `འདུག (ʼdug)`；若那兩隻貓是你自己養的，才用 `yod`！',
      },
      {
        id: 'bolh2-exer2',
        source: 'Tournadre',
        sourceRef: 'Tournadre L4 Anticipation Rule Drill p.98',
        readerPage: 98,
        kind: 'translate_to_target',
        linkedTopicZh: '預期規則（Anticipation Rule）問句造句',
        promptZh: '用拉薩口語翻譯問句與回答：「請問您有時間（དུས་ཚོད dus tshod）嗎？——有，我有時間。」',
        answer: 'ཁྱེད་རང་ལ་དུས་ཚོད་ཡོད་པས། — ལགས་ཡོད། ང་ལ་དུས་ཚོད་ཡོད།',
        answerScript: 'ཁྱེད་རང་ལ་དུས་ཚོད་ཡོད་པས། — ལགས་ཡོད། ང་ལ་དུས་ཚོད་ཡོད།',
        answerTranslit: 'khyed rang la dus tshod yod pas / — lags yod / nga la dus tshod yod /',
        explanationZh: '問對方有沒有時間，預期對方會回答 `yod`（自我擁有的時間），因此問句也要提前用 `yod pas`！',
      },
    ],
  },

  'bo-lh-u03': {
    unitId: 'bo-lh-u03',
    examples: [
      {
        id: 'bolh3-ex1',
        grammarBlockIndex: 0,
        source: 'Tournadre',
        sourceRef: 'Tournadre L7–L14 Past & Imperfective Auxiliaries p.125–200',
        readerPage: 134,
        script: 'ངས་ཁ་ལག་བཟས་པ་ཡིན། (自主做了) · ཁོང་ཕེབས་སོང་། (親眼目擊他走了) · ཆར་པ་བབས་བཞག (看地濕推斷剛下過雨) · ངའི་ལག་པ་ན་བྱུང་། (非自主親歷我手痛了)',
        translit: 'ngas kha lag bzas pa yin / · khong phebs song / · char pa babs bzhag / · ngaʼi lag pa na byung /',
        translationZh: '我吃過飯了。他離開了（我親眼見）。剛下過雨（從地面痕跡推知）。我手痛了（我親身經歷）。',
        analysisZh: '過去時四大示證助動詞黃金四分法：`pa yin`（自我自主行動）、`song`（親眼目擊他者或客觀變化）、`byung`（朝向「我」發生或「我」的非自主體驗）、`bzhag`（憑結果痕跡推斷 inferential）！',
      },
      {
        id: 'bolh3-ex2',
        grammarBlockIndex: 0,
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 5–6 (song vs. byung) & Ch. 8 (bzhag) p.168',
        readerPage: 168,
        script: 'ཁོང་གིས་ང་ལ་དེབ་གཅིག་གནང་བྱུང་། (動作指向我 → byung) vs. ཁོང་གིས་བཀྲ་ཤིས་ལ་དེབ་གཅིག་གནང་སོང་། (動作指向他人 → song)',
        translit: 'khong gis nga la deb gcig gnang byung / vs. khong gis bkra shis la deb gcig gnang song /',
        translationZh: '他送了我一本書（指向第一人稱用 byung）vs. 他送了扎西一本書（我目擊他給別人用 song）',
        analysisZh: 'Gawne & Hill 專章揭示 `byung`（原義「來到／出現」）的「向心性（egophoric receptive）」：只要動作的受益者或經歷者是「我」，即使施事是第三人稱，過去助動詞也必用 `byung`！',
      },
    ],
    readings: [
      {
        id: 'bolh3-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L11–L13 Narrative & Evidential Shift p.178',
        readerPage: 178,
        titleZh: 'Tournadre 第 11–13 課：拉薩口語過去時四助動詞實境對讀',
        linkedTopics: ['pa yin 自我自主過去', 'song 目擊過去', 'bzhag 結果推斷', 'gi ʼdug 正在目擊'],
        rawGloss: `\\num (LH3.T1)
\\ex Tournadre L11–13 示證切換短篇
\\gla ཁ་སང་ ང་ ཁྲོམ་ ལ་ ཕྱིན་ པ་ཡིན ། དེ་རིང་ ཕྱི་ལོགས་ ལ་ གངས་ མང་པོ་ བབས་ བཞག །
\\glb kha.sang nga khrom la phyin pa.yin | de.ring phyi.logs la gangs mang.po babs bzhag |
\\glc 昨天 我 市場 DAT 去.PST PST.EGO | 今天 外面 LOC 雪 很多 降.PST PST.INFER |
\\ft 昨天我去市場了（我自己主動去的）；今天外面（一看滿地白雪）下了好大的雪啊！`,
        walkthroughZh: '看說話者如何瞬間切換語氣：昨天自己去逛街是親身自主行為 → `phyin pa yin`；早上推開窗看見滿地積雪，並沒親眼看它整夜下，而是憑積雪痕跡推斷 → **`babs bzhag`**！',
      },
    ],
    exercises: [
      {
        id: 'bolh3-exer1',
        source: 'GawneHill2017',
        sourceRef: 'Gawne & Hill 2017 Ch. 6 & 8 Evidential Contrast Quiz',
        readerPage: 232,
        kind: 'mcq',
        linkedTopicZh: '`pa yin` / `song` / `byung` / `bzhag` 精準辨析',
        promptZh: '早上起來看到廚房桌上的茶杯空了，知道室友剛才把茶喝完了（沒親眼看到過程），句末應選哪個助動詞？',
        options: ['བཞག (bzhag · 痕跡推斷)', 'སོང (song · 親眼目擊過程)', 'པ་ཡིན (pa yin · 我自己喝的)', 'བྱུང (byung · 指向我的體驗)'],
        answer: 'བཞག (bzhag · 痕跡推斷)',
        explanationZh: '`bzhag`（口語讀作 `shaʼ`）專表「沒親眼看到動作過程，但看到了留下的現場證據（inferential / deferred evidence）」！',
      },
    ],
  },

  'bo-lh-u04': {
    unitId: 'bo-lh-u04',
    examples: [
      {
        id: 'bolh4-ex1',
        grammarBlockIndex: 0,
        source: 'Tournadre',
        sourceRef: 'Tournadre L16–L22 Honorific System (zhe sa) p.212–250',
        readerPage: 215,
        script: 'ཕེབས (去/來 HON ← འགྲོ/ཡོང) · བཞེས (吃/喝/拿 HON ← ཟ/འཐུང) · གསུངས (說 HON ← བཤད) · གཟིགས (看 HON ← ལྟ) · ཕྱག་དེབ (書 HON ← དེབ)',
        translit: 'phebs · bzhes · gsungs · gzigs · phyag deb',
        translationZh: '蒞臨／前往 · 享用 · 宣說 · 閱覽 · 尊書（手 phyag ＋ 書 deb）',
        analysisZh: '拉薩話敬語（`ཞེ་ས zhe sa`）構詞極有規律：身體與日用品前冠上核心敬語名詞（如手 **`ཕྱག phyag`** → `phyag deb` 書、`phyag dngul` 錢；口 **`ཞལ zhal`** → `zhal lag` 飯菜；身 **`སྐུ sku`** → `sku gzugs` 身體）！且**永遠不可對自己使用敬語**！',
      },
    ],
    readings: [
      {
        id: 'bolh4-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L22–L23 Market & Shopping Dialogue p.256',
        readerPage: 256,
        titleZh: 'Tournadre 拉薩市集對話：買蘋果殺價與敬語交際（p.256 原典）',
        linkedTopics: ['市集日常敬語', '數詞量詞與價格', '條件句 na'],
        rawGloss: `\\num (LH4.T1)
\\ex Tournadre p.256 市集實境會話（Lobzang 與攤販）
\\gla ཨ་ཅག་ལགས ། ཀུ་ཤུ་ ག་ཚོད་ རེད ། རྒྱ་མ་ གཅིག་ ལ་ སྒོར་མོ་ བཞི་ རེད ། ག་ཚོད་ བཞེས་ ག །
\\glb a.cag.lags | ku.shu ga.tshod red | rgya.ma gcig la sgor.mo bzhi red | ga.tshod bzhes ga |
\\glc 大姊-HON | 蘋果 多少 COP.FACT | 斤 一 DAT 元 四 COP.FACT | 多少 買.HON FUT.Q |
\\ft 大姊您好，蘋果多少錢？——四塊錢一斤。您要買多少？`,
        walkthroughZh: '極道地的拉薩生活口語！攤販對顧客買東西用萬能敬語動詞 **`བཞེས (bzhes)`**（可表吃、喝、買、收受）；顧客稱呼女性攤販用親切敬稱 **`ཨ་ཅག་ལགས (a cag lags)`**（大姊您好）！',
      },
    ],
    exercises: [
      {
        id: 'bolh4-exer1',
        source: 'Samuels',
        sourceRef: 'Samuels《Colloquial Tibetan》Units 6–8 Honorific Drill',
        kind: 'transform',
        linkedTopicZh: '普通語 → 拉薩敬語（zhe sa）替換練習',
        promptZh: '把以下普通說法改寫成對尊長使用的敬語句：`ཁྱེད་རང་ཇ་འཐུང་གི་ཡིན་པས།`（您要喝茶嗎？）',
        stimulusScript: 'ཁྱེད་རང་ཇ་འཐུང་གི་ཡིན་པས།',
        answer: 'ཁྱེད་རང་གསོལ་ཇ་བཞེས་ཀྱི་ཡིན་པས།',
        answerScript: 'ཁྱེད་རང་གསོལ་ཇ་བཞེས་ཀྱི་ཡིན་པས།',
        answerTranslit: 'khyed rang gsol ja bzhes kyi yin pas /',
        explanationZh: '「茶」`ja` → 敬語 `གསོལ་ཇ (gsol ja)`；「喝」`ʼthung` → 敬語 `བཞེས (bzhes)`；注意 `bzhes` 尾音 `-s` 讓後方的進行助詞由 `gi` 依韻尾連音變為 `kyi`！',
      },
    ],
  },

  'bo-lh-u05': {
    unitId: 'bo-lh-u05',
    examples: [
      {
        id: 'bolh5-ex1',
        grammarBlockIndex: 0,
        source: 'Tournadre',
        sourceRef: 'Tournadre L23–L25 Literary Bridge p.255–275',
        readerPage: 262,
        script: '口語：ངས་དེབ་འདི་བཀླགས་པ་ཡིན།  ↔  書面：བདག་གིས་གླེགས་བམ་འདི་བཀླགས་སོ། །',
        translit: 'Spoken: ngas deb ʼdi bklags pa yin / ↔ Literary: bdag gis glegs bam ʼdi bklags so /',
        translationZh: '我讀了這本書（現代拉薩口語 vs. 古典書面藏語）',
        analysisZh: '三大對譯轉換一眼掌握：① 人稱代詞 `nga → bdag`；② 詞彙雅化 `deb → glegs bam`（經函）；③ 句尾把口語示證助動詞 `pa yin` 換回古典無示證的**終結助詞 `so`**！',
      },
    ],
    readings: [
      {
        id: 'bolh5-tr1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L25 Literary–Spoken Parallel Passage p.270',
        readerPage: 270,
        titleZh: 'Tournadre 第 25 課：拉薩口語 ↔ 古典書面雙軌對讀',
        linkedTopics: ['口語助動詞 → 書面終結助詞', '副動詞 byas nas → te / nas', '書面雅詞對譯'],
        rawGloss: `\\num (LH5.T1)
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
        id: 'bolh5-exer1',
        source: 'Tournadre',
        sourceRef: 'Tournadre L25 Spoken-to-Literary Conversion Drill',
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
