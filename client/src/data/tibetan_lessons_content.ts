/**
 * Phase 4 Complete Content for ALL 19 Tibetan & Sanskrit–Tibetan Bridge Units:
 * - Classical Tibetan (8 units: bo-cl-u01..u08) — Bialek 2022, Hahn, Bentor, Hill Verbinator 2000
 * - Old Literary Tibetan (4 units: bo-ot-u01..u04) — Bialek 2026 (1,100p)
 * - Modern Lhasa Spoken & Evidentiality (5 units: bo-lh-u01..u05) — Tournadre, 周季文, Gawne & Hill 2017
 * - Sanskrit–Tibetan Comparative Bridge (2 units: bridge-u01..u02) — sGra sbyor bam po gnyis pa / Mahāvyutpatti
 */

export interface TibetanLessonTable {
  titleZh: string;
  sourceRef: string;
  headers: string[];
  rows: string[][];
}

export interface TibetanLessonContent {
  unitId: string;
  grammarBlocks: Array<{
    titleZh: string;
    badge: string;
    bodyZh: string;
    pills?: string[];
  }>;
  tables?: TibetanLessonTable[];
  readings?: Array<{
    id: string;
    title: string;
    rawGloss: string;
    noteZh?: string;
    sanskritParallel?: { dev: string; iast: string };
  }>;
  drills: Array<{
    id: string;
    promptZh: string;
    stimulusTib?: string;
    options: string[];
    answer: string;
    explanationZh: string;
  }>;
}

