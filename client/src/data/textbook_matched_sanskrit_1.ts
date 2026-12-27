import type { UnitTextbookBundle } from './textbook_matched_types';

/**
 * Multi-Textbook Matched Examples, Readings & Exercises for Sanskrit Core U01–U08.
 * Every item is matched to its exact textbook chapter/page and paired with the unit's grammarBlocks.
 */
export const TEXTBOOK_MATCHED_SANSKRIT_1: Record<string, UnitTextbookBundle> = {
  // =========================================================================
  // SA-U01: 語音系統、天城體字母與元音附標
  // grammarBlocks: [0] 五處發音與清濁送氣 [1] 內含短a與Virāma [2] 隨韻與止聲
  // =========================================================================
  'sa-u01': {
    unitId: 'sa-u01',
    examples: [
      {
        id: 'u01-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》拼讀一 p.16',
        readerPage: 16,
        script: 'कल / खल · गज / घन · तट / तत',
        translit: 'kala / khala · gaja / ghana · taṭa / tata',
        translationZh: '時／惡人 · 大象／雲 · 岸／彼處伸展',
        analysisZh: '對比「清不送氣 vs. 清送氣」（k/kh）、「濁不送氣 vs. 濁送氣」（g/gh）以及「捲舌 vs. 齒音」（ṭ/t）：梵語中送氣與發音部位皆具嚴格辨義功能。',
      },
      {
        id: 'u01-ex2',
        grammarBlockIndex: 0,
        source: 'Columbia',
        sourceRef: 'Columbia L1 Sound/Script',
        script: 'दल / डल · पल / फल · दान / ध्यान',
        translit: 'dala / ḍala · pala / phala · dāna / dhyāna',
        translationZh: '葉瓣／籃 · 頃刻／果實 · 布施／禪定',
        analysisZh: 'Columbia 第一課最小對立對（minimal pairs）：pala 與 phala 僅差唇音送氣與否；dāna 與 dhyāna 展示濁齒音不送氣 d 與濁送氣 dh 的清晰差別。',
      },
      {
        id: 'u01-ex3',
        grammarBlockIndex: 1,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第1–2課 p.8–14',
        readerPage: 12,
        script: 'क का कि की कु कू कृ के कै को कौ क्',
        translit: 'ka kā ki kī ku kū kṛ ke kai ko kau k',
        translationZh: '音節拼合表（bārākhaḍī，以 k 為軸心）',
        analysisZh: '單寫 क 自帶短 a；加右側豎線 का 為長 ā；短 ि 寫在輔音左側但讀在輔音之後（कि = ki）；加下方斜線 क्（virāma）則消去內含短 a。',
      },
      {
        id: 'u01-ex4',
        grammarBlockIndex: 1,
        source: 'AVG',
        sourceRef: 'AVG Alphabet Study Book Vol.1 · Basic Structure p.10',
        readerPage: 10,
        script: 'कमलम् · गगनम् · वनम् · फलम्',
        translit: 'kamalam · gaganam · vanam · phalam',
        translationZh: '蓮花 · 虛空 · 森林 · 果實',
        analysisZh: '四個無附標純短 a 基礎詞：中間輔音皆讀出完整短 a（不可依現代印地語習慣吞音），詞尾 म् 帶 virāma 收閉唇鼻音 -m。',
      },
      {
        id: 'u01-ex5',
        grammarBlockIndex: 2,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》字母表 p.1',
        readerPage: 1,
        script: 'संसारः · दुःखम् · शान्तिः · रामः',
        translit: 'saṃsāraḥ · duḥkham · śāntiḥ · rāmaḥ',
        translationZh: '輪迴 · 苦 · 寂靜 · 羅摩',
        analysisZh: 'संसारः 中 ं（anusvāra）在擦音 s 前讀純鼻音化；詞尾 ः（visarga）在 a 後微弱回響 a（-aḥ），在 i 後微弱回響 i（śāntiḥ）。',
      },
    ],
    readings: [
      {
        id: 'u01-tr1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》拼讀練習一 p.27',
        readerPage: 27,
        titleZh: '北塔拼讀課文：三寶與基礎詞彙連讀',
        linkedTopics: ['五處發音系統', '元音附標 Mātrā', '隨韻與止聲'],
        rawGloss: `\\num (U1.B1)
\\ex 北塔《梵語入門》拼讀詞彙短句
\\gla नमो बुद्धाय । नमो धर्माय । नमः संघाय ।
\\glb namo buddhāya | namo dharmāya | namaḥ saṃghāya |
\\glc 禮敬.NOM 佛陀.DAT.SG | 禮敬.NOM 正法.DAT.SG | 禮敬.NOM 僧伽.DAT.SG |
\\ft 歸命佛陀，歸命正法，歸命僧伽。`,
        walkthroughZh: '本句極適合首課練習發音部位與附標：① **buddhāya**：濁不送氣 d 與濁送氣 dh 緊鄰（द्ध），長音 ā 須足兩拍；② **namaḥ → namo**：詞尾止聲 ः 遇濁音 b-/dh- 變成 o，遇清擦音 s-（saṃghāya）則保持 ः（namaḥ）！③ **saṃghāya**：ं（anusvāra）在軟腭音 gh 前實際讀近軟腭鼻音 ṅ（saṅghāya）。',
        parallelText: {
          label: '藏譯三寶歸敬句',
          script: 'སངས་རྒྱས་ལ་ཕྱག་འཚལ་ལོ། །ཆོས་ལ་ཕྱག་འཚལ་ལོ། །དགེ་འདུན་ལ་ཕྱག་འཚལ་ལོ། །',
          translit: 'sangs rgyas la phyag ʼtshal lo / chos la phyag ʼtshal lo / dge ʼdun la phyag ʼtshal lo /',
          isTibetan: true,
        },
      },
      {
        id: 'u01-tr2',
        source: 'UBC',
        sourceRef: 'UBC Sanskrit L1–L2 Reading Practice',
        titleZh: 'UBC 第一課音節解碼：無合字純附標短句',
        linkedTopics: ['內含短元音 a', '元音附標 Mātrā', '止音符 Virāma'],
        rawGloss: `\\num (U1.U1)
\\ex UBC Sanskrit L1–L2 · 單字與附標朗讀句
\\gla नरः वनम् गच्छति । मुनिः जलम् पिबति ।
\\glb naraḥ vanam gacchati | muniḥ jalam pibati |
\\glc 人.NOM.SG 森林.ACC.SG 去.PRS.3SG | 聖仙.NOM.SG 水.ACC.SG 飲.PRS.3SG |
\\ft 人往森林去；聖仙飲水。`,
        walkthroughZh: 'UBC 入門先暫不套外連音，讓學習者專注辨認單字音節：`na-raḥ`（兩短音 + 止聲）、`mu-niḥ`（下方短 ु + 左側短 ि + 止聲）、`pi-ba-ti`（雙唇清不送氣 p、濁不送氣 b、齒音清不送氣 t，切忌將尾音 `-ti` 讀成現代印地語弱化音）。',
      },
    ],
    exercises: [
      {
        id: 'u01-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》拼讀練習一 p.27',
        readerPage: 27,
        kind: 'parse',
        linkedTopicZh: '元音附標與內含短 a 解碼',
        promptZh: '將下列北塔拼讀原題中的天城體詞彙轉寫為 IAST，並標出每個長元音（兩拍）：',
        stimulusScript: 'गगन · कमला · मुनिः · गुरुः · सीदति · केवलम्',
        answer: 'gagana · kamalā · muniḥ · guruḥ · sīdati · kevalam',
        answerTranslit: 'gagana · kamalā · muniḥ · guruḥ · sīdati · kevalam',
        explanationZh: '逐詞檢核：① गगन = gagana（三短 a，勿漏尾 a）；② कमला = kamalā（尾長 ā）；③ मुनिः = muniḥ（短 u + 短 i + visarga）；④ गुरुः = guruḥ（र + 短 u 寫在右側作 रु，長 ū 才作 रू！）；⑤ सीदति = sīdati（右側 ी 為長 ī，左側 ि 為短 i）；⑥ केवलम् = kevalam（頂斜 े 為永長 e，詞尾 म् 帶 virāma）。',
      },
      {
        id: 'u01-exer2',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第2課練習 p.16',
        readerPage: 16,
        kind: 'mcq',
        linkedTopicZh: '五處發音系統（Sthāna）與三擦音辨析',
        promptZh: '三個擦音 श (śa)、ष (ṣa)、स (sa) 依序對應哪三個發音部位？',
        options: [
          '硬腭音（tālavya）· 捲舌頂音（mūrdhanya）· 齒音（dantya）',
          '喉音 · 齒音 · 唇音',
          '捲舌音 · 硬腭音 · 喉音',
          '齒音 · 捲舌音 · 硬腭音',
        ],
        answer: '硬腭音（tālavya）· 捲舌頂音（mūrdhanya）· 齒音（dantya）',
        explanationZh: '依《雅言拾級》與《梵語寶典》部位對應：श (ś) 與 च 屬同位硬腭音；ष (ṣ) 與 ट 屬同位捲舌音；स (s) 與 त 屬同位齒音。這組對應正是第 5 課止聲連音與第 8 課輔音同化的語音依據。',
      },
      {
        id: 'u01-exer3',
        source: 'AVG',
        sourceRef: 'AVG Alphabet Study Book Vol.1 Drill',
        kind: 'transform',
        linkedTopicZh: 'IAST → 天城體拼寫轉換',
        promptZh: '將下列 IAST 詞彙寫成正確的天城體（特別注意 र + u/ū 與 क + ṛ 的附標形態）：',
        stimulusTranslit: 'rūpa · kṛṣi · gauḥ · devaḥ · phalam',
        answer: 'रूप · कृषि · गौः · देवः · फलम्',
        answerScript: 'रूप · कृषि · गौः · देवः · फलम्',
        answerTranslit: 'rūpa · kṛṣi · gauḥ · devaḥ · phalam',
        explanationZh: '① र + ऊ = रू（非 र के 下加，而是右腰帶鉤）；② क + ऋ = कृ（下方小 c 鉤）+ ष + इ = षि；③ ग + औ = गौ + ः；④ द + ए = दे；⑤ फ + ल + म् = फलम्。',
      },
      {
        id: 'u01-exer4',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》p.1',
        readerPage: 1,
        kind: 'mcq',
        linkedTopicZh: '元音與半元音對應（Svara ↔ Antaḥstha）',
        promptZh: '四個半元音 य (y)、र (r)、ल (l)、व (v) 依發音部位分別對應哪四個單純元音？',
        options: [
          'इ (i)、ऋ (ṛ)、ऌ (ḷ)、उ (u)',
          'अ (a)、इ (i)、उ (u)、ए (e)',
          'ए (e)、ओ (o)、ऐ (ai)、औ (au)',
          'आ (ā)、ई (ī)、ऊ (ū)、ऋ (ṛ)',
        ],
        answer: 'इ (i)、ऋ (ṛ)、ऌ (ḷ)、उ (u)',
        explanationZh: '硬腭 i↔y、捲舌 ṛ↔r、齒邊 ḷ↔l、雙唇 u↔v。熟記這四組一一對應，第 2 課的半元音連音（Yaṇ Sandhi）便能瞬間推導出來。',
      },
    ],
  },

  // =========================================================================
  // SA-U02: 天城體合字（Saṃyuktākṣara）、元音三階與基礎元音連音
  // grammarBlocks: [0] 天城體合字四大構造原則 [1] 元音三階強化
  // =========================================================================
  'sa-u02': {
    unitId: 'sa-u02',
    examples: [
      {
        id: 'u02-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》拼讀四·疊加字 p.21–24',
        readerPage: 22,
        script: 'अस्ति · धर्मः · प्रज्ञा · मोक्षः · शास्त्रम् · बुद्धः',
        translit: 'asti · dharmaḥ · prajñā · mokṣaḥ · śāstram · buddhaḥ',
        translationZh: '存在 · 正法 · 般若／智慧 · 解脫 · 論典 · 佛陀',
        analysisZh: '一次囊括四大合字類型：① 去豎橫接 स्त (sta)；② 頂鉤 repha र्म (rma)；③ 斜撇 rakāra प्र (pra) ＋ 特殊合字 ज्ञ (jña) 與 क्ष (kṣa) 與 त्र (tra)；④ 上下疊合 द्ध (ddha)。',
      },
      {
        id: 'u02-ex2',
        grammarBlockIndex: 0,
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L2 p.46–51',
        readerPage: 47,
        script: 'अग्निः · विद्या · द्वारम् · स्वर्गः · हृदयम् · ब्रह्मा',
        translit: 'agniḥ · vidyā · dvāram · svargaḥ · hṛdayam · brahmā',
        translationZh: '火 · 明智／知識 · 門 · 天界 · 心 · 梵天',
        analysisZh: 'Goldman 第 2 課高頻特殊合字：द्य (d+ya)、द्व (d+va)、हृ (h+ṛ，附標嵌在 ह 腹側)、ह्म (h+ma，म 掛於 ह 右下)。',
      },
      {
        id: 'u02-ex3',
        grammarBlockIndex: 1,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第3–4課 p.20–27',
        readerPage: 23,
        script: 'तथा + आगतः → तथागतः · महा + ऋषिः → महर्षिः · देव + ऐश्वर्यम् → देवैश्वर्यम्',
        translit: 'tathā + āgataḥ → tathāgataḥ · mahā + ṛṣiḥ → maharṣiḥ · deva + aiśvaryam → devaiśvaryam',
        translationZh: '如來 · 大仙人 · 天神之自在威力',
        analysisZh: '三階融合一次對照：① 同類長化 ā+ā→ā（如來）；② Guṇa 融合 ā+ṛ→ar（maharṣiḥ，r 寫作頂鉤 repha 覆在 ṣ 上）；③ Vṛddhi 融合 a+ai→ai。',
      },
      {
        id: 'u02-ex4',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》元音連聲 p.2',
        readerPage: 2,
        script: 'ते + अपि → तेऽपि · वने + इति → वन इति · तस्मै + अददात् → तस्मा अददात्',
        translit: 'te + api → te ʼpi · vane + iti → vana iti · tasmai + adadāt → tasmā adadāt',
        translationZh: '他們亦然 · 「在林中」云云 · 給予彼',
        analysisZh: '複元音（e/o/ai/au）的關鍵分流：詞尾 e/o 僅遇「短 a」時保留 e/o 並將 a 寫作省略符 ऽ（avagraha）；遇其餘元音則拆解為 ay/av 並脫落 y/v，留下 hiatus（vana iti）！',
      },
    ],
    readings: [
      {
        id: 'u02-tr1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》拼讀練習·緣起法頌 p.30',
        readerPage: 30,
        titleZh: '北塔讀本：緣起法頌（Pratītyasamutpāda-gāthā，合字與元音連音總檢閱）',
        linkedTopics: ['天城體合字解碼', 'Repha 與 Rakāra', '元音外連音'],
        rawGloss: `\\num (U2.B1)
\\ex 佛典最著名四句偈（北塔《梵語入門》p.30）
\\gla ये धर्मा हेतुप्रभवा हेतुं तेषां तथागतो ह्यवदत् ।
\\glb ye dharmā hetu-prabhavā hetuṃ teṣāṃ tathāgato hy=avadat |
\\glc REL.NOM.PL 法.NOM.PL 因-生起.NOM.PL 因.ACC.SG 彼等.GEN.PL 如來.NOM.SG 確-說.IPF.3SG |
\\ft 諸法從緣起，如來說是因。`,
        walkthroughZh: '本偈是檢驗第 2 課合字與元音連音的絕佳原典：① **धर्मा (dharmā)** 含頂鉤 repha（र्+म）；② **प्रभवा (prabhavā)** 含斜撇 rakāra（प्+र）；③ **ह्यवदत् (hy avadat)** = `hi + avadat` 的 **Yaṇ 半元音化**（i + a → ya，故 ह् + य = ह्य）；④ **तथागतः** = `tathā + āgataḥ`（同類元音合併）。',
        parallelText: {
          label: '藏譯緣起咒（rten ʼbrel snying po）',
          script: 'ཆོས་རྣམས་ཐམས་ཅད་རྒྱུ་ལས་བྱུང་། །དེ་རྒྱུ་དེ་བཞིན་གཤེགས་པས་གསུངས། །',
          translit: 'chos rnams thams cad rgyu las byung / de rgyu de bzhin gshegs pas gsungs /',
          isTibetan: true,
        },
      },
      {
        id: 'u02-tr2',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L3 p.58–63',
        readerPage: 60,
        titleZh: 'Goldman 第 3 課元音連音短句對讀',
        linkedTopics: ['同類元音合併', 'Guṇa / Vṛddhi 融合', 'Avagraha 省略符'],
        rawGloss: `\\num (U2.G1)
\\ex Goldman L3 · 元音連音實戰句
\\gla अत्रैव नद्याम् उदकं वर्ततेऽद्य ।
\\glb atraiva nadyām udakaṃ vartate=ʼdya |
\\glc 此處-正.ADV 河.LOC.SG 水.NOM.SG 存在.PRS.MID.3SG-今日 |
\\ft 今日就在這河中有水。`,
        walkthroughZh: '逐處拆解連音（padaccheda）：① `atra + eva` → **atraiva**（a + e → ai，Vṛddhi 融合）；② `nadī + ām` → **nadyām**（內部 Yaṇ 連音 ī → y）；③ `vartate + adya` → **vartate ʼdya**（詞尾 e 遇短 a，a 隱去標作 avagraha ऽ）。',
      },
    ],
    exercises: [
      {
        id: 'u02-exer1',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L3 Exercises p.76',
        readerPage: 76,
        kind: 'sandhi',
        linkedTopicZh: '元音外連音四大律實戰合成',
        promptZh: '依 Goldman 第 3 課練習，將下列 4 組詞合併為連音後的天城體與 IAST：',
        stimulusScript: '① राम + अस्ति  ② सूर्य + उदयः  ③ प्रति + एकम्  ④ वने + अपि',
        stimulusTranslit: '① rāma + asti  ② sūrya + udayaḥ  ③ prati + ekam  ④ vane + api',
        answer: '① रामास्ति ② सूर्योदयः ③ प्रत्येकम् ④ वनेऽपि',
        answerScript: '① रामास्ति · ② सूर्योदयः · ③ प्रत्येकम् · ④ वनेऽपि',
        answerTranslit: '① rāmāsti · ② sūryodayaḥ · ③ pratyekam · ④ vane ʼpi',
        explanationZh: '① a + a → ā（Savarṇa-dīrgha）；② a + u → o（Guṇa）；③ i + e → ye（Yaṇ 半元音化，त् + य = त्य）；④ e + a → e ʼ（Avagraha，短 a 脫落）。',
      },
      {
        id: 'u02-exer2',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第4課斷詞練習 p.28',
        readerPage: 28,
        kind: 'sandhi',
        linkedTopicZh: '反向斷詞（Padaccheda 還原連音）',
        promptZh: '將下列已連音的詞串還原為原始單詞（Padaccheda）：',
        stimulusScript: '① यद्यपि  ② तथेति  ③ साध्वेतत्  ④ सर्वैश्वर्यम्',
        stimulusTranslit: '① yadyapi  ② tatheti  ③ sādhvetat  ④ sarvaiśvaryam',
        answer: '① yadi + api  ② tathā + iti  ③ sādhu + etat  ④ sarva + aiśvaryam',
        answerTranslit: '① yadi + api  ② tathā + iti  ③ sādhu + etat  ④ sarva + aiśvaryam',
        explanationZh: '① 遇 dy + a 想到 i 變 y → `yadi + api`（即使）；② 遇 e 想到 ā + i → `tathā + iti`（如是云）；③ 遇 dhv + e 想到 u 變 v → `sādhu + etat`（此善）；④ 遇 ai 想到 a + ai → `sarva + aiśvaryam`（一切自在）。',
      },
      {
        id: 'u02-exer3',
        source: 'AVG',
        sourceRef: 'AVG Alphabet Study Book Vol.2 · Arṇanidhi p.5',
        kind: 'mcq',
        linkedTopicZh: '特殊合字辨識（क्ष / ज्ञ / द्य / ह्म）',
        promptZh: '天城體合字「ज्ञ」（如 प्रज्ञा prajñā「般若」）是由哪兩個輔音疊合而成的？',
        stimulusScript: 'ज्ञ',
        options: ['ज् + ञ (j + ña)', 'ग् + न (g + na)', 'त् + र (t + ra)', 'क् + ष (k + ṣa)'],
        answer: 'ज् + ञ (j + ña)',
        explanationZh: 'ज्ञ 由硬腭濁塞音 ज् (j) ＋ 硬腭鼻音 ञ (ña) 合成，古典梵語正音讀作 jña（注意不可依現代印地語俗音讀成 gya）。',
      },
      {
        id: 'u02-exer4',
        source: 'UBC',
        sourceRef: 'UBC Sanskrit L3 Gradation Drill',
        kind: 'transform',
        linkedTopicZh: '元音三階強化（Simple → Guṇa → Vṛddhi）',
        promptZh: '寫出詞根元音 `i`, `u`, `ṛ` 的 Guṇa（德階）與 Vṛddhi（增階），並舉出對應的動詞／衍生詞例：',
        stimulusTranslit: '√nī (引導) · √bhū (成為) · √smṛ (憶念)',
        answer: 'i→e→ai (nayati/nāyaka) · u→o→au (bhavati/bhāva) · ṛ→ar→ār (smarati/smārta)',
        answerTranslit: '√nī → ne+a → nayati (Guṇa) / nāyaka (Vṛddhi) · √bhū → bho+a → bhavati / bhāva · √smṛ → smar+a → smarati / smārta',
        explanationZh: '元音強化決定了整個梵語的詞族面貌：√nī 德化為 ne-（接 -a 變 naya-），增化為 nai-（接 -aka 變 nāyaka「導師」）；√bhū 德化為 bho-（bhavati），增化為 bhau-（bhāva「存在／法性」）。',
      },
    ],
  },

  // =========================================================================
  // SA-U03: 第一個梵語句子：第 1 類動詞現在式與 -a 詞幹主／賓格
  // grammarBlocks: [0] Subanta vs Tiṅanta [1] 第1類動詞 [2] 陽中性-a主賓格
  // =========================================================================
  'sa-u03': {
    unitId: 'sa-u03',
    examples: [
      {
        id: 'u03-ex1',
        grammarBlockIndex: 0,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第5課 p.35',
        readerPage: 35,
        script: 'पण्डितः निबन्धं पठति । पण्डितः सुजनः अस्ति ।',
        translit: 'paṇḍitaḥ nibandhaṃ paṭhati | paṇḍitaḥ sujanaḥ asti |',
        translationZh: '學者閱讀文章。學者是位善人。',
        analysisZh: '羅鴻第 5 課經典對照句：前句為標準 SOV（主格 paṇḍitaḥ + 賓格 nibandham + 限定動詞 paṭhati）；後句為繫表結構，主語與表語 sujanaḥ 雙雙採主格一致！',
      },
      {
        id: 'u03-ex2',
        grammarBlockIndex: 1,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第1課 p.49–51',
        readerPage: 51,
        script: 'अद्य जीवामः । यदा धावथ तदा पतथ ।',
        translit: 'adya jīvāmaḥ | yadā dhāvatha tadā patatha |',
        translationZh: '今日我們活著。你們何時奔跑，彼時便跌倒。',
        analysisZh: '北塔第 1 課原句：① √jīv 詞根元音長 ī 不再德化，第一人稱複數 `-maḥ` 前主題元音拉長為 `-ā-` → `jīvāmaḥ`；② `dhāvatha` / `patatha` 為第二人稱複數（2PL），不需顯性主語代詞。',
      },
      {
        id: 'u03-ex3',
        grammarBlockIndex: 1,
        source: 'Columbia',
        sourceRef: 'Columbia L2–L3 Present Active',
        script: 'सदा देवान् स्मरामः । पुत्रो जलं पिबति ।',
        translit: 'sadā devān smarāmaḥ | putro jalaṃ pibati |',
        translationZh: '我們恆常憶念諸天。兒子飲水。',
        analysisZh: '展示兩個第 1 類變形規律：① √smṛ → ṛ 德化為 ar → `smara-`（+ āmaḥ → smarāmaḥ）；② √pā（飲）採不規則現在幹 `piba-` → `pibati`！',
      },
      {
        id: 'u03-ex4',
        grammarBlockIndex: 2,
        source: 'Maurer',
        sourceRef: 'Maurer《The Sanskrit Language》L1–L2',
        script: 'द्वौ मानवौ एकं निबन्धं पठतः । फले पततः ।',
        translit: 'dvau mānavau ekaṃ nibandhaṃ paṭhataḥ | phale patataḥ |',
        translationZh: '那兩個人讀一本書。兩枚果實落下。',
        analysisZh: '對比陽性與中性雙數主格：陽性 `-a` 詞幹雙數為 `-au`（dvau mānavau），中性 `-a` 詞幹雙數為 `-e`（phale），兩者皆須配動詞第三人稱雙數 `-taḥ`（paṭhataḥ / patataḥ）！',
      },
      {
        id: 'u03-ex5',
        grammarBlockIndex: 2,
        source: 'AVG',
        sourceRef: 'AVG Basic Structure Topic II',
        script: 'नराः फलानि खादन्ति । बालकाः ग्रामं गच्छन्ति ।',
        translit: 'narāḥ phalāni khādanti | bālakāḥ grāmaṃ gacchanti |',
        translationZh: '人們吃諸果實。童子們前往村莊。',
        analysisZh: '陽性複數主格 `-āḥ`（narāḥ, bālakāḥ）vs. 中性複數賓格 `-āni`（phalāni）；移動動詞 `gacchanti` 直接以賓格 `grāmam` 表示目的地。',
      },
    ],
    readings: [
      {
        id: 'u03-tr1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第2課翻譯課文 p.55',
        readerPage: 55,
        titleZh: '北塔第 2 課連貫短句讀本（-a 詞幹主賓格 × 第 1 類動詞）',
        linkedTopics: ['第 1 類動詞現在式', '陽／中性 -a 詞幹主格與賓格', '移動動詞配賓格'],
        rawGloss: `\\num (U3.B1)
\\ex 北塔《梵語入門》第 2 課精選句組 (p.55)
\\gla सदा देवान् स्मरन्ति । नृपौ जयतः । नरः फलं यच्छति ।
\\glb sadā devān smaranti | nṛpau jayataḥ | naraḥ phalaṃ yacchati |
\\glc 恆常.ADV 天神.ACC.PL 憶念.PRS.3PL | 王.NOM.DU 戰勝.PRS.3DU | 人.NOM.SG 果實.ACC.SG 給予.PRS.3SG |
\\ft （眾人）恆常憶念諸天；兩位國王獲勝；此人施予果實。`,
        walkthroughZh: '北塔第 2 課把三種數（單／雙／複）與特殊第 1 類詞幹一次練齊：① `devān`（陽性複數賓格 `-ān`）；② `nṛpau`（陽性雙數主格 `-au`）配 `jayataḥ`（√ji → je + a → jaya-，3DU `-taḥ`）；③ `yacchati` 為詞根 √yam（給予）的特殊現在幹 `yaccha-`（與 √gam → gaccha- 平行記憶）。',
      },
      {
        id: 'u03-tr2',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第5–6課 p.35–39',
        readerPage: 39,
        titleZh: '羅鴻《雅言拾級》名謂句與格性數一致示範',
        linkedTopics: ['主格表語一致', '中性複數 -āni', '零繫詞與 √as'],
        rawGloss: `\\num (U3.L1)
\\ex 羅鴻《雅言拾級》p.35 經典例句
\\gla काव्यानि शास्त्राणि च सूत्राणि भाष्याणि च संस्कृतवाङ्मयं विविधम् अस्ति ।
\\glb kāvyāni śāstrāṇi ca sūtrāṇi bhāṣyāṇi ca saṃskṛta-vāṅmayaṃ vividham asti |
\\glc 詩歌.NOM.PL.N 論典.NOM.PL.N 與 經.NOM.PL.N 註釋.NOM.PL.N 與 梵語-文獻.NOM.SG.N 豐富多樣.NOM.SG.N 是.PRS.3SG |
\\ft 詩歌、論典、經與註釋——梵語文獻包羅萬象。`,
        walkthroughZh: '留意中性複數的精細變化：`kāvyāni`、`bhāṣyāṇi` 作 `-āni`，而 `śāstrāṇi`、`sūtrāṇi` 因詞幹含捲舌音 `r`，後方的 `n` 自動捲舌化為 `ṇ`（`-āṇi`，預告第 5 課頂化律）！',
      },
    ],
    exercises: [
      {
        id: 'u03-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第1課翻譯練習 p.51',
        readerPage: 51,
        kind: 'translate_to_zh',
        linkedTopicZh: '第 1 類動詞現在式人稱與數辨識',
        promptZh: '依北塔作業四步驟（拆詞 → 詞法分析 → 翻譯），翻譯下列原題句子：',
        stimulusScript: '① तत्र वसावः ।  ② कदा फलानि यच्छथ ।  ③ यत्र वसन्ति तत्र वदन्ति ।',
        stimulusTranslit: '① tatra vasāvaḥ |  ② kadā phalāni yacchatha |  ③ yatra vasanti tatra vadanti |',
        answer: '① 我們兩人住在那裡。 ② 你們何時給予諸果實？ ③ 他們住在哪裡，就在哪裡說話。',
        answerTranslit: '① vasāvaḥ (√vas 1DU) ② yacchatha (√yam 2PL) ③ vasanti / vadanti (3PL)',
        explanationZh: '① `vasāvaḥ` = √vas + ā + vaḥ（1DU「我們兩人」）；② `phalāni` 為中性複數賓格，`yacchatha` = √yam 2PL「你們（三人以上）給予」；③ `yatra ... tatra ...` 構成「在哪裡……就在那裡……」關聯結構。',
      },
      {
        id: 'u03-exer2',
        source: 'Maurer',
        sourceRef: 'Maurer L1–L2 English-to-Sanskrit Drill',
        kind: 'translate_to_target',
        linkedTopicZh: '陽／中性 -a 主賓格與 SOV 造句',
        promptZh: '將中文／英文句譯為梵語（注意 SOV 語序與主／賓格詞尾）：「兩位國王看見大象，並前往城市。」(The two kings see the elephant and go to the city.)',
        answer: 'नृपौ गजं पश्यतः नगरं च गच्छतः ।',
        answerScript: 'नृपौ गजं पश्यतः नगरं च गच्छतः ।',
        answerTranslit: 'nṛpau gajaṃ paśyataḥ nagaraṃ ca gacchataḥ |',
        explanationZh: '主語「兩位國王」= `nṛpau`（NOM.DU.M）；賓語「大象」= `gajam`（ACC.SG.M，輔音前作 gajaṃ）；√dṛś 的現在幹為 `paśya-`（3DU `paśyataḥ`）；「城市」`nagaram`（中性 ACC.SG）作 `gacchataḥ` 的目的地；連詞 `ca` 置於第二分句第二詞之後。',
      },
      {
        id: 'u03-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia L2–L3 Morphology Quiz',
        kind: 'mcq',
        linkedTopicZh: '第 1 類動詞詞幹 Guṇa 變化辨析',
        promptZh: '詞根 √नी (nī「引導」) 依第 1 類規則構成第三人稱單數現在式主動，正確形式為？',
        options: ['नयति nayati', 'नीति nīti', 'नेति neti', 'नायति nāyati'],
        answer: 'नयति nayati',
        explanationZh: '√nī 先行 Guṇa 強化為 `ne-`，再加主題元音 `-a-`，觸發內部連音 `e + a → aya`，接詞尾 `-ti` 得 `nayati`！（`nāyati` 是錯誤的 Vṛddhi 強化；`nīti` 是名詞「策略／倫理」）。',
      },
      {
        id: 'u03-exer4',
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #1 gaja / #2 phala',
        readerPage: 2,
        kind: 'transform',
        linkedTopicZh: '陽／中性 -a 詞幹主賓格單雙複轉換',
        promptZh: '將 `गजः`（陽，大象）與 `गृहम्`（中，房屋）分別寫出「主格雙數、賓格複數」：',
        stimulusScript: 'गज (m.) · गृह (n.)',
        answer: 'गजौ / गजान् · गृहे / गृहाणि',
        answerScript: 'गजौ, गजान् · गृहे, गृहाणि',
        answerTranslit: 'gajau, gajān · gṛhe, gṛhāṇi',
        explanationZh: '陽性 `gaja`：雙主 `gajau`、複賓 `gajān`；中性 `gṛha`：雙主 `gṛhe`、複賓因詞根含元音 `ṛ` 觸發頂化律，`-āni` 變成 `-āṇi` → `gṛhāṇi`！',
      },
    ],
  },

  // =========================================================================
  // SA-U04: 八格全覽（Kāraka ↔ Vibhakti）與第 4／6／10 類有主題動詞
  // grammarBlocks: [0] Kāraka與八格 [1] 有主題動詞全四類 (1,4,6,10)
  // =========================================================================
  'sa-u04': {
    unitId: 'sa-u04',
    examples: [
      {
        id: 'u04-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第3課 p.56–61',
        readerPage: 61,
        script: 'मार्गेण ग्रामं गच्छावः । नृपाय नरो मार्गं दिशति ।',
        translit: 'mārgeṇa grāmaṃ gacchāvaḥ | nṛpāya naro mārgaṃ diśati |',
        translationZh: '我們兩人沿著道路前往村莊。那人向國王指明道路。',
        analysisZh: '精準示範兩大斜格：① **具格（3rd, Karaṇa）** `mārgeṇa`（因詞幹含 r，`-ena → -eṇa`）表途徑／工具；② **與格（4th, Sampradāna）** `nṛpāya` 表動作的間接受益者（「向國王」）。',
      },
      {
        id: 'u04-ex2',
        grammarBlockIndex: 0,
        source: 'AVG',
        sourceRef: 'AVG Basic Structure Topic III (Kārakam p.15–30)',
        readerPage: 22,
        script: 'वृक्षात् फलं पतति । रामस्य पुत्रः गृहे तिष्ठति ।',
        translit: 'vṛkṣāt phalaṃ patati | rāmasya putraḥ gṛhe tiṣṭhati |',
        translationZh: '果實從樹上落下。羅摩的兒子待在家中。',
        analysisZh: 'AVG 行為要素（Kāraka）核心對照：① **從格（5th, Apādāna 分離起點）** `vṛkṣāt`；② **屬格（6th, Sambandha 非行為要素，僅表名詞間領屬）** `rāmasya`；③ **位格（7th, Adhikaraṇa 處所）** `gṛhe`。',
      },
      {
        id: 'u04-ex3',
        grammarBlockIndex: 1,
        source: 'Maurer',
        sourceRef: 'Maurer《The Sanskrit Language》L3–L4',
        script: 'मुनिः क्रुध्यति (IV) · बालकः लेखं लिखति (VI) · गुरुः धर्मं कथयति (X)',
        translit: 'muniḥ krudhyati (IV) · bālakaḥ lekhaṃ likhati (VI) · guruḥ dharmaṃ kathayati (X)',
        translationZh: '聖仙發怒（4類）· 童子寫信（6類）· 上師宣說正法（10類）',
        analysisZh: '四類有主題動詞一眼辨認：① 第 4 類：不強化詞根 + `-ya-`（`krudh-ya-ti`）；② 第 6 類：不強化詞根 + `-a-`（`likh-a-ti`，若屬第 1 類本會德化為 *lekhati）；③ 第 10 類：強化詞根 + `-aya-`（`kath-aya-ti`）。',
      },
      {
        id: 'u04-ex4',
        grammarBlockIndex: 1,
        source: 'Columbia',
        sourceRef: 'Columbia L4–L5 Thematic Classes',
        script: 'नराः क्षेत्राणि लाङ्गलैः कर्षन्ति (VI) । चोराः धनं चोरयन्ति (X) ।',
        translit: 'narāḥ kṣetrāṇi lāṅgalaiḥ karṣanti (VI) | corāḥ dhanaṃ corayanti (X) |',
        translationZh: '人們用犁耕種田地。盜賊偷竊財物。',
        analysisZh: '具格複數 `-aiḥ`（`lāṅgalaiḥ` 用諸犁）配第 6 類 `√kṛṣ → kṛṣati / karṣati`，以及第 10 類 `√cur → corayati`（u 德化為 o + `-aya-`）。',
      },
    ],
    readings: [
      {
        id: 'u04-tr1',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L5 Memorize Verse p.120',
        readerPage: 120,
        titleZh: 'Goldman 經典八格總背誦偈：《護持羅摩頌》（一首詩含盡 -a 詞幹全部八格！）',
        linkedTopics: ['陽性 -a 詞幹八格全景', 'Kāraka 與 Vibhakti 對應', '呼格 Vocative'],
        rawGloss: `\\num (U4.G1)
\\ex Goldman p.120 (Rāmarakṣāstotra) · 陽性 -a 八格依次登場
\\gla रामो राजमणिः सदा विजयते रामं रमेशं भजे । रामेणाभिहता निशाचरचमू रामाय तस्मै नमः ॥
\\glb rāmo rāja-maṇiḥ sadā vijayate rāmaṃ rameśaṃ bhaje | rāmeṇābhihatā niśācara-camū rāmāya tasmai namaḥ ||
\\glc 羅摩.NOM.SG 王中寶.NOM.SG 恆常 勝.PRS.MID.3SG 羅摩.ACC.SG 吉祥主.ACC.SG 禮事.PRS.MID.1SG | 羅摩.INS.SG-擊破.PPP.F 羅剎-軍.NOM.SG.F 羅摩.DAT.SG 彼.DAT.SG 禮敬 ||
\\ft 羅摩王中寶恆常得勝（1主格），我禮事羅摩吉祥主（2賓格）；羅剎軍陣為羅摩所破（3具格），頂禮彼羅摩（4與格）！`,
        walkthroughZh: 'Goldman 刻意要求學生背誦這首流傳千年的語法記憶偈——前半偈依序出現第 1–4 格：`rāmaḥ`（主格）→ `rāmam`（賓格）→ `rāmeṇa`（具格，頂化 `-eṇa`！）→ `rāmāya`（與格，配 `namaḥ` 必用與格）。後半偈續接第 5–8 格：`rāmāt`（從格：無更勝於羅摩之歸處）、`rāmasya`（屬格：我為羅摩之僕）、`rāme`（位格：心常安住於羅摩）、`he rāma`（呼格：喔羅摩，救度我！）。',
      },
      {
        id: 'u04-tr2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第3課翻譯課文 p.61',
        readerPage: 61,
        titleZh: '北塔第 3 課：多格並用與第 6 類動詞短篇',
        linkedTopics: ['八格實戰辨析', '第 6 類動詞', '具格表伴隨與工具'],
        rawGloss: `\\num (U4.B1)
\\ex 北塔《梵語入門》p.61 精選句組
\\gla नरः पुत्रेण मार्गे गच्छति । धनेन सुखम् इच्छन्ति । हस्तयोः फले तिष्ठतः ।
\\glb naraḥ putreṇa mārge gacchati | dhanena sukham icchanti | hastayoḥ phale tiṣṭhataḥ |
\\glc 人.NOM.SG 兒子.INS.SG 道.LOC.SG 行.PRS.3SG | 財富.INS.SG 安樂.ACC.SG 欲求.PRS.3PL | 手.LOC.DU 果實.NOM.DU 在.PRS.3DU |
\\ft 父親偕兒子行於道上；人們欲藉財富求安樂；兩枚果實位於雙手之中。`,
        walkthroughZh: '三個經典語法要點：① `putreṇa` 具格（頂化）表「與…同行」（可不加 saha）；② `icchanti` 是第 6 類 `√iṣ`（希求）的特殊現在幹 `iccha-`；③ `hastayoḥ` 是陽性雙數位格（`-ayoḥ`），搭配中性雙數主格 `phale` 與雙數動詞 `tiṣṭhataḥ`！',
      },
    ],
    exercises: [
      {
        id: 'u04-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第3課翻譯練習 p.61',
        readerPage: 61,
        kind: 'translate_to_zh',
        linkedTopicZh: '具／與／從／位格綜合翻譯',
        promptZh: '分析每個名詞的格位與數，並翻譯下列北塔第 3 課原題：',
        stimulusScript: '① धनानि गृहेषु गूहन्ति ।  ② जलं हस्तेन स्पृशसि ।  ③ सुखेनेह गृहे तिष्ठति पुत्रः ।',
        stimulusTranslit: '① dhanāni gṛheṣu gūhanti |  ② jalaṃ hastena spṛśasi |  ③ sukheneha gṛhe tiṣṭhati putraḥ |',
        answer: '① 他們把財富藏在屋子裡。 ② 你用手觸碰水。 ③ 兒子安樂地待在這屋子裡。',
        answerTranslit: '① gṛheṣu (LOC.PL.N) ② hastena (INS.SG.M) ③ sukhena + iha → sukheneha',
        explanationZh: '① `gṛheṣu`（位格複數，e 後 s 捲舌作 ṣu）；② `spṛśasi` 為第 6 類 `√spṛś` 2SG；③ `sukhena` 具格作副詞用（「安樂地」），與 `iha` 發生 Guṇa 連音 `a+i→e` 成 `sukheneha`！',
      },
      {
        id: 'u04-exer2',
        source: 'AVG',
        sourceRef: 'AVG Basic Structure Topic III Kāraka Drill p.34',
        readerPage: 34,
        kind: 'mcq',
        linkedTopicZh: 'Kāraka（行為要素）vs. 屬格（Ṣaṣṭhī）',
        promptZh: '依波你尼語法與 AVG 教材，為何八格之中「屬格（6th, Ṣaṣṭhī）」與「呼格（Vocative）」不被列為六大 Kāraka（行為要素）？',
        options: [
          '因為屬格只連結「名詞與名詞」的領屬關係，不直接與動詞行為發生支配關係',
          '因為屬格在古典梵語中幾乎不用',
          '因為屬格只能用於複數名詞',
          '因為屬格在連音中會自動消失',
        ],
        answer: '因為屬格只連結「名詞與名詞」的領屬關係，不直接與動詞行為發生支配關係',
        explanationZh: 'Kāraka 的定義是「直接促成動詞行為（kriyā）的參與者」（施事、受事、工具、領受、分離、處所）；屬格（sambandha）修飾的是另一名詞（如「王之子」），呼格則是呼喚語，故不在六大 Kāraka 之列。',
      },
      {
        id: 'u04-exer3',
        source: 'Maurer',
        sourceRef: 'Maurer L4 Verb Class Identification',
        kind: 'mcq',
        linkedTopicZh: '有主題四類動詞（1 / 4 / 6 / 10）辨認',
        promptZh: '以下四個限定動詞中，哪一個屬於「第 10 類（Curādi，-aya-）」？',
        options: ['चिन्तयति cintayati（思考）', 'तुष्यति tuṣyati（滿足）', 'लिखति likhati（書寫）', 'बोधति bodhati（覺悟）'],
        answer: 'चिन्तयति cintayati（思考）',
        explanationZh: '`cintayati`（√cint + aya + ti）為第 10 類；`tuṣyati`（-ya-）為第 4 類；`likhati`（弱根 + -a-）為第 6 類；`bodhati`（√budh 德化為 bodh- + -a-）為第 1 類。',
      },
      {
        id: 'u04-exer4',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第7–8課釋讀練習 p.52',
        readerPage: 52,
        kind: 'translate_to_target',
        linkedTopicZh: '格位組句練習（從格＋與格＋具格）',
        promptZh: '將下句譯為梵語：「學生為求知識，從村莊步行前往上師的住所。」（提示：śiṣya 學生, jñāna 知識, grāma 村, guru 上師, gṛha 住所）',
        answer: 'शिष्यः ज्ञानाय ग्रामात् गुरोः गृहं गच्छति ।',
        answerScript: 'शिष्यः ज्ञानाय ग्रामात् गुरोः गृहं गच्छति ।',
        answerTranslit: 'śiṣyaḥ jñānāya grāmāt guroḥ gṛhaṃ gacchati |',
        explanationZh: '「為求知識」用目的與格 `jñānāya`（4th）；「從村莊」用分離從格 `grāmāt`（5th）；「上師的」用屬格 `guroḥ`（若暫用 -a 詞幹 ācārya 則作 `ācāryasya`）；目的地用賓格 `gṛham`。',
      },
    ],
  },

  // =========================================================================
  // SA-U05: 止聲連音（Visarga Sandhi）、頂化規則與陰性 -ā 詞幹
  // grammarBlocks: [0] 止聲連音三步決策樹 [1] 內部頂化律
  // =========================================================================
  'sa-u05': {
    unitId: 'sa-u05',
    examples: [
      {
        id: 'u05-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第5課 visarga 連聲 p.65–66',
        readerPage: 65,
        script: 'रामः + गच्छति → रामो गच्छति · रामः + अपि → रामोऽपि · रामः + इति → राम इति',
        translit: 'rāmaḥ + gacchati → rāmo gacchati · rāmaḥ + api → rāmo ʼpi · rāmaḥ + iti → rāma iti',
        translationZh: '羅摩前往 · 羅摩亦然 · 「羅摩」云云',
        analysisZh: '精準示範 `-aḥ` 的三條關鍵出口：① 遇濁輔音 → `-o`；② 遇短 `a-` → `-o ʼ-`（加省略符）；③ 遇其餘元音（i/u/e/ā 等）→ 止聲脫落留 hiatus（`rāma iti`，不可再合併成 *rāmeti）！',
      },
      {
        id: 'u05-ex2',
        grammarBlockIndex: 0,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》止聲連聲表 p.2',
        readerPage: 2,
        script: 'देवाः + गच्छन्ति → देवा गच्छन्ति · मुनिः + वदति → मुनिर्वदति · रामः + च → रामश्च',
        translit: 'devāḥ + gacchanti → devā gacchanti · muniḥ + vadati → munir vadati · rāmaḥ + ca → rāmaś ca',
        translationZh: '諸天前往 · 聖仙說 · 羅摩與……',
        analysisZh: '① `-āḥ` 遇任何濁音（元音或濁輔音）一律脫落止聲（`devā gacchanti`）；② 非 `a/ā` 元音後的 `-ḥ` 遇濁音一律變 `-r`（`munir vadati`，唯遇 `r-` 則脫落並拉長前元音：`muniḥ + rājā → munī rājā`）；③ 遇清塞音 c/ṭ/t 變同部位清擦音 ś/ṣ/s（`rāmaś ca`）。',
      },
      {
        id: 'u05-ex3',
        grammarBlockIndex: 1,
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L3 & L5 p.70, 114',
        readerPage: 114,
        script: 'रामेण (rāmeṇa) vs. देवेन (devena) · पुष्पाणि (puṣpāṇi) vs. फलानि (phalāni)',
        translit: 'rāmeṇa vs. devena · puṣpāṇi vs. phalāni',
        translationZh: '以羅摩 vs. 以天神 · 諸花 vs. 諸果',
        analysisZh: '內部 n→ṇ 頂化律（ṇatva）：前有 `r/ṛ/ṝ/ṣ`，中間無硬腭、捲舌或齒音阻隔，且 `n` 後接元音/n/m/y/v，即頂化！`rāmeṇa` 與 `puṣpāṇi` 皆符合，而 `ratnena` 因中間有齒音 `t` 阻隔故維持 `n`！',
      },
      {
        id: 'u05-ex4',
        grammarBlockIndex: 1,
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #3 senā · UBC L5 (-ā stems)',
        readerPage: 4,
        script: 'विद्या ददाति विनयम् । सीतायाः कथां शृणोमि । कन्यायां दया वर्तते ।',
        translit: 'vidyā dadāti vinayam | sītāyāḥ kathāṃ śṛṇomi | kanyāyāṃ dayā vartate |',
        translationZh: '明智生謙遜。我聆聽悉多的故事。慈悲存於少女心中。',
        analysisZh: '陰性 `-ā` 詞幹（senā 型）三大標誌形態：主格單數無 `-ḥ`（`vidyā`, `dayā`）；從／屬格單數同為 `-āyāḥ`（`sītāyāḥ`）；位格單數 `-āyām`（`kanyāyām`）；呼格單數為 `-e`（`sīte!`）。',
      },
    ],
    readings: [
      {
        id: 'u05-tr1',
        source: 'UBC',
        sourceRef: 'UBC Sanskrit L5 (-ā Stems & Visarga Sandhi)',
        titleZh: 'UBC 第 5 課箴言與陰性 -ā 詞幹精讀',
        linkedTopics: ['陰性 -ā 詞幹', '止聲連音', '頂化律'],
        rawGloss: `\\num (U5.U1)
\\ex 傳統格言（UBC L5 · Hitopadeśa 導讀）
\\gla विद्या ददाति विनयं विनयाद् याति पात्रताम् ।
\\glb vidyā dadāti vinayaṃ vinayād yāti pātratām |
\\glc 學問.NOM.SG.F 給予.PRS.3SG 謙遜.ACC.SG.M 謙遜.ABL.SG.M 達致.PRS.3SG 堪任資格.ACC.SG.F |
\\ft 學問生發謙遜，由謙遜而臻於堪任之器量。`,
        walkthroughZh: '兩個陰性 `-ā` 詞幹前後呼應：`vidyā`（NOM.SG.F，無止聲！）作主語，`pātratām`（抽象名詞後綴 `-tā` 必為陰性 `-ā` 詞幹，ACC.SG.F 作 `-ām`）作賓語；中間 `vinayāt + yāti → vinayād yāti` 亦順帶展現詞尾清塞音 `-t` 遇濁半元音 `y-` 濁化為 `-d`。',
      },
      {
        id: 'u05-tr2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第5課翻譯課文 p.67',
        readerPage: 67,
        titleZh: '北塔第 5 課：止聲連音實戰句組',
        linkedTopics: ['止聲連音 -aḥ / -āḥ / -iḥ', '內部頂化律'],
        rawGloss: `\\num (U5.B1)
\\ex 北塔《梵語入門》p.67 連音與語法讀本
\\gla कवयो धने लुभ्यन्ति । ऋषिः सूक्तानि पश्यति । नृपश्च सेनायाः बलम् इच्छति ।
\\glb kavayo dhane lubhyanti | ṛṣiḥ sūktāni paśyati | nṛpaś=ca senāyāḥ balam icchati |
\\glc 詩人.NOM.PL 財富.LOC.SG 貪戀.PRS.3PL | 仙人.NOM.SG 讚歌.ACC.PL 見.PRS.3SG | 王.NOM.SG-與 軍隊.GEN.SG.F 力量.ACC.SG 欲求.PRS.3SG |
\\ft 詩人們貪戀財富；仙人見諸讚歌；國王亦渴求軍隊之力。`,
        walkthroughZh: '三處止聲一次驗證：① `kavayaḥ + dh- → kavayo dh-`（-aḥ 遇濁輔音變 -o）；② `ṛṣiḥ + s- → ṛṣiḥ s-`（遇清擦音保持 ḥ）；③ `nṛpaḥ + ca → nṛpaś ca`（遇硬腭清塞音 c 變硬腭清擦音 ś）；④ `senāyāḥ` 為陰性 `-ā` 屬格單數。',
      },
    ],
    exercises: [
      {
        id: 'u05-exer1',
        source: 'Maurer',
        sourceRef: 'Maurer L5–L6 Visarga Sandhi Drill',
        kind: 'sandhi',
        linkedTopicZh: '止聲連音全分流實戰',
        promptZh: '將下列 5 組詞依止聲連音律合併：',
        stimulusScript: '① देवः + वदति  ② देवाः + अत्र  ③ गुरुः + गच्छति  ④ मुनिः + रामः  ⑤ बालः + तत्र',
        stimulusTranslit: '① devaḥ + vadati  ② devāḥ + atra  ③ guruḥ + gacchati  ④ muniḥ + rāmaḥ  ⑤ bālaḥ + tatra',
        answer: '① देवो वदति ② देवा अत्र ③ गुरुर्गच्छति ④ मुनी रामः ⑤ बालस्तत्र',
        answerScript: '① देवो वदति · ② देवा अत्र · ③ गुरुर्गच्छति · ④ मुनी रामः · ⑤ बालस्तत्र',
        answerTranslit: '① devo vadati · ② devā atra · ③ gurur gacchati · ④ munī rāmaḥ · ⑤ bālas tatra',
        explanationZh: '① -aḥ + 濁輔音 → -o；② -āḥ + 元音 → 脫落 ḥ 留 hiatus（devā atra）；③ -uḥ + 濁音 → -ur（repha 覆於 ग 上）；④ -iḥ + r- → 脫落 ḥ 並補償拉長短 i 為長 ī（munī rāmaḥ，超高頻考點！）；⑤ -ḥ + 齒音 t → -s（bālas tatra）。',
      },
      {
        id: 'u05-exer2',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》p.3 頂化檢驗',
        readerPage: 3,
        kind: 'mcq',
        linkedTopicZh: '內部頂化律（ṇatva 阻隔輔音判定）',
        promptZh: '以下哪一個具格單數形式「不會」發生 n → ṇ 頂化？',
        options: ['रत्नेन ratnena（以寶珠）', 'रामेण rāmeṇa（以羅摩）', 'पुरुषेण puruṣeṇa（以士夫）', 'कृष्णेन kṛṣṇena → 注意詞幹本身已含 ṇ'],
        answer: 'रत्नेन ratnena（以寶珠）',
        explanationZh: '依 Stenzler §45 頂化阻隔表：`ratna` 雖然開頭有 `r`，但 `r` 與 `n` 之間隔著**齒音 `t`**，齒音會中斷舌尖捲舌狀態，因此 `ratnena` 維持齒鼻音 `n`！而 `rāmeṇa`（間夾唇音 m）與 `puruṣeṇa`（ṣ 直接觸發）皆無阻隔，必頂化。',
      },
      {
        id: 'u05-exer3',
        source: 'Goldman',
        sourceRef: 'Goldman L5 Exercises p.119',
        readerPage: 119,
        kind: 'translate_to_target',
        linkedTopicZh: '陰性 -ā 詞幹斜格與止聲連音造句',
        promptZh: '譯為梵語（請套用止聲連音）：「大仙人對少女（kanyā）述說（√kath, X）那則故事（kathā）。」',
        answer: 'महर्षिः कन्यायै कथां कथयति ।',
        answerScript: 'महर्षिः कन्यायै कथां कथयति ।',
        answerTranslit: 'maharṣiḥ kanyāyai kathāṃ kathayati |',
        explanationZh: '「大仙人」= `mahā + ṛṣiḥ → maharṣiḥ`；「對少女」用陰性 -ā 與格單數 `-āyai` → `kanyāyai`；「故事」用陰性賓格單數 `kathām`（輔音前作 `kathāṃ`）；動詞第 10 類 `kathayati`。',
      },
      {
        id: 'u05-exer4',
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #3 senā',
        readerPage: 4,
        kind: 'mcq',
        linkedTopicZh: '陰性 -ā 詞幹高頻同形格位辨異',
        promptZh: '陰性 -ā 詞幹 `सेनायाः (senāyāḥ)` 在句子中可能是哪兩個格位？',
        options: ['從格單數（ABL.SG）或屬格單數（GEN.SG）', '主格複數或賓格複數', '與格單數或位格單數', '主格雙數或呼格雙數'],
        answer: '從格單數（ABL.SG）或屬格單數（GEN.SG）',
        explanationZh: '幾乎所有非陽／中性 `-a` 的名詞詞幹，單數從格與屬格永遠同形！對陰性 `-ā` 而言即為 `-āyāḥ`（如 `senāyāḥ`「從軍隊／軍隊的」）。',
      },
    ],
  },

  // =========================================================================
  // SA-U06: 未完成過去式（laṅ）、祈使式（loṭ）、願望式（liṅ）與動詞前綴
  // grammarBlocks: [0] 現在時系統四時態語氣 [1] 動詞前綴與Augment結合
  // =========================================================================
  'sa-u06': {
    unitId: 'sa-u06',
    examples: [
      {
        id: 'u06-ex1',
        grammarBlockIndex: 0,
        source: 'Columbia',
        sourceRef: 'Columbia L6 & L15 Imperfect / Optative',
        script: 'नृपो नगरमगच्छत् (laṅ) · सत्यं वद धर्मं चर (loṭ) · शिष्यः शास्त्रं पठेत् (liṅ)',
        translit: 'nṛpo nagaram agacchat (laṅ) · satyaṃ vada dharmaṃ cara (loṭ) · śiṣyaḥ śāstraṃ paṭhet (liṅ)',
        translationZh: '國王去了城市（過去）· 說真話、行正法（祈使）· 學生應當研讀論典（願望）',
        analysisZh: '三大語氣／時態同列對照：① `agacchat`（augment `a-` + 次級詞尾 `-t`）；② `vada / cara`（2SG 祈使零詞尾 ∅，出自《泰帝利耶奧義書》名訓）；③ `paṭhet`（`paṭha + ī → paṭhe-` + `-t`）。',
      },
      {
        id: 'u06-ex2',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第6–10課 p.68–84',
        readerPage: 72,
        script: 'सर्वे भवन्तु सुखिनः । स सदा सुखी भवेत् । बालकाः फलान्यखादन् ।',
        translit: 'sarve bhavantu sukhinaḥ | sa sadā sukhī bhavet | bālakāḥ phalāny akhādan |',
        translationZh: '願一切眾生皆得安樂。願彼恆常安樂。童子們吃了諸果實。',
        analysisZh: '① 祈使式 3PL `-ntu`（`bhavantu`）表祝願；② 願望式 3SG `-et`（`bhavet`）；③ 未完成過去式 3PL `-n`（`akhādan`），留意前詞 `phalāni + akhādan → phalāny akhādan`！',
      },
      {
        id: 'u06-ex3',
        grammarBlockIndex: 1,
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第12課前綴 p.69–73',
        readerPage: 70,
        script: 'आ + √गम् → आगच्छति (來) · उप + अ + गच्छत् → उपागच्छत् (走近了) · प्रति + अ + वदत् → प्रत्यवदत् (回答了)',
        translit: 'ā + √gam → āgacchati · upa + a + gacchat → upāgacchat · prati + a + vadat → pratyavadat',
        translationZh: '前來 · 走近了 · 回答了',
        analysisZh: '超級易錯規則：Augment `a-` **永遠插在前綴與詞根之間**！因此與前綴尾元音發生元音連音：`upa + a- → upā-`，`prati + a- → pratya-`，`vi + a- → vya-`，`anu + a- → anva-`！',
      },
      {
        id: 'u06-ex4',
        grammarBlockIndex: 1,
        source: 'Maurer',
        sourceRef: 'Maurer L6–L8 Upasarga & Augment',
        script: 'अ + इच्छत् → ऐच्छत् · अ + उदतिष्ठत् → उदतिष्ठत् (उद् + अ + तिष्ठत्)',
        translit: 'a + icchat → aicchat · ud + a + tiṣṭhat → udatiṣṭhat',
        translationZh: '欲求了 · 站起來了',
        analysisZh: '兩個必記細節：① 詞根以元音起首時，augment `a-` 與詞根首元音合成 **Vṛddhi**（不是 Guṇa！`a + i → ai` 得 `aicchat`）；② 前綴 `ud-` 接 augment 濁化為 `ud-a-` → `udatiṣṭhat`。',
      },
    ],
    readings: [
      {
        id: 'u06-tr1',
        source: 'Maurer',
        sourceRef: 'Maurer L7–L8 Classical Narrative Reading',
        titleZh: 'Maurer 第 7–8 課敘事讀本：國王入林與仙人對話',
        linkedTopics: ['未完成過去式 laṅ', 'Upasarga + Augment 連音', '祈使式 loṭ'],
        rawGloss: `\\num (U6.M1)
\\ex Maurer L7–L8 敘事短文（未完成過去式＋前綴＋祈使）
\\gla राजा वनम् उपागच्छत् । तत्र मुनिम् अपश्यत् प्रत्यवदच्च हे मुने धर्मं वदतु ।
\\glb rājā vanam upāgacchat | tatra munim apaśyat pratyavadac=ca he mune dharmaṃ vadatu |
\\glc 王.NOM.SG 森林.ACC.SG 走近.IPF.3SG | 彼處 聖仙.ACC.SG 見.IPF.3SG 回答.IPF.3SG-與 VOC 聖仙.VOC 法.ACC.SG 說.IMP.3SG |
\\ft 國王走近森林，在那裡見到了聖仙，並對他說：「聖仙啊，請宣說正法！」`,
        walkthroughZh: '一步步拆解前綴與過去式：① `upāgacchat` = `upa + a + gacchat`（a+a→ā）；② `apaśyat` = `a + paśya + t`；③ `pratyavadac ca` = `prati + a + vadat + ca`（i+a→ya，且詞尾 -t 遇 c- 同化為 -c）；④ `vadatu` 以第三人稱祈使式對尊長表示敬語請求（「請您說」）。',
      },
      {
        id: 'u06-tr2',
        source: 'UBC',
        sourceRef: 'UBC Sanskrit L14 Optative (Potential) Reading',
        titleZh: 'UBC 第 14 課：願望式（Optative）格言與條件句',
        linkedTopics: ['願望式 liṅ 表應然與假設', '否定詞 na / mā'],
        rawGloss: `\\num (U6.U1)
\\ex UBC L14 · 願望式條件與教誡句
\\gla यदि शिष्यः सत्यं वदेत् तर्हि गुरुस् तुष्येत् ।
\\glb yadi śiṣyaḥ satyaṃ vadet tarhi gurus tuṣyet |
\\glc 若.CONJ 學生.NOM.SG 實語.ACC.SG 說.OPT.3SG 則.CONJ 上師.NOM.SG 喜悅.OPT.3SG |
\\ft 如果學生說實話，上師便會欣喜。`,
        walkthroughZh: '古典梵語條件句標配：`yadi ... (OPT) ... tarhi ... (OPT)`。`vadet`（第 1 類）與 `tuṣyet`（第 4 類 `tuṣya + ī + t`）皆以特徵元音 `-e-` 標示願望式。',
      },
    ],
    exercises: [
      {
        id: 'u06-exer1',
        source: 'LuoHong',
        sourceRef: '羅鴻《雅言拾級》第12課前綴練習 p.72',
        readerPage: 72,
        kind: 'transform',
        linkedTopicZh: '前綴（Upasarga）＋ 未完成過去式 Augment 合成',
        promptZh: '將下列帶前綴的現在式動詞改寫為「未完成過去式（laṅ，同人稱數）」：',
        stimulusScript: '① आगच्छति  ② प्रविशन्ति  ③ प्रतिवदामि  ④ अनुसरतः',
        stimulusTranslit: '① āgacchati  ② praviśanti  ③ prativadāmi  ④ anusarataḥ',
        answer: '① आगच्छत् ② प्राविशन् ③ प्रत्यवदम् ④ अन्वसरताम्',
        answerScript: '① आगच्छत् · ② प्राविशन् · ③ प्रत्यवदम् · ④ अन्वसरताम्',
        answerTranslit: '① āgacchat · ② prāviśan · ③ pratyavadam · ④ anvasaratām',
        explanationZh: '① `ā + a + gacchat → āgacchat`；② `pra + a + viśan → prāviśan`（3PL 次級詞尾 `-n`）；③ `prati + a + vadam → pratyavadam`（1SG 次級詞尾 `-m`，主題元音為短 `a`）；④ `anu + a + saratām → anvasaratām`（u+a→va，3DU 次級詞尾 `-tām`）。',
      },
      {
        id: 'u06-exer2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第8課練習 p.78',
        readerPage: 78,
        kind: 'mcq',
        linkedTopicZh: '元音起首詞根加 Augment 的 Vṛddhi 律',
        promptZh: '詞根 √इष् (iṣ, VI「希求」，現在幹 `iccha-`) 的未完成過去式第三人稱單數（3SG）應寫作？',
        options: ['ऐच्छत् aicchat', 'एच्छत् ecchat', 'अइच्छत् aicchat(hiatus)', 'इच्छत् icchat'],
        answer: 'ऐच्छत् aicchat',
        explanationZh: '重要例外規則：Augment `a-` 接元音起首詞根時，永遠發生 **Vṛddhi** 而非 Guṇa（`a + i → ai`，`a + u → au`，`a + ṛ → ār`），故為 `aicchat`！',
      },
      {
        id: 'u06-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia L15 Optative Drill',
        kind: 'translate_to_zh',
        linkedTopicZh: '祈使式與願望式句義辨析',
        promptZh: '翻譯下列兩句並說明動詞語氣與人稱數：',
        stimulusScript: '① नराः क्रोधं त्यजेयुः ।  ② मा गच्छत हे बालकाः ।',
        stimulusTranslit: '① narāḥ krodhaṃ tyajeyuḥ |  ② mā gacchata he bālakāḥ |',
        answer: '① 人們應當捨棄瞋恚。 ② 童子們啊，切莫離去！',
        answerTranslit: '① tyajeyuḥ (OPT.3PL) ② mā + gacchata (IMP.2PL 禁止)',
        explanationZh: '① `tyajeyuḥ` 為願望式 3PL（注意詞尾是 `-eyuḥ`，不是 *-en！）；② 禁止祈使須用否定副詞 `mā`（而非 `na`），配祈使式 2PL `gacchata`。',
      },
      {
        id: 'u06-exer4',
        source: 'Speijer',
        sourceRef: 'Speijer §328 / §343 語氣與前綴辨析',
        readerPage: 250,
        kind: 'mcq',
        linkedTopicZh: 'Upasarga 改變詞根義方向',
        promptZh: '詞根 √गम् (gam「去」) 加上前綴 `आ- (ā-)` 與 `अव- (ava-)` 後，語義分別轉變為？',
        options: [
          'आगच्छति「前來（回向）」／ अवगच्छति「理解、領悟」',
          'आगच्छति「離去」／ अवगच्छति「飛升」',
          '兩者都維持「去」不變',
          'आगच्छति「停止」／ अवगच्छति「詢問」',
        ],
        answer: 'आगच्छति「前來（回向）」／ अवगच्छति「理解、領悟」',
        explanationZh: '前綴 `ā-` 常將動作方向反轉（「去→來」、「取→給」）；`ava-`（向下深入）+ √gam 引申為「領會、理解」（佛典論書超高頻詞 `avagacchati`）。',
      },
    ],
  },

  // =========================================================================
  // SA-U07: 為自言（Ātmanepada）、代詞體系（K-Y-T 關聯句）與陰性 -ī/-ū
  // grammarBlocks: [0] 為自言 [1] K-Y-T關聯句 [2] 陰性-ī/-ū詞幹
  // =========================================================================
  'sa-u07': {
    unitId: 'sa-u07',
    examples: [
      {
        id: 'u07-ex1',
        grammarBlockIndex: 0,
        source: 'Maurer',
        sourceRef: 'Maurer Conjugation 2 (Ātmanepada)',
        script: 'भक्तो देवं सेवते । पुत्रः सुखं लभते । शिष्याः गुरुं वन्दन्ते ।',
        translit: 'bhakto devaṃ sevate | putraḥ sukhaṃ labhate | śiṣyāḥ guruṃ vandante |',
        translationZh: '信徒侍奉天神。兒子獲得安樂。弟子們禮敬上師。',
        analysisZh: '三個最常用的純為自言（Ātmanepada）動詞：`√sev`（侍奉）、`√labh`（獲得）、`√vand`（頂禮）。辨認標誌：現在式 3SG `-te`、3PL `-nte`（未完成過去式則為 `-ta` / `-nta`）。',
      },
      {
        id: 'u07-ex2',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第7課中間語態 p.71',
        readerPage: 71,
        script: 'अहं ग्रन्थं पठे → अहं फलानि लभे । ते नद्यां स्नानं कुर्वते ।',
        translit: 'ahaṃ phalāni labhe | te nadyāṃ snānaṃ kurvate |',
        translationZh: '我獲得諸果實。他們為自己在河中沐浴。',
        analysisZh: '為自言 1SG 現在式詞尾是極簡的 **`-e`**（`labhe`「我獲得」，切勿誤看成名詞位格！）；雙語態動詞（Ubhayapada，如 √kṛ、√yaj）用為自言常強調「為自己而做」。',
      },
      {
        id: 'u07-ex3',
        grammarBlockIndex: 1,
        source: 'Columbia',
        sourceRef: 'Columbia L10–L11 K-Y-T Correlatives',
        script: 'यः पुरुषः धर्मं रक्षति सः सुखी भवति । यत्र धूमः तत्र वह्निः ।',
        translit: 'yaḥ puruṣaḥ dharmaṃ rakṣati saḥ sukhī bhavati | yatra dhūmaḥ tatra vahniḥ |',
        translationZh: '凡護持正法之人，彼即安樂。凡有煙處，必有火（因明標準喻例）。',
        analysisZh: 'K-Y-T 關聯句鐵律：關係從句（`y-`）置於前，主句回指詞（`t-` / `s-`）置於後！注意關係代詞 `yaḥ` 與其修飾詞 `puruṣaḥ` 在從句內同格性數，而 `saḥ` 在主句中依主句語法決定格位。',
      },
      {
        id: 'u07-ex4',
        grammarBlockIndex: 2,
        source: 'UBC',
        sourceRef: 'UBC Sanskrit L7 (-ī / -ū Feminine Stems)',
        script: 'नद्याः तीरे देवी तिष्ठति । नदीनां जलं शुद्धम् अस्ति ।',
        translit: 'nadyāḥ tīre devī tiṣṭhati | nadīnāṃ jalaṃ śuddham asti |',
        translationZh: '女神立於河岸。諸河之水清淨。',
        analysisZh: '陰性 `-ī`（nadī 型）三大辨識點：① 主格單數 `-ī` 無止聲（`devī`）；② 單數從／屬格 `-yāḥ`（`nadyāḥ`），位格 `-yām`（`nadyām`）；③ 複數屬格 `-īnām`（`nadīnām`）。',
      },
    ],
    readings: [
      {
        id: 'u07-tr1',
        source: 'Goldman',
        sourceRef: 'Goldman《Devavāṇīpraveśikā》L7 Reading p.165',
        readerPage: 165,
        titleZh: 'Goldman 第 7 課：K-Y-T 關聯從句與為自言精讀',
        linkedTopics: ['K-Y-T 關聯句', '為自言 Ātmanepada', '陰性 -ī 詞幹'],
        rawGloss: `\\num (U7.G1)
\\ex Goldman L7 · 關聯代詞與為自言實戰句
\\gla यस्य बुद्धिर् अस्ति स एव सर्वत्र विजयते नद्याश्च तीरे सुखं लभते ।
\\glb yasya buddhir asti sa eva sarvatra vijayate nadyāś=ca tīre sukhaṃ labhate |
\\glc REL.GEN.SG 智慧.NOM.SG 有.PRS.3SG DEM.NOM.SG 正.PTCL 處處 勝.PRS.MID.3SG 河.GEN.SG.F-與 岸.LOC.SG 安樂.ACC.SG 得.PRS.MID.3SG |
\\ft 凡具有智慧者，唯有彼能處處得勝，並於河岸得享安樂。`,
        walkthroughZh: '所有本課知識點一次到位：① `yasya ... asti` 是梵語表達「擁有」的標準句型（屬格＋`asti`，「屬於某人的 X 存在」）；② `saḥ + eva → sa eva`（代詞 `saḥ/eṣaḥ` 遇非 `a` 輔音或元音會脫落 `-ḥ`，僅在句末或遇短 `a` 保留/變 `so ʼ-`！）；③ `vijayate`、`labhate` 雙為自言動詞；④ `nadyāḥ + ca → nadyāś ca`。',
      },
      {
        id: 'u07-tr2',
        source: 'Speijer',
        sourceRef: 'Speijer §451–§455 Relative-Correlative Clauses',
        readerPage: 350,
        titleZh: 'Speijer 古典句法：不對稱格位的 K-Y-T 關聯句',
        linkedTopics: ['K-Y-T 異格呼應', '代詞變格 tad / yad'],
        rawGloss: `\\num (U7.S1)
\\ex Speijer §452 · 從句賓格配主句主格
\\gla यं देवम् ऋषयो भजन्ते स लोकं रक्षति ।
\\glb yaṃ devam ṛṣayo bhajante sa lokaṃ rakṣati |
\\glc REL.ACC.SG 天神.ACC.SG 仙人.NOM.PL 崇敬.PRS.MID.3PL DEM.NOM.SG 世間.ACC.SG 護持.PRS.ACT.3SG |
\\ft 諸仙人所崇敬的那位天神，護持著世間。`,
        walkthroughZh: '初學者最常困惑的點：從句中的 `yam`（賓格，作 `bhajante` 的受詞）與主句的 `sa`（主格，作 `rakṣati` 的主語）**格位不必相同**，只需**性與數一致**（皆為陽性單數）即可！',
      },
    ],
    exercises: [
      {
        id: 'u07-exer1',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第7–10課為自言練習 p.75',
        readerPage: 75,
        kind: 'transform',
        linkedTopicZh: '為自言（Ātmanepada）現在式與未完成過去式變位',
        promptZh: '寫出詞根 √भाष् (bhāṣ, I Ātm.「交談、說」) 的下列形態：① 現在式 1SG、3PL；② 未完成過去式 3SG、3PL：',
        stimulusScript: '√भाष् (Ātmanepada)',
        answer: '① भाषे, भाषन्ते  ② अभाषत, अभाषन्त',
        answerScript: '① भाषे, भाषन्ते · ② अभाषत, अभाषन्त',
        answerTranslit: '① bhāṣe, bhāṣante · ② abhāṣata, abhāṣanta',
        explanationZh: '為自言現在式詞尾：1SG `-e`、3PL `-nte`；未完成過去式次級詞尾：3SG `-ta`、3PL `-nta`（加 augment `a-`）。',
      },
      {
        id: 'u07-exer2',
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》代詞變格 p.8',
        readerPage: 8,
        kind: 'mcq',
        linkedTopicZh: '代詞 tad（彼）特殊格位與 `saḥ` 特殊連音',
        promptZh: '指示代詞 `सः (saḥ「彼」)` 後接 `गच्छति (gacchati)` 時，連音後的正確書寫是？',
        options: ['स गच्छति (sa gacchati)', 'सो गच्छति (so gacchati)', 'सर्गच्छति (sar gacchati)', 'सः गच्छति (saḥ gacchati)'],
        answer: 'स गच्छति (sa gacchati)',
        explanationZh: '超級重要特例：僅限 `saḥ` 與 `eṣaḥ` 這兩個主格單數代詞，後接「任何輔音」或「非短 a 的元音」時，止聲直接脫落為 `sa` / `eṣa`（只有後接短 `a-` 時才依常規變 `so ʼpi`）！',
      },
      {
        id: 'u07-exer3',
        source: 'Columbia',
        sourceRef: 'Columbia L11 Correlative Translation Exercise',
        kind: 'translate_to_target',
        linkedTopicZh: 'K-Y-T 關聯從句造句',
        promptZh: '用 `yad ... tad ...` 關聯句譯為梵語：「我所看見的那位女神（devī），住在河（nadī）邊。」',
        answer: 'यां देवीमहं पश्यामि सा नद्यास्तीरे वसति ।',
        answerScript: 'यां देवीमहं पश्यामि सा नद्यास्तीरे वसति ।',
        answerTranslit: 'yāṃ devīm ahaṃ paśyāmi sā nadyās tīre vasati |',
        explanationZh: '從句中「女神」是受詞，故關係代詞與名詞雙雙採陰性單數賓格 `yāṃ devīm`；主句中「她」為主語，故用陰性單數主格 `sā`；「河的岸邊」=`nadyāḥ tīre → nadyās tīre`。',
      },
      {
        id: 'u07-exer4',
        source: 'UBC',
        sourceRef: 'UBC L7 Feminine -ī Stems Quiz',
        kind: 'mcq',
        linkedTopicZh: '陰性 -ī 詞幹（nadī）格位辨識',
        promptZh: '詞形 `नद्याम् (nadyām)` 與 `नद्यः (nadyaḥ)` 分別是 `नदी (nadī)` 的哪個格位？',
        options: [
          '位格單數（LOC.SG）／ 主格複數（NOM.PL）',
          '賓格單數 ／ 屬格單數',
          '具格單數 ／ 與格複數',
          '從格單數 ／ 位格複數',
        ],
        answer: '位格單數（LOC.SG）／ 主格複數（NOM.PL）',
        explanationZh: '陰性長 `-ī` 詞幹：單數斜格 `-yā / -yai / -yāḥ / -yām`，主格複數 `nadī + aḥ → nadyaḥ`（賓格複數則為 `nadīḥ`！注意與主格複數不同）。',
      },
    ],
  },

  // =========================================================================
  // SA-U08: 元音詞幹（-i / -u / -ṛ）與輔音連音（Hal Sandhi）總整
  // grammarBlocks: [0] 短元音-i/-u與親屬-ṛ詞幹 [1] 輔音外連音與斷詞
  // =========================================================================
  'sa-u08': {
    unitId: 'sa-u08',
    examples: [
      {
        id: 'u08-ex1',
        grammarBlockIndex: 0,
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第11–14課 p.85–95',
        readerPage: 88,
        script: 'कवयः काव्यं रचयन्ति · गुरोः वचनम् · पित्रा सह माता गच्छति',
        translit: 'kavayaḥ kāvyaṃ racayanti · guroḥ vacanam · pitrā saha mātā gacchati',
        translationZh: '詩人們創作詩歌 · 上師之言 · 母親與父親同行',
        analysisZh: '三大詞幹標誌形態：① `-i` 陽性主複 Guṇa：`kavi → kavayaḥ`；② `-u` 陽性從／屬單 Guṇa：`guru → guroḥ`；③ `-ṛ` 親屬詞幹具單弱幹：`pitṛ → pitrā`（對比施事詞幹 `kartṛ` 主複作長音 `kartāraḥ`，親屬詞 `pitṛ` 主複作短音 `pitaraḥ`）！',
      },
      {
        id: 'u08-ex2',
        grammarBlockIndex: 0,
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #4–#11 (-i/-u/-ṛ Stems)',
        readerPage: 8,
        script: 'मुनये नमः · गुरवे नमः · पितृणाम् / मातृणाम् · अग्नौ हविः क्षिपति',
        translit: 'munaye namaḥ · gurave namaḥ · pitṝṇām / mātṝṇām · agnau haviḥ kṣipati',
        translationZh: '頂禮聖仙 · 頂禮上師 · 諸父的／諸母的 · 向火中投擲祭品',
        analysisZh: '牢記三組超常考格位：① 陽性 `-i/-u` 與格單數 Guṇa + e → `-aye / -ave`；② 位格單數共同作 **`-au`**（`agnau`, `gurau`）；③ `-ṛ` 複數屬格出現罕見長元音 **`ṝ`**（`pitṝṇām`）！',
      },
      {
        id: 'u08-ex3',
        grammarBlockIndex: 1,
        source: 'Columbia',
        sourceRef: 'Columbia L13–L14 Consonant (Hal) Sandhi',
        script: 'तत् + श्रुत्वा → तच्छ्रुत्वा · तत् + हि → तद्धि · वाक् + अर्थः → वागर्थः · तस्मिन् + वने → तस्मिन्वने / तस्मिन् + अरण्ये → तस्मिन्नरण्ये',
        translit: 'tat + śrutvā → tac chrutvā · tat + hi → tad dhi · vāk + arthaḥ → vāgarthaḥ · tasmin + araṇye → tasminn araṇye',
        translationZh: '聞彼之後 · 蓋彼確然 · 語與義 · 在那森林中',
        analysisZh: '輔音連音四大王牌：① `-t + ś- → -cch-`（佛典最高頻）；② `-t + h- → -ddh-`（前濁化、後變前字之濁送氣）；③ 清塞音遇濁音／元音濁化（`vāk + arthaḥ → vāgarthaḥ`）；④ 短元音後詞尾 `-n` 遇元音必雙寫（`-nn-`）。',
      },
      {
        id: 'u08-ex4',
        grammarBlockIndex: 1,
        source: 'YeShaoyong',
        sourceRef: '葉少勇《梵語寶典》輔音連聲全表 p.2',
        readerPage: 2,
        script: 'जगत् + नाथः → जगन्नाथः · उत् + हरति → उद्धरति · महान् + च → महांश्च',
        translit: 'jagat + nāthaḥ → jagannāthaḥ · ut + harati → uddharati · mahān + ca → mahāṃś ca',
        translationZh: '世主 · 拔濟／救度 · 偉大而且……',
        analysisZh: '① 塞音遇鼻音轉同位鼻音（`jagat + nāthaḥ → jagannāthaḥ`）；② `-n` 遇清塞音 `c/t/ṭ` 中間插入對應擦音並鼻化前元音（`-n + c- → -ṃśc-`）！',
      },
    ],
    readings: [
      {
        id: 'u08-tr1',
        source: 'Maurer',
        sourceRef: 'Maurer L9–L10 Reading (Short Vowel Stems & Hal Sandhi)',
        titleZh: 'Maurer 第 9–10 課讀本：迦梨陀娑《羅怙世系》開篇頌（連音與元音詞幹經典）',
        linkedTopics: ['輔音外連音', '親屬 -ṛ 詞幹 pitṛ', '元音連音還原'],
        rawGloss: `\\num (U8.M1)
\\ex Kālidāsa《Raghuvaṃśa》1.1（Maurer / Columbia 必讀名頌）
\\gla वागर्थाव् इव संपृक्तौ वागर्थप्रतिपत्तये । जगतः पितरौ वन्दे पार्वतीपरमेश्वरौ ॥
\\glb vāg-arthāv iva saṃpṛktau vāg-artha-pratipattaye | jagataḥ pitarau vande pārvatī-parameśvarau ||
\\glc 語-義.NOM.DU 如 密合.PPP.DU 語-義-通達.DAT.SG.F | 世間.GEN.SG 父母.ACC.DU 頂禮.PRS.MID.1SG 雪山神女-大自在天.ACC.DU ||
\\ft 為求通達言辭與義理，我頂禮猶如語義密合不離之世間父母——帕爾瓦蒂與大自在天。`,
        walkthroughZh: '一首千古名頌檢驗 U08 全部功力：① `vāg-arthāv iva` = `vāk + arthau + iva`（輔音濁化 k→g ＋ 雙元音拆解 au→āv）；② `pratipattaye` 為陰性 `-i` 詞幹 `pratipatti` 與格單數（表目的「為求通達」）；③ `pitarau` 為 `-ṛ` 親屬詞幹雙數（在梵語中 `pitarau` 雙數慣表「父母二人」）；④ `vande` 為自言 1SG。',
      },
      {
        id: 'u08-tr2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第13–14課讀本 p.94',
        readerPage: 94,
        titleZh: '北塔第 13–14 課：親屬詞幹與短 -i/-u 綜合句',
        linkedTopics: ['親屬詞幹 pitṛ / mātṛ', '短 -i / -u 斜格', '輔音連音'],
        rawGloss: `\\num (U8.B1)
\\ex 北塔《梵語入門》p.94 句型演練
\\gla पुत्रः पितुर् आज्ञां पालयति गुरवे च भक्त्या नमति ।
\\glb putraḥ pitur ājñāṃ pālayati gurave ca bhaktyā namati |
\\glc 兒子.NOM.SG 父.GEN.SG 命令.ACC.SG.F 遵行.PRS.3SG 上師.DAT.SG 與 虔信.INS.SG.F 禮敬.PRS.3SG |
\\ft 兒子遵行父親之命，並以虔信頂禮上師。`,
        walkthroughZh: '四種詞幹齊聚一句：① `pitur ājñām` = `pituḥ + ājñām`（-ṛ 詞幹屬單為 `-uḥ`，遇元音變 `-ur`）；② `ājñām`（陰性 -ā）；③ `gurave`（陽性 -u 與單）；④ `bhaktyā`（陰性 -i `bhakti` 具單）。',
      },
    ],
    exercises: [
      {
        id: 'u08-exer1',
        source: 'Columbia',
        sourceRef: 'Columbia L13 Hal Sandhi Exercise',
        kind: 'sandhi',
        linkedTopicZh: '輔音外連音（Hal Sandhi）實戰合成',
        promptZh: '依輔音連音規則，寫出下列 5 組詞合併後的結果：',
        stimulusScript: '① तत् + च  ② तत् + श्रुत्वा  ③ तत् + लोकः  ④ वाक् + मयम्  ⑤ तस्मिन् + अरण्ये',
        stimulusTranslit: '① tat + ca  ② tat + śrutvā  ③ tat + lokaḥ  ④ vāk + mayam  ⑤ tasmin + araṇye',
        answer: '① तच्च ② तच्छ्रुत्वा ③ तल्लोकः ④ वाङ्मयम् ⑤ तस्मिन्नरण्ये',
        answerScript: '① तच्च · ② तच्छ्रुत्वा · ③ तल्लोकः · ④ वाङ्मयम् · ⑤ तस्मिन्नरण्ये',
        answerTranslit: '① tac ca · ② tac chrutvā · ③ tal lokaḥ · ④ vāṅmayam · ⑤ tasminn araṇye',
        explanationZh: '① `-t + c → -cc`；② `-t + ś → -cch`；③ `-t + l → -ll`；④ `-k + m → -ṅm`（喉塞音遇鼻音轉喉鼻音 ṅ）；⑤ 短元音後 `-n` 遇元音雙寫為 `-nn`。',
      },
      {
        id: 'u08-exer2',
        source: 'Bandeng_SKT2025',
        sourceRef: '北塔《梵語入門》第14課 -ṛ 詞幹練習 p.96',
        readerPage: 96,
        kind: 'mcq',
        linkedTopicZh: '親屬 -ṛ 詞幹 vs. 施事 -ṛ 詞幹（強詞幹長短音對立）',
        promptZh: '親屬詞幹 `पितृ (pitṛ 父親)` 與施事詞幹 `दातृ (dātṛ 施主)` 的「主格複數」分別為？',
        options: [
          'पितरः (pitaraḥ) ／ दातारः (dātāraḥ)',
          'पितारः (pitāraḥ) ／ दातरः (dātaraḥ)',
          'पितृः (pitṛḥ) ／ दातृः (dātṛḥ)',
          'पित्राः (pitrāḥ) ／ दात्राः (dātrāḥ)',
        ],
        answer: 'पितरः (pitaraḥ) ／ दातारः (dātāraḥ)',
        explanationZh: '核心區分規則：親屬詞（`pitṛ, mātṛ, bhrātṛ`，惟 `svasṛ` 姊妹例外作 `svasāraḥ`）強詞幹用短 `-ar-`（`pitaraḥ`）；所有 `-tṛ` 施事名詞（`kartṛ, dātṛ, netṛ`）強詞幹一律用長 `-ār-`（`dātāraḥ`）！',
      },
      {
        id: 'u08-exer3',
        source: 'LittleRedBook',
        sourceRef: 'Little Red Book #4–#9 Declension Drill',
        readerPage: 9,
        kind: 'parse',
        linkedTopicZh: '短 -i / -u 詞幹高頻格位辨識',
        promptZh: '解析下列 4 個詞形的詞幹、性、格、數：`मुनौ (munau)`、`गुरून् (gurūn)`、`मत्या (matyā)`、`पित्रे (pitre)`',
        answer: 'muni LOC.SG.M · guru ACC.PL.M · mati INS.SG.F · pitṛ DAT.SG.M',
        answerTranslit: 'munau (muni 位單) · gurūn (guru 賓複) · matyā (mati 具單) · pitre (pitṛ 與單)',
        explanationZh: '`munau`（-i/-u 陽陰單數共通位格 `-au`）；`gurūn`（陽性複賓長音 `-ūn`）；`matyā`（陰性 -i 具單 `-yā`）；`pitre`（-ṛ 詞幹與單弱幹 `pitr- + -e`）。',
      },
      {
        id: 'u08-exer4',
        source: 'UBC',
        sourceRef: 'UBC L10 Padaccheda Quiz',
        kind: 'sandhi',
        linkedTopicZh: '輔音連音反向斷詞（Padaccheda）',
        promptZh: '還原下列佛典常見連音片段：`तद्धितम् (taddhitam)`、`सज्जनः (sajjanaḥ)`、`उल्लेखः (ullekhaḥ)`',
        stimulusScript: 'तद्धितम् · सज्जनः · उल्लेखः',
        answer: 'tat + hitam · sat + janaḥ · ut + lekhaḥ',
        answerTranslit: 'tat + hitam（益於彼／二次衍生詞名）· sat + janaḥ（善人）· ut + lekhaḥ（提及）',
        explanationZh: '逆推口訣：見 `ddh` 拆 `t + h`；見 `jj` 拆 `t + j`；見 `ll` 拆 `t + l`。',
      },
    ],
  },
};
