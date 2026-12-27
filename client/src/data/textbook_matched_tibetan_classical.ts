import type { UnitTextbookBundle } from './textbook_matched_types';

/**
 * Multi-Textbook Matched Examples, Readings & Exercises for Classical Tibetan (bo-cl-u01..u08).
 * Matched directly against Joanna Bialek (2022), Michael Hahn, Yael Bentor (2013), and Nathan Hill (Verbinator 2000).
 */
export const TEXTBOOK_MATCHED_TIBETAN_CLASSICAL: Record<string, UnitTextbookBundle> = {
  // =========================================================================
  // BO-CL-U01: 古典藏語語法基礎、EWTS 轉寫與名詞短語結構
  // =========================================================================
  'bo-cl-u01': {
    unitId: 'bo-cl-u01',
    examples: [
      {
        id: 'bocl1-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L1–2 p.52–66',
        readerPage: 55,
        script: 'རྒྱལ་པོ་ཆེན་པོ་དེ་བཟང་པོ་ཡིན་ནོ། ། ཁང་པ་དེ་ན་མི་གསུམ་ཡོད་དོ། །',
        translit: 'rgyal po chen po de bzang po yin no / khang pa de na mi gsum yod do /',
        translationZh: '那位大國王是賢善的。那棟屋子裡有三個人。',
        analysisZh: 'Bialek 第 1–2 課對比兩大繫詞與名詞短語右向擴展：① `rgyal po`（名詞）+ `chen po`（形容詞）+ `de`（指示詞）→ 以 `yin` 表本質／屬性判斷；② `mi`（名詞）+ `gsum`（數詞）→ 以 `yod` 表存在於某處（配位格 `na`）！',
      },
      {
        id: 'bocl1-ex2',
        grammarBlockIndex: 0,
        source: 'Hahn',
        sourceRef: 'Hahn《Textbook of Classical Literary Tibetan》L1–L3 p.34–45',
        readerPage: 34,
        script: 'བླ་མ་ཞིག · ཆོས་ཤིག · ལུས་ཤིག · བདག་གོ · གསུངས་སོ · གྱུར་ཏོ',
        translit: 'bla ma zhig · chos shig · lus shig · bdag go · gsungs so · gyur to',
        translationZh: '一位上師 · 一法 · 一身 · 乃我也 · 宣說了 · 成為了',
        analysisZh: 'Hahn 前三課最核心的韻尾同化規律：不定助詞（`cig / zhig / shig`）與終結助詞（`slar bsdu`）皆嚴格受前一音節後加字支配；注意 `gyur to` 保留了古藏語 `da drag`（`gyurd + to`）的歷史殘留！',
      },
      {
        id: 'bocl1-ex3',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor《A Classical Tibetan Reader》Table of Connectors p.17',
        readerPage: 17,
        script: 'སངས་རྒྱས་རྣམས · མི་དག · རི་བོ་མཐོན་པོ་འདི',
        translit: 'sangs rgyas rnams · mi dag · ri bo mthon po ʼdi',
        translationZh: '諸佛 · 諸人（某些人）· 這座高山',
        analysisZh: '古典藏語複數標記 `rnams`（多數全稱）與 `dag`（若干／雙複數）置於名詞與形容詞之後、格助詞之前；無複數標記的名詞本身可單可複。',
      },
    ],
    readings: [
      {
        id: 'bocl1-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L2 Reading & Analysis p.66–68',
        readerPage: 66,
        titleZh: 'Bialek 第 2 課讀本：基本判斷句與終結助詞實演',
        linkedTopics: ['名詞短語語序', 'yin / yod 繫詞對立', '終結助詞 slar bsdu'],
        rawGloss: `\\num (BC1.B1)
\\ex Bialek 2022 L2–3 基礎句型 (p.66)
\\gla ཁྱོད་ ཀྱི་ སྐད་ སྙན་པ་ ཡིན་ ནོ ། ང་ ཡང་ ཡུལ་ འདི་ ན་ ཡོད་ དོ །
\\glb khyod kyi skad snyan.pa yin no | nga yang yul ʼdi na yod do |
\\glc 你 GEN 聲音 悅耳 COP.EQ SFP | 我 亦 地方 此 LOC COP.EX SFP |
\\ft 你的聲音十分悅耳；我也在此地。`,
        walkthroughZh: 'Bialek 特別指出：終結助詞（`no`, `do`）不須譯出，它只標記一個獨立完整陳述句的結束；在繫詞 `yin` / `yod` 之後有時也可省略終結助詞（如僅寫 `snyan pa yin /`）。',
      },
      {
        id: 'bocl1-tr2',
        source: 'Hahn',
        sourceRef: 'Hahn L3 Nominal Phrase & Copula Sentences p.45',
        readerPage: 45,
        titleZh: 'Hahn 第 3 課：否定繫詞（`ma yin` / `med`）對照讀本',
        linkedTopics: ['否定前綴 ma / mi', '繫詞否定 med = mi + yod'],
        rawGloss: `\\num (BC1.H1)
\\ex Hahn L3 否定繫詞對比句
\\gla འདི་ ནི་ བདག་ གི་ ནོར་ མ་ཡིན་ ནོ ། ཁྱིམ་ དེ་ ན་ མི་ གཅིག་ ཀྱང་ མེད་ དོ །
\\glb ʼdi ni bdag gi nor ma.yin no | khyim de na mi gcig kyang med do |
\\glc 此 TOP 我 GEN 財富 NEG.COP SFP | 屋 彼 LOC 人 一 即使 NEG.EX SFP |
\\ft 這並非我的財物；那屋子裡連一個人也沒有。`,
        walkthroughZh: '必背兩組否定對應：`yin`（是）↔ **`ma yin` / `min`**（不是）；`yod`（有／在）↔ **`med`**（沒有／不在，來自 `mi + yod` 縮合）；話題標記 `ni` 用於凸顯主語「至於這件東西……」。',
      },
    ],
    exercises: [
      {
        id: 'bocl1-exer1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L1 Exercise p.59',
        readerPage: 59,
        kind: 'transform',
        linkedTopicZh: 'EWTS Wylie 轉寫與基字（ming gzhi）判斷',
        promptZh: '將下列 Bialek 第 1 課練習音節轉寫為標準 EWTS Wylie，並指出每個音節的「基字（root letter）」：',
        stimulusScript: 'བསྒྲུབས · གཡོན · འབྲས · དབང · བརྩེ',
        answer: 'bsgrubs (基字 g) · g.yon (基字 y) · ʼbras (基字 b) · dbang (基字 b) · brtse (基字 ts)',
        answerTranslit: 'bsgrubs (g) · g.yon (y，須加小點區分 gyon!) · ʼbras (b) · dbang (b) · brtse (ts)',
        explanationZh: '特別注意 `གཡོན (g.yon 左)`：前加字 `g-` 加基字 `y` 在 Wylie 中必須加點寫作 **`g.y`**，否則會與「基字 g + 下加字 y」的 `གྱོན (gyon 穿衣)` 混淆！',
      },
      {
        id: 'bocl1-exer2',
        source: 'Hahn',
        sourceRef: 'Hahn L2 Final & Indefinite Particle Drill p.44',
        readerPage: 44,
        kind: 'transform',
        linkedTopicZh: '不定助詞（cig/zhig/shig）與終結助詞（slar bsdu）韻尾配對',
        promptZh: '替下列 4 個詞分別接上正確的「不定助詞」與「終結助詞」：`ལུག (lug 羊)`、`མི (mi 人)`、`ཤིང (shing 樹)`、`ལུས (lus 身)`',
        stimulusScript: 'ལུག · མི · ཤིང · ལུས',
        answer: 'ལུག་ཅིག/ལུག་གོ · མི་ཞིག/མི་འོ · ཤིང་ཞིག/ཤིང་ངོ · ལུས་ཤིག/ལུས་སོ',
        answerScript: 'ལུག་ཅིག / ལུག་གོ · མི་ཞིག / མི་འོ · ཤིང་ཞིག / ཤིང་ངོ · ལུས་ཤིག / ལུས་སོ',
        answerTranslit: 'lug cig / lug go · mi zhig / mi ʼo · shing zhig / shing ngo · lus shig / lus so',
        explanationZh: '韻尾口訣：`g/d/b → cig`、`s → shig`、其餘（含開音節與 ng/n/m/r/l）→ `zhig`；終結助詞直接重複前韻尾加 `-o`（開音節加 `ʼo`）。',
      },
      {
        id: 'bocl1-exer3',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L2 Noun Phrase Order Quiz p.68',
        readerPage: 68,
        kind: 'mcq',
        linkedTopicZh: '名詞短語修飾語序（右向擴展）',
        promptZh: '要表達「這三位偉大的國王（rgyal po 王, chen po 大, gsum 三, ʼdi 這）」，依古典藏語標準語序應寫作？',
        options: [
          'རྒྱལ་པོ་ཆེན་པོ་གསུམ་འདི (rgyal po chen po gsum ʼdi)',
          'འདི་གསུམ་ཆེན་པོ་རྒྱལ་པོ (ʼdi gsum chen po rgyal po)',
          'ཆེན་པོ་རྒྱལ་པོ་འདི་གསུམ (chen po rgyal po ʼdi gsum)',
          'གསུམ་རྒྱལ་པོ་ཆེན་པོ་འདི (gsum rgyal po chen po ʼdi)',
        ],
        answer: 'རྒྱལ་པོ་ཆེན་པོ་གསུམ་འདི (rgyal po chen po gsum ʼdi)',
        explanationZh: '古典藏語名詞短語順序嚴格固定：**核心名詞 → 形容詞 → 數詞 → 指示詞 → 格助詞**（僅屬格定語置於核心名詞之前）！',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U02: 格助詞系統（屬格、作格／具格、la don 七形與從格）
  // =========================================================================
  'bo-cl-u02': {
    unitId: 'bo-cl-u02',
    examples: [
      {
        id: 'bocl2-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L5 p.99 (Ergative Clause Analysis)',
        readerPage: 99,
        script: 'དེ་ནས་སྤྲེའུ་ཕྲུག་རྣམས་ཀྱིས་ལོ་ཐོག་ཟོས་སོ། །',
        translit: 'de nas spreʼu phrug rnams kyis lo thog zos so /',
        translationZh: '然後，小猴子們把農作物吃掉了。',
        analysisZh: 'Bialek 第 5 課原書剖析示範：① 先抓句末及物動詞過去幹 `zos`（吃，配終結助詞 `so`）；② 找作格主語 `spreʼu phrug rnams kyis`（`rnams` 尾音 `-s` 配作格 `kyis`）；③ 無格標記（通格 ABS）的 `lo thog`（莊稼）即為受事賓語！',
      },
      {
        id: 'bocl2-ex2',
        grammarBlockIndex: 0,
        source: 'Hahn',
        sourceRef: 'Hahn L4–L7 Case Particles p.52–74',
        readerPage: 62,
        script: 'རྒྱལ་པོའི་བུ་ཡུལ་དུ་ཕྱིན་ཏོ། ། གྲོང་ཁྱེར་ནས་ནགས་སུ་སོང་ངོ་། །',
        translit: 'rgyal poʼi bu yul du phyin to / grong khyer nas nags su song ngo /',
        translationZh: '國王之子前往故鄉。從城市走向森林。',
        analysisZh: '四格並用檢核：① `rgyal poʼi` 屬格（開音節加 `-ʼi`）修飾後方名詞 `bu`；② `yul du` 與 `nags su` 為 la don 向格（`l→du`, `s→su`）；③ `grong khyer nas` 為從格（Elative，移動起點）！',
      },
      {
        id: 'bocl2-ex3',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L6 Delative las vs. Elative nas p.104',
        readerPage: 104,
        script: 'གསེར་ལས་རིན་པོ་ཆེ་གཞན་མེད། · སེམས་ལས་བྱུང་བའི་ཆོས།',
        translit: 'gser las rin po che gzhan med / · sems las byung baʼi chos /',
        translationZh: '沒有比黃金更貴重的寶物（比較格 las）。· 從心生起之法（來源 las）。',
        analysisZh: '細分兩大從格：`ནས (nas)` 多表「空間起點／時間自…以來」以及動作先後副動詞；`ལས (las)` 則專精於**比較級（「比…更…」）**與「從某本質／材料中生出」！',
      },
    ],
    readings: [
      {
        id: 'bocl2-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L5–L6 Exercise Text p.99–107',
        readerPage: 99,
        titleZh: 'Bialek 第 5–6 課讀本：作格、向格與從格綜合敘事句',
        linkedTopics: ['作格 Ergative', 'La-don 七形變化', '從格 nas / las'],
        rawGloss: `\\num (BC2.B1)
\\ex Bialek 2022 L5–6 經典句型分析
\\gla བྲམ་ཟེ་ དེས་ ལག་པས་ རིན་པོ་ཆེ་ བླངས་ ནས་ བུ་ ལ་ བྱིན་ ཏོ །
\\glb bram.ze de-s lag.pa-s rin.po.che blangs nas bu la byin to |
\\glc 婆羅門 彼-ERG 手-INS 寶珠.ABS 取.PST CONV 兒子 DAT 給.PST SFP |
\\ft 那位婆羅門用手拿起寶珠，交給了兒子。`,
        walkthroughZh: '一句同時出現兩個 `-s`（`de-s` 作施事**作格**、`lag pa-s` 作工具**具格**），這就是古典藏語「作格／具格同形（Ergative-Instrumental syncretism）」的經典案例；`bu la` 以 `la` 標記領受者（與格）。',
      },
      {
        id: 'bocl2-tr2',
        source: 'Hahn',
        sourceRef: 'Hahn L8 Case Summary Reading',
        titleZh: 'Hahn 第 8 課：處所位格（na）與副詞化終點格（-r / du）',
        linkedTopics: ['la don 副詞化用法', '屬格連綴'],
        rawGloss: `\\num (BC2.H1)
\\ex Hahn L8 · la don 副詞化（如 legs par「善巧地」）
\\gla སློབ་མ་ རྣམས་ ཀྱིས་ བླ་མའི་ གསུང་ ལེགས་པར་ ཐོས་ སོ །
\\glb slob.ma rnams kyis bla.ma-ʼi gsung legs.pa-r thos so |
\\glc 弟子 PL ERG 上師-GEN 教言.ABS 善好-TERM 聽聞.PST SFP |
\\ft 諸弟子善巧地聽聞了上師之教言。`,
        walkthroughZh: '極重要高頻構式：**形容詞 + la don (`legs pa + -r → legs par`、`myur du`「迅速地」、`rab tu`「極為」)** 在古典藏語中一律作為副詞修飾後方動詞！',
      },
    ],
    exercises: [
      {
        id: 'bocl2-exer1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L4–L5 Case Allomorph Drill p.89',
        readerPage: 89,
        kind: 'transform',
        linkedTopicZh: '屬格／作格／La-don 韻尾變體全配對',
        promptZh: '依 Bialek App. D 規則，替下列 4 個名詞分別加上「屬格、作格、la don（向格）」：`རྒྱལ་པོ (rgyal po 王)`、`ཆོས (chos 法)`、`སེམས (sems 心)`、`ལམ (lam 道)`',
        stimulusScript: 'རྒྱལ་པོ · ཆོས · སེམས · ལམ',
        answer: 'rgyal poʼi / rgyal pos / rgyal por · chos kyi / chos kyis / chos su · sems kyi / sems kyis / sems su · lam gyi / lam gyis / lam du',
        answerScript: 'རྒྱལ་པོའི/རྒྱལ་པོས/རྒྱལ་པོར · ཆོས་ཀྱི/ཆོས་ཀྱིས/ཆོས་སུ · སེམས་ཀྱི/སེམས་ཀྱིས/སེམས་སུ · ལམ་གྱི/ལམ་གྱིས/ལམ་དུ',
        explanationZh: '特別小心 `སེམས (sems)`！它的**再後加字（yang ʼjug）是 `ས (-s)`**，決定助詞變體永遠看**最後一個韻尾字母**（`-s`），不是前面的 `m`，所以必須用 `kyi / kyis / su`，絕不是 *gyi / du！',
      },
      {
        id: 'bocl2-exer2',
        source: 'Hahn',
        sourceRef: 'Hahn L6 Ergative vs. Absolutive Translation Exercise',
        kind: 'translate_to_target',
        linkedTopicZh: '作格格局造句（及物自主句 vs. 不及物句）',
        promptZh: '將下句譯為古典藏語：「上師（bla ma）在寺院（dgon pa）中向弟子（slob ma）宣說（bshad）了正法（chos）。」',
        answer: 'བླ་མས་དགོན་པ་ན་སློབ་མ་ལ་ཆོས་བཤད་དོ། །',
        answerScript: 'བླ་མས་དགོན་པ་ན་སློབ་མ་ལ་ཆོས་བཤད་དོ། །',
        answerTranslit: 'bla mas dgon pa na slob ma la chos bshad do /',
        explanationZh: '及物自主動詞 `bshad`（宣說）要求施事 `bla ma` 帶作格 `-s`（`bla mas`），處所用 `na`，領受者用 `la`，受事 `chos` 維持零標記通格（ABS），句末依 `bshad` 尾音 `-d` 加終結助詞 `do`！',
      },
      {
        id: 'bocl2-exer3',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L6 Case Identification Quiz',
        readerPage: 107,
        kind: 'mcq',
        linkedTopicZh: '比較級格助詞（Delative `las`）辨識',
        promptZh: '在古典藏語中，要表達「X 比 Y 更大（Y 作為比較基準）」，基準詞 Y 後方應接哪個格助詞？',
        options: ['ལས (las)', 'ཀྱིས (kyis)', 'དང (dang)', 'གི (gi)'],
        answer: 'ལས (las)',
        explanationZh: 'Delative `ལས (las)` 是古典藏語比較級的唯一專用格助詞（例如 `ri bo ʼdi las de mtho ʼo`「那座山比這座山高」）。',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U03: 動詞四時詞幹與自他動詞（整合 Hill Verbinator 2000）
  // =========================================================================
  'bo-cl-u03': {
    unitId: 'bo-cl-u03',
    examples: [
      {
        id: 'bocl3-ex1',
        grammarBlockIndex: 0,
        source: 'Hill2000',
        sourceRef: 'Hill《Verbinator 2000》· Bialek 2022 L7–8 p.112',
        readerPage: 112,
        script: 'བདག་གིས་སྒྲུབ (現在) · བདག་གིས་བསྒྲུབས (過去) · བདག་གིས་བསྒྲུབ (未來) · སྒྲུབས་ཤིག (祈使)',
        translit: 'bdag gis sgrub (PRS) · bdag gis bsgrubs (PST) · bdag gis bsgrub (FUT) · sgrubs shig (IMP)',
        translationZh: '我修持 · 我已修成 · 我將修持 · 請修持吧！',
        analysisZh: '標準 4 詞幹自主他動詞（`tha dad pa`）：過去幹同時帶前加 `b-` 與後加 `-s`；未來幹僅帶前加 `b-`（無 `-s`）；祈使幹去前加留 `-s`，且可接祈使助詞 `ཅིག / ཞིག / ཤིག`！',
      },
      {
        id: 'bocl3-ex2',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L9–10 Control / Volitionality Pairs p.132',
        readerPage: 132,
        script: 'གཅོད / བཅད (砍斷，自主他動) vs. འཆད / ཆད (斷裂，非自主自動) · སྐྱེད / བསྐྱེད (生起〔之〕) vs. སྐྱེ / སྐྱེས (誕生)',
        translit: 'gcod / bcad (vol. tr.) vs. ʼchad / chad (invol. intr.) · skyed / bskyed vs. skye / skyes',
        translationZh: '砍斷 vs. 自行斷開 · 使生起（發菩提心）vs. 自然誕生',
        analysisZh: '藏語動詞構詞的靈魂——**自主／非自主配對（Causative/Simplex pairs）**！例如「發菩提心」用自主他動 `byang chub kyi sems bskyed`（施事作格），「生起悲心」用非自主自動 `snying rje skyes`（經歷者通格或位格）！',
      },
    ],
    readings: [
      {
        id: 'bocl3-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L8–10 Verb Stem Contrast Reading p.127',
        readerPage: 127,
        titleZh: 'Bialek 第 8–10 課：自主（tha dad pa）vs. 非自主（tha mi dad pa）雙句對讀',
        linkedTopics: ['四時詞幹辨識', '自主作格 vs. 非自主通格', '祈使式助詞'],
        rawGloss: `\\num (BC3.B1)
\\ex Bialek L9–10 · 自主觀看（lta）vs. 非自主看見（mthong）對照
\\gla བདག་ གིས་ ནམ་མཁའ་ ལ་ བལྟས་ ནས་ ཉི་མ་ མཐོང་ ངོ་ ། ཁྱོད་ ཀྱིས་ ཀྱང་ ལྟོས་ ཤིག །
\\glb bdag gis nam.mkhaʼ la bltas nas nyi.ma mthong ngo | khyod kyis kyang ltos shig |
\\glc 我 ERG 天空 DAT 觀看.PST CONV 太陽.ABS 看見.PST SFP | 你 ERG 亦 觀看.IMP IMP.PTCL |
\\ft 我往天空一看，便看見了太陽；你也看一看吧！`,
        walkthroughZh: '最經典的藏語動詞對比：`ལྟ / བལྟས / བལྟ / ལྟོས`（自主「觀看」，有完整四幹及祈使式 `ltos shig`）vs. `མཐོང`（非自主「映入眼簾而看見」，無祈使式！）。',
      },
    ],
    exercises: [
      {
        id: 'bocl3-exer1',
        source: 'Hill2000',
        sourceRef: 'Hill《Verbinator 2000》· Bialek L7–10 Stem Drill',
        readerPage: 120,
        kind: 'transform',
        linkedTopicZh: '佛典高頻動詞四時詞幹填空',
        promptZh: '寫出以下 3 個超高頻動詞的「現在 / 過去 / 未來 / 祈使」四詞幹：`གཏོང (送/施)`、`སྟོན (開示)`、`སྨྲ (說)`',
        stimulusScript: 'གཏོང · སྟོན · སྨྲ',
        answer: 'གཏོང/བཏང/གཏང/ཐོང · སྟོན/བསྟན/བསྟན/སྟོན · སྨྲ/སྨྲས/སྨྲ/སྨྲོས',
        answerScript: 'གཏོང / བཏང / གཏང / ཐོང · སྟོན / བསྟན / བསྟན / སྟོན · སྨྲ / སྨྲས / སྨྲ / སྨྲོས',
        answerTranslit: 'gtong/btang/gtang/thong · ston/bstan/bstan/ston · smra/smras/smra/smros',
        explanationZh: '留意祈使幹兩大特徵：送氣還原（`gtong → thong`）與 `a → o` 元音交替（`smra → smros`）；可隨時切換上方「Verbinator 動詞庫」查核 1,383 個動詞！',
      },
      {
        id: 'bocl3-exer2',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L9 Negation + Stem Rule p.136',
        readerPage: 136,
        kind: 'mcq',
        linkedTopicZh: '否定前綴 `mi` vs. `ma` 與詞幹配搭鐵律',
        promptZh: '古典藏語中，否定前綴 `མི (mi)` 與 `མ (ma)` 分別固定搭配哪幾種動詞詞幹？',
        options: [
          'mi 配「現在幹／未來幹」；ma 配「過去幹／禁止祈使（配現在幹）」',
          'mi 配過去幹；ma 配未來幹',
          'mi 與 ma 可任意互換',
          'mi 僅用於敬語動詞',
        ],
        answer: 'mi 配「現在幹／未來幹」；ma 配「過去幹／禁止祈使（配現在幹）」',
        explanationZh: '絕招口訣：`mi + 現在/未來`（不作／將不作）；`ma + 過去`（沒作，如 `ma byas`）；禁止祈使則用 **`ma + 現在幹`**（切記不用祈使幹！如 `ma byed`「別做！」，不作 *ma byos）！',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U04: 名詞化（Nominalization）、關係從句與修飾架構
  // =========================================================================
  'bo-cl-u04': {
    unitId: 'bo-cl-u04',
    examples: [
      {
        id: 'bocl4-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L11–12 p.148–160',
        readerPage: 153,
        script: 'བདག་ཚེ་འཕོས་པའི་རུས་བུ་ཚལ་ན་འདུག་པ་ལ་ཕ་མས་བསྐོར་ཏོ། །',
        translit: 'bdag tshe ʼphos paʼi rus bu tshal na ʼdug pa la pha mas bskor to /',
        translationZh: '父母環繞著我命終之後留在林中的遺骨。',
        analysisZh: '出自 Bialek 第 11 課《賢愚經·捨身飼虎品》原題（p.153）！兩層名詞化嵌套：`[bdag tshe ʼphos pa-ʼi] rus bu`（我命終之遺骨，前置屬格定語從句）+ `[tshal na ʼdug pa]`（留在林中者，後置同位名詞化短語）+ 格助詞 `la`！',
      },
      {
        id: 'bocl4-ex2',
        grammarBlockIndex: 0,
        source: 'Hahn',
        sourceRef: 'Hahn L14–16 Nominalizers pa/ba/mkhan/sa/rgyu',
        script: 'ཆོས་སྟོན་མཁན · སངས་རྒྱས་བཞུགས་ས · བྱ་རྒྱུའི་ལས · འགྲོ་བའི་ཚེ',
        translit: 'chos ston mkhan · sangs rgyas bzhugs sa · bya rgyuʼi las · ʼgro baʼi tshe',
        translationZh: '說法者 · 佛所住處 · 應行之事 · 前往之時',
        analysisZh: '四大功能名詞化詞綴一次對比：`mkhan`（施事人）、`sa`（處所）、`rgyu`（對象／應行之事）、`V-paʼi tshe`（「當…之時」時間從句標準結構）。',
      },
    ],
    readings: [
      {
        id: 'bocl4-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L11 Exercise (mDzangs blun / Mahāsattva) p.153',
        readerPage: 153,
        titleZh: 'Bialek 第 11 課原典練習：《賢愚經·摩訶薩埵王子飼虎本生》節選',
        linkedTopics: ['名詞化定語從句 paʼi', '未來幹被動修飾', '時間短語 bar du'],
        rawGloss: `\\num (BC4.B1)
\\ex Bialek 2022 L11 p.153 (mDzangs blun D 139r4)
\\gla ཅུང་ཟད་ ཅིག་ ངལ་བསོ་ བའི་ བར་དུ་ སྲས་ གསུམ་པོ་ ཚལ་ གྱི་ ནང་ དུ་ དོང་ ངོ་ །
\\glb cung.zad cig ngal.bso ba-ʼi bar.du sras gsum.po tshal gyi nang du dong ngo |
\\glc 稍許 INDF 歇息 NMLZ-GEN 期間 王子.HON 三-COLL 林 GEN 內 TERM 去.PST SFP |
\\ft 在稍事歇息的期間，三位王子一同走進了樹林深處。`,
        walkthroughZh: '必背複句框架 **`[V + paʼi / baʼi] + bar du`**（「在…期間／直到…為止」）：這裡以名詞化屬格 `ngal bso baʼi` 修飾方位時間名詞 `bar du`！',
      },
    ],
    exercises: [
      {
        id: 'bocl4-exer1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L11–12 Nominalizer pa vs. ba Drill p.150',
        readerPage: 150,
        kind: 'mcq',
        linkedTopicZh: '名詞化標記 `པ (pa)` 與 `བ (ba)` 的韻尾配搭規則',
        promptZh: '動詞詞幹 `གསུངས (gsungs)`、`བྱ (bya)`、`འགྲོ (ʼgro)`、`བསྟན (bstan)` 後方接名詞化標記時，正確組合為？',
        options: [
          'གསུངས་པ · བྱ་བ · འགྲོ་བ · བསྟན་པ',
          'གསུངས་བ · བྱ་པ · འགྲོ་པ · བསྟན་བ',
          '一律接 པ (pa)',
          '一律接 བ (ba)',
        ],
        answer: 'གསུངས་པ · བྱ་བ · འགྲོ་བ · བསྟན་པ',
        explanationZh: '黃金規律：**韻尾 `ག ད ན བ མ ས` 後接 `པ (pa)`**；**韻尾 `ང འ ར ལ` 與開音節後接 `བ (ba)`**（口訣：開音節與 ng/r/l 用 `ba`，其餘塞鼻擦全用 `pa`）！',
      },
      {
        id: 'bocl4-exer2',
        source: 'Hahn',
        sourceRef: 'Hahn L15 Relative Clause Translation Drill',
        kind: 'translate_to_target',
        linkedTopicZh: '名詞化屬格關係從句造句',
        promptZh: '將下句譯為古典藏語：「住在這座山上的那位上師（bla ma），是我的師父（slob dpon）。」',
        answer: 'རི་བོ་འདི་ན་བཞུགས་པའི་བླ་མ་དེ་བདག་གི་སློབ་དཔོན་ཡིན་ནོ། །',
        answerScript: 'རི་བོ་འདི་ན་བཞུགས་པའི་བླ་མ་དེ་བདག་གི་སློབ་དཔོན་ཡིན་ནོ། །',
        answerTranslit: 'ri bo ʼdi na bzhugs paʼi bla ma de bdag gi slob dpon yin no /',
        explanationZh: '把整句定語「住在這座山上」轉成 `ri bo ʼdi na bzhugs pa` 再加屬格 `-ʼi`，直接置於核心名詞 `bla ma de` 之前即可！',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U05: 副動詞連接詞（Converbs）與複合句鏈條
  // =========================================================================
  'bo-cl-u05': {
    unitId: 'bo-cl-u05',
    examples: [
      {
        id: 'bocl5-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L13–15 App. E Converbs p.172–196',
        readerPage: 175,
        script: 'ཆོས་ཐོས་ནས་དད་པ་སྐྱེས་ཏེ་ཕྱག་འཚལ་ལོ། ། མ་བསླབས་པས་མི་ཤེས་སོ། །',
        translit: 'chos thos nas dad pa skyes te phyag ʼtshal lo / ma bslabs pas mi shes so /',
        translationZh: '聽聞正法之後，生起信心而行頂禮。因為沒有學習，所以不知道。',
        analysisZh: '三大高頻副動詞連環實演：① `thos nas`（順承「聽聞之後」）；② `skyes te`（半終結 `lhag bcas`「生起而…」：`s` 後用 `te`，僅 `d` 後用 `de`，其餘多用 `ste`）；③ `ma bslabs pas`（`pa + -s` 因果副動詞「因為未學」）。',
      },
      {
        id: 'bocl5-ex2',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor Table of Connectors p.17–19',
        readerPage: 18,
        script: 'བཞུགས་ཤིང་གསུངས · དཀའ་བ་སྤྱད་ཀྱང་མ་གྲུབ · དེ་ལྟར་བྱས་ན་འགྲུབ་བོ',
        translit: 'bzhugs shing gsungs · dkaʼ ba spyad kyang ma grub · de ltar byas na ʼgrub bo',
        translationZh: '一面安住一面宣說 · 雖修苦行而未成就 · 若如是行則必成就',
        analysisZh: '三組邏輯分句樞紐：`cing/zhing/shing`（同時伴隨）、`kyang/yang/ʼang`（讓步「雖然…卻…」）、`na`（條件「如果…」）。',
      },
    ],
    readings: [
      {
        id: 'bocl5-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L14–15 Multi-Clause Converb Chain p.192',
        readerPage: 192,
        titleZh: 'Bialek 第 14–15 課：副動詞長鏈拆句實戰',
        linkedTopics: ['半終結 ste/te/de', '順承 nas', '因果 pas/bas'],
        rawGloss: `\\num (BC5.B1)
\\ex 典型佛典四分句副動詞長鏈
\\gla རྒྱལ་པོ་ དེས་ གཏམ་ དེ་ ཐོས་ ནས་ ཤིན་ཏུ་ དགའ་ སྟེ་ སྟན་ ལས་ ལངས་ ཤིང་ ཕྱག་ བྱས་ སོ །
\\glb rgyal.po de-s gtam de thos nas shin.tu dgaʼ ste stan las langs shing phyag byas so |
\\glc 王 彼-ERG 言語 彼 聽聞 CONV 極為 歡喜 CONV 座 DEL 起立 CONV 禮敬 作.PST SFP |
\\ft 那位國王聽聞此語之後，極為歡喜，從座起身並致頂禮。`,
        walkthroughZh: '看三把副動詞剪刀如何把長句乾淨切成四段：`[thos nas 聽聞後]` → `[dgaʼ ste 歡喜而]` → `[langs shing 起身同時]` → `[phyag byas so 頂禮（主句結尾）]`！',
      },
    ],
    exercises: [
      {
        id: 'bocl5-exer1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 App. E Converb Allomorph Drill',
        readerPage: 308,
        kind: 'transform',
        linkedTopicZh: '半終結助詞（ste/te/de）與讓步助詞（kyang/yang/ʼang）韻尾配對',
        promptZh: '替下列 4 個動詞詞幹接上正確的「半終結助詞（lhag bcas）」：`བྱས (byas)`、`བཤད (bshad)`、`སོང (song)`、`བསྟན (bstan)`',
        stimulusScript: 'བྱས · བཤད · སོང · བསྟན',
        answer: 'བྱས་ཏེ (byas te) · བཤད་དེ (bshad de) · སོང་སྟེ (song ste) · བསྟན་ཏེ (bstan te)',
        answerScript: 'བྱས་ཏེ · བཤད་དེ · སོང་སྟེ · བསྟན་ཏེ',
        explanationZh: '半終結助詞超好記鐵律：**只有 `ད (-d)` 後接 `དེ (de)`**；`ན ར ལ ས` 後接 `ཏེ (te)`；`ག ང བ མ འ` 與開音節後接 `སྟེ (ste)`！',
      },
      {
        id: 'bocl5-exer2',
        source: 'Bentor',
        sourceRef: 'Bentor p.18 Converb Meaning Identification',
        readerPage: 18,
        kind: 'mcq',
        linkedTopicZh: '名詞後 vs. 動詞後的 `pas/bas` 與 `na` 辨析',
        promptZh: '在古典藏語中，`ན (na)` 接在「名詞」後與接在「動詞」後，語義分別為何？',
        options: [
          '接名詞後表「處所位格（在…之中）」；接動詞後表「條件副動詞（如果…／當…時）」',
          '兩者都只表「而且」',
          '接名詞後表工具；接動詞後表否定',
          '接名詞後表疑問；接動詞後表過去時',
        ],
        answer: '接名詞後表「處所位格（在…之中）」；接動詞後表「條件副動詞（如果…／當…時）」',
        explanationZh: '藏語助詞的「一詞兩用」精髓：同一套格助詞（`na`, `la`, `nas`, `kyis/pas`）接名詞標格位，接動詞（或名詞化動詞）就化身為邏輯副動詞！',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U06: 分析式複合動詞、直接引語（zes/ces）與佛典譯經句法
  // =========================================================================
  'bo-cl-u06': {
    unitId: 'bo-cl-u06',
    examples: [
      {
        id: 'bocl6-ex1',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L16–18 p.206–232',
        readerPage: 210,
        script: 'སྤྲེའུ་ཕྲུག་ལྔ་བརྒྱར་འཕེལ་འདུག · སངས་རྒྱས་པར་འགྱུར་རོ · བསྒོམ་པར་བྱའོ',
        translit: 'spreʼu phrug lnga brgyar ʼphel ʼdug / · sangs rgyas par ʼgyur ro / · bsgom par byaʼo /',
        translationZh: '小猴子（顯然）繁衍到了五百隻 · 將成就佛果 · 應當修習禪觀',
        analysisZh: 'Bialek 第 16–18 課分析式動詞全景：`V + ʼdug`（感官目擊發現）、`V + par ʼgyur`（將來變化，常譯梵語將來時）、`未來幹 + par bya`（應當／義務，直譯梵語必要分詞 `-tavya`）！',
      },
      {
        id: 'bocl6-ex2',
        grammarBlockIndex: 0,
        source: 'Hahn',
        sourceRef: 'Hahn L18–20 Quotative ces/zhes & Honorifics',
        script: 'བཅོམ་ལྡན་འདས་ཀྱིས་འདི་སྐད་ཅེས་བཀའ་སྩལ་ཏོ། ། བྱང་ཆུབ་སེམས་དཔའ་ཞེས་བྱ་འོ། །',
        translit: 'bcom ldan ʼdas kyis ʼdi skad ces bkaʼ stsal to / · byang chub sems dpaʼ zhes byaʼo /',
        translationZh: '世尊如是開示曰…… · 名之為「菩薩」。',
        analysisZh: '引語助詞 `ces / zhes` 規則極簡：**`ག ད བ` 後用 `ཅེས (ces)`，其餘（包含 `ས` 與開音節！）全用 `ཞེས (zhes)`**；固定詞組 `X zhes bya ba` 意為「名為 X 者」（直譯梵語 `X nāma`）！',
      },
    ],
    readings: [
      {
        id: 'bocl6-tr1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L18 Reading (Quotative + Periphrastic Future) p.235',
        readerPage: 235,
        titleZh: 'Bialek 第 18 課：佛經授記句（直接引語＋分析式將來時）',
        linkedTopics: ['直接引語 ces/zhes', '分析式將來 par ʼgyur', '敬語輕動詞 par mdzad'],
        rawGloss: `\\num (BC6.B1)
\\ex 佛典授記標準句式（Bialek L17–18）
\\gla ཁྱོད་ ནི་ མ་འོངས་ པའི་ དུས་ ན་ སངས་རྒྱས་ སུ་ འགྱུར་ རོ་ ཞེས་ ལུང་ བསྟན་ པར་ མཛད་ དོ །
\\glb khyod ni ma.ʼongs pa-ʼi dus na sangs.rgyas su ʼgyur ro zhes lung bstan par mdzad do |
\\glc 你 TOP 未來 NMLZ-GEN 時 LOC 佛陀 TERM 成為 SFP QUOT 授記 宣示.PST NMLZ.TERM 作.HON SFP |
\\ft （世尊）授記曰：「汝於未來世當得成佛。」`,
        walkthroughZh: '留意兩大佛典譯經標誌：① `sangs rgyas su ʼgyur ro` 置於 `zhes` 之前構成完整引語句（連終結助詞 `ro` 都保留在引語內！）；② `lung bstan par mdzad do` 以敬語輕動詞 `mdzad` 搭配 `par` 替代普通過去式。',
      },
    ],
    exercises: [
      {
        id: 'bocl6-exer1',
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 L17 Quotative ces vs. zhes Drill',
        readerPage: 222,
        kind: 'mcq',
        linkedTopicZh: '直接引語標記 `ces` vs. `zhes` 韻尾陷阱',
        promptZh: '在詞組 `བྱས (byas) + 引語助詞` 與 `བདག (bdag) + 引語助詞` 中，正確選擇分別是？',
        options: [
          'བྱས་ཞེས (byas zhes) ／ བདག་ཅེས (bdag ces)',
          'བྱས་ཤེས (byas shes) ／ བདག་ཅེས (bdag ces)',
          'བྱས་ཅེས (byas ces) ／ བདག་ཞེས (bdag zhes)',
          '兩者皆用 ཅེས (ces)',
        ],
        answer: 'བྱས་ཞེས (byas zhes) ／ བདག་ཅེས (bdag ces)',
        explanationZh: '超常踩雷點！不定助詞有 `shig`，副動詞有 `shing`，但**引語標記沒有 *shes**！在 `ས (-s)` 韻尾之後一律用 `ཞེས (zhes)`（如 `byas zhes`），只有 `g/d/b` 韻尾用 `ces`！',
      },
      {
        id: 'bocl6-exer2',
        source: 'Hahn',
        sourceRef: 'Hahn L19 Periphrastic Construction Translation',
        kind: 'translate_to_zh',
        linkedTopicZh: '分析式動詞 `par bya` 與 `par ʼgyur` 翻譯',
        promptZh: '區分並翻譯這兩句：`སེམས་ཅན་ཐམས་ཅད་ཀྱིས་སྙིང་རྗེ་བསྒོམ་པར་བྱའོ།` 與 `དེས་བདེ་བ་ཐོབ་པར་འགྱུར་རོ།`',
        stimulusScript: '① སེམས་ཅན་ཐམས་ཅད་ཀྱིས་སྙིང་རྗེ་བསྒོམ་པར་བྱའོ།  ② དེས་བདེ་བ་ཐོབ་པར་འགྱུར་རོ།',
        answer: '① 一切眾生皆應修習悲心。 ② 彼將獲得安樂。',
        answerTranslit: '① bsgom par byaʼo（應當修習） ② thob par ʼgyur ro（將獲得）',
        explanationZh: '`未來幹 + par bya` 表義務／應然；`詞幹 + par ʼgyur` 表將來必然結果。',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U07: 古典藏文名篇精讀（一）：建塔、蓮師與密勒日巴傳
  // =========================================================================
  'bo-cl-u07': {
    unitId: 'bo-cl-u07',
    examples: [
      {
        id: 'bocl7-ex1',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor《A Classical Tibetan Reader》Ch. 4 Milarepa Meets Marpa p.76',
        readerPage: 76,
        script: 'དེར་ང་ལ་སྒྲ་སྒྱུར་མར་པའི་མཚན་ཐོས་པ་ཙམ་གྱིས་སེམས་ལ་སྨྲ་མི་ཤེས་པའི་དགའ་བ་དང་། ལུས་ལ་བ་སྤུ་ཀུན་གཡོས།',
        translit: 'der nga la sgra sgyur mar paʼi mtshan thos pa tsam gyis sems la smra mi shes paʼi dgaʼ ba dang / lus la ba spu kun g.yos /',
        translationZh: '當時我僅僅聽聞大譯師馬爾巴之聖名，心中便湧現難以言喻之歡喜，全身寒毛皆悉動豎。',
        analysisZh: 'Bentor 第 4 章《密勒日巴尊者傳》原句！掌握三個傳記金句構式：① `V + pa tsam gyis`（「僅僅憑藉…就…」）；② `smra mi shes paʼi`（「言說不能及的／難以言喻的」名詞化定語）；③ `der`（`de + -r`「於彼時／於彼處」敘事承接詞）。',
      },
      {
        id: 'bocl7-ex2',
        grammarBlockIndex: 0,
        source: 'Bialek2022',
        sourceRef: 'Bialek 2022 Readings p.244 (Narrative Connectors)',
        readerPage: 244,
        script: 'དེ་དང་ཁྱོད་རང་ཚེ་སྔ་མ་ནས་ལས་འབྲེལ་འདུག་པས་དེར་སོང་ཞིག་གསུངས།',
        translit: 'de dang khyod rang tshe snga ma nas las ʼbrel ʼdug pas der song zhig gsungs /',
        translationZh: '（上師）說道：「你與他從前世以來便有業緣，因此去他那裡吧！」',
        analysisZh: '出自 Bentor p.76 絨頓上師指引密勒日巴去見馬爾巴原話：`ʼdug pas`（因果副動詞「因為有…」）接祈使句 `der song zhig`（「去那裡吧！」，`ʼgro` 的祈使幹為 `song`），整句為省去 `zhes` 的直接引語，以敬語 `gsungs` 收尾！',
      },
    ],
    readings: [
      {
        id: 'bocl7-tr1',
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 1–4 (p.76 Milarepa Meets Marpa Original Passage)',
        readerPage: 76,
        titleZh: 'Bentor 第 4 章原典：《密勒日巴傳》絨頓上師讚歎馬爾巴譯師段',
        linkedTopics: ['傳記名詞化長定語', '敬語動詞 bzhugs / gsungs', '因果副動詞 pas'],
        rawGloss: `\\num (BC7.B1)
\\ex Bentor Ch. 4 p.76（《密勒日巴傳》原典）
\\gla རྒྱ་གར་ གྱི་ གྲུབ་ཆེན་ ནཱ་རོ་པའི་ དངོས་སློབ་ མར་པ་ ལོ་ཙཱ་ ཞེས་ བྱ་བ་ ས་ གསུམ་ ན་ འགྲན་ཟླ་ དང་ བྲལ་བ་ ཞིག་ བཞུགས །
\\glb rgya.gar gyi grub.chen nā.ro.pa-ʼi dngos.slob mar.pa lo.tsā zhes bya.ba sa gsum na ʼgran.zla dang bral.ba zhig bzhugs |
\\glc 印度 GEN 大成就者 那洛巴-GEN 親炙弟子 馬爾巴 譯師 QUOT 名曰 地 三 LOC 匹敵 COM 離.NMLZ INDF 住.HON |
\\ft 那裡住著一位名為馬爾巴譯師的大德，乃是印度大成就者那洛巴之親炙弟子，於三界中無與倫比。`,
        walkthroughZh: '典型藏文傳記「層層同位稱號」結構：從 `rgya gar gyi ...` 到 `bral ba zhig` 全部修飾同一主語馬爾巴，直貫句末敬語存在動詞 `bzhugs`（「安住於彼」）；留意成語 **`X dang bral ba`**（「離於 X ＝ 無 X 可比／無與倫比」）。',
      },
    ],
    exercises: [
      {
        id: 'bocl7-exer1',
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 4 Comprehension & Parsing p.76',
        readerPage: 76,
        kind: 'translate_to_zh',
        linkedTopicZh: '傳記高頻慣用語（`pa tsam gyis` / `dang bral ba`）實譯',
        promptZh: '翻譯這兩句出自 Bentor 讀本的高頻表達：① `མཚན་ཐོས་པ་ཙམ་གྱིས་དད་པ་སྐྱེས།` ② `ས་གསུམ་ན་འགྲན་ཟླ་དང་བྲལ་བ།`',
        stimulusScript: '① མཚན་ཐོས་པ་ཙམ་གྱིས་དད་པ་སྐྱེས།  ② ས་གསུམ་ན་འགྲན་ཟླ་དང་བྲལ་བ།',
        answer: '① 僅聞聖名便生起信心。 ② 於三界中無與倫比（遠離匹敵者）。',
        explanationZh: '`tsam gyis`（具格「僅憑…」）與 `dang bral ba`（伴隨格＋遠離「不具／無…」）是閱讀藏傳傳記與佛經最常見的兩組固定搭配。',
      },
    ],
  },

  // =========================================================================
  // BO-CL-U08: 古典藏文名篇精讀（二）：無著見彌勒、成就者傳與阿底峽入藏
  // =========================================================================
  'bo-cl-u08': {
    unitId: 'bo-cl-u08',
    examples: [
      {
        id: 'bocl8-ex1',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 5 Asaṅga Meets Maitreya p.94 (《普賢上師言教》)',
        readerPage: 94,
        script: 'ཐོགས་མེད་ཀྱིས་རི་བོ་བྱ་རྐང་ཅན་དུ་ཕྱིན་ནས་བྱམས་པ་བསྒྲུབས། ལོ་དྲུག་གི་བར་དུ་དཀའ་བ་སྤྱད་དེ་བསྒོམས་པས་རྨི་ལམ་བཟང་པོ་ཙམ་ཡང་མ་བྱུང་།',
        translit: 'thogs med kyis ri bo bya rkang can du phyin nas byams pa bsgrubs / lo drug gi bar du dkaʼ ba spyad de bsgoms pas rmi lam bzang po tsam yang ma byung /',
        translationZh: '無著前往雞足山修持彌勒本尊；歷時六年精勤苦修禪觀，卻連一個吉祥夢兆也沒有出現。',
        analysisZh: '華智仁波切《普賢上師言教》原典！把前 7 課所學一次驗收：`thogs med kyis`（作格，對應梵語 Asaṅga）、`phyin nas`（順承）、`lo drug gi bar du`（「長達六年期間」）、`spyad de`（`d→de` 半終結）、`bsgoms pas`（因果「雖然修了結果卻…」）、`tsam yang ma byung`（「連…一點點也沒有發生」）！',
      },
      {
        id: 'bocl8-ex2',
        grammarBlockIndex: 0,
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 12 How Atiśa Was Invited to Tibet p.140',
        readerPage: 140,
        script: 'འགའ་ཞིག་འདུལ་བ་ལ་མོས་བློས་སྔགས་ཁྱད་དུ་གསོད། འགའ་ཞིག་སྔགས་ལ་མོས་བློས་འདུལ་བ་ཁྱད་དུ་གསོད། མདོ་སྔགས་ཚ་གྲང་ལྟར་ཡ་འགལ་དུ་སོང་།',
        translit: 'ʼgaʼ zhig ʼdul ba la mos blos sngags khyad du gsod / ʼgaʼ zhig sngags la mos blos ʼdul ba khyad du gsod / mdo sngags tsha grang ltar ya ʼgal du song /',
        translationZh: '有人因愛樂戒律之心而輕毀密咒；有人因愛樂密咒之心而輕毀戒律；顯經與密咒猶如水火冷熱般相互對立。',
        analysisZh: '帕繃喀大師《掌中解脫》論述阿底峽尊者入藏背景的經典駢偶句：`khyad du gsod`（成語「輕視貶低」）、`tsha grang ltar`（「猶如冷熱般」）、`ya ʼgal du song`（「變得彼此水火不容」）。',
      },
    ],
    readings: [
      {
        id: 'bocl8-tr1',
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 5 p.94 & Ch. 9 Guru Saraha p.118',
        readerPage: 94,
        titleZh: 'Bentor 第 5 章原典：《無著見彌勒》鐵杵磨針公案',
        linkedTopics: ['口語化感官發現 ʼdug', '敬語思惟 dgongs', '名詞化反問句'],
        rawGloss: `\\num (BC8.B1)
\\ex Bentor Ch. 5 p.94（華智仁波切《普賢上師言教》原典）
\\gla ལམ་ཀ་ ཞིག་ ན་ མི་ ཞིག་ གིས་ ལྕགས་ ཀྱི་ སྡོང་པོ་ ཆེན་པོ་ ཞིག་ རས་ འཇམ་པོས་ ཕྱིས་ ཡིན་ འདུག །
\\glb lam.ka zhig na mi zhig gis lcags kyi sdong.po chen.po zhig ras ʼjam.po-s phyis yin ʼdug |
\\glc 路旁 INDF LOC 人 INDF ERG 鐵 GEN 巨柱 大 INDF 布 柔軟-INS 擦拭.PST AUX EVID |
\\ft 路旁有一個人，正拿著一塊柔軟的棉布擦拭一根巨大的鐵柱。`,
        walkthroughZh: '這段就是著名的「無著出關見老人以柔布磨鐵成針」公案！注意句子結尾用了晚近古典／康藏敘事體的目擊助動詞 `yin ʼdug`（無著親眼撞見的現場畫面），以及 `mi zhig gis`（施事作格）與 `ras ʼjam pos`（工具具格）的雙作格結構！',
      },
      {
        id: 'bocl8-tr2',
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 9 The Life Story of Guru Saraha p.118',
        readerPage: 118,
        titleZh: 'Bentor 第 9 章原典：《八十四大成就者傳·薩惹哈傳》開篇',
        linkedTopics: ['敘事連詞 de nas / pa dang', '同時副動詞 kyin', '傳統傳記句法'],
        rawGloss: `\\num (BC8.B2)
\\ex Bentor Ch. 9 p.118（《八十四大成就者傳·薩惹哈》）
\\gla དེ་ནས་ ས་ར་ཧས་ བྱན་མོ་ ལོ་ བཅོ་ལྔ་ ལོན་པ་ ཞིག་ ཡོད་པ་ ཁྲིད་ ནས་ ཡུལ་ གཞན་ དུ་ ཕྱིན་ པ་ དང་ །
\\glb de.nas sa.ra.ha-s byan.mo lo bco.lnga lon.pa zhig yod.pa khrid nas yul gzhan du phyin pa dang |
\\glc 爾後 薩惹哈-ERG 少女 歲 十五 滿.NMLZ INDF 有.NMLZ 攜帶 CONV 地方 他 TERM 前往.PST NMLZ COM |
\\ft 其後，薩惹哈攜著一位年方十五的少女前往他鄉……`,
        walkthroughZh: 'Bentor 序言特別推薦初學者從《薩惹哈傳》讀起！留意傳記最常見的段落銜接詞 **`V + pa dang /`**（「當…之時／做完 A 緊接著 B」），功能介於時間副動詞與敘事逗點之間。',
      },
    ],
    exercises: [
      {
        id: 'bocl8-exer1',
        source: 'Bentor',
        sourceRef: 'Bentor Ch. 5 Reading Comprehension p.94',
        readerPage: 94,
        kind: 'translate_to_zh',
        linkedTopicZh: '古典傳記原典直譯與疑問詞 `ci` 辨析',
        promptZh: '翻譯無著尊者問磨鐵老人的原句：`ཁྱོད་ཀྱིས་འདི་འདི་ལྟར་ཕྱིས་ནས་ཅི་བྱེད་པ་ཡིན།`',
        stimulusScript: 'ཁྱོད་ཀྱིས་འདི་འདི་ལྟར་ཕྱིས་ནས་ཅི་བྱེད་པ་ཡིན།',
        stimulusTranslit: 'khyod kyis ʼdi ʼdi ltar phyis nas ci byed pa yin /',
        answer: '你把這東西這樣擦拭，是要做什麼呢？',
        explanationZh: '`khyod kyis`（你，作格）、`ʼdi`（這根鐵柱，通格）、`ʼdi ltar`（如此這般）、`phyis nas`（擦拭之後）、`ci byed pa yin`（疑問代詞 `ci`「什麼」＋現在幹 `byed`＋強調疑問繫詞 `pa yin`）。',
      },
    ],
  },
};