export const TIBETAN_UNITS_CONTENT: Record<string, TibetanLessonContent> = {
  // =========================================================================
  // TRACK 3: CLASSICAL TIBETAN (8 UNITS)
  // =========================================================================
  'bo-cl-u01': {
    unitId: 'bo-cl-u01',
    grammarBlocks: [
      {
        titleZh: '古典藏語名詞短語語序（右向擴展）與基本句型（SOV）',
        badge: 'Bialek 2022 L1–2 · Hahn L1–3',
        bodyZh:
          '古典藏語是嚴格的「動詞居末（SOV）」與「後置助詞」語言。名詞短語的標準順序為：**[屬格定語] + 核心名詞 + 形容詞 + 數詞 + 指示詞 + 格助詞**（例如 `བླ་མ་ཆེན་པོ་འདིས`「這位偉大的上師〔作格〕」）。\n最基礎的靜態句用兩大繫詞收尾：`ཡིན (yin)` 表「A 是 B（身份等同）」；`ཡོད (yod)` 表「存在於某處／擁有」。',
        pills: ['名詞 + 形容詞 + 數詞 + 指示詞 + 格助詞', '不定助詞：cig / zhig / shig', '終結助詞：go/ngo/do/no/bo/mo/ʼo/ro/lo/so/to'],
      },
    ],
    tables: [
      {
        titleZh: '不定助詞（cig/zhig/shig）與終結助詞（slar bsdu）依韻尾變化表',
        sourceRef: 'Bialek 2022 L1–2 · Bentor p.17',
        headers: ['前一音節韻尾（後加字）', '不定助詞（一個／某些）', '終結助詞（slar bsdu）', '範例'],
        rows: [
          ['ག ད བ (g, d, b)', 'ཅིག (cig)', 'གོ / དོ / བོ', 'བདག་གོ (bdag go) · ཁྱབ་ཅིག'],
          ['ང ན མ འ ར ལ 與開音節', 'ཞིག (zhig)', 'ངོ / ནོ / མོ / འོ / རོ / ལོ', 'མི་ཞིག (mi zhig) · འགྲོ་འོ'],
          ['ས (s)', 'ཤིག (shig)', 'སོ (so)', 'ཆོས་ཤིག (chos shig) · གསུངས་སོ'],
          ['古藏語 da drag (n/r/l + d)', 'ཅིག (cig)', 'ཏོ (to)', 'གྱུརད་ཏོ → 古典 གྱུར་ཏོ (gyur to)'],
        ],
      },
    ],
    readings: [
      {
        id: 'bocl-1-r1',
        title: '古典藏語基礎判斷與存在句',
        rawGloss: `\\num (C1.1)
\\ex Bialek 2022 L1–2 基礎句型
\\gla བླ་མ་ ཆེན་པོ་ འདི་ དགོན་པ་ ན་ བཞུགས་ སོ །
\\glb bla.ma chen.po ʼdi dgon.pa na bzhugs so |
\\glc 上師 大 DEM.此 寺院 LOC 住.HON SFP |
\\ft 這位大上師安住於寺院之中。`,
        noteZh: '注意修飾語序：bla ma（名詞）+ chen po（形容詞）+ ʼdi（指示詞）；動詞 bzhugs 尾音為 -s，故終結助詞採 so。',
      },
    ],
    drills: [
      {
        id: 'bocl-1-d1',
        promptZh: '名詞 ཆོས (chos「法」) 後方接「不定助詞（一法／某法）」時，依韻尾連聲規則應選？',
        stimulusTib: 'ཆོས + ?',
        options: ['ཅིག (cig)', 'ཞིག (zhig)', 'ཤིག (shig)', 'ཏེ (te)'],
        answer: 'ཤིག (shig)',
        explanationZh: '後加字為 ས (-s) 時，不定助詞一律選用 ཤིག (shig) → ཆོས་ཤིག (chos shig)。',
      },
    ],
  },
  'bo-cl-u02': {
    unitId: 'bo-cl-u02',
    grammarBlocks: [
      {
        titleZh: '古典藏語四大核心格助詞與作格格局（Ergative-Absolutive）',
        badge: 'Bialek 2022 L3–6, App. D · Hahn L4–8',
        bodyZh:
          '古典藏語不像梵語有複雜詞尾變格，而是靠**獨立的後置格助詞**標明句法角色，並依前一音節韻尾產生規律變體：\n1. **通格（Absolutive，無標記 ∅）**：不及物句主語、及物句受事（賓語）。\n2. **作格／具格（Ergative / Instrumental）**：及物（自主）動詞的施事主語、工具或原因（在屬格基礎上加 `-s`）。\n3. **屬格（Genitive）**：領屬與名詞修飾關係（`gi / kyi / gyi / ʼi / yi`）。\n4. **La-don 七形（向格／位格／與格）**：`su / tu / du / ru / -r / la / na`，表目的地、領受者、處所、時間或副詞化！',
        pills: ['屬格：gi / kyi / gyi / ʼi / yi', '作格：gis / kyis / gyis / -s / yis', 'la don 七形：su / tu / du / ru / -r / la / na'],
      },
    ],
    tables: [
      {
        titleZh: '古典藏語格助詞全變體速查表（Bialek 2022 App. D）',
        sourceRef: 'Bialek 2022 App. D · Bentor p.17–19',
        headers: ['前一音節韻尾', '屬格 Gen.', '作格／具格 Erg./Ins.', 'La-don（向格／終點）'],
        rows: [
          ['ག ང (g, ng)', 'གི (gi)', 'གིས (gis)', 'དུ (du) · ག→ཏུ (g→tu)'],
          ['ད བ ས (d, b, s)', 'ཀྱི (kyi)', 'ཀྱིས (kyis)', 'ད→དུ · བ→ཏུ · ས→སུ (su)'],
          ['ན མ ར ལ (n, m, r, l)', 'གྱི (gyi)', 'གྱིས (gyis)', 'དུ (du)（古 da drag 殘留作 ཏུ）'],
          ['འ 與無韻尾開音節', 'འི / ཡི (ʼi / yi)', 'ས / ཡིས (-s / yis)', 'ར / རུ (-r / ru)'],
          ['任意韻尾通用', '—', '—', 'ལ (la 與/向/位) · ན (na 位/若) · ནས/ལས (從格)'],
        ],
      },
    ],
    readings: [
      {
        id: 'bocl-2-r1',
        title: '作格句法示範：國王以悲心向眾生說法',
        rawGloss: `\\num (C2.1)
\\ex 作格（Ergative）＋與格（la）＋具格（gis）完整句
\\gla རྒྱལ་པོས་ སྙིང་རྗེས་ སེམས་ཅན་ རྣམས་ ལ་ ཆོས་ བཤད་ དོ །
\\glb rgyal.po-s snying.rje-s sems.can rnams la chos bshad do |
\\glc 王-ERG 悲心-INS 眾生 PL DAT 法 宣說.PST SFP |
\\ft 國王以悲心向諸眾生宣說正法。`,
        noteZh: 'rgyal po（開音節）加作格 -s → rgyal pos；snying rje 加具格 -s → snying rjes；受事 chos（法）無格標記（通格 ABS）。',
      },
    ],
    drills: [
      {
        id: 'bocl-2-d1',
        promptZh: '名詞 བདག (bdag「我」) 後方接屬格（「我的」）與向格 la don 時，分別應寫作？',
        stimulusTib: 'བདག (bdag) + GEN / ALL',
        options: ['བདག་གི / བདག་ཏུ', 'བདག་ཀྱི / བདག་དུ', 'བདག་གྱི / བདག་སུ', 'བདག་འི / བདག་རུ'],
        answer: 'བདག་གི / བདག་ཏུ',
        explanationZh: '韻尾 ག (-g) 配屬格 གི (gi)，配 la don 則為 ཏུ (tu)（口訣：ག བ དྲག → ཏུ）！',
      },
    ],
  },
  'bo-cl-u03': {
    unitId: 'bo-cl-u03',
    grammarBlocks: [
      {
        titleZh: '藏語動詞四時詞幹（現／過／未／祈）與自他動詞（tha dad pa / tha mi dad pa）',
        badge: 'Bialek 2022 L7–10 · Hill Verbinator 2000',
        bodyZh:
          '古典藏語動詞沒有人稱與數的變化，但多數及物自主動詞（**tha dad pa 自主／他動**）具有多達 **4 種詞幹**（現在／過去／未來／祈使）：\n• **過去詞幹**：常帶前加字 `བ- (b-)` 與後加字 `-ས (-s)`，詞根去送氣（如 `སྒྲུབ / བསྒྲུབས / བསྒྲུབ / སྒྲུབས`）。\n• **未來詞幹**：常帶前加字 `བ-/ག-/ད-` 但「無後加 `-s`」。\n• **祈使詞幹**：元音 `a → o`（ablaut），去前加字並常帶 `-s`（如 `བྱེད / བྱས / བྱ / བྱོས`「作」；`གཏོང / བཏང / གཏང / ཐོང`「送／施」）。\n• **非自主動詞（tha mi dad pa）**：多僅有 1–2 個詞幹，且無祈使式，主語通常採通格（ABS）而非作格（ERG）。\n👉 **本單元已完整內嵌 Nathan Hill《Verbinator 2000》1,383 個古典藏語動詞實時查詢引擎，請直接切至「Verbinator 動詞庫」頁籤檢索！**',
        pills: ['現/過/未/祈四詞幹', 'tha dad pa (自主) → [Erg. Abs.]', 'tha mi dad pa (非自主) → [Abs. Obl.]'],
      },
    ],
    tables: [
      {
        titleZh: '佛典超高頻 8 大四時動詞範式（核對自 Hill Verbinator 2000）',
        sourceRef: 'Hill Verbinator 2000 · Bialek 2022 L7–10',
        headers: ['現在 PRS', '過去 PST', '未來 FUT', '祈使 IMP', '格框架與釋義'],
        rows: [
          ['བྱེད byed', 'བྱས byas', 'བྱ bya', 'བྱོས byos', '[Erg. Abs.] 作、行（梵 √kṛ）'],
          ['འགྲོ ʼgro', 'སོང / ཕྱིན song/phyin', 'འགྲོ ʼgro', 'སོང song', '[Abs. All.] 去、行（梵 √gam）'],
          ['སྒྲུབ sgrub', 'བསྒྲུབས bsgrubs', 'བསྒྲུབ bsgrub', 'སྒྲུབས sgrubs', '[Erg. Abs.] 修成、成就（梵 √sādh）'],
          ['གཏོང gtong', 'བཏང btang', 'གཏང gtang', 'ཐོང thong', '[Erg. Abs.] 送、釋放、施捨'],
          ['སྟོན ston', 'བསྟན bstan', 'བསྟན bstan', 'སྟོན ston', '[Erg. Abs. Dat.] 宣說、開示（梵 √diś）'],
          ['ལྟ lta', 'བལྟས bltas', 'བལྟ blta', 'ལྟོས ltos', '[Erg. Dat.] 觀察、觀看（自主）'],
          ['མཐོང mthong', 'མཐོང mthong', 'མཐོང mthong', '—', '[Abs. / Erg. Abs.] 看見（非自主）'],
          ['སྨྲ smra', 'སྨྲས smras', 'སྨྲ smra', 'སྨྲོས smros', '[Erg. Abs.] 說、宣說（梵 √vad）'],
        ],
      },
    ],
    drills: [
      {
        id: 'bocl-3-d1',
        promptZh: '超高頻動詞 བྱེད (byed「作」) 的「未來詞幹」與「祈使詞幹」分別為？',
        options: ['བྱ (bya) / བྱོས (byos)', 'བྱས (byas) / བྱེད (byed)', 'བྱོས (byos) / བྱ (bya)', 'བབྱས (bbyas) / བྱེདས (byeds)'],
        answer: 'བྱ (bya) / བྱོས (byos)',
        explanationZh: 'byed（現）/ byas（過）/ bya（未，亦極常用於必要式 par bya「應當作…」）/ byos（祈，a→o 變音）！',
      },
    ],
  },
  'bo-cl-u04': {
    unitId: 'bo-cl-u04',
    grammarBlocks: [
      {
        titleZh: '名詞化（Nominalization）與關係從句構建法則',
        badge: 'Bialek 2022 L11–12 · Hahn L14–16',
        bodyZh:
          '古典藏語沒有英語的 who/which 關係代詞，所有定語從句都是先將動詞加上名詞化標記 **`པ / བ (pa / ba)`**，再用**屬格（`པའི / བའི`）**掛到後方被修飾的名詞上！\n• 依動詞詞幹決定角色：動詞「現在／未來幹 + pa + 屬格」常修飾施事或未來事；「過去幹 + pa + 屬格」修飾已完成的事件或受事（如 `སངས་རྒྱས་ཀྱིས་གསུངས་པའི་ཆོས`「佛陀所宣說之法」）。\n• 專用功能名詞化詞綴：`མཁན (mkhan)` 施事者（「…之人」）、`རྒྱུ (rgyu)` 對象／應行之事、`ས (sa)` 處所（「…之地」）、`ཚུལ (tshul)` 方式（「…之理」）。',
        pills: ['[從句 + པའི/བའི] + 核心名詞', 'mkhan 施事', 'rgyu 對象', 'sa 處所'],
      },
    ],
    readings: [
      {
        id: 'bocl-4-r1',
        title: '佛典經典定語從句結構',
        rawGloss: `\\num (C4.1)
\\ex 動名詞化＋屬格構成定語從句
\\gla སངས་རྒྱས་ ཀྱིས་ གསུངས་ པའི་ ཆོས་ ཐམས་ཅད་ སྟོང་པ་ ཡིན་ ནོ །
\\glb sangs.rgyas kyis gsungs pa-ʼi chos thams.cad stong.pa yin no |
\\glc 佛陀 ERG 宣說.HON.PST NMLZ-GEN 法 一切 空 COP SFP |
\\ft 佛陀所宣說之一切法皆為空性。`,
        noteZh: '整段 `sangs rgyas kyis gsungs paʼi` 透過屬格 `-ʼi` 修飾核心名詞 `chos`（法）。',
      },
    ],
    drills: [
      {
        id: 'bocl-4-d1',
        promptZh: '在短語「ཆོས་སྟོན་མཁན་གྱི་བླ་མ (chos ston mkhan gyi bla ma)」中，詞綴 མཁན (mkhan) 表示什麼語法角色？',
        options: ['動作的施事者（「宣說正法之上師」）', '動作發生的處所', '否定前綴', '被動過去完成標記'],
        answer: '動作的施事者（「宣說正法之上師」）',
        explanationZh: 'mkhan 專表「從事該動作之人（Agent nominalizer）」；sa 表處所，rgyu 表對象或將行之事。',
      },
    ],
  },
  'bo-cl-u05': {
    unitId: 'bo-cl-u05',
    grammarBlocks: [
      {
        titleZh: '副動詞連接詞（Converbs）破解佛典超長複句',
        badge: 'Bialek 2022 L13–15, App. E · Bentor p.17–19',
        bodyZh:
          '古典藏文經常一整頁只有末尾一個主要動詞，中間全靠**副動詞助詞（Converbs）**串起數十個分句！只要認出以下 6 組連接詞，再長的佛典句子都能一刀切開：\n1. **半終結連詞（lhag bcas：`སྟེ / ཏེ / དེ`）**：相當於「……而……／乃是……」（用途最廣，可表順承、說明、對比）。\n2. **同時伴隨（`ཅིང / ཞིང / ཤིང`）**：相當於「一邊……一邊……／既……且……」。\n3. **動作先後（`ནས`）**：對應梵語獨立式 `-tvā / -ya`（「做完 A 之後，接著做 B」）。\n4. **因果理由（`པས / བས`）**：動名詞化＋具格（「因為……所以……」）。\n5. **讓步轉折（`ཀྱང / ཡང / འང`）**：「雖然……但是……／即使……亦……」。\n6. **條件假設（`ན`）**：「如果……則……」。',
        pills: ['ste/te/de 半終結', 'cing/zhing/shing 同時', 'nas 順承 (≈ Skt. -tvā)', 'pas/bas 因果', 'kyang/yang/ʼang 讓步', 'na 條件'],
      },
    ],
    drills: [
      {
        id: 'bocl-5-d1',
        promptZh: '在藏譯佛典中，哪一個副動詞連接詞最常直接對應梵語的獨立式（Gerund: -tvā / -ya，「…之後」）？',
        options: ['ནས (nas)', 'ན (na)', 'ཀྱང (kyang)', 'འོ (ʼo)'],
        answer: 'ནས (nas)',
        explanationZh: '動詞詞幹（多為過去幹）＋ ནས (nas) 標記前導動作完成（如 ཐོས་ནས thos nas = 梵 śrutvā「聽聞之後」）。',
      },
    ],
  },
  'bo-cl-u06': {
    unitId: 'bo-cl-u06',
    grammarBlocks: [
      {
        titleZh: '分析式複合動詞（par byed / par ʼgyur / par mdzad）與直接引語（zes/ces）',
        badge: 'Bialek 2022 L16–18, App. F–G',
        bodyZh:
          '① **分析式動詞**：動詞名詞化 + la don (`པར / བར`) + 輕動詞：`པར་བྱེད (par byed)`「使其成為／行作」、`པར་བྱ (par bya)`「應當作…（對應梵語必要分詞 -tavya）」、`པར་འགྱུར (par ʼgyur)`「將成為…（將來／變化）」、`པར་མཛད (par mdzad)`「敬語：佛／上師行作…」。\n② **引語標記（Quotation Marker）**：完全對應梵語 `iti`！置於引語結尾：`ཅེས (ces)`（接 ག ད བ 韻尾）、`ཞེས (zhes)`（接其餘韻尾，包括 ས！），後接 `གསུངས་སོ / སྨྲས་སོ / བྱ་འོ` 等言說動詞。',
        pills: ['V-par bya ≈ 應當…', 'V-par ʼgyur ≈ 將成為…', 'ces / zhes ≈ 梵 iti（如是言）'],
      },
    ],
    drills: [
      {
        id: 'bocl-6-d1',
        promptZh: '佛經結尾極常見的「དེ་སྐད་ཅེས་བཀའ་སྩལ་ནས (de skad ces bkaʼ stsal nas)」中，助詞 ཅེས (ces) 的功能是什麼？',
        options: ['直接引語結束標記（對應梵語 iti，「如是說已」）', '疑問助詞', '複數標記', '從格助詞'],
        answer: '直接引語結束標記（對應梵語 iti，「如是說已」）',
        explanationZh: 'skad 韻尾為 ད (-d)，故引語標記選用 ཅེས (ces)，直譯梵語 idam avocat / evam uktvā 的引語邊界。',
      },
    ],
  },
  'bo-cl-u07': {
    unitId: 'bo-cl-u07',
    grammarBlocks: [
      {
        titleZh: '名篇精讀導引（一）：Yael Bentor《Classical Tibetan Reader》Ch. 1–4',
        badge: 'Bentor 2013 Ch. 1–4 (p.20–93)',
        bodyZh:
          '本單元進入真實藏傳文獻敘事（建塔開光記、蓮師傳、密勒日巴誕生與初見馬爾巴）。建議閱讀策略：**先用上方書體切換鈕在烏金體（Uchen）裡完成語法切分與萊比錫對讀，熟練後立刻切換成「烏梅白簇（Ume）」或「丘伊行草（Khyug yig）」複讀同一段原典！**',
      },
    ],
    readings: [
      {
        id: 'bocl-7-r1',
        title: '密勒日巴初聞馬爾巴上師聖名（傳記經典句式）',
        rawGloss: `\\num (C7.1)
\\ex Bentor Ch. 3–4 敘事傳記文體（可上方切換烏梅／丘伊閱讀）
\\gla མར་པ་ ལོ་ཙཱ་བ་ ཞེས་ བྱ་བའི་ མཚན་ ཐོས་ མ་ཐག་ ཏུ་ ལུས་ ཀྱི་ བ་སྤུ་ ལངས་ སོ །
\\glb mar.pa lo.tsā.ba zhes bya.ba-ʼi mtshan thos ma.thag tu lus kyi ba.spu langs so |
\\glc 馬爾巴 大譯師 QUOT 名曰-GEN 聖名.HON 聞 一…就 ALL 身 GEN 寒毛 豎立.PST SFP |
\\ft 一聞馬爾巴大譯師之聖名，周身寒毛皆悉豎立。`,
        noteZh: '必背傳記高頻句型：`V + ma thag tu`（「剛一…立刻…」）；`X zhes bya ba`（「名為 X 者」）。',
      },
    ],
    drills: [
      {
        id: 'bocl-7-d1',
        promptZh: '古典藏語句型「ཐོས་མ་ཐག་ཏུ (thos ma thag tu)」的意思是？',
        options: ['剛一聽聞便立刻…', '從未聽聞過', '為了聽聞之故', '聽聞許久之後'],
        answer: '剛一聽聞便立刻…',
        explanationZh: '動詞過去幹 + `ma thag tu` 是古典藏語敘事文獻表達「一…就…（as soon as）」的標準結構。',
      },
    ],
  },
  'bo-cl-u08': {
    unitId: 'bo-cl-u08',
    grammarBlocks: [
      {
        titleZh: '名篇精讀導引（二）：無著見彌勒、大成就者傳與阿底峽尊者入藏',
        badge: 'Bentor 2013 Ch. 5–12 (p.94–158)',
        bodyZh:
          '進階傳記與論典讀本大量交錯使用「敬語動詞（`གསུངས / མཛད / བཞུགས / གཟིགས`）」、「多層嵌套引語（`zhes gsungs so`）」以及標準梵藏佛學譯語（如 `བྱང་ཆུབ་ཀྱི་སེམས = bodhicitta`、`སྙིང་རྗེ་ཆེན་པོ = mahākaruṇā`）。',
      },
    ],
    readings: [
      {
        id: 'bocl-8-r1',
        title: '無著菩薩修慈悲見彌勒（Bentor Ch. 5 核心文脈）',
        rawGloss: `\\num (C8.1)
\\ex Bentor Ch. 5 佛典傳記精讀
\\gla སྙིང་རྗེ་ ཆེན་པོ་ སྐྱེས་ ནས་ སྒྲིབ་པ་ ཐམས་ཅད་ དག་ སྟེ་ བྱམས་པ་ མངོན་སུམ་ དུ་ གཟིགས་ སོ །
\\glb snying.rje chen.po skyes nas sgrib.pa thams.cad dag ste byams.pa mngon.sum du gzigs so |
\\glc 悲心 大 生起.PST CVB 業障 一切 清淨.PST CVB 彌勒 親見 ALL 見.HON.PST SFP |
\\ft 生起大悲心已，一切業障清淨，遂親見彌勒菩薩。`,
        noteZh: '體會兩個副動詞 `nas`（順承生起悲心之後）與 `ste`（業障淨盡而…）如何流暢銜接全句；`gzigs` 為 `mthong/lta` 之敬語動詞。',
        sanskritParallel: { dev: 'महाकरुणोत्पादात् सर्वमावरणं विशुध्य मैत्रेयं प्रत्यक्षं ददर्श ।', iast: 'mahākaruṇotpādāt sarvam āvaraṇaṃ viśudhya maitreyaṃ pratyakṣaṃ dadarśa |' },
      },
    ],
    drills: [
      {
        id: 'bocl-8-d1',
        promptZh: '敬語動詞 གཟིགས (gzigs) 對應的普通動詞是？',
        options: ['མཐོང / ལྟ（看／見）', 'སྨྲ（說）', 'འགྲོ（去）', 'ཟ（吃）'],
        answer: 'མཐོང / ལྟ（看／見）',
        explanationZh: '佛典四大高頻敬語動詞：གསུངས (說)、གཟིགས (見)、མཛད (作)、བཞུགས (住)。',
      },
    ],
  },

  // =========================================================================
  // TRACK 4: OLD LITERARY TIBETAN (4 UNITS — BIALEK 2026)
  // =========================================================================
  'bo-ot-u01': {
    unitId: 'bo-ot-u01',
    grammarBlocks: [
      {
        titleZh: '古藏語（Old Literary Tibetan）五大正字特徵總覽',
        badge: 'Bialek 2026 Intro & Ch. 4–5 (p.38–319)',
        bodyZh:
          '吐蕃帝國時期（7–9 世紀）的碑銘與敦煌藏文寫卷（如《吐蕃大事紀年》Old Tibetan Annals）在拼寫與音系上比九世紀文字釐定（skad gsar bcad）後的古典藏語保存了更多古貌。建議把上方書體切換為 **「敦煌古寫本體（Dunhuang）」** 體驗原貌！',
        pills: ['da drag 再次後加 -d', '反寫 gi gu (gigu inversé)', '唇音腭化 myi / myed', 'sts- 複輔音 (stsald)', '古格助詞與音節點'],
      },
    ],
    tables: [
      {
        titleZh: '古藏語 vs. 古典藏語正字法歷時對照表（Bialek 2026 Ch. 5）',
        sourceRef: 'Bialek 2026 Ch. 5 Orthography (p.291–319)',
        headers: ['特徵類別', '古藏語寫法 (Old Tibetan)', '古典標準寫法 (Classical)', '語法與歷時影響'],
        rows: [
          ['再次後加字 da drag', 'གྱུརད gyurd · བསྟནད bstand · སྩལད stsald', 'གྱུར gyur · བསྟན bstan · སྩལ stsal', '決定古典時期殘留的 ཏོ / ཏེ / ཏུ / ཀྱི 變體！'],
          ['唇音前腭化 ya btags', 'མྱི myi (人/不) · མྱེད myed (無) · མྱིང mying', 'མི mi · མེད med · མིང ming', 'm 在前元音 i/e 前保留腭化介音 -y-'],
          ['反寫元音 gi gu', 'གྱྀ gyI · ནྀ nI · འདྀ ʼdI', 'གྱི gyi · ནི ni · འདི ʼdi', '古寫本裝飾性或韻律變體，音值同標準 gi gu'],
          ['齒齦複輔音 sts-', 'སྩོགས stsogs · སྩང stsang', 'སོགས sogs · གཙང gtsang', '古藏語保留三合輔音起首'],
          ['前置 a-chung 省略或保留', 'འགྱུར / གྱུར 交替；詞內音節界 ʼ', '規範化前加 འ', '敦煌寫卷常見連寫與雙 tsheg (꞉)'],
        ],
      },
    ],
    drills: [
      {
        id: 'boot-1-d1',
        promptZh: '在古典藏語中，為何「གྱུར (gyur「成為」)」後面竟然接 ཏོ (to)（གྱུར་ཏོ），而不是按 ར 韻尾規則接 རོ？',
        options: [
          '因為它在古藏語原本帶有再次後加字 da drag（གྱུརད gyurd），九世紀拼寫簡化去掉 ད 後仍保留了 ཏོ',
          '因為抄寫員筆誤',
          '因為 གྱུར 是敬語動詞',
          '因為受拉薩口語聲調影響',
        ],
        answer: '因為它在古藏語原本帶有再次後加字 da drag（གྱུརད gyurd），九世紀拼寫簡化去掉 ད 後仍保留了 ཏོ',
        explanationZh: 'Bialek 2026 Ch. 5 最經典的歷時語法解釋：da drag 雖於古典拼法脫落，卻作為「幽靈韻尾」決定了後續助詞的清塞音變體（to / te / tu / kyi）！',
      },
    ],
  },
  'bo-ot-u02': {
    unitId: 'bo-ot-u02',
    grammarBlocks: [
      {
        titleZh: '古藏語音系、形態音位與非音節派生（Non-Syllabic Derivation）',
        badge: 'Bialek 2026 Ch. 6–10 (p.320–507)',
        bodyZh:
          'Bialek 2026 在第 8–10 章精細還原了古藏語透過「單輔音前綴與清濁交替」造詞的古老層次：最典型的是**使動／他動 vs. 自動詞對（Simplex–Causative Pairs）**：\n• 自動（不及物／濁起首或帶 ʼ-）：`འགྱུར ʼgyur`（變成）、`འགག ʼgag`（受阻）、`འཁོར ʼkhor`（旋轉）、`ཆག chag`（斷裂）。\n• 使動（及物／清化或加 s- 前綴）：`སྒྱུར sgyur`（轉變／翻譯）、`བགག / འགོག ʼgog`（阻止）、`སྐོར skor`（使旋轉）、`གཅོག gcog`（折斷）。',
        pills: ['ʼgyur 變 ↔ sgyur 翻譯/使變', 'chag 斷 ↔ gcog 折斷', 'ʼkhor 轉 ↔ skor 環繞/使轉'],
      },
    ],
    drills: [
      {
        id: 'boot-2-d1',
        promptZh: '古藏語同源詞對「འགྱུར (ʼgyur「變成」) ↔ སྒྱུར (sgyur「翻譯／使轉變」)」體現了哪一種構詞機制？',
        options: ['s- 使動前綴（Causative s- prefix）將不及物動詞轉為及物使動動詞', '複合詞簡縮', '梵語借詞音譯', '現代拉薩話敬語前綴'],
        answer: 's- 使動前綴（Causative s- prefix）將不及物動詞轉為及物使動動詞',
        explanationZh: '藏緬語族極古老的 *s- 使動前綴在古藏語中仍具高度透明度（如 ʼgyur→sgyur、ʼkhor→skor、nyal 躺→snyol 使躺）。',
      },
    ],
  },
  'bo-ot-u03': {
    unitId: 'bo-ot-u03',
    grammarBlocks: [
      {
        titleZh: '古藏語屈折、配價變化與語法關係（Bialek 2026 Ch. 11–16）',
        badge: 'Bialek 2026 Ch. 11–16 (p.508–837)',
        bodyZh:
          '相較於後來受梵語譯經深刻影響的佛典古典藏語，古藏語本土文獻（碑銘、法典、紀年）展現出更純粹的藏語原生句法：\n• **格標記功能差異**：古藏語中 `ལས (las)` 與 `ནས (nas)` 在空間起點與比較基準上的分工明確；`དུ (du)` 廣泛標記結果補語與身份轉變。\n• **話題與焦點標記**：`ནྀ (nI)` 標記主題對比；作格標記在部分非完成體中出現與古典略異的語用彈性。',
      },
    ],
    drills: [
      {
        id: 'boot-3-d1',
        promptZh: '與佛典譯經古典藏語相比，吐蕃碑銘與《吐蕃大事紀年》的最大語法研究價值在於？',
        options: [
          '未受梵語譯經句式干擾，保存原生的古藏語配價、正字與篇章語法',
          '全部使用現代拉薩聲調標記',
          '完全沒有格助詞',
          '由梵語直接音譯而成',
        ],
        answer: '未受梵語譯經句式干擾，保存原生的古藏語配價、正字與篇章語法',
        explanationZh: 'Bialek 2026 特別選用原創吐蕃碑銘與敦煌史料作為語料庫，以區分「藏語原生語法」與「梵藏對譯產生的書面語法」。',
      },
    ],
  },
  'bo-ot-u04': {
    unitId: 'bo-ot-u04',
    grammarBlocks: [
      {
        titleZh: '吐蕃原典與敦煌史料萊比錫標注精讀',
        badge: 'Bialek 2026 Ch. 1–2, 17–20',
        bodyZh:
          '以下例句示範如何比照 Bialek 2026 Ch. 2 與 `Vyutpatti` 萊比錫標準，標注含古正字（`གྱྀ`, `མྱི`, `གྱུརད`）的吐蕃史料句，並可一鍵複製至 LaTeX / Typst 論文稿！',
      },
    ],
    readings: [
      {
        id: 'boot-4-r1',
        title: '吐蕃碑銘體古藏語萊比錫精讀示範',
        rawGloss: `\\num (OT4.1)
\\ex Old Literary Tibetan · 古正字（gyI / myi / gyurd）對讀
\\gla བཙན་པོ་ ཁྲི་སྲོང་ལྡེ་བརྩན་ གྱྀ་ ཞ་སྔ་ ནས ། དམ་པའི་ ཆོས་ མྱི་ འགྱུར་ བར་ གྱུརད །
\\glb btsan.po khri.srong.lde.brtsan gyI zha.snga nas | dam.pa-ʼi chos myi ʼgyur bar gyurd |
\\glc 贊普 赤松德贊 GEN 尊前 ABL | 聖-GEN 正法 NEG.OT 變動.PRS ALL 成.PST.OT |
\\ft 於贊普赤松德贊尊前，聖教正法永成不變。`,
        noteZh: '留意三大古藏語特徵：`གྱྀ`（反寫 gi gu）、`མྱི`（唇音腭化否定詞，古典作 མི）、`གྱུརད`（帶 da drag 再次後加字，古典作 གྱུར）。',
      },
    ],
    drills: [
      {
        id: 'boot-4-d1',
        promptZh: '古藏語句中「མྱི་འགྱུར་བར་གྱུརད (myi ʼgyur bar gyurd)」轉寫為標準古典藏語正字應為？',
        options: ['མི་འགྱུར་བར་གྱུར', 'མེད་འགྱུར་བར་གྱུར', 'མྱི་གྱུར་པར་འགྱུར', 'མི་སྒྱུར་བར་གྱུར'],
        answer: 'མི་འགྱུར་བར་གྱུར',
        explanationZh: 'myi → mi（去腭化 ya btags），gyurd → gyur（去再次後加字 da drag）。',
      },
    ],
  },

  // =========================================================================
  // TRACK 5: MODERN LHASA SPOKEN & EVIDENTIALITY (5 UNITS)
  // =========================================================================
  'bo-lh-u01': {
    unitId: 'bo-lh-u01',
    grammarBlocks: [
      {
        titleZh: '拉薩話拼讀與聲調生成律（Tonogenesis：從古拼寫一秒推導現代拉薩音）',
        badge: '周季文《拉薩音》· Tournadre p.31–75',
        bodyZh:
          '現代拉薩話雖然脫落了古代前加字與上加字，但這些「不發音的字母」全部轉化成了**高／低聲調與送氣對立**！掌握四大鐵律即可從任何古典藏文直接讀出標準拉薩音：\n1. **基字決定原始聲調**：第一行（ཀ ཅ ཏ པ ཙ）、第二行（ཁ ཆ ཐ ཕ ཚ）、ཤ ས ཧ ཨ → **高調（High）**；第三行濁音（ག ཇ ད བ ཛ）、鼻音（ང ཉ ན མ）與 ཞ ཟ འ ཡ ར ལ → **低調（Low）**。\n2. **前加字與上加字把濁音／鼻音「拉成高調並去送氣」**：例如單獨 `ང` 讀低調 `ngà`，但 `སྔ / རྔ / ལྔ` 變**高調 `ngá`**；單獨 `ག` 讀低送氣 `khà`，加上前加 `བག` 或上加 `རྒ` 變低不送氣 `kà`！\n3. **韻尾決定舒促調與元音變音（Umlaut）**：韻尾 `-ད -ན -ལ -ས (-d/-n/-l/-s)` 會使前方元音前移變圓：`a → ä [ɛ]`, `u → ü [y]`, `o → ö [ø]`（例如 `བོད bod` 讀作 `phö`、`ཆོས chos` 讀作 `chö`、`དུས dus` 讀作 `thü`）！',
        pills: ['高調：清塞音 + 帶前/上加之鼻音', '低調：濁塞音/鼻音/流音', '韻尾 d/n/l/s → a→ä, u→ü, o→ö'],
      },
    ],
    tables: [
      {
        titleZh: '拉薩話韻尾元音變音（Umlaut）高頻範例（周季文 & Tournadre）',
        sourceRef: 'Tournadre p.36–48 · 周季文《拉薩音》',
        headers: ['藏文拼寫', 'Wylie', '拉薩口語發音', '聲調與變音規則說明'],
        rows: [
          ['བོད', 'bod', 'phö̀ (低降)', '濁基字 བ → 低調送氣 ph-；韻尾 ད 使 o → ö'],
          ['ཆོས', 'chos', 'chö́ (高降)', '清送氣 ཆ → 高調；韻尾 ས 使 o → ö'],
          ['དུས', 'dus', 'thǜ (低降)', '濁基字 ད → 低調送氣 th-；韻尾 ས 使 u → ü'],
          ['བལ', 'bal', 'phä̀ (低長)', '濁基字 བ → 低調；韻尾 ལ 使 a → ä 並拉長'],
          ['སྐད', 'skad', 'kä́ (高降)', '上加 ས + ཀ → 高調不送氣 k-；韻尾 ད 使 a → ä'],
          ['ལྔ', 'lnga', 'ngá (高平)', '鼻音 ང 本為低調，加上加 ལ 立刻轉為高調！'],
        ],
      },
    ],
    drills: [
      {
        id: 'bolh-1-d1',
        promptZh: '依拉薩話拼讀規則，單詞「བོད (bod「西藏」)」與「ཆོས (chos「佛法」)」的元音 o 受到韻尾 ད / ས 影響後會讀成什麼音？',
        options: ['前圓唇元音 ö（類似德語 ö / 漢語「約」的圓唇前元音）', '保持純後元音 o 不變', '變成長元音 ā', '鼻化為 ong'],
        answer: '前圓唇元音 ö（類似德語 ö / 漢語「約」的圓唇前元音）',
        explanationZh: '齒音韻尾 -d, -n, -l, -s 是拉薩話觸發元音前移（Umlaut）的總開關：a→ä、u→ü、o→ö！',
      },
    ],
  },
  'bo-lh-u02': {
    unitId: 'bo-lh-u02',
    grammarBlocks: [
      {
        titleZh: '拉薩話靈魂語法：核心繫詞與示證範疇（Evidentiality）',
        badge: 'Tournadre L1–6 · Gawne & Hill 2017 Ch. 1, 3, 7',
        bodyZh:
          '現代拉薩藏語說「是」或「有」時，**必須強制標明說話者「怎麼知道這件事的」（證據來源）**！\n• **判斷繫詞（「是…」）**：\n  - `ཡིན (yin)`：**自知（Egophoric）** — 用於第一人稱「我是…」或與自身切身相關之事。\n  - `རེད (red)`：**客觀事實（Factual）** — 用於第二／三人稱陳述與常識。\n• **存在／所有繫詞（「在…／有…」）**：\n  - `ཡོད (yod)`：**自知（Egophoric）** — 「我有錢／我住在拉薩」。\n  - `འདུག (ʼdug)`：**親見感官（Testimonial / Sensory）** — 說話者親眼看見／親耳聽見（「桌上有一本書！」「外面在下雨！」）。\n  - `ཡོད་རེད (yod red)`：**普遍事實（Factual）** — 並非此刻親眼所見，而是客觀常識（「西藏有很多犛牛」）。\n• **黃金疑問律（Anticipation Rule 預期規則）**：問對方「你是學生嗎？」時，要預先替對方選用對方回答時會用的自知詞 **`ཡིན་པས (yin pas)`**，絕不用 `red pas`！',
        pills: ['yin 自知是 vs. red 客觀是', 'yod 自知有 vs. ʼdug 親見有 vs. yod red 事實有', '疑問句套用預期規則 (Anticipation Rule)'],
      },
    ],
    tables: [
      {
        titleZh: '拉薩話五大核心示證繫詞矩陣（Tournadre & Gawne/Hill 2017）',
        sourceRef: 'Tournadre L1–6 · Gawne & Hill 2017 Ch. 7',
        headers: ['類別', '自知 Egophoric', '親見感官 Testimonial', '客觀事實 Factual', '否定形'],
        rows: [
          ['判斷「是」', 'ཡིན (yin)', '（語境少用）', 'རེད (red)', 'མིན (min) / མ་རེད (ma red)'],
          ['存在「在／有」', 'ཡོད (yod)', 'འདུག (ʼdug)', 'ཡོད་རེད (yod red)', 'མེད (med) / མི་འདུག / ཡོད་མ་རེད'],
        ],
      },
    ],
    drills: [
      {
        id: 'bolh-2-d1',
        promptZh: '你打開窗戶「親眼看見」外面的庭院裡有一隻狗，用道地拉薩話說「院子裡有狗」句尾應該用哪個示證詞？',
        options: ['འདུག (ʼdug — 親見感官示證)', 'ཡོད (yod — 自知示證)', 'ཡིན (yin — 自知判斷)', 'ཡོད་རེད (yod red — 一般常識)'],
        answer: 'འདུག (ʼdug — 親見感官示證)',
        explanationZh: '透過當下視覺、聽覺等直接感官新發現的事實，必用感官示證詞 `འདུག (ʼdug)`！',
      },
      {
        id: 'bolh-2-d2',
        promptZh: '依拉薩話疑問句的「預期規則（Anticipation Rule）」，當面問朋友「你是藏族嗎？」應選哪個繫詞？',
        options: ['ཁྱེད་རང་བོད་པ་ཡིན་པས། (yin pas)', 'ཁྱེད་རང་བོད་པ་རེད་པས། (red pas)', 'ཁྱེད་རང་བོད་པ་འདུག་གས། (ʼdug gas)', 'ཁྱེད་རང་བོད་པ་བྱུང་ངས། (byung ngas)'],
        answer: 'ཁྱེད་རང་བོད་པ་ཡིན་པས། (yin pas)',
        explanationZh: '對方回答「我是藏族」會用自知繫詞 `yin`，因此提問時就必須預期使用 `yin pas`！',
      },
    ],
  },
  'bo-lh-u03': {
    unitId: 'bo-lh-u03',
    grammarBlocks: [
      {
        titleZh: '動詞時體與過去時四大示證助動詞（pa yin / song / byung / bzhag）',
        badge: 'Tournadre L7–15 · Gawne & Hill 2017 Ch. 5–6, 8',
        bodyZh:
          '拉薩話把動詞詞幹簡化（口語常僅剩過去／現在兩形），並靠句尾的**示證助動詞**同時表達「時體＋證據來源」：\n1. **自主完成 `པ་ཡིན (pa yin)`**：「我（刻意）做了某事」（`ངས་དེབ་བཀླགས་པ་ཡིན` 我讀了這本書）。\n2. **親見發生 `སོང (song)`**：「我親眼看見他走了／下雨了」（`ཁོང་ཕེབས་སོང` 他剛剛走了）。\n3. **受事指向說話者 `བྱུང (byung)`**：「某事發生在我身上／朝向我而來」（`ང་ལ་ཡི་གེ་འབྱོར་བྱུང` 我收到信了、`ང་ན་བྱུང` 我生病了）。\n4. **結果推斷 `བཞག (bzhag)`**：「我沒親眼看見過程，但從現場痕跡推斷出已發生」（`ཆར་པ་བབས་བཞག` 地是濕的，看來剛下過雨！）。',
        pills: ['pa yin 自知自主', 'song 親見完成', 'byung 指向自身', 'bzhag 痕跡推斷'],
      },
    ],
    drills: [
      {
        id: 'bolh-3-d1',
        promptZh: '早上起床發現地面全濕了（你睡著沒親眼看到下雨），用拉薩話說「看來下過雨了」，句尾應用哪個推斷示證助動詞？',
        options: ['བཞག (bzhag — 結果推斷)', 'སོང (song — 親眼目睹)', 'པ་ཡིན (pa yin — 自己刻意作)', 'གི་ཡོད (gi yod — 習慣進行)'],
        answer: 'བཞག (bzhag — 結果推斷)',
        explanationZh: 'Gawne & Hill 2017 Ch. 5 & 8 重點：`bzhag`（原義「放置」）語法化為「由現存結果推斷（Inferential Perfect）」示證助動詞！',
      },
    ],
  },
  'bo-lh-u04': {
    unitId: 'bo-lh-u04',
    grammarBlocks: [
      {
        titleZh: '拉薩話敬語系統（ཞེ་ས zhe sa）構詞律與高頻會話對照',
        badge: 'Tournadre L16–22 · Samuels · 拉薩口語讀本',
        bodyZh:
          '藏語敬語極具系統性：對上師、長輩或賓客說話時，只需替換核心**敬語詞頭（Honorificizers）**即可批量造出敬語名詞：\n• 身體相關 → `སྐུ (sku-)`（`ལུས→སྐུ་གཟུགས` 身體、`པར→སྐུ་པར` 照片）\n• 手部與器具 → `ཕྱག (phyag-)`（`ལག་པ→ཕྱག` 手、`དཔེ་ཆ→ཕྱག་དཔེ` 經書、`དངུལ→ཕྱག་དངུལ` 錢）\n• 口與飲食 → `ཞལ (zhal-)`（`ཁ→ཞལ` 口、`གདོང→ཞལ་རས` 臉、`ཇ→གསོལ་ཇ` 茶）\n• 言語 → `གསུང (gsung-)`（`སྐད→གསུང་སྐད` 語言）；心意 → `ཐུགས (thugs-)`（`སེམས→ཐུགས` 心）。\n敬語動詞則可由名詞＋`གནང (gnang「賜予／行」)` 萬能構成！',
        pills: ['sku 身體', 'phyag 手/器物', 'zhal 口/面', 'gsung 語', 'thugs 心', '+ gnang 萬能敬語動詞'],
      },
    ],
    drills: [
      {
        id: 'bolh-4-d1',
        promptZh: '普通語「འགྲོ (ʼgro「去」)」與「ཟ (za「吃」)」在拉薩敬語（zhe sa）中分別是？',
        options: ['ཕེབས (phebs) / བཞེས (bzhes)', 'གསུངས (gsungs) / གཟིགས (gzigs)', 'བཞུགས (bzhugs) / མཁྱེན (mkhyen)', 'གནང (gnang) / མཛད (mdzad)'],
        answer: 'ཕེབས (phebs) / བཞེས (bzhes)',
        explanationZh: '拉薩日常最高頻敬語動詞：`phebs`（來／去，如 ག་ལེར་ཕེབས 慢走！）、`bzhes`（吃／喝／接受，如 གསོལ་ཇ་བཞེས 請用茶！）。',
      },
    ],
  },
  'bo-lh-u05': {
    unitId: 'bo-lh-u05',
    grammarBlocks: [
      {
        titleZh: '古典書面藏語 ↔ 現代拉薩口語雙軌對應總表',
        badge: 'Tournadre L23–25 · 拉薩口語讀本',
        bodyZh:
          '學完古典藏語再學拉薩話（或反之），最常卡關在「功能詞與常用動詞替換」。掌握這張對照表，即可將佛典文獻自然轉述為流利拉薩口語：',
      },
    ],
    tables: [
      {
        titleZh: '古典書面語 vs. 現代拉薩口語高頻詞彙與功能詞對照',
        sourceRef: 'Tournadre L23–25',
        headers: ['語義', '古典書面藏語', '現代拉薩口語', '備註'],
        rows: [
          ['說／稱為', 'སྨྲ / ཟེར / ཞེས', 'ལབ (lab) / ཟེར (zer)', '口語引語標記常簡作 zer / se'],
          ['看／讀', 'ལྟ / ཀློག', 'ལྟ (lta) / ཀློག (klog)', '口語現在進行加 gi ʼdug / gi yod'],
          ['現在進行體', 'བཞིན་པ / ཅིང་ཡོད', 'གི་འདུག / གི་ཡོད', '拉薩核心進行標記 gi (+示證詞)'],
          ['做／行', 'བྱེད (byed)', 'བྱེད (byed → che)', '口語常配輕動詞結構'],
          ['非常／很', 'ཤིན་ཏུ / རབ་ཏུ', 'ཞེ་དྲགས (zhe drags) / དཔེ', '地道拉薩副詞（置於形容詞後！）'],
        ],
      },
    ],
    drills: [
      {
        id: 'bolh-5-d1',
        promptZh: '古典藏語副詞「ཤིན་ཏུ (shin tu「非常」)」置於形容詞之前，而現代拉薩口語最道地的「ཞེ་དྲགས (zhe drags「非常」)」通常放在哪裡？',
        options: ['形容詞之後（如 ཡག་པོ་ཞེ་དྲགས་འདུག「好極了！」）', '整個句子最開頭', '動詞與示證詞之間不可出現', '僅用於否定句'],
        answer: '形容詞之後（如 ཡག་པོ་ཞེ་དྲགས་འདུག「好極了！」）',
        explanationZh: '拉薩話高頻口語特色：`yag po zhe drags ʼdug`（yakpo shedrak du!「真棒！」），程度副詞置於形容詞後。',
      },
    ],
  },

  // =========================================================================
  // TRACK 6: SANSKRIT–TIBETAN COMPARATIVE PHILOLOGY BRIDGE (2 UNITS)
  // =========================================================================
  'bridge-u01': {
    unitId: 'bridge-u01',
    grammarBlocks: [
      {
        titleZh: '吐蕃譯經院標準法規（《語合二卷》sGra sbyor bam po gnyis pa）梵藏對應律',
        badge: 'Mahāvyutpatti · 梵藏語文學橋樑',
        bodyZh:
          '藏傳大藏經之所以能精準「回譯（reconstruct）」失傳的梵語原典，全靠吐蕃大譯師（Lo tsā ba）制定的嚴格一對一翻譯法則：\n1. **20 個梵語動詞前綴（Upasarga）固定藏譯副詞**（見下表）：看到藏文 `རྣམ་པར (rnam par)` 幾乎必回溯梵語 `vi-`；看到 `ཡང་དག་པར (yang dag par)` 必回溯 `sam-`；看到 `མངོན་པར (mngon par)` 必回溯 `abhi-`！\n2. **複合詞（Samāsa）結構還原**：梵語的依主釋（`buddha-vacana`「佛語」）在藏譯展開為屬格短語（`སངས་རྒྱས་ཀྱི་གསུང`）；多財釋（`mahā-karuṇa`）在藏譯常以 `ལྡན་པ (ldan pa「具足…」)` 或 `ཅན (can)` 顯性標出！',
        pills: ['pra → rab tu', 'vi → rnam par', 'sam → yang dag par', 'abhi → mngon par', 'prati → so sor'],
      },
    ],
    tables: [
      {
        titleZh: '梵語核心 Upasarga ↔ 古典藏語標準固定譯語對照表（《翻譯名義大集》系統）',
        sourceRef: 'Mahāvyutpatti · sGra sbyor bam po gnyis pa',
        headers: ['梵語前綴 Upasarga', '標準藏譯', 'Wylie', '佛典對譯實例'],
        rows: [
          ['प्र pra-（向前／極）', 'རབ་ཏུ', 'rab tu', 'prajñā → ཤེས་རབ · pravrajyā → རབ་ཏུ་བྱུང་བ'],
          ['वि vi-（分離／廣別）', 'རྣམ་པར', 'rnam par', 'vijñāna → རྣམ་པར་ཤེས་པ（識）· vimukti → རྣམ་གྲོལ'],
          ['सम् sam-（聚合／圓滿）', 'ཡང་དག་པར / ཀུན་ཏུ', 'yang dag par / kun tu', 'saṃsāra → འཁོར་བ · samyak-saṃbuddha → ཡང་དག་པར་རྫོགས་པའི་སངས་རྒྱས'],
          ['अभि abhi-（現前／對向）', 'མངོན་པར', 'mngon par', 'abhidharma → ཆོས་མངོན་པ · abhisamaya → མངོན་པར་རྟོགས་པ'],
          ['अनु anu-（隨順／跟隨）', 'རྗེས་སུ', 'rjes su', 'anumāna → རྗེས་སུ་དཔག་པ（比量）· anusmṛti → རྗེས་སུ་དྲན་པ'],
          ['प्रति prati-（各自／對返）', 'སོ་སོར / རྟེན་ཅིང', 'so sor', 'pratītyasamutpāda → རྟེན་ཅིང་འབྲེལ་བར་འབྱུང་བ（緣起）'],
          ['अधि adhi-（增上／統攝）', 'ལྷག་པར', 'lhag par', 'adhipati → བདག་པོ · adhiṣṭhāna → བྱིན་གྱིས་བརླབས་པ'],
          ['परि pari-（周遍／圓滿）', 'ཡོངས་སུ', 'yongs su', 'parinirvāṇa → ཡོངས་སུ་མྱ་ངན་ལས་འདས་པ（般涅槃）'],
          ['उप upa-（近／依附）', 'ཉེ་བར', 'nye bar', 'upādāna → ཉེ་བར་ལེན་པ（取）· upāya → ཐབས'],
          ['निस् / निर् nis-（出離／無）', 'ངེས་པར / མེད་པ', 'nges par', 'niḥsvabhāva → རང་བཞིན་མེད་པ（無自性）'],
        ],
      },
    ],
    drills: [
      {
        id: 'br-1-d1',
        promptZh: '在藏傳論典中看到術語「རྣམ་པར་ཤེས་པ (rnam par shes pa)」，依吐蕃固定對譯律，它對應的梵語原詞是？',
        options: ['विज्ञान vijñāna（vi- + √jñā，「識」）', 'प्रज्ञा prajñā（慧）', 'संज्ञा saṃjñā（想）', 'अभिज्ञा abhijñā（神通）'],
        answer: 'विज्ञान vijñāna（vi- + √jñā，「識」）',
        explanationZh: '`rnam par` 精準對應前綴 `vi-`，`shes pa` 對應詞根 `√jñā`，合即 `vijñāna`（識）！',
      },
    ],
  },
  'bridge-u02': {
    unitId: 'bridge-u02',
    grammarBlocks: [
      {
        titleZh: '佛典梵藏平行句對勘工作台（對接 Vyutpatti 萊比錫與 HMST 體例）',
        badge: 'Parallel Collation · LaTeX / Typst Export',
        bodyZh:
          '本單元示範將同一佛典核心頌文以**梵語（Devanāgarī / IAST）**與**古典藏語（支援即時切換烏金／烏梅／丘伊體）**平行萊比錫標注，逐格比對格位、前綴與譯師的語法轉化。配合全局詞庫裡的 **115 條梵藏對譯詞條**，可隨時展開跨語系對勘！',
      },
    ],
    readings: [
      {
        id: 'br-2-r1',
        title: '《般若波羅蜜多心經》（Prajñāpāramitāhṛdaya）核心句梵藏平行對勘',
        rawGloss: `\\num (B2.1)
\\ex 藏譯《心經》對照梵本 rūpaṃ śūnyatā śūnyataiva rūpam
\\gla གཟུགས་ སྟོང་པའོ ། སྟོང་པ་ཉིད་ གཟུགས་ སོ །
\\glb gzugs stong.pa-ʼo | stong.pa.nyid gzugs so |
\\glc 色.ABS 空-SFP | 空-性(ABSTRACT) 色.ABS SFP |
\\ft 色即是空，空性即是色。`,
        noteZh: '精準對應梵語抽象名詞後綴 `-tā`（śūnya-tā 空性）→ 藏語抽象詞綴 `-nyid`（stong pa nyid）！且梵語名謂零繫詞句在藏譯以終結助詞 `ʼo / so` 俐落收尾。',
        sanskritParallel: {
          dev: 'रूपं शून्यता शून्यतैव रूपम् ।',
          iast: 'rūpaṃ śūnyatā śūnyataiva rūpam |',
        },
      },
    ],
    drills: [
      {
        id: 'br-2-d1',
        promptZh: '梵語抽象名詞後綴「-tā / -tva」（如 śūnyatā 空性、dharmatā 法性）在古典藏語佛典翻譯中固定對應哪個詞綴？',
        options: ['ཉིད (nyid：stong pa nyid / chos nyid)', 'ཅན (can)', 'མཁན (mkhan)', 'རྣམས (rnams)'],
        answer: 'ཉིད (nyid：stong pa nyid / chos nyid)',
        explanationZh: '藏譯以 `ཉིད (nyid)` 精準對應梵語抽象名詞後綴 `-tā / -tva`，如 dharmatā → chos nyid（法性）、tathatā → de bzhin nyid（真如）。',
      },
    ],
  },
};
