import type { UnitTextbookBundle } from './textbook_matched_types';

/**
 * Multi-Textbook Matched Examples, Readings & Exercises for Sanskrit Core U09–U16.
 */
export const TEXTBOOK_MATCHED_SANSKRIT_2: Record<string, UnitTextbookBundle> = {
  // =========================================================================
  // SA-U09: 被動態（Karmaṇi）、獨立式（Gerund / tvā-lyap）與不定式（tum）
  // grammarBlocks: [0] 被動態 [1] 獨立式 tvā/ya [2] 不定式 tum
  // =========================================================================
  'sa-u09': {
    unitId: 'sa-u09',
    examples: [
      {
        id: 'u09-ex1',
        grammarBlockIndex: 0,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第10課被動態 p.60–64',
        readerPage: 60,
        script: 'रामेण ग्रन्थः पठ्यते । बालकैः फलानि खाद्यन्ते । मया स्थीयते (bhāve) ।',
        translit: 'rāmeṇa granthaḥ paṭhyate | bālakaiḥ phalāni khādyante | mayā sthīyate |',
        translationZh: '經典為羅摩所讀。諸果實為童子們所食。我站著（無主語抽象被動）。',
        analysisZh: '被動態黃金法則：**施事變具格（`rāmeṇa`, `bālakaiḥ`），受事變主格（`granthaḥ`, `phalāni`），動詞與受事人稱數一致！** 特別留意最後一句 `mayā sthīyate`（不及物動詞抽象被動 bhāve prayoga）：永遠用第 3 人稱單數為自言，√sthā 弱化變 `sthī-ya-te`！',
      },
      {
        id: 'u09-ex2',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第17–18課被動態 p.108',
        readerPage: 108,
        script: 'गुरुणा शिष्य उच्यते (√vac → ucyate) । राज्ञा नगरं दृश्यते (√dṛś → dṛśyate) ।',
        translit: 'guruṇā śiṣya ucyate | rājñā nagaraṃ dṛśyate |',
        translationZh: '弟子蒙上師教誨。城市為國王所見。',
        analysisZh: '被動弱化（Samprasāraṇa 縮音）必背：`√vac → uc-ya-te`（va→u）、`√vad → ud-ya-te`、`√svap → sup-ya-te`、`√kṛ → kri-ya-te`、`√dā → dī-ya-te`！',
      },
      {
        id: 'u09-ex3',
        grammarBlockIndex: 1,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第15課絕對分詞 p.90–93',
        readerPage: 90,
        script: 'वनं गत्वा मुनिं दृष्ट्वा राजा गृहमागत्य सुखमलभत ।',
        translit: 'vanaṃ gatvā muniṃ dṛṣṭvā rājā gṛham āgatya sukham alabhata |',
        translationZh: '國王前往森林、見到聖仙，又回到宮中之後，獲得了安樂。',
        analysisZh: '一條鏈條對比兩種獨立式：**無前綴用 `-tvā`**（`gatvā`, `dṛṣṭvā`），**有前綴必用 `-ya`（短元音尾加 `-tya`）**（`ā + gam + ya → āgatya`）！全句共用同一邏輯主語 `rājā`。',
      },
      {
        id: 'u09-ex4',
        grammarBlockIndex: 2,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第14課不定式 p.85',
        readerPage: 85,
        script: 'स ग्रन्थं पठितुमिच्छति । भवान् धर्मं वक्तुमर्हति ।',
        translit: 'sa granthaṃ paṭhitum icchati | bhavān dharmaṃ vaktum arhati |',
        translationZh: '他想要讀這部經典。尊駕當能／敬請宣說正法。',
        analysisZh: '不定式（Guṇa 詞根 + `-tum / -itum`）最常搭配三大助動詞：`√iṣ`（欲求）、`√śak`（能夠）、`√arh`（堪任／敬語請求「請您…」，羅鴻 p.85 重點指出 `arhati + -tum` 是古典梵語最優雅的請求句型）！',
      },
    ],
    readings: [
      {
        id: 'u09-tr1',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L11 Reading p.235',
        readerPage: 235,
        titleZh: 'Goldman 第 11 課：獨立式（-tvā / -ya）敘事長句精讀',
        linkedTopics: ['獨立式 -tvā vs. -ya', '被動態', '不定式 -tum'],
        rawGloss: `\\num (U9.G1)
\\ex Goldman L11 · 敘事鏈（獨立式＋不定式＋被動態）
\\gla स राजा वनं प्रविश्य मृगं दृष्ट्वा तं हन्तुम् इच्छन् बाणं चिक्षेप ।
\\glb sa rājā vanaṃ praviśya mṛgaṃ dṛṣṭvā taṃ hantum icchan bāṇaṃ cikṣepa |
\\glc 彼 王.NOM.SG 林.ACC.SG 進入.GER 鹿.ACC.SG 見.GER 彼.ACC.SG 殺.INF 欲.PRS.PTCP 箭.ACC.SG 射.PRF.3SG |
\\ft 那位國王進入森林、看見一頭鹿後，想要射殺牠，便射出了一支箭。`,
        walkthroughZh: '看獨立式如何免去英語繁瑣的連接詞：① `praviśya`（`pra + √viś + ya`，有前綴用 `-ya`）；② `dṛṣṭvā`（`√dṛś + tvā`，無前綴用 `-tvā`，內部 ś+t → ṣṭ）；③ `hantum`（`√han + tum`「為了殺」不定式作 `icchan` 的補語）。',
      },
      {
        id: 'u09-tr2',
        source: 'Maurer',
        sourceRef: 'Maurer L11–L12 Passive & Gerund Reading',
        titleZh: 'Maurer 第 11–12 課：佛典被動句與因果順承',
        linkedTopics: ['被動態 Karmaṇi', '獨立式順承', '梵藏平行對照'],
        rawGloss: `\\num (U9.M1)
\\ex 佛典標準被動敘事句（Maurer L11–12 句型）
\\gla एवं मया श्रुतं धर्मं श्रुत्वा शिष्येण प्रश्नः पृच्छ्यते ।
\\glb evaṃ mayā śrutaṃ dharmaṃ śrutvā śiṣyeṇa praśnaḥ pṛcchyate |
\\glc 如是 我.INS.SG 聞.PPP.N 法.ACC.SG 聞.GER 弟子.INS.SG 問題.NOM.SG 問.PASS.3SG |
\\ft 如是我聞；聽聞正法之後，弟子提出問題（問題為弟子所問）。`,
        walkthroughZh: '佛經首句 `evaṃ mayā śrutam`（具格 `mayā` + 過去被動分詞）與後句 `śiṣyeṇa praśnaḥ pṛcchyate`（被動現在式 `√prach` 弱化為 `pṛcch-ya-te`）完美展示梵語偏愛被動結構的語體習慣；獨立式 `śrutvā` 對應藏語 `thos nas`！',
        parallelText: {
          label: '藏語平行對照',
          script: 'འདི་སྐད་བདག་གིས་ཐོས་པ་དང་། ཆོས་ཐོས་ནས་སློབ་མས་དྲི་བ་ཞུས་སོ། །',
          translit: 'ʼdi skad bdag gis thos pa dang / chos thos nas slob mas dri ba zhus so /',
          isTibetan: true,
        },
      },
    ],
    exercises: [
      {
        id: 'u09-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第17課主被動轉換練習 p.109',
        readerPage: 109,
        kind: 'transform',
        linkedTopicZh: '主動句 ↔ 被動句精準轉換',
        promptZh: '將下列主動句改寫為「被動態（Karmaṇi Prayoga）」：`बालकाः ग्रामं गच्छन्ति ।`（童子們前往村莊）與 `अहं श्लोकान् स्मरामि ।`（我憶念諸偈頌）',
        stimulusScript: '① बालकाः ग्रामं गच्छन्ति ।  ② अहं श्लोकान् स्मरामि ।',
        answer: '① बालकैः ग्रामो गम्यते । ② मया श्लोकाः स्मर्यन्ते ।',
        answerScript: '① बालकैः ग्रामो गम्यते । · ② मया श्लोकाः स्मर्यन्ते ।',
        answerTranslit: '① bālakaiḥ grāmo gamyate | · ② mayā ślokāḥ smaryante |',
        explanationZh: '① 施事 `bālakāḥ` → 具複 `bālakaiḥ`，受事 `grāmam` → 主單 `grāmaḥ`，動詞隨主單變 `gamyate`（`grāmaḥ + g- → grāmo g-`）；② `aham` → `mayā`，`ślokān` → 主複 `ślokāḥ`，動詞隨主複變 3PL `smaryante`！',
      },
      {
        id: 'u09-exer2',
        source: 'Columbia',
        sourceRef: 'Columbia L12 & L16 Gerund / Infinitive Drill',
        kind: 'mcq',
        linkedTopicZh: '獨立式 -tvā 與 -ya 的互補分佈',
        promptZh: '帶前綴動詞 `प्र + √नम् (pra-nam「頂禮」)` 與無前綴 `√कृ (kṛ「作」)` 的獨立式（Gerund）分別應寫作？',
        options: [
          'प्रणम्य (praṇamya) ／ कृत्वा (kṛtvā)',
          'प्रणत्वा (praṇatvā) ／ कृय (kṛya)',
          'प्रनमित्वा (pranamitvā) ／ कर्तुम् (kartum)',
          'प्रणमत् (praṇamat) ／ कृतः (kṛtaḥ)',
        ],
        answer: 'प्रणम्य (praṇamya) ／ कृत्वा (kṛtvā)',
        explanationZh: '有前綴 `pra-` 必用 `-ya`（且 `r` 觸發頂化 `n→ṇ`，得 `praṇamya`）；無前綴用弱根 + `-tvā` → `kṛtvā`（注意 `kartum` 是不定式，不是獨立式！）。',
      },
      {
        id: 'u09-exer3',
        source: 'UBC',
        sourceRef: 'UBC L13 Infinitive Formation Drill',
        kind: 'transform',
        linkedTopicZh: '不定式（-tum / -itum）構詞練習',
        promptZh: '寫出下列四個詞根的不定式（Infinitive）：`√गम् (gam)`、`√दृश् (dṛś)`、`√श्रु (śru)`、`√दा (dā)`',
        stimulusTranslit: '√gam · √dṛś · √śru · √dā',
        answer: 'गन्तुम् (gantum) · द्रष्टुम् (draṣṭum) · श्रोतुम् (śrotum) · दातुम् (dātum)',
        answerScript: 'गन्तुम् · द्रष्टुम् · श्रोतुम् · दातुम्',
        answerTranslit: 'gantum · draṣṭum · śrotum · dātum',
        explanationZh: '① `gam + tum → gantum`（m 在 t 前同化為 n）；② `dṛś + tum → draṣṭum`（不規則 `draṣ-` + `ṭum`）；③ `śru` Guṇa → `śrotum`；④ `dā + tum → dātum`。',
      },
      {
        id: 'u09-exer4',
        source: 'Speijer',
        sourceRef: 'Speijer §379–§385 Gerund Syntax',
        readerPage: 296,
        kind: 'translate_to_zh',
        linkedTopicZh: '被動句中的獨立式邏輯主語',
        promptZh: '翻譯並說明誰是 `श्रुत्वा` 的邏輯主語：`राज्ञा तत् श्रुत्वा सेना प्रेषिता ।`',
        stimulusScript: 'राज्ञा तत् श्रुत्वा सेना प्रेषिता ।',
        stimulusTranslit: 'rājñā tat śrutvā senā preṣitā |',
        answer: '國王聽聞此事後，便派遣了軍隊。',
        answerTranslit: '邏輯主語為具格 rājñā（國王），而非表層主格 senā（軍隊）',
        explanationZh: 'Speijer §380 重點提醒：在被動句中，獨立式（`śrutvā`）的動作執行者仍是**具格標記的施事者（`rājñā`）**，不是語法主格 `senā`！',
      },
    ],
  },

  // =========================================================================
  // SA-U10: 分詞全體系（過去／現在／必要分詞）與獨立位格／屬格結構
  // grammarBlocks: [0] 過去分詞PPP/tavat [1] 現在/必要分詞 [2] 獨立位格/屬格
  // =========================================================================
  'sa-u10': {
    unitId: 'sa-u10',
    examples: [
      {
        id: 'u10-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第22課過去被動分詞 p.135',
        readerPage: 135,
        script: 'रामेण रावणो हतः (PPP) । स ग्रामं गतः (不及物 PPP 表主動) । रामो रावणं हतवान् (-tavat) ।',
        translit: 'rāmeṇa rāvaṇo hataḥ | sa grāmaṃ gataḥ | rāmo rāvaṇaṃ hatavān |',
        translationZh: '羅摩殺了羅波那。他去了村莊。羅摩殺了羅波那（主動過去分詞）。',
        analysisZh: '古典梵語表達過去事件的三大主力：① 及物詞根 PPP（`hataḥ`）表**被動過去**（配具格施事 `rāmeṇa`）；② 移動／不及物詞根 PPP（`gataḥ`, `sthitaḥ`, `prāptaḥ`）表**主動過去**（配主格主語 `sa`）；③ PPP + `-vat`（`hatavān`）一律表**主動過去**！',
      },
      {
        id: 'u10-ex2',
        grammarBlockIndex: 1,
        source: 'Columbia',
        sourceRef: 'Columbia L21 & L33 Present & Future Passive Participles',
        script: 'गच्छन् बालकः फलानि खादति । धर्मः सदा रक्षितव्यः / पालनीयः / कार्यः ।',
        translit: 'gacchan bālakaḥ phalāni khādati | dharmaḥ sadā rakṣitavyaḥ / pālanīyaḥ / kāryaḥ |',
        translationZh: '一邊走著的童子吃著果實。正法恆常應當被護持／遵守／實踐。',
        analysisZh: '① 現在主動分詞（去 `gacchanti` 的 `-i` 得詞幹 `gacchant-`，主單陽 `gacchan`）表「與主句同時發生」；② 必要分詞三後綴 `-tavya / -anīya / -ya`（如 `kārya`「當作之事」）帶被動語義，施事用具格！',
      },
      {
        id: 'u10-ex3',
        grammarBlockIndex: 2,
        source: 'Speijer',
        sourceRef: 'Speijer §365–§370 Locative & Genitive Absolute',
        readerPage: 285,
        script: 'सूर्ये अस्तं गते पक्षिणो नीड़ं गच्छन्ति । पश्यतः पितुः पुत्रो वनमगच्छत् ।',
        translit: 'sūrye astaṃ gate pakṣiṇo nīḍaṃ gacchanti | paśyataḥ pituḥ putro vanam agacchat |',
        translationZh: '當太陽西沉時，群鳥飛返巢穴。就在父親眼睜睜看著的情況下，兒子走向了森林。',
        analysisZh: '① **獨立位格（sati saptamī）**：`sūrye ... gate`（名詞與分詞同採位格，交代時間／條件背景「當…之時」）；② **獨立屬格（anādare ṣaṣṭhī）**：`paśyataḥ pituḥ`（「儘管／當著父親面看著」，常帶不顧／無奈語氣）。',
      },
    ],
    readings: [
      {
        id: 'u10-tr1',
        source: 'Maurer',
        sourceRef: 'Maurer L13–L14 Reading (Participles & Locative Absolute)',
        titleZh: 'Maurer 第 13–14 課讀本：獨立位格與分詞連環敘事',
        linkedTopics: ['獨立位格 Locative Absolute', '過去被動分詞 PPP', '必要分詞 -tavya'],
        rawGloss: `\\num (U10.M1)
\\ex Maurer L13–14 典型敘事句（分詞＋獨立位格＋必要分詞）
\\gla तस्मिन् वने वसति मुनौ रामेण राक्षसो हतः । अधुना सर्वेण जनेन धर्मः कर्तव्यः ।
\\glb tasmin vane vasati munau rāmeṇa rākṣaso hataḥ | adhunā sarveṇa janena dharmaḥ kartavyaḥ |
\\glc 彼.LOC 林.LOC 住.PRS.PTCP.LOC 聖仙.LOC 羅摩.INS 羅剎.NOM 殺.PPP.NOM | 今 一切.INS 人.INS 正法.NOM 應行.GDV.NOM |
\\ft 當聖仙安住於那森林之際，羅摩誅殺了羅剎；如今一切人皆應奉行正法。`,
        walkthroughZh: '三個分詞結構完美分工：① `vasati munau` 為現在分詞構成的**獨立位格**（小心：`vasati` 這裡不是 3SG 動詞，而是現在分詞 `vasant-` 的**位格單數**，與 `munau` 一致！）；② `rāmeṇa rākṣaso hataḥ` 為 PPP 充當全句過去謂語；③ `sarveṇa janena dharmaḥ kartavyaḥ` 為必要分詞表義務。',
      },
      {
        id: 'u10-tr2',
        source: 'UBC',
        sourceRef: 'UBC L15–L18 Participle Readings',
        titleZh: 'UBC 佛典偈頌讀本：過去分詞與獨立位格（「既見……則……」）',
        linkedTopics: ['獨立位格表條件', 'PPP 構詞', '為自言現在分詞 -māna'],
        rawGloss: `\\num (U10.U1)
\\ex 佛典經典因果句（緣起與獨立位格 sati saptamī）
\\gla अस्मिन् सति इदं भवति । अस्योत्पादाद् इदम् उत्पद्यते ।
\\glb asmin sati idaṃ bhavati | asyotpādād idam utpadyate |
\\glc 此.LOC.SG 存在.PRS.PTCP.LOC.SG 此.NOM.SG 生起.PRS.3SG | 此.GEN.SG-生起.ABL.SG 此.NOM.SG 產生.PRS.MID.3SG |
\\ft 此有故彼有，此生故彼生。`,
        walkthroughZh: '這句《阿含／雜阿含》著名的十二緣起總綱，正是印度語法學家把獨立位格命名為 **`sati saptamī`（「有字位格」）**的起源：`asmin`（此，LOC.SG）+ `sati`（`√as` 現在分詞 `sant-` 之 LOC.SG，「存在之時」）。',
        parallelText: {
          label: '藏譯緣起總綱',
          script: 'འདི་ཡོད་པས་འདི་འབྱུང་། འདི་སྐྱེས་པའི་ཕྱིར་འདི་སྐྱེ་འོ། །',
          translit: 'ʼdi yod pas ʼdi ʼbyung / ʼdi skyes paʼi phyir ʼdi skye ʼo /',
          isTibetan: true,
        },
      },
    ],
    exercises: [
      {
        id: 'u10-exer1',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》五、分詞 p.15–16',
        readerPage: 15,
        kind: 'transform',
        linkedTopicZh: '高頻詞根過去被動分詞（PPP）弱化與同化',
        promptZh: '寫出下列 6 個佛典最高頻詞根的過去被動分詞（陽性主單）：`√कृ`, `√गम्`, `√वच्`, `√बुध्`, `√मुच्`, `√लभ्`',
        stimulusTranslit: '√kṛ · √gam · √vac · √budh · √muc · √labh',
        answer: 'कृतः (kṛtaḥ) · गतः (gataḥ) · उक्तः (uktaḥ) · बुद्धः (buddhaḥ) · मुक्तः (muktaḥ) · लब्धः (labdhaḥ)',
        answerScript: 'कृतः · गतः · उक्तः · बुद्धः · मुक्तः · लब्धः',
        answerTranslit: 'kṛtaḥ · gataḥ · uktaḥ · buddhaḥ · muktaḥ · labdhaḥ',
        explanationZh: '特別注意 Bartholomae 送氣轉移律：濁送氣尾音 `dh / bh` 遇清 `-ta` 雙雙濁化並將送氣後移 → `budh + ta = buddha`（佛陀＝已覺悟者！）、`labh + ta = labdha`（已得）；`vac + ta` 縮音為 `ukta`；`muc + ta` 喉音化為 `mukta`（已解脫）。',
      },
      {
        id: 'u10-exer2',
        source: 'Columbia',
        sourceRef: 'Columbia L35 Locative Absolute Quiz',
        kind: 'mcq',
        linkedTopicZh: '獨立位格中現在分詞 `vasati / gacchati` 的詞性陷阱',
        promptZh: '在句子 `रामे वनं गच्छति सीता रुरोद` 中，`गच्छति (gacchati)` 的語法身分是什麼？',
        options: [
          '現在主動分詞 gacchant- 的陽性單數位格（LOC.SG.M），與 rāme 構成獨立位格',
          '現在式限定動詞第三人稱單數（PRS.3SG）',
          '陰性名詞的與格單數',
          '動詞不定式',
        ],
        answer: '現在主動分詞 gacchant- 的陽性單數位格（LOC.SG.M），與 rāme 構成獨立位格',
        explanationZh: '極經典考點！有主題動詞現在主動分詞弱幹 `-at-` 加位格單數 `-i` 正好與 3SG 現在式同形（皆為 `gacchati`），憑前方的位格 `rāme` 與句末真正的限定動詞 `ruroda`（哭泣）即可斷定它是獨立位格「當羅摩前往森林時，悉多哭泣了」！',
      },
      {
        id: 'u10-exer3',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第24課必要分詞練習 p.146',
        readerPage: 146,
        kind: 'translate_to_target',
        linkedTopicZh: '必要分詞（Gerundive）造句',
        promptZh: '用必要分詞 `-tavya` 譯為梵語：「我們應當研讀（√paṭh）這部論典（śāstra）。」',
        answer: 'अस्माभिः इदं शास्त्रं पठितव्यम् ।',
        answerScript: 'अस्माभिः इदं शास्त्रं पठितव्यम् ।',
        answerTranslit: 'asmābhiḥ idaṃ śāstraṃ paṭhitavyam |',
        explanationZh: '必要分詞表被動義務：施事「我們」必須用**具格複數 `asmābhiḥ`**，受事 `idaṃ śāstram` 為中性單數主格，故 `paṭhitavyam` 隨受事採中性單數主格！',
      },
    ],
  },

  // =========================================================================
  // SA-U11: 輔音尾名詞變格（單／雙／三詞幹交替）
  // grammarBlocks: [0] 輔音尾通用詞尾與交替 [1] 佛典四大輔音家族
  // =========================================================================
  'sa-u11': {
    unitId: 'sa-u11',
    examples: [
      {
        id: 'u11-ex1',
        grammarBlockIndex: 0,
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #12–#18 (Single-Stem Consonants)',
        readerPage: 14,
        script: 'वाक् (NOM.SG) · वाचम् (ACC.SG) · वाचा (INS.SG) · वाग्भिः (INS.PL) · वाक्षु (LOC.PL)',
        translit: 'vāk · vācam · vācā · vāgbhiḥ · vākṣu',
        translationZh: '言語（主單／賓單／具單／具複／位複）',
        analysisZh: '單詞幹輔音名詞（`vāc` 語）示範詞尾與內部連音的規則互動：主單零詞尾 `c → k`（`vāk`）；遇元音詞尾維持 `c`（`vācam, vācā`）；遇濁 `-bhiḥ` 濁化為 `g`（`vāgbhiḥ`）；遇 `-su` 觸發 RUKI → `vākṣu`！',
      },
      {
        id: 'u11-ex2',
        grammarBlockIndex: 1,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第27–30課輔音詞幹 p.156–168',
        readerPage: 160,
        script: 'राजा → राज्ञा → राजसु · आत्मा → आत्मना · भगवान् → भगवतः · मनः → मनसा → मनांसि',
        translit: 'rājā → rājñā → rājasu · ātmā → ātmanā · bhagavān → bhagavataḥ · manaḥ → manasā → manāṃsi',
        translationZh: '王（主/具/位複）· 我（主/具）· 世尊（主/屬）· 心意（主/具/主複）',
        analysisZh: '佛典四大必背家族一次對照：① `-an` 三詞幹 `rājan / rājñ- / rāja-`（而 `ātman` 因前有複輔音 `tm`，弱元音不脫落，故作 `ātmanā` 不作 *ātmnā）；② `-vat/-mat` 兩詞幹 `bhagavant- / bhagavat-`；③ 中性 `-as` 詞幹 `manas` 主單 `-aḥ`、主複 `-āṃsi`！',
      },
      {
        id: 'u11-ex3',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》輔音尾變格 p.6–7',
        readerPage: 6,
        script: 'योगी (NOM.SG) · योगिनम् (ACC.SG) · योगिनः (NOM.PL / GEN.SG) · योगिभिः (INS.PL)',
        translit: 'yogī · yoginam · yoginaḥ · yogibhiḥ',
        translationZh: '瑜伽行者（主單／賓單／主複或屬單／具複）',
        analysisZh: '`-in` 領屬詞幹（`yogin`, `jñānin`, `mantrin`, `hastin`）極易被初學者誤認為長 `-ī` 陰性詞！切記：看見陽性主單 `-ī`（`yogī`, `pakṣī`）背後是輔音詞幹 `-in`，加詞尾立刻露出 `-n-`（`yoginam`）！',
      },
    ],
    readings: [
      {
        id: 'u11-tr1',
        source: 'Columbia',
        sourceRef: 'Columbia L23–L24 Reading (Consonant Stems)',
        titleZh: 'Columbia 第 23–24 課：佛經序分與輔音詞幹實戰精讀',
        linkedTopics: ['bhagavat 詞幹', 'manas 中性 -as 詞幹', 'rājan / ātman 交替'],
        rawGloss: `\\num (U11.C1)
\\ex 佛典經典開端句（集合四大輔音詞幹）
\\gla एकस्मिन् समये भगवान् राजगृहे विहरति स्म महता भिक्षुसंघेन सार्धम् ।
\\glb ekasmin samaye bhagavān rājagṛhe viharati sma mahatā bhikṣu-saṃghena sārdham |
\\glc 一.LOC.SG 時.LOC.SG 世尊.NOM.SG 王舍城.LOC.SG 住.PRS.3SG 過去助詞 大.INS.SG 比丘-僧團.INS.SG 共.POSTP |
\\ft 一時，世尊住於王舍城，與大比丘眾俱。`,
        walkthroughZh: '仔細看兩個高頻輔音尾名詞/形容詞：① `bhagavān` = `bhagavat`（`-vat` 形容詞，主單長音 `-ān`，弱幹 `bhagavat-`）；② `mahatā` = `mahat`（「大」，強幹 `mahānt-` 主單 `mahān`，弱幹 `mahat-` 具單 `mahatā` 與陽性具單 `saṃghena` 一致）！另注意 `現在式 + sma` 是梵語敘述過去習慣／史實的常見用法。',
        parallelText: {
          label: '藏譯佛經開篇',
          script: 'དུས་གཅིག་ན་བཅོམ་ལྡན་འདས་རྒྱལ་པོའི་ཁབ་ན་དགེ་སློང་གི་དགེ་འདུན་ཆེན་པོ་དང་ཐབས་ཅིག་ཏུ་བཞུགས་ཏེ།',
          translit: 'dus gcig na bcom ldan ʼdas rgyal poʼi khab na dge slong gi dge ʼdun chen po dang thabs cig tu bzhugs te /',
          isTibetan: true,
        },
      },
      {
        id: 'u11-tr2',
        source: 'UBC',
        sourceRef: 'UBC L11–L12 (-as & -an Stems Reading)',
        titleZh: 'UBC 第 11–12 課：《法句經》開篇「心為法本」（manas 中性 -as 詞幹）',
        linkedTopics: ['中性 -as 詞幹 manas', '具格 manasā', '詞幹辨識'],
        rawGloss: `\\num (U11.U1)
\\ex 經典名句（manas 中性 -as 詞幹實戰）
\\gla मनसा चेत् प्रसन्नेन भाषते वा करोति वा । ततः सुखम् अन्वेति छाया इव अनपायिनी ॥
\\glb manasā cet prasannena bhāṣate vā karoti vā | tataḥ sukham anveti chāyā iva anapāyinī ||
\\glc 心意.INS.SG.N 若 淨信.INS.SG.N 說.PRS.MID.3SG 或 作.PRS.3SG 或 | 由彼 安樂.NOM.SG 隨行.PRS.3SG 影.NOM.SG 如 不離.NOM.SG.F ||
\\ft 若以清淨心意言說或造作，安樂便如影隨形地跟隨著他。`,
        walkthroughZh: '切忌把中性 `-as` 詞幹 `manaḥ` 誤當成陽性 `-a` 詞幹！一旦進斜格立刻現形：`manasā`（中性具單 `-ā`），搭配修飾它的過去分詞 `prasannena`（中性具單）構成完整格性數一致。',
      },
    ],
    exercises: [
      {
        id: 'u11-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第28課輔音詞幹練習 p.162',
        readerPage: 162,
        kind: 'mcq',
        linkedTopicZh: '-an 詞幹（rājan vs. ātman）弱詞幹規律',
        promptZh: '`राजन् (rājan 王)` 與 `आत्मन् (ātman 自我)` 的「具格單數（INS.SG）」分別為？',
        options: [
          'राज्ञा (rājñā) ／ आत्मना (ātmanā)',
          'राजना (rājanā) ／ आत्म्ञा (ātmñā)',
          'राजेन (rājena) ／ आत्मेन (ātmena)',
          'राजा (rājā) ／ आत्मा (ātmā)',
        ],
        answer: 'राज्ञा (rājñā) ／ आत्मना (ātmanā)',
        explanationZh: '音節重組規律：`-an` 詞幹在元音前本應刪去 `-a-`（`rāj-n-ā → rājñā`），但若 `-an` 前已經是**雙輔音**（如 `āt-man`、`brah-man`、`kar-man`），刪去 `a` 會造成無法發音的三輔音叢，故強制保留 `-a-` → `ātmanā`、`karmaṇā`！',
      },
      {
        id: 'u11-exer2',
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #19–#28 Paradigm Parse',
        readerPage: 22,
        kind: 'parse',
        linkedTopicZh: '佛典高頻輔音詞幹格位速認',
        promptZh: '辨析下列 4 個佛典超高頻形式的原詞幹、格位與數：`भगवते (bhagavate)`、`कर्मणि (karmaṇi)`、`तपसा (tapasā)`、`धनिनाम् (dhaninām)`',
        answer: 'bhagavat DAT.SG · karman LOC.SG.N · tapas INS.SG.N · dhanin GEN.PL.M',
        answerTranslit: 'bhagavate（向世尊）· karmaṇi（於業中）· tapasā（以苦行）· dhaninām（諸富者之）',
        explanationZh: '皆依統一輔音詞尾表：`DAT.SG -e`、`LOC.SG -i`（`karman` 頂化作 `karmaṇi`）、`INS.SG -ā`、`GEN.PL -ām`。',
      },
      {
        id: 'u11-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia L24 Consonant-Stem Translation',
        kind: 'translate_to_zh',
        linkedTopicZh: '輔音尾詞幹綜合翻譯',
        promptZh: '翻譯並標出每一個輔音詞幹的原形：`राज्ञो वचसा योगी मनसि शान्तिं लभते ।`',
        stimulusScript: 'राज्ञो वचसा योगी मनसि शान्तिं लभते ।',
        stimulusTranslit: 'rājño vacasā yogī manasi śāntiṃ labhate |',
        answer: '藉著國王的話語，瑜伽行者在心中獲得了寂靜。',
        answerTranslit: 'rājan (GEN.SG rājñaḥ) · vacas (INS.SG.N vacasā) · yogin (NOM.SG yogī) · manas (LOC.SG.N manasi)',
        explanationZh: '四個連續名詞全是輔音尾詞幹！`rājñaḥ + v- → rājño v-`、`vacas`（語，中性 -as）、`yogin`（瑜伽行者，陽性 -in）、`manas`（心，中性 -as）。',
      },
    ],
  },

  // =========================================================================
  // SA-U12: 複合詞（Samāsa）分類與結構分析
  // grammarBlocks: [0] 複合詞六大分類與核心辨識法
  // =========================================================================
  'sa-u12': {
    unitId: 'sa-u12',
    examples: [
      {
        id: 'u12-ex1',
        grammarBlockIndex: 0,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第33課依主釋複合詞 p.198–205',
        readerPage: 199,
        script: 'राजपुत्रः (Tatpuruṣa 屬格依主) · नीलोत्पलम् (Karmadhāraya 持業) · रामलक्ष्मणौ (Dvandva 相違)',
        translit: 'rājaputraḥ · nīlotpalam · rāma-lakṣmaṇau',
        translationZh: '王子（王之子）· 青蓮（青色之蓮）· 羅摩與羅什曼那',
        analysisZh: '三大名詞性複合詞一眼區分：① **依主釋（Tatpuruṣa）**：前詞以某格位修飾後詞（`rājñaḥ putraḥ`，詞幹 `rājan` 入複合詞去 `-n` 變 `rāja-`）；② **持業釋（Karmadhāraya）**：前後同格形容關係（`nīlam utpalam`）；③ **相違釋（Dvandva）**：並列相加，數由總數決定（兩人用雙數 `-au`）！',
      },
      {
        id: 'u12-ex2',
        grammarBlockIndex: 0,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》六、複合詞 p.17–18',
        readerPage: 17,
        script: 'पीताम्बरः (Bahuvrīhi 多財釋) · यथाशक्ति (Avyayībhāva 鄰近釋) · त्रिभुवनम् (Dvigu 帶數釋)',
        translit: 'pītāmbaraḥ · yathāśakti · tribhuvanam',
        translationZh: '著黃衣者（毗濕奴）· 盡其力（副詞）· 三界',
        analysisZh: '最關鍵的 **Bahuvrīhi（多財釋／有財釋）** 辨認秘訣：`ambara`（衣服）本是中性詞，卻帶了陽性主格詞尾 **`pītāmbaraḥ`**——這種「詞尾性別與末項原詞性別不同」就是 Bahuvrīhi 形容外部人物（「其衣為黃者」）的鐵證！',
      },
      {
        id: 'u12-ex3',
        grammarBlockIndex: 0,
        source: 'Speijer',
        sourceRef: 'Speijer §222–§229 Bahuvrīhi & Nested Compounds',
        readerPage: 168,
        script: 'महाबाहुः (m.) · जितेन्द्रियः (m.) · गजवदनः (m.)',
        translit: 'mahābāhuḥ · jitendriyaḥ · gajavadanaḥ',
        translationZh: '巨臂者（臂巨者）· 降伏諸根者 · 象面者（象頭神）',
        analysisZh: '三個經典多財釋拆解（vigraha）：`mahāntau bāhū yasya saḥ`（其雙臂巨偉者）；`jitāni indriyāṇi yena saḥ`（諸根為其所調伏者）；`gajasya vadanam iva vadanaṃ yasya saḥ`（面容如象者）。',
      },
    ],
    readings: [
      {
        id: 'u12-tr1',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L12–L14 Samāsa Reading p.260',
        readerPage: 260,
        titleZh: 'Goldman 複合詞拆解精讀：《羅摩衍那》多財釋與依主釋連珠',
        linkedTopics: ['Bahuvrīhi 多財釋', 'Tatpuruṣa 依主釋', '由右向左層層剝洋蔥'],
        rawGloss: `\\num (U12.G1)
\\ex 史詩複合詞結構示範（Goldman L12–14）
\\gla महाबलः कमलनयनो दशरथपुत्रो धर्मरक्षणाय वनम् आजगाम ।
\\glb mahā-balaḥ kamala-nayano daśaratha-putro dharma-rakṣaṇāya vanam ājagāma |
\\glc 大-力.BV.NOM 蓮花-眼.BV.NOM 十車王-子.TP.NOM 正法-護持.TP.DAT 林.ACC 來到.PRF.3SG |
\\ft 具大力、蓮花眼的十車王之子，為護持正法來到了森林。`,
        walkthroughZh: '四個複合詞一次檢驗：① `mahā-balaḥ`（`bala` 原中性，變陽性主格 → **Bahuvrīhi**「具大力者」，`mahat` 作複合詞前項必變 `mahā-`）；② `kamala-nayanaḥ`（`nayana` 原中性，變陽性 → **Bahuvrīhi**「眼如蓮花者」）；③ `daśaratha-putraḥ`（**屬格依主釋**「十車王之子」）；④ `dharma-rakṣaṇāya`（**屬格依主釋**「護持正法」作目的與格）。',
      },
      {
        id: 'u12-tr2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第33–35課佛典複合詞 p.178',
        readerPage: 178,
        titleZh: '北塔讀本：佛典長複合詞拆解（《般若心經》與論典術語）',
        linkedTopics: ['持業釋 Karmadhāraya', '鄰近釋 Avyayībhāva', '多層嵌套複合詞'],
        rawGloss: `\\num (U12.B1)
\\ex 佛典超高頻複合詞（北塔 p.178–180）
\\gla आर्य-अवलोकितेश्वर-बोधिसत्त्वो गम्भीरां प्रज्ञापारमिताचर्यां चरमाणः ।
\\glb ārya-avalokiteśvara-bodhisattvo gambhīrāṃ prajñā-pāramitā-caryāṃ caramāṇaḥ |
\\glc 聖-觀自在-菩薩.KD.NOM 深甚.ACC.F 般若-波羅蜜多-行.TP.ACC.F 行.PRS.PTCP.MID.NOM |
\\ft 聖觀自在菩薩行深般若波羅蜜多時……`,
        walkthroughZh: '剝洋蔥拆解長複合詞：`prajñā-pāramitā-caryām` = `[prajñāyāḥ pāramitā]（般若之到彼岸，屬格依主釋）` + `caryā（修行，屬格依主釋）` → 「般若波羅蜜多之修行」！',
      },
    ],
    exercises: [
      {
        id: 'u12-exer1',
        source: 'UBC',
        sourceRef: 'UBC L12–L14 Samāsa Classification Quiz',
        kind: 'mcq',
        linkedTopicZh: '持業釋（Karmadhāraya）vs. 多財釋（Bahuvrīhi）核心區分',
        promptZh: '將複合詞 `महाबलम्`（中性，意「巨大的力量」）與 `महाबलः`（陽性，修飾國王，意「具大力者」）分別歸類為？',
        options: [
          '前者為持業釋（Karmadhāraya），後者為多財釋（Bahuvrīhi）',
          '兩者皆為依主釋（Tatpuruṣa）',
          '前者為相違釋（Dvandva），後者為帶數釋（Dvigu）',
          '前者為多財釋，後者為鄰近釋（Avyayībhāva）',
        ],
        answer: '前者為持業釋（Karmadhāraya），後者為多財釋（Bahuvrīhi）',
        explanationZh: '`bala` 本為中性詞：保持中性（`mahābalam`）時詞義落在末項本身（「大力」＝持業釋）；轉為陽性修飾外部主體（`mahābalaḥ rājā`）時即為多財釋（「擁有大力之人」）！',
      },
      {
        id: 'u12-exer2',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第33課複合詞解析練習 p.206',
        readerPage: 206,
        kind: 'parse',
        linkedTopicZh: '複合詞寫出展開式（Vigraha）與分類',
        promptZh: '辨認下列 4 個複合詞的類型並寫出漢譯：① `बुद्धधर्मसंघः` ② `गङ्गातीरे` ③ `प्रतिदिनम्` ④ `पञ्चतन्त्रम्`',
        stimulusScript: '① बुद्धधर्मसंघः · ② गङ्गातीरे · ③ प्रतिदिनम् · ④ पञ्चतन्त्रम्',
        answer: '① 相違釋 Dvandva ② 屬格依主釋 Tatpuruṣa ③ 鄰近釋 Avyayībhāva ④ 帶數釋 Dvigu',
        answerTranslit: '① 佛法僧（集合單數相違釋）· ② 恆河岸邊（gaṅgāyāḥ tīre）· ③ 每日（副詞性鄰近釋）· ④ 《五卷書》（帶數釋）',
        explanationZh: '集合相違釋（Samāhāra-dvandva）常作中性單數，而 `buddha-dharma-saṃghaḥ` 以陽性集合單數出現；`prati-dinam` 前項為不變詞 `prati`，構成副詞性 Avyayībhāva；`pañca-tantram` 前項為數詞 `pañca`（去 `-n`）構成帶數釋。',
      },
      {
        id: 'u12-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia L32 Nested Compound Analysis',
        kind: 'translate_to_zh',
        linkedTopicZh: '四詞嵌套複合詞由右向左剖析',
        promptZh: '剖析並翻譯複合詞：`सूर्योदयसमये` 與 `शोकसन्तप्तहृदयो राजा`',
        stimulusScript: '① सूर्योदयसमये  ② शोकसन्तप्तहृदयो राजा',
        stimulusTranslit: '① sūryodaya-samaye  ② śoka-saṃtapta-hṛdayo rājā',
        answer: '① 在日出之時  ② 心靈被悲痛灼傷的國王',
        answerTranslit: '① [[sūryasya udayaḥ] tasya samaye] (TP+TP)  ② [[śokena saṃtaptam] hṛdayam yasya saḥ] (TP→KD→BV)',
        explanationZh: '拆複合詞標準 SOP（由右向左、先看性別）：`hṛdaya` 原為中性，這裡帶陽性 `-aḥ` 與 `rājā` 一致，外層必為 **Bahuvrīhi**（「其心為悲痛所灼之國王」），內層 `śoka-saṃtapta` 則是具格依主釋（「被悲痛所灼」）。',
      },
    ],
  },

  // =========================================================================
  // SA-U13: 無主題動詞六大類（第 2／3／5／7／8／9 類）與單純將來時（lṛṭ）
  // grammarBlocks: [0] 無主題六大類強弱詞幹 [1] 單純將來時與條件式
  // =========================================================================
  'sa-u13': {
    unitId: 'sa-u13',
    examples: [
      {
        id: 'u13-ex1',
        grammarBlockIndex: 0,
        source: 'Columbia',
        sourceRef: 'Columbia L17 & L25–L31 Athematic Classes',
        script: 'अस्ति / सन्ति (II) · ददाति / ददति (III) · शृणोति / शृण्वन्ति (V) · युनक्ति / युञ्जन्ति (VII) · करोति / कुर्वन्ति (VIII) · जानाति / जानन्ति (IX)',
        translit: 'asti/santi (II) · dadāti/dadati (III) · śṛṇoti/śṛṇvanti (V) · yunakti/yuñjanti (VII) · karoti/kurvanti (VIII) · jānāti/jānanti (IX)',
        translationZh: '是 · 給予 · 聽聞 · 連結／瑜伽 · 作 · 知曉（全為 3SG 強幹 / 3PL 弱幹）',
        analysisZh: '一覽無主題六大類的「強幹（單數主動）vs. 弱幹（雙複數與為自言）」核心對立！記住：**第 3 類（重疊類）3PL 沒有 `-n-`，是 `dadati`（非 *dadanti）**！',
      },
      {
        id: 'u13-ex2',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第36–40課無主題動詞 p.190–210',
        readerPage: 196,
        script: 'गुरुः शिष्याय ज्ञानं ददाति । वयं धर्मं शृणुमः । अहं तं न जानामि ।',
        translit: 'guruḥ śiṣyāya jñānaṃ dadāti | vayaṃ dharmaṃ śṛṇumaḥ | ahaṃ taṃ na jānāmi |',
        translationZh: '上師將知識授與弟子。我們聽聞正法。我不認識他。',
        analysisZh: '檢驗強弱交替：`dadāti`（3SG 強 `dadā-`）、`śṛṇumaḥ`（1PL 弱 `śṛṇu-`，非強幹 *śṛṇomaḥ！）、`jānāmi`（1SG 強 `jānā-`，第 9 類詞根 √jñā 去 ña）。',
      },
      {
        id: 'u13-ex3',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》將來時 p.13–14',
        readerPage: 13,
        script: 'स वनं गमिष्यति । अहं धर्मं करिष्यामि । यदि स आगमिष्यत् तर्हि सुखमभविष्यत् (lṛṅ) ।',
        translit: 'sa vanaṃ gamiṣyati | ahaṃ dharmaṃ kariṣyāmi | yadi sa āgamiṣyat tarhi sukham abhaviṣyat |',
        translationZh: '他將前往森林。我將奉行正法。倘若當時他來了，便會有安樂（與過去事實相反條件式）。',
        analysisZh: '單純將來時構成超整齊：**Guṇa 詞根 + `-(i)ṣya-` + 有主題現在詞尾**（`gam-iṣya-ti`, `kar-iṣyā-mi`，i 後 s 必捲舌為 ṣ）；加上 augment `a-` 與次級詞尾即得條件式（Lṛṅ `abhaviṣyat`）！',
      },
    ],
    readings: [
      {
        id: 'u13-tr1',
        source: 'UBC',
        sourceRef: 'UBC L16 Future Tense & Athematic Verbs Reading',
        titleZh: 'UBC 第 16 課：《薄伽梵歌》經典偈頌（無主題動詞 √kṛ 與將來時）',
        linkedTopics: ['第 8 類動詞 √kṛ', '單純將來時 Lṛṭ', '第 2/9 類無主題動詞'],
        rawGloss: `\\num (U13.U1)
\\ex 經典對話體（無主題動詞 √kṛ, √jñā ＋ 將來時）
\\gla यः सत्यं जानाति स धर्मं करोति लोके च कीर्तिं लप्स्यते ।
\\glb yaḥ satyaṃ jānāti sa dharmaṃ karoti loke ca kīrtiṃ lapsyate |
\\glc REL.NOM 真理.ACC 知.PRS.9.3SG DEM.NOM 法.ACC 作.PRS.8.3SG 世間.LOC 與 名聲.ACC 得.FUT.MID.3SG |
\\ft 凡知曉真理者，彼必奉行正法，並將於世間獲得美名。`,
        walkthroughZh: '三個重點動詞：① `jānāti`（第 9 類 √jñā）；② `karoti`（第 8 類 √kṛ 強幹 `karo-`）；③ `lapsyate`（√labh 將來時為自言：`bh + sya` 清化為 `psya`，無連接元音 `i`，屬 aniṭ 詞根）。',
      },
      {
        id: 'u13-tr2',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L16 Non-Gaṇa & Future Reading',
        readerPage: 280,
        titleZh: 'Goldman 第 16 課：第 2/5/7 類無主題動詞實戰句',
        linkedTopics: ['第 2 類 √as / √brū', '第 5 類 √śru / √āp', '將來時預測'],
        rawGloss: `\\num (U13.G1)
\\ex Goldman L16 · 多類無主題動詞與將來時
\\gla वयं गुरोर् वचनं शृणुमः शीघ्रं च फलं प्राप्स्यामः ।
\\glb vayaṃ guror vacanaṃ śṛṇumaḥ śīghraṃ ca phalaṃ prāpsyāmaḥ |
\\glc 我們.NOM 上師.GEN 言教.ACC 聽聞.PRS.5.1PL 迅速.ADV 與 果實.ACC 獲得.FUT.1PL |
\\ft 我們聆聽上師的言教，並將迅速獲得果報。`,
        walkthroughZh: '`śṛṇumaḥ`（第 5 類 1PL 用弱幹 `śṛṇu-`）；`prāpsyāmaḥ` = `pra + √āp + sya + āmaḥ`（無連接元音 `i`，故 `s` 保持齒音不捲舌！）。',
      },
    ],
    exercises: [
      {
        id: 'u13-exer1',
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book Athematic Verb Tables',
        readerPage: 52,
        kind: 'transform',
        linkedTopicZh: '無主題動詞強幹（3SG）→ 弱幹（3PL / 1PL）轉換',
        promptZh: '寫出下列四個超高頻無主題動詞的 **3PL（第三複數）與 1PL（第一複數）現在式主動**：`अस्ति (√as)`、`ददाति (√dā)`、`करोति (√kṛ)`、`शृणोति (√śru)`',
        stimulusScript: 'अस्ति · ददाति · करोति · शृणोति',
        answer: 'सन्ति/स्मः · ददति/दद्मः · कुर्वन्ति/कुर्मः · शृण्वन्ति/शृणुमः',
        answerScript: 'सन्ति / स्मः · ददति / दद्मः · कुर्वन्ति / कुर्मः · शृण्वन्ति / शृणुमः',
        answerTranslit: 'santi/smaḥ · dadati/dadmaḥ · kurvanti/kurmaḥ · śṛṇvanti/śṛṇumaḥ',
        explanationZh: '每一組都是初學者必背弱幹：`√as` 脫落首 a（`santi / smaḥ`）；`√dā` 第 3 類 3PL 無 n（`dadati / dadmaḥ`）；`√kṛ` 弱幹 `kuru-` 在 m/v 前省 u（`kurmaḥ`），在元音前 u→v（`kurvanti`）；`√śru` 弱幹 `śṛṇu-`。',
      },
      {
        id: 'u13-exer2',
        source: 'Columbia',
        sourceRef: 'Columbia L17 Future Tense Formation Drill',
        kind: 'mcq',
        linkedTopicZh: '單純將來時（seṭ `-iṣya-` vs. aniṭ `-sya-`）辨識',
        promptZh: '詞根 `√भू (bhū)` 與 `√दा (dā)` 的單純將來時第三人稱單數（3SG）分別為？',
        options: [
          'भविष्यति (bhaviṣyati) ／ दास्यति (dāsyati)',
          'भूष्यति (bhūṣyati) ／ ददिष्यति (dadiṣyati)',
          'भवस्यति (bhavasyati) ／ दाष्यति (dāṣyati)',
          'भविष्यते (bhaviṣyate) ／ दास्यते (dāsyate)',
        ],
        answer: 'भविष्यति (bhaviṣyati) ／ दास्यति (dāsyati)',
        explanationZh: '`√bhū` 為 seṭ 詞根（加 `-iṣya-`），Guṇa `bho + iṣyati → bhaviṣyati`；`√dā` 為 aniṭ 詞根（直接加 `-sya-`，ā 後不捲舌）→ `dāsyati`。',
      },
      {
        id: 'u13-exer3',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第41課將來時練習 p.215',
        readerPage: 215,
        kind: 'translate_to_target',
        linkedTopicZh: '無主題動詞＋單純將來時造句',
        promptZh: '譯為梵語：「我現在不知道（√jñā, IX），但明天（śvaḥ）將會知道。」',
        answer: 'अहमधुना न जानामि किन्तु श्वो ज्ञास्यामि ।',
        answerScript: 'अहमधुना न जानामि किन्तु श्वो ज्ञास्यामि ।',
        answerTranslit: 'aham adhunā na jānāmi kintu śvo jñāsyāmi |',
        explanationZh: '現在式第 9 類 1SG 為 `jānāmi`；將來時脫離現在類標 `nā`，直接回到詞根 `√jñā + sya + āmi → jñāsyāmi`（非常關鍵：將來時絕不帶現在時類標 `vikaraṇa`！）。',
      },
    ],
  },

  // =========================================================================
  // SA-U14: 完成時（Perfect / liṭ）、不定過去時（Aorist / luṅ）與迂迴將來時
  // grammarBlocks: [0] 完成時重疊與迂迴 [1] 不定過去時與迂迴將來時
  // =========================================================================
  'sa-u14': {
    unitId: 'sa-u14',
    examples: [
      {
        id: 'u14-ex1',
        grammarBlockIndex: 0,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第25課第二過去式（完成時）p.150–156',
        readerPage: 150,
        script: 'उवाच / ऊचुः (√vac) · बभूव / बभूवुः (√bhū) · चकार / चक्रुः (√kṛ) · जगाम / जग्मुः (√gam)',
        translit: 'uvāca / ūcuḥ · babhūva / babhūvuḥ · cakāra / cakruḥ · jagāma / jagmuḥ',
        translationZh: '說（單/複）· 成為／曾有（單/複）· 作了（單/複）· 去了（單/複）',
        analysisZh: '佛經與史詩（《摩訶婆羅多》、《羅摩衍那》）最常見的四個完成時！留意重疊音節規律：喉音變硬腭（`√kṛ → ca-kāra`, `√gam → ja-gāma`）、送氣去送氣（`√bhū → ba-bhūva`）、3PL 永遠以 `-uḥ` 收尾！',
      },
      {
        id: 'u14-ex2',
        grammarBlockIndex: 0,
        source: 'Columbia',
        sourceRef: 'Columbia L35–L36 Periphrastic Perfect',
        script: 'कथयामास (√kath, X) · चिन्तयाञ्चकार (√cint, X) · आस → बभूव / चकार',
        translit: 'kathayām āsa · cintayāṃ cakāra',
        translationZh: '講述了 · 思惟了',
        analysisZh: '所有第 10 類、致使動詞及多數重元音起首詞根，無法直接重疊，一律用**迂迴完成時**：詞幹加 `-ām` + 助動詞完成時（`āsa / babhūva / cakāra`）！',
      },
      {
        id: 'u14-ex3',
        grammarBlockIndex: 1,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第43–45課不定過去時 p.230–242',
        readerPage: 234,
        script: 'अभूत् (√bhū 詞根不定過去) · अगमत् (√gam) · अवोचत् (√vac) · अकार्षीत् (√kṛ s-aorist) · कर्तास्मि (迂迴將來)',
        translit: 'abhūt · agamat · avocat · akārṣīt · kartāsmi',
        translationZh: '成了 · 去了 · 說了 · 作了 · 我日後將作（遠將來）',
        analysisZh: '佛經散文極常在對話中混用不定過去時（`avocat`「說道」、`abhūt`「生起」、`adrākṣīt`「看見」、`akārṣīt`「造作」）；迂迴將來時（Luṭ）則由 `-tṛ` 施事名詞 + `√as` 構成（3SG 省 `as` 僅作 `kartā`）！',
      },
    ],
    readings: [
      {
        id: 'u14-tr1',
        source: 'Speijer',
        sourceRef: 'Speijer §329–§336 Three Past Tenses in Classical Narrative',
        readerPage: 254,
        titleZh: 'Speijer 古典敘事精讀：三種過去時（Imperfect / Perfect / Aorist）同場對照',
        linkedTopics: ['完成時 Liṭ 敘述遠古史實', '不定過去時 Luṅ', '詞根重疊辨識'],
        rawGloss: `\\num (U14.S1)
\\ex 《那羅傳》經典開篇（Maurer Vol.2 Appendix I · 完成時史詩開端）
\\gla आसीद् राजा नलो नाम वीरसेनसुतो बली । उपपन्नो गुणैर् इष्टै रूपवान् अश्वकोविदः ॥
\\glb āsīd rājā nalo nāma vīrasena-suto balī | upapanno guṇair iṣṭai rūpavān aśva-kovidaḥ ||
\\glc 曾有.IPF.3SG 王.NOM 那羅.NOM 名.ADV 毗羅犀那-子.NOM 大力.NOM | 具足.PPP 德.INS.PL 悅意.INS.PL 端嚴.NOM 馬術-善巧.NOM ||
\\ft 昔有一王名曰那羅，乃毗羅犀那之子，具足大力、眾所愛樂之德行，容貌端嚴且善御良馬。`,
        walkthroughZh: '在《摩訶婆羅多·那羅傳》中，開篇以未完成過去式 `āsīt`（√as）引入傳說，緊接著故事推進全用**完成時（`babhūva`, `uvāca`, `jagāma`, `dadarśa`）**！這正是 Speijer §330 歸納的「史詩傳說用完成時（未親見遠古），對話剛發生之事用不定過去時」分工。',
      },
      {
        id: 'u14-tr2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第44課佛經不定過去時例句 p.238',
        readerPage: 238,
        titleZh: '北塔讀本：佛經對話標配句「世尊如是說已」（Aorist `avocat`）',
        linkedTopics: ['不定過去時 avocat / abhūt', '引語標記 iti'],
        rawGloss: `\\num (U14.B1)
\\ex 佛經標準結尾句（不定過去時 Aorist）
\\gla इदम् अवोचद् भगवान् । आत्तमनसस् ते भिक्षवो भगवतो भाषितम् अभ्यनन्दन् ॥
\\glb idam avocad bhagavān | ātta-manasas te bhikṣavo bhagavato bhāṣitam abhyanandan ||
\\glc 此.ACC 說.AOR.3SG 世尊.NOM | 歡喜-心.BV.NOM.PL 彼等 比丘.NOM.PL 世尊.GEN 所說.ACC 隨喜.IPF.3PL ||
\\ft 世尊說此經已，彼諸比丘心生歡喜，信受奉行。`,
        walkthroughZh: '佛經結尾人人必識的名句：① `avocat` 為 `√vac` 的重疊不定過去時（Reduplicated Aorist，`a + va-uc + at`）；② `ātta-manasaḥ` 為多財釋（「心已歡喜者」，`ā + √dā` PPP `ātta`）；③ `abhyanandan` = `abhi + a + nandan`（未完成過去式 3PL）。',
        parallelText: {
          label: '藏譯佛經結尾',
          script: 'བཅོམ་ལྡན་འདས་ཀྱིས་དེ་སྐད་ཅེས་བཀའ་སྩལ་ནས། དགེ་སློང་དེ་དག་ཡི་རངས་ཏེ། བཅོམ་ལྡན་འདས་ཀྱིས་གསུངས་པ་ལ་མངོན་པར་བསྟོད་དོ། །',
          translit: 'bcom ldan ʼdas kyis de skad ces bkaʼ stsal nas / dge slong de dag yi rangs te / bcom ldan ʼdas kyis gsungs pa la mngon par bstod do /',
          isTibetan: true,
        },
      },
    ],
    exercises: [
      {
        id: 'u14-exer1',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第25課完成時辨識練習 p.155',
        readerPage: 155,
        kind: 'parse',
        linkedTopicZh: '完成時（Perfect）還原詞根速認',
        promptZh: '認出下列 5 個史詩超高頻完成時動詞的原詞根（Dhātu）與人稱數：`ददर्श (dadarśa)`、`जगाम (jagāma)`、`उवाच (uvāca)`、`शुश्राव (śuśrāva)`、`बभूवुः (babhūvuḥ)`',
        stimulusScript: 'ददर्श · जगाम · उवाच · शुश्राव · बभूवुः',
        answer: '√dṛś 3SG · √gam 3SG · √vac 3SG · √śru 3SG · √bhū 3PL',
        answerTranslit: 'dadarśa (見) · jagāma (去) · uvāca (說) · śuśrāva (聞) · babhūvuḥ (成為 3PL)',
        explanationZh: '讀《那羅傳》與《五卷書》只靠辨識這批完成時就能速度翻倍：去重疊音節看主幹音素即可反推詞根（注意 `ca/ja` 常來自喉音 `k/g`，`u-` 來自 `va-` 縮音）！',
      },
      {
        id: 'u14-exer2',
        source: 'Columbia',
        sourceRef: 'Columbia L37 Aorist Recognition Quiz',
        kind: 'mcq',
        linkedTopicZh: '不定過去時（Aorist）標記特徵辨認',
        promptZh: '在佛經中極常出現的 `अद्राक्षीत् (adrākṣīt「看見了」)` 與 `अकार्षीत् (akārṣīt「造作了」)` 屬於哪一類時態？',
        options: [
          's-不定過去時（Sigmatic Aorist / Luṅ），具 augment a-、詞根 Vṛddhi 與 -s-/-ṣ- 標記',
          '單純將來時（Lṛṭ）',
          '完成時（Liṭ）',
          '現在式第 10 類',
        ],
        answer: 's-不定過去時（Sigmatic Aorist / Luṅ），具 augment a-、詞根 Vṛddhi 與 -s-/-ṣ- 標記',
        explanationZh: '看見「前有 `a-` ＋ 詞根長音 Vṛddhi（`drāk-`, `kār-`）＋ 尾綴 `-ṣīt / -sīt`」，立刻鎖定為 **s-Aorist 3SG**！',
      },
      {
        id: 'u14-exer3',
        source: 'UBC',
        sourceRef: 'UBC L17 Periphrastic Perfect Drill',
        kind: 'transform',
        linkedTopicZh: '第 10 類動詞迂迴完成時構造',
        promptZh: '寫出第 10 類動詞 `√कथ् (kath「講述」，現在幹 `kathaya-`)` 的 3SG 迂迴完成時：',
        answer: 'कथयामास (kathayām āsa) 或 कथयांबभूव / कथयांचकार',
        answerScript: 'कथयामास',
        answerTranslit: 'kathayām āsa (亦作 kathayāṃ babhūva / kathayāṃ cakāra)',
        explanationZh: '第 10 類與致使動詞直接取詞幹 `kathaya-` → `kathayām` + 完成時助動詞 `āsa`（最常用）！',
      },
    ],
  },

  // =========================================================================
  // SA-U15: 派生態動詞（致使／願望／加強／名動詞）與構詞後綴（Kṛt/Taddhita）
  // grammarBlocks: [0] 四大派生態動詞 [1] 高頻構詞後綴 Kṛt & Taddhita
  // =========================================================================
  'sa-u15': {
    unitId: 'sa-u15',
    examples: [
      {
        id: 'u15-ex1',
        grammarBlockIndex: 0,
        source: 'Columbia',
        sourceRef: 'Columbia L40–L42 Secondary Conjugations',
        script: '√गम् → गमयति (致使：使去) · √दा → दापयति (致使：使給予) · √ज्ञा → जिज्ञासते (願望：欲知) · √कृ → चिकीर्षति (願望：欲作)',
        translit: 'gamayati · dāpayati · jijñāsate · cikīrṣati',
        translationZh: '使前往 · 使布施 · 渴望知曉（求知）· 渴望造作',
        analysisZh: '佛典哲學最常考的兩大派生態：① **致使態（Causative）**：強化詞根 + `-aya-`（長 `-ā` 尾詞根常插 `-p-` 作 `-paya-`，如 `dāpayati`, `sthāpayati`「安立」）；② **願望態（Desiderative）**：重疊音節含 `-i-` ＋ 詞根 ＋ `-sa / -ṣa-`（由此衍生著名哲學名詞 `jijñāsā`「探究／欲知」、`mumukṣu`「欲解脫者」！）',
      },
      {
        id: 'u15-ex2',
        grammarBlockIndex: 0,
        source: 'Speijer',
        sourceRef: 'Speijer §48–§49 Causative Syntax (Accusative vs. Instrumental Causee)',
        readerPage: 36,
        script: 'राजा भृत्यं ग्रामं गमयति (移動動詞：被使役者用賓格) । गुरुः शिष्येण शास्त्रं पाठयति (他動詞：被使役者可用具格) ।',
        translit: 'rājā bhṛtyaṃ grāmaṃ gamayati | guruḥ śiṣyeṇa śāstraṃ pāṭhayati |',
        translationZh: '國王派僕人前往村莊。上師讓弟子研讀論典。',
        analysisZh: 'Speijer §48 精闢區分致使句的被使役者（Causee）格位：不及物／移動／認知詞根（`√gam, √paṭh, √budh`）的被使役者採**賓格**（雙賓句）；一般及物行動詞根（`√kṛ, √pac`）的被使役者則採**具格**（如 `rājā bhṛtyena kaṭaṃ kārayati`「王令僕製蓆」）。',
      },
      {
        id: 'u15-ex3',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》七、後綴 Kṛt & Taddhita p.18–19',
        readerPage: 18,
        script: 'शून्य + ता → शून्यता (空性 f.) · शून्य + त्व → शून्यत्वम् (空性 n.) · धर्म + इक → धार्मिकः (如法者) · √गम् + अन → गमनम् (行去)',
        translit: 'śūnyatā · śūnyatvam · dhārmikaḥ · gamanam',
        translationZh: '空性（陰性）· 空性（中性）· 具法者／宗教的 · 行走（動名詞）',
        analysisZh: '二次衍生詞綴（Taddhita）黃金規律：`ādi-vṛddhi`（首音節增階強化）！凡後綴 `-a / -ika / -ya`（如 `dharma + ika → dhārmika`、`buddha + a → bauddha`「佛教徒」、`śiva + a → śaiva`「濕婆派」）皆把**第一個元音強制升到 Vṛddhi**！',
      },
    ],
    readings: [
      {
        id: 'u15-tr1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》構詞法專章 p.255–260',
        readerPage: 256,
        titleZh: '北塔讀本：論典抽象名詞與願望／致使衍生構詞實演',
        linkedTopics: ['抽象後綴 -tā / -tva', '願望態衍生形容詞 -u', '致使動詞 -aya-'],
        rawGloss: `\\num (U15.B1)
\\ex 佛典論書典型句型（構詞法總應用）
\\gla मुमुक्षुः पुरुषः शून्यतायाः तत्त्वं जिज्ञासते गुरुश्च तं बोधयति ।
\\glb mumukṣuḥ puruṣaḥ śūnyatāyāḥ tattvaṃ jijñāsate guruś=ca taṃ bodhayati |
\\glc 欲解脫者.NOM 人.NOM 空性.GEN.F 真如實性.ACC.N 欲知.DESID.3SG 上師.NOM-與 彼.ACC 令覺悟.CAUS.3SG |
\\ft 渴求解脫之人探究空性之真實性，而上師令彼開悟。`,
        walkthroughZh: '一句四個高階構詞奇觀：① `mumukṣuḥ` = `√muc` 願望幹 `mumukṣ-` + `-u`（「渴望解脫者」）；② `śūnyatāyāḥ` = `śūnya + tā`（抽象陰性「空性」）；③ `tattvam` = `tad + tva`（抽象中性「彼性＝真如／實相」）；④ `bodhayati` = `√budh` 致使態（「令覺悟／教導」）。',
      },
      {
        id: 'u15-tr2',
        source: 'Columbia',
        sourceRef: 'Columbia L43 Taddhita Derivation Reading',
        titleZh: 'Columbia 第 43 課：首音節 Vṛddhi 衍生家族（`bauddha` / `vaidika` / `mānava`）',
        linkedTopics: ['首音節 Vṛddhi (Ādi-vṛddhi)', 'Taddhita 後綴 -a / -ika / -ya'],
        rawGloss: `\\num (U15.C1)
\\ex Taddhita 首音節 Vṛddhi 派生實戰句
\\gla बौद्धो दार्शनिको वैदिकं शास्त्रम् अधीत्य धार्मिकं जीवनं यापयति ।
\\glb bauddho dārśaniko vaidikaṃ śāstram adhītya dhārmikaṃ jīvanaṃ yāpayati |
\\glc 佛教徒.NOM 哲學家.NOM 吠陀的.ACC 論典.ACC 研讀.GER 如法的.ACC 生活.ACC 度過.CAUS.3SG |
\\ft 這位佛教哲學家研讀吠陀論典之後，度過如法的生活。`,
        walkthroughZh: '四個首音節 Vṛddhi 衍生詞一字排開：`buddha → bauddha`（u→au）、`darśana → dārśanika`（a→ā）、`veda → vaidika`（e→ai）、`dharma → dhārmika`（a→ā）；句末 `yāpayati` 為 `√yā`（去）的致使態（「使時間度過＝度日」）。',
      },
    ],
    exercises: [
      {
        id: 'u15-exer1',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》p.18 構詞反推練習',
        readerPage: 18,
        kind: 'parse',
        linkedTopicZh: 'Taddhita 首音節 Vṛddhi 還原基礎名詞',
        promptZh: '將下列 4 個 Taddhita 衍生詞還原為原始基礎名詞並說明詞義：`मानवः (mānavaḥ)`、`पार्थः (pārthaḥ)`、`बौद्धः (bauddhaḥ)`、`शौर्यम् (śauryam)`',
        stimulusScript: 'मानवः · पार्थः · बौद्धः · शौर्यम्',
        answer: 'manu (摩奴之裔=人) · pṛthā (波利陀之子=阿周那) · buddha (佛陀的=佛教徒) · śūra (英雄之德=勇氣)',
        answerTranslit: 'manu→mānava · pṛthā→pārtha · buddha→bauddha · śūra→śaurya',
        explanationZh: '逆推秘訣：把第一音節的 Vṛddhi（ā / ai / au / ār）降回原本的短元音（a / i,e / u,o / ṛ），原詞立刻水落石出！',
      },
      {
        id: 'u15-exer2',
        source: 'Columbia',
        sourceRef: 'Columbia L41 Desiderative Quiz',
        kind: 'mcq',
        linkedTopicZh: '願望態（Desiderative）辨識',
        promptZh: '詞形 `शुश्रूषा (śuśrūṣā「恭敬侍奉／傾聽欲」)` 是由哪一個動詞詞根透過「願望態」派生出來的？',
        options: ['√श्रु (śru「聽聞」)', '√सृ (sṛ「流動」)', '√सू (sū「生」)', '√श्वस् (śvas「呼吸」)'],
        answer: '√श्रु (śru「聽聞」)',
        explanationZh: '`√śru`（聽聞）的願望態為 `śuśrūṣate`（「渴望聽從」），由此派生的陰性名詞 `śuśrūṣā` 在印度文化中引申為「對師長父母的恭敬侍奉」！',
      },
      {
        id: 'u15-exer3',
        source: 'Speijer',
        sourceRef: 'Speijer §48 Causative Translation Drill',
        readerPage: 36,
        kind: 'translate_to_target',
        linkedTopicZh: '致使態動詞（-aya / -paya）造句',
        promptZh: '用致使態動詞譯為梵語：「國王使（√sthā → sthāpayati）雕像（pratimā f.）安立於寺院（vihāra）之中。」',
        answer: 'राजा विहारे प्रतिमां स्थापयति ।',
        answerScript: 'राजा विहारे प्रतिमां स्थापयति ।',
        answerTranslit: 'rājā vihāre pratimāṃ sthāpayati |',
        explanationZh: '長 `-ā` 尾詞根 `√sthā`（站立）加 `-p-` 構成致使態 `sthāpayati`（「安置、建立」）；寺院用位格 `vihāre`，雕像用陰性賓格 `pratimām`。',
      },
    ],
  },

  // =========================================================================
  // SA-U16: 古典梵語格律（Chandas）與原典精讀（Nala、佛典偈頌、Subhāṣita）
  // grammarBlocks: [0] 輕重音節 Laghu/Guru [1] 四大經典詩律速記
  // =========================================================================
  'sa-u16': {
    unitId: 'sa-u16',
    examples: [
      {
        id: 'u16-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》韻律概述 p.264–266',
        readerPage: 265,
        script: 'ध (— Guru, 後接 र्म) · र्म (⏑ Laghu) · क्षे (— Guru, 永長 e) · त्रे (— Guru, 永長 e)',
        translit: 'dhar-ma-kṣe-tre (— ⏑ — —)',
        translationZh: '《薄伽梵歌》首詞「於正法之原野」的輕重掃描',
        analysisZh: '精準示範 Guru（重音節 —）四條件：`dhar` 雖是短 a，但後方有複輔音 `rm` 閉合音節，故變重音節（位置長）；`kṣe`、`tre` 含永長元音 `e`，天生為重；句尾第 8 音節依 `pādānte guruvikalpa` 可視作重！',
      },
      {
        id: 'u16-ex2',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》八、格律 p.20',
        readerPage: 20,
        script: 'Anuṣṭubh (8×4: 5–7 音節 ⏑——⏑) · Indravajrā (11×4: ——⏑ ——⏑ ⏑—⏑ ——) · Vasantatilakā (14×4) · Śārdūlavikrīḍita (19×4)',
        translit: 'Anuṣṭubh (Śloka) · Indravajrā / Upajāti · Vasantatilakā · Śārdūlavikrīḍita',
        translationZh: '古典梵語四大高頻格律速查',
        analysisZh: '遇到任何 8 音節/句的詩歌先驗第 5–7 音節：`⏑ — —`（Pathyā 正常格，如 `ku-ru-kṣe-tre` 後半）；遇 11 音節先看首音節重（Indravajrā）或輕（Upendravajrā），混用即為最受歡迎的 **Upajāti**！',
      },
    ],
    readings: [
      {
        id: 'u16-tr1',
        source: 'Maurer',
        sourceRef: 'Maurer Vol.2 Appendix I (Nala & Damayantī 1.1–1.2)',
        readerDocId: 'book-sa-maurer-vol2',
        readerPage: 1,
        titleZh: 'Maurer Vol.2 附錄原典：《那羅與達摩衍蒂》開篇頌（Śloka 格律＋語法總複習）',
        linkedTopics: ['Anuṣṭubh / Śloka 格律掃描', 'Bahuvrīhi 多財釋', '完成時與敘事句法'],
        rawGloss: `\\num (U16.M1)
\\ex Maurer Vol.2 Appendix I · Mahābhārata (Nalopākhyāna 1.2)
\\gla अतिष्ठन् मनुजेन्द्राणां मूर्ध्नि देवपतिर् यथा । उपर्युपरि सर्वेषाम् आदित्य इव तेजसा ॥
\\glb atiṣṭhan manujendrāṇāṃ mūrdhni deva-patir yathā | upary-upari sarveṣām āditya iva tejasā ||
\\glc 立.IPF.3SG 人王.GEN.PL 頂.LOC.SG 天主.NOM 如 | 之上復之上 一切.GEN.PL 太陽.NOM 如 威光.INS.SG ||
\\ft 他猶如天帝因陀羅般立於眾人王之頂，以威光高居萬民之上，宛如烈日。`,
        walkthroughZh: '將全 16 課語法融會貫通：① `atiṣṭhan` = `atiṣṭhat` 遇 `m-` 鼻音化為 `-n`（U08 輔音連音）；② `manujendrāṇām` = `manuja + indrāṇām`（U02 Guṇa 融合 ＋ U05 頂化）；③ `mūrdhni`（`mūrdhan` 頭頂，U11 `-an` 輔音詞幹位格）；④ `tejasā`（`tejas` 威光，U11 中性 `-as` 具格）；⑤ 每句嚴格 8 音節，偶數句 5–7 音節為 `⏑—⏑`（`pa-tir ya-thā`、`va te-ja-sā`），標準 Śloka 格律！',
      },
      {
        id: 'u16-tr2',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L22 Rāmāyaṇa Verses',
        readerPage: 390,
        titleZh: 'Goldman 第 22 課終章精讀：《羅摩衍那》頌歌與《妙言集》（Subhāṣita）',
        linkedTopics: ['Indravajrā / Upajāti (11 音節)', '複合詞與格位總複習', 'Chandas 格律分析'],
        rawGloss: `\\num (U16.G1)
\\ex Columbia / Goldman Subhāṣita 名頌（Śārdūlavikrīḍita / Anuṣṭubh 精選）
\\gla साहित्यसङ्गीतकलाविहीनः साक्षात्पशुः पुच्छविषाणहीनः । तृणं न खादन्न् अपि जीवमानस् तद्भागधेयं परमं पशूनाम् ॥
\\glb sāhitya-saṅgīta-kalā-vihīnaḥ sākṣāt-paśuḥ puccha-viṣāṇa-hīnaḥ | tṛṇaṃ na khādann api jīvamānas tad-bhāgadheyaṃ paramaṃ paśūnām ||
\\glc 文學-音樂-藝術-欠缺.NOM 活生生-畜生.NOM 尾-角-無.NOM | 草.ACC 不 食.PRS.PTCP 即使 活著.PRS.PTCP.MID 彼-福報.NOM 最勝.NOM 諸畜.GEN.PL ||
\\ft 欠缺文學、音樂與藝術修養者，直是無尾無角之畜生；他不吃草卻能活著，實乃群畜莫大的福報啊！`,
        walkthroughZh: '伐致呵利（Bhartṛhari）《愛百頌／尼提百頌》傳世幽默名作（**11 音節 Upajāti 格律**）：① 兩組長複合詞 `sāhitya-saṅgīta-kalā-vihīnaḥ` 與 `puccha-viṣāṇa-hīnaḥ`；② `khādann api`（現在主動分詞短元音後 `-n` 遇元音雙寫為 `-nn`！）；③ `jīvamānaḥ`（現在為自言分詞）；④ 你可以點下方「詩律分析練習（Chandas）」直接貼上這首偈自動驗證它的 11 音節 Upajāti 掃描！',
      },
    ],
    exercises: [
      {
        id: 'u16-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》韻律練習 p.272',
        readerPage: 272,
        kind: 'parse',
        linkedTopicZh: '音節切分（Akṣara）與輕重（Laghu / Guru）判定',
        promptZh: '標出以下名句每個音節的輕（⏑）重（—）：`धर्मक्षेत्रे कुरुक्षेत्रे` (dharma-kṣetre kuru-kṣetre)',
        stimulusScript: 'धर्मक्षेत्रे कुरुक्षेत्रे',
        stimulusTranslit: 'dhar-ma-kṣe-tre ku-ru-kṣe-tre',
        answer: '— ⏑ — — | ⏑ ⏑ — —（但 ru 後接 kṣ 閉合，故實為 ⏑ — — —！）',
        answerTranslit: 'dhar(—) ma(⏑) kṣe(—) tre(—) | ku(⏑) ru(—, 因後接 kṣ!) kṣe(—) tre(—)',
        explanationZh: '絕妙陷阱題！`ru` 雖然是短元音 `u`，但後方緊接著雙輔音合字 **`क्ष (k + ṣ)`**！合字的前半 `k` 會把 `ru` 閉合成重音節（`ruk-ṣe`），因此 `ku-ru-kṣe-tre` 掃描是 **`⏑ — — —`**，正好完美符合 Anuṣṭubh 奇數句第 5–7 音節 `⏑ — —` 的 Pathyā 律！',
      },
      {
        id: 'u16-exer2',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》p.20 格律辨識',
        readerPage: 20,
        kind: 'mcq',
        linkedTopicZh: '四大古典格律音節數與特徵判定',
        promptZh: '佛典大乘論書讚頌（如《中論》開篇與密續禮讚）極常使用的 **19 音節／句**（停頓於 12 + 7 音節）大格律稱為？',
        options: [
          'Śārdūlavikrīḍita（虎戲格，19 音節）',
          'Anuṣṭubh（首盧迦，8 音節）',
          'Vasantatilakā（春額格，14 音節）',
          'Indravajrā（因陀羅金剛格，11 音節）',
        ],
        answer: 'Śārdūlavikrīḍita（虎戲格，19 音節）',
        explanationZh: 'Śārdūlavikrīḍita（「猛虎嬉戲格」）每句 19 音節，於第 12 音節處有明確停頓（yati），氣勢恢宏，為古典梵語戲劇開篇（nāndī）與佛典大禮讚首選格律。',
      },
      {
        id: 'u16-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia Subhāṣitāni Final Translation',
        kind: 'translate_to_zh',
        linkedTopicZh: '16 課綜合原典斷詞與翻譯總測驗',
        promptZh: '先做連音斷詞（Padaccheda），再翻譯此經典格言：`विद्वत्त्वं च नृपत्वं च नैव तुल्यं कदाचन । स्वदेशे पूज्यते राजा विद्वान् सर्वत्र पूज्यते ॥`',
        stimulusScript: 'विद्वत्त्वं च नृपत्वं च नैव तुल्यं कदाचन । स्वदेशे पूज्यते राजा विद्वान् सर्वत्र पूज्यते ॥',
        stimulusTranslit: 'vidvattvaṃ ca nṛpatvaṃ ca naiva tulyaṃ kadācana | svadeśe pūjyate rājā vidvān sarvatra pūjyate ||',
        answer: '學者之德與王者之位，從來不可等量齊觀：國王僅在本國受人敬重，智者則於普天下皆受尊崇。',
        answerTranslit: 'na + eva → naiva · vidvat+tva (抽象中性) · pūjyate (被動3SG) · vidvān (完成主動分詞主單)',
        explanationZh: '檢閱全課程要點：① `-tva` 抽象名詞（U15）；② `na + eva → naiva`（U02 Vṛddhi 連音）；③ `svadeśe` 持業釋位格（U12）；④ `pūjyate` 被動態（U09）；⑤ `vidvān` 輔音尾完成主動分詞（U11/U14）；⑥ 全偈 8×4 標準 Anuṣṭubh（U16）！',
      },
    ],
  },
};
