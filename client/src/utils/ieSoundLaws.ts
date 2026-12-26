/**
 * Indo-European Historical-Comparative Phonology & PIE → Vedic Sanskrit Derivation Engine
 * References: Mayrhofer (EWAia), Fortson (2010), Meier-Brügger (2003), Burrow (1973), Clackson (2007).
 */
import Sanscript from '@indic-transliteration/sanscript';

export type SoundLawId =
  | 'satem'
  | 'palatal'
  | 'vowel_merger'
  | 'laryngeal'
  | 'syllabic_resonant'
  | 'ruki'
  | 'grassmann'
  | 'bartholomae'
  | 'ablaut'
  | 'retroflex';

export interface SoundLawEntry {
  id: SoundLawId;
  nameZh: string;
  nameEn: string;
  formula: string;
  stage: 'PIE → PII' | 'PII → Vedic' | 'PIE Morphophonology';
  summaryZh: string;
  sanskritPayoffZh: string;
  examples: Array<{
    pie: string;
    sanskrit: string;
    devanagari: string;
    cognates: string;
    glossZh: string;
  }>;
}

export const IE_SOUND_LAWS: SoundLawEntry[] = [
  {
    id: 'satem',
    nameZh: '齶軟齶音噝音化（Satəm 音變）',
    nameEn: 'Satəm Palatovelar Assibilation',
    formula: '*k̑, *g̑, *g̑ʰ  →  PII *ć, *j́, *j́ʰ  →  Skt. ś, j, h',
    stage: 'PIE → PII',
    summaryZh:
      '原始印歐語的「齶軟齶音」(*k̑, *g̑, *g̑ʰ) 在印度-伊朗、波羅的-斯拉夫、亞美尼亞與阿爾巴尼亞語支（Satəm 語支）中前化為噝音或塞擦音；而在希臘、拉丁、凱爾特、日耳曼、安那托利亞與吐火羅語支（Centum 語支）中則與普通軟齶音合流。',
    sanskritPayoffZh:
      '解釋為何梵語的 ś / j / h 經常對應拉丁語、希臘語的 c(k) / g / h 及英語的 h / k（如 śatám ↔ centum / hundred，jā́nu ↔ genū / knee，hṛ́d- ↔ cord- / heart）。',
    examples: [
      { pie: '*k̑m̥tóm', sanskrit: 'śatám', devanagari: 'शतम्', cognates: 'Lat. centum · Grk. hekatón · Eng. hundred', glossZh: '百' },
      { pie: '*g̑ónu', sanskrit: 'jā́nu', devanagari: 'जानु', cognates: 'Lat. genū · Grk. góny · Eng. knee', glossZh: '膝' },
      { pie: '*dék̑m̥', sanskrit: 'dáśa', devanagari: 'दश', cognates: 'Lat. decem · Grk. déka · Eng. ten', glossZh: '十' },
      { pie: '*k̑wōn', sanskrit: 'śvā́', devanagari: 'श्वा', cognates: 'Grk. kýōn · Lat. canis · Eng. hound', glossZh: '犬' },
    ],
  },
  {
    id: 'palatal',
    nameZh: '第二齶化律（Collitz–de Saussure 齶化律）',
    nameEn: 'Indo-Iranian Law of Palatals',
    formula: '*kʷ, *gʷ, *gʷʰ → *k, *g, *gʰ  ;  before *e, *i → Skt. c, j, h',
    stage: 'PIE → PII',
    summaryZh:
      'PIE 的唇軟齶音失去圓唇成分併入普通軟齶音後，凡位於前元音 *e, *i（或 *y）之前者一律齶化為 c, j, h。這條定律是歷史比較語言學的里程碑：它以內部證據證明了印度-伊朗語在元音合流為 a 之前，原本確實區分 *e 與 *o！',
    sanskritPayoffZh:
      '徹底解開梵語動詞與名詞中看似不規則的 k↔c、g↔j、gh↔h 交替之謎：如 ca「和」(*kʷe) vs. kaḥ「誰」(*kʷos)；疊音現在時 ca-kā́ra (*kʷe-kʷór-e)；han-ti「殺」(*gʷʰén-ti) vs. ghn-ánti「他們殺」(*gʷʰn-énti)。',
    examples: [
      { pie: '*kʷe', sanskrit: 'ca', devanagari: 'च', cognates: 'Lat. -que · Grk. te · Goth. -h', glossZh: '和、且' },
      { pie: '*kʷetu̯óres', sanskrit: 'catvā́raḥ', devanagari: 'चत्वारः', cognates: 'Lat. quattuor · Grk. téttares · Eng. four', glossZh: '四' },
      { pie: '*gʷíh₃wos', sanskrit: 'jīváḥ', devanagari: 'जीवः', cognates: 'Lat. vīvus · Grk. bíos · Eng. quick', glossZh: '活的、生命' },
      { pie: '*pénkʷe', sanskrit: 'páñca', devanagari: 'पञ्च', cognates: 'Grk. pénte · Lat. quīnque · Eng. five', glossZh: '五' },
    ],
  },
  {
    id: 'vowel_merger',
    nameZh: '印伊元音合流與布魯格曼律',
    nameEn: 'Indo-Iranian Vowel Merger & Brugmann’s Law',
    formula: '*e, *o, *a → a  ;  *ē, *ō, *ā → ā  ;  *o (open σ) → ā',
    stage: 'PIE → PII',
    summaryZh:
      '原始印歐語的三個短元音 *e, *o, *a 在印度-伊朗語支全面合流為單一短元音 a（長元音 *ē, *ō, *ā 合流為 ā）。在此合流之前，PIE 短元音 *o 若處於開音節（後接單輔音 + 元音），常依布魯格曼律（Brugmann’s Law）拉長為 ā。',
    sanskritPayoffZh:
      '說明為何梵語 a 出現頻率極高，並解釋使役動詞（bhāráyati < *bʰor-éye-ti）與完成時第三人稱單數（jajāna < *g̑e-g̑ónh₁-e）為何出現長元音 ā。',
    examples: [
      { pie: '*bʰéreti', sanskrit: 'bhárati', devanagari: 'भरति', cognates: 'Grk. phérei · Lat. fert · Eng. bear', glossZh: '攜帶、承載' },
      { pie: '*h₁ésti', sanskrit: 'ásti', devanagari: 'अस्ति', cognates: 'Grk. estí · Lat. est · Eng. is', glossZh: '是、存在' },
      { pie: '*bʰor-éye-ti', sanskrit: 'bhāráyati', devanagari: 'भारयति', cognates: 'Grk. phoréō (carry habitually)', glossZh: '使承載（使役）' },
      { pie: '*g̑ónu', sanskrit: 'jā́nu', devanagari: 'जानु', cognates: 'Grk. góny · Lat. genū · Hitt. gēnu', glossZh: '膝（開音節 *o > ā）' },
    ],
  },
  {
    id: 'laryngeal',
    nameZh: '喉音理論（*h₁, *h₂, *h₃）與梵語 seṭ 詞根',
    nameEn: 'Laryngeal Theory & Sanskrit seṭ Roots',
    formula: '*CH C → i  ;  *VH C → V̄ C  ;  *T + h₂ → Th',
    stage: 'PIE → PII',
    summaryZh:
      '索緒爾（1879）推導、後經赫梯語（Hittite ḫ）證實的三個 PIE 喉音 *h₁, *h₂, *h₃ 在梵語中留下深刻印記：(1) 輔音間喉音在印度語支元音化為 i（希臘語則區分 e/a/o，拉丁語為 a）；(2) 元音後接喉音加輔音時脫落並補償延長為長元音；(3) 清塞音後接 *h₂ 產生梵語清送氣音（th, ph, kh）。',
    sanskritPayoffZh:
      '一舉解釋帕尼尼語法中最令初學者困惑的「seṭ 詞根（帶連結元音 -i-）」與「aniṭ 詞根（不帶 -i-）」之區別，以及為何 pitā́ 的 i 對應拉丁 pater 的 a、sthitá- 的 i 對應拉丁 status 的 a！',
    examples: [
      { pie: '*ph₂tḗr', sanskrit: 'pitā́', devanagari: 'पिता', cognates: 'Grk. patḗr · Lat. pater · Eng. father', glossZh: '父（*h₂ > i）' },
      { pie: '*sth₂tós', sanskrit: 'sthitáḥ', devanagari: 'स्थितः', cognates: 'Grk. statós · Lat. status · Eng. stead', glossZh: '站立的（*h₂ > i）' },
      { pie: '*Hneh₃mn̥', sanskrit: 'nā́ma', devanagari: 'नाम', cognates: 'Lat. nōmen · Grk. ónoma · Eng. name', glossZh: '名（*eh₃ > ā）' },
      { pie: '*pént-h₂-s', sanskrit: 'pánthāḥ', devanagari: 'पन्थाः', cognates: 'Grk. póntos · Lat. pōns · OCS pǫtĭ', glossZh: '道路（*t+h₂ > th）' },
    ],
  },
  {
    id: 'syllabic_resonant',
    nameZh: '成音節響音（*m̥, *n̥, *r̥, *l̥）',
    nameEn: 'Syllabic Resonants',
    formula: '*m̥, *n̥ → a   ;   *r̥, *l̥ → ṛ',
    stage: 'PIE → PII',
    summaryZh:
      'PIE 的鼻音與流音在零級（zero-grade）音節中可充當音節核心。梵語極為罕見地完整保留了成音節 *r̥（天城體元音 ऋ ṛ），但將成音節鼻音 *m̥, *n̥ 元音化為短 a（同希臘語 a，拉丁語則變為 em/en，日耳曼語為 um/un）。',
    sanskritPayoffZh:
      '解開梵語「否定前綴為何在輔音前是 a-（*n̥-），在元音前是 an-（*n-）」，以及動詞詞根 gam-「去」/ man-「思」的過去分詞為何是 gatá-（*gʷm̥-tó-）/ matá-（*mn̥-tó-）而非 *gamta-！',
    examples: [
      { pie: '*n̥-mr̥tós', sanskrit: 'amṛ́taḥ', devanagari: 'अमृतः', cognates: 'Grk. ámbrotos · Lat. immortālis', glossZh: '不死的、甘露' },
      { pie: '*mr̥tós', sanskrit: 'mṛtáḥ', devanagari: 'मृतः', cognates: 'Lat. mortuus · OCS mrĭtvŭ · Av. mərəta-', glossZh: '已死的' },
      { pie: '*gʷm̥tós', sanskrit: 'gatáḥ', devanagari: 'गतः', cognates: 'Grk. batós · Lat. ventus (< *gʷm̥-)', glossZh: '已去的（√gam 零級）' },
      { pie: '*mn̥tís', sanskrit: 'matíḥ', devanagari: 'मतिः', cognates: 'Lat. mēns (mentis) · Eng. mind · Goth. gamunds', glossZh: '心智、思維（√man 零級）' },
    ],
  },
  {
    id: 'ruki',
    nameZh: 'RUKI 捲舌音律（ṣatva 規則）',
    nameEn: 'RUKI Sound Law',
    formula: 'PIE *s  →  Skt. ṣ  /  { r, ṛ, u, k, i } ___ (unless final or before r)',
    stage: 'PIE → PII',
    summaryZh:
      '在 r/ṛ、u、k（軟齶音）、i 這四類音（簡記為 R-U-K-I）之後，PIE 的 *s 會後移捲舌化。這條定律橫跨印度-伊朗語支（Skt. ṣ / Av. š）與波羅的-斯拉夫語支（OCS x / Lith. š），是東部印歐語的標誌性共同創新。',
    sanskritPayoffZh:
      '這正是梵語內部連音（Internal Sandhi）最常考的 s → ṣ 規則：位格複數 agni-ṣu（對比 deva-su）、疊音現在時 ti-ṣṭha-ti（對比拉丁 si-sti-t）、以及帶前綴的 ni-ṣīdati（< ni + sad-）。',
    examples: [
      { pie: '*sti-sth₂-e-ti', sanskrit: 'tíṣṭhati', devanagari: 'तिष्ठति', cognates: 'Lat. sistit · Grk. hístēsi · Av. hištaiti', glossZh: '站立' },
      { pie: '*wíks-su', sanskrit: 'vikṣú', devanagari: 'विक्षु', cognates: 'Skt. loc. pl. -su after k > ṣu', glossZh: '在聚落中（k 後 s > ṣ）' },
      { pie: '*h₂éwsōs', sanskrit: 'uṣā́ḥ', devanagari: 'उषाः', cognates: 'Lat. aurōra · Grk. ēṓs · Eng. east', glossZh: '黎明女神（u 後 s > ṣ）' },
      { pie: '*tr̥snā-', sanskrit: 'tṛ́ṣṇā', devanagari: 'तृष्णा', cognates: 'Eng. thirst · Goth. þaúrstei · Grk. térsomai', glossZh: '渴愛（ṛ 後 s > ṣ）' },
    ],
  },
  {
    id: 'grassmann',
    nameZh: '格拉斯曼送氣異化律（Grassmann’s Law）',
    nameEn: 'Grassmann’s Law (Dissimilation of Aspirates)',
    formula: 'Cʰ ... Cʰ  →  C ... Cʰ   (within a word)',
    stage: 'PII → Vedic',
    summaryZh:
      '當同一個詞內連續出現兩個送氣塞音時，前一個送氣音失去送氣（在梵語與古希臘語中各自獨立發生，希臘語如 *tʰí-tʰē-mi > títhēmi）。',
    sanskritPayoffZh:
      '完美解釋梵語兩大核心現象：(1) 送氣詞根的疊音一律不送氣（√dhā → da-dhā-ti、√bhū → ba-bhū-va、√bhṛ → bi-bhar-ti）；(2) 詞根 √budh-（歷史原形 *bʰudʰ-）在詞尾失送氣時，送氣會「回彈」到詞首變成 bhut-！',
    examples: [
      { pie: '*dʰé-dʰeh₁-ti', sanskrit: 'dádhāti', devanagari: 'दधाति', cognates: 'Grk. títhēsi · Eng. do · Lat. faciō', glossZh: '放置、設立' },
      { pie: '*bʰé-bʰowdʰ-e', sanskrit: 'bubódha', devanagari: 'बुबोध', cognates: 'Grk. peúthomai · Eng. bid (< *bʰewdʰ-)', glossZh: '覺悟、醒覺（完成時）' },
      { pie: '*bʰudʰ-s', sanskrit: 'bhut', devanagari: 'भुत्', cognates: '詞尾失送氣 → 詞首保留原形 *bʰ-', glossZh: '覺者（詞根名詞主格）' },
      { pie: '*bʰāgʰús', sanskrit: 'bāhúḥ', devanagari: 'बाहुः', cognates: 'Grk. pēkhys · ON bōgr · Eng. bough', glossZh: '手臂' },
    ],
  },
  {
    id: 'bartholomae',
    nameZh: '巴托洛梅律（Bartholomae’s Law）',
    nameEn: 'Bartholomae’s Law (Progressive Voice/Aspiration Assimilation)',
    formula: 'Dʰ + T  →  D + Dʰ   (e.g. dh + t → ddh, bh + t → bdh)',
    stage: 'PIE → PII',
    summaryZh:
      '當濁送氣塞音（bh, dh, gh）緊接清塞音（t, th）時，濁音與送氣特徵向右順行同化，整組變為「濁不送氣 + 濁送氣」（如 *bʰudʰ-tó- → buddhá-）。這是印度-伊朗語獨有的著名順行同化律。',
    sanskritPayoffZh:
      '佛教與梵語最常見的詞「佛陀 buddha」（√budh + -ta）、「已得 labdha」（√labh + -ta）、「已增 vṛddha」（√vṛdh + -ta）全靠這條定律生成，不再需要死背！',
    examples: [
      { pie: '*bʰudʰ-tós', sanskrit: 'buddháḥ', devanagari: 'बुद्धः', cognates: '√budh + -ta (pp.) → bud-dha', glossZh: '覺者、佛陀' },
      { pie: '*labʰ-tós', sanskrit: 'labdháḥ', devanagari: 'लब्धः', cognates: '√labh + -ta (pp.) → lab-dha', glossZh: '已獲得的' },
      { pie: '*dʰugʰ-tḗr', sanskrit: 'duhitā́', devanagari: 'दुहिता', cognates: 'Grk. thygátēr · Eng. daughter · Goth. daúhtar', glossZh: '女兒（*gʰt > gdh > h）' },
      { pie: '*wrdʰ-tós', sanskrit: 'vṛddháḥ', devanagari: 'वृद्धः', cognates: '√vṛdh + -ta (pp.) → vṛd-dha', glossZh: '增長的、年長的' },
    ],
  },
  {
    id: 'ablaut',
    nameZh: '印歐元音交替與梵語 Guṇa / Vṛddhi',
    nameEn: 'PIE Ablaut ↔ Pāṇinian Guṇa & Vṛddhi',
    formula: 'Zero (*∅) : Full (*e/*o) : Lengthened (*ē/*ō)  ↔  Zero : Guṇa : Vṛddhi',
    stage: 'PIE Morphophonology',
    summaryZh:
      '原始印歐語透過詞根元音的級次交替（Ablaut：零級 ∅、全級 *e/*o、長級 *ē/*ō）來區分語法範疇。印伊元音合流與雙元音單元音化（*ei/*oi > e, *eu/*ou > o）之後，正好映射為帕尼尼語法精妙的三級系統：零級 / Guṇa / Vṛddhi！',
    sanskritPayoffZh:
      '將帕尼尼的「元音增強表」從機械記憶變成歷史直覺：i → e (< *ei) → ai (< *ēi)；u → o (< *eu) → au (< *ēu)；ṛ (< *r̥) → ar (< *er) → ār (< *ēr)。如 √vid：vid-máḥ（零級）→ véda（全級 *wóyde）→ vaidika（長級）！',
    examples: [
      { pie: '*wid- / *woyd- / *wēyd-', sanskrit: 'vidmáḥ / véda / vaidika', devanagari: 'विद्मः / वेद / वैदिक', cognates: 'Grk. ídmen / oîda · Eng. wit / wise', glossZh: '知曉（零/Guṇa/Vṛddhi）' },
      { pie: '*k̑lu- / *k̑lew-', sanskrit: 'śrutá- / śrótra-', devanagari: 'श्रुत / श्रोत्र', cognates: 'Grk. klytós · Lat. inclutus · Eng. loud', glossZh: '聽聞（u → o < *eu）' },
      { pie: '*bʰr̥- / *bʰer- / *bʰōr-', sanskrit: 'bhṛtá- / bhárati / bhāra-', devanagari: 'भृत / भरति / भार', cognates: 'Grk. phérō / phóros · Eng. bear', glossZh: '承載（ṛ → ar → ār）' },
    ],
  },
  {
    id: 'retroflex',
    nameZh: '捲舌音化（Cerebralisation / ṇatva）',
    nameEn: 'Retroflexion & ṇatva Assimilation',
    formula: '*ṣt → ṣṭ  ;  *zḍ → ḍ  ;  {r, ṛ, ṣ} ... n → ṇ',
    stage: 'PII → Vedic',
    summaryZh:
      '原始印歐語沒有捲舌塞音（ṭ, ṭh, ḍ, ḍh, ṇ）。梵語的捲舌音系列源自內部連音同化（如 RUKI 產生的 ṣ 使後方齒音 t, th 捲舌為 ṣṭ, ṣṭh；濁噝音 *z 脫落同時使後接 d 捲舌化如 *ni-sd-ós > *nizdás > nīḍáḥ「鳥巢」），並在南亞語言區域接觸中進一步音位化。',
    sanskritPayoffZh:
      '解釋為何英語 nest（*ni-sd-os「坐下之處」）與梵語 nīḍáḥ 是同源詞，也說明 Stenzler §45 著名的 r/ṛ/ṣ 遠距使 n 變成 ṇ 的頂化律（如 Rāmeṇa vs. devena）。',
    examples: [
      { pie: '*ni-sd-ós', sanskrit: 'nīḍáḥ', devanagari: 'नीडः', cognates: 'Eng. nest · Lat. nīdus (< *nizdos)', glossZh: '鳥巢（*zd > ḍ 並補償延長）' },
      { pie: '*h₂ósth₁', sanskrit: 'ásthi (cf. *ok̑tṓw → aṣṭáu)', devanagari: 'अष्टौ', cognates: 'Lat. octō · Grk. oktṓ · Eng. eight', glossZh: '八（*k̑t > *ćt > ṣṭ）' },
      { pie: '*pr̥stó-', sanskrit: 'pṛṣṭhám', devanagari: 'पृष्ठम्', cognates: 'Av. paršti- · OHG first · Eng. ridge', glossZh: '背部（ṛ 後 *st > ṣṭ）' },
    ],
  },
];

export interface DerivationStep {
  stage: string;
  ruleZh: string;
  before: string;
  after: string;
  explanationZh: string;
}

export interface DerivationResult {
  input: string;
  finalIast: string;
  finalDevanagari: string;
  steps: DerivationStep[];
  matchedPreset?: PieDerivationPreset;
}

export interface PieDerivationPreset {
  id: string;
  pie: string;
  glossZh: string;
  attestedVedic: string;
  attestedDev: string;
  cognates: string;
  noteZh: string;
}

export const PIE_DERIVATION_PRESETS: PieDerivationPreset[] = [
  {
    id: 'pater',
    pie: '*ph₂tḗr',
    glossZh: '父親',
    attestedVedic: 'pitā́',
    attestedDev: 'पिता',
    cognates: 'Grk. patḗr · Lat. pater · Eng. father',
    noteZh: '輔音間喉音 *h₂ > 梵語 i，詞尾 *-ḗr > -ā（-r 脫落）。',
  },
  {
    id: 'satam',
    pie: '*k̑m̥tóm',
    glossZh: '百',
    attestedVedic: 'śatám',
    attestedDev: 'शतम्',
    cognates: 'Lat. centum · Grk. hekatón · Eng. hundred',
    noteZh: 'Satəm 音變（*k̑ > ś）+ 成音節鼻音（*m̥ > a）+ 元音合流（*o > a）。',
  },
  {
    id: 'catvarah',
    pie: '*kʷetwóres',
    glossZh: '四（陽性主格）',
    attestedVedic: 'catvā́raḥ',
    attestedDev: 'चत्वारः',
    cognates: 'Lat. quattuor · Grk. téttares · OCS četyre',
    noteZh: '第二齶化律（*kʷ 在 *e 前 > c）+ 布魯格曼律（開音節 *o > ā）+ 詞尾 -s > -ḥ。',
  },
  {
    id: 'jivah',
    pie: '*gʷih₃wós',
    glossZh: '活著的、生命',
    attestedVedic: 'jīváḥ',
    attestedDev: 'जीवः',
    cognates: 'Lat. vīvus · Grk. bíos · Lith. gývas · Eng. quick',
    noteZh: '齶化律（*gʷ 在 *i 前 > j）+ 喉音補償延長（*ih₃ > ī）+ *o > a。',
  },
  {
    id: 'dadhati',
    pie: '*dʰédʰeh₁ti',
    glossZh: '他放置、設立',
    attestedVedic: 'dádhāti',
    attestedDev: 'दधाति',
    cognates: 'Grk. títhēsi · Eng. do · Lat. faciō',
    noteZh: '格拉斯曼律（第一音節 dʰ 失送氣 > d）+ 喉音延長（*eh₁ > ā）。',
  },
  {
    id: 'buddhah',
    pie: '*bʰudʰtós',
    glossZh: '已覺悟者、佛陀',
    attestedVedic: 'buddháḥ',
    attestedDev: 'बुद्धः',
    cognates: 'Grk. peúthomai · Goth. biudan · Eng. bid',
    noteZh: '巴托洛梅律（*dʰt > ddh）+ 格拉斯曼律（*bʰ...dʰ > b...dh）。',
  },
  {
    id: 'nama',
    pie: '*h₁néh₃mn̥',
    glossZh: '名稱',
    attestedVedic: 'nā́ma',
    attestedDev: 'नाम',
    cognates: 'Lat. nōmen · Grk. ónoma · Hitt. lāman · Eng. name',
    noteZh: '詞首喉音脫落 + *eh₃ 補償延長為 ā + 詞尾成音節鼻音 *n̥ > a。',
  },
  {
    id: 'asti',
    pie: '*h₁ésti',
    glossZh: '他是、存在',
    attestedVedic: 'ásti',
    attestedDev: 'अस्ति',
    cognates: 'Grk. estí · Lat. est · Hitt. ēšzi · Eng. is',
    noteZh: '詞首喉音 *h₁ 脫落 + 元音合流（*e > a）。',
  },
  {
    id: 'amrtah',
    pie: '*n̥mr̥tós',
    glossZh: '不死的、甘露',
    attestedVedic: 'amṛ́taḥ',
    attestedDev: 'अमृतः',
    cognates: 'Grk. ámbrotos · Lat. immortālis',
    noteZh: '成音節鼻音 *n̥ > a + 成音節流音 *r̥ > ṛ。',
  },
  {
    id: 'sthitah',
    pie: '*sth₂tós',
    glossZh: '站立的、安住的',
    attestedVedic: 'sthitáḥ',
    attestedDev: 'स्थितः',
    cognates: 'Grk. statós · Lat. status · Eng. stead',
    noteZh: '喉音 *h₂ 在清塞音後送氣化並元音化（*th₂ > thi）。',
  },
  {
    id: 'bharati',
    pie: '*bʰéreti',
    glossZh: '他攜帶、承載',
    attestedVedic: 'bhárati',
    attestedDev: 'भरति',
    cognates: 'Grk. phérei · Lat. fert · Goth. baíriþ · Eng. bear',
    noteZh: 'PIE 濁送氣音 *bʰ 在梵語中忠實保留為 bh，*e > a。',
  },
  {
    id: 'veda',
    pie: '*wóyde',
    glossZh: '我知道（完成時）',
    attestedVedic: 'véda',
    attestedDev: 'वेद',
    cognates: 'Grk. oîda · Goth. wait · Eng. wit · OCS vědě',
    noteZh: '印伊合流 *oy > *ay > 單元音化為梵語 Guṇa 長元音 e！',
  },
  {
    id: 'dasa',
    pie: '*dék̑m̥',
    glossZh: '十',
    attestedVedic: 'dáśa',
    attestedDev: 'दश',
    cognates: 'Lat. decem · Grk. déka · Goth. taíhun · Eng. ten',
    noteZh: 'Satəm（*k̑ > ś）+ *e > a + 成音節鼻音 *m̥ > a。',
  },
  {
    id: 'panca',
    pie: '*pénkʷe',
    glossZh: '五',
    attestedVedic: 'páñca',
    attestedDev: 'पञ्च',
    cognates: 'Grk. pénte · Lat. quīnque · Lith. penkì · Eng. five',
    noteZh: '齶化律（*kʷ 在 *e 前 > c）並帶動前方鼻音同化為齶鼻音 ñ。',
  },
  {
    id: 'tisthati',
    pie: '*stísth₂eti',
    glossZh: '他站立',
    attestedVedic: 'tíṣṭhati',
    attestedDev: 'तिष्ठति',
    cognates: 'Lat. sistit · Grk. hístēsi · Av. hištaiti',
    noteZh: '疊音簡化 + RUKI 律（i 後 s > ṣ）+ 捲舌同化（ṣt > ṣṭ）+ *h₂ 送氣（ṭh）。',
  },
  {
    id: 'nidah',
    pie: '*nisdós',
    glossZh: '鳥巢',
    attestedVedic: 'nīḍáḥ',
    attestedDev: 'नीडः',
    cognates: 'Eng. nest · Lat. nīdus · Arm. nist',
    noteZh: 'RUKI 濁化（*isd > *iẓḍ）→ *ẓ 脫落並補償延長為 ī，留捲舌音 ḍ！',
  },
  {
    id: 'agni',
    pie: '*h₁n̥gʷnís',
    glossZh: '火（阿耆尼）',
    attestedVedic: 'agníḥ',
    attestedDev: 'अग्निः',
    cognates: 'Lat. ignis · Lith. ugnìs · OCS ognĭ · Hitt. agniš',
    noteZh: '詞首喉音脫落 + *n̥ > a + *gʷ（輔音前不齶化）> g。',
  },
  {
    id: 'ca',
    pie: '*kʷe',
    glossZh: '和、且（附著連詞）',
    attestedVedic: 'ca',
    attestedDev: 'च',
    cognates: 'Lat. -que · Grk. te · Goth. -h · Myc. -qe',
    noteZh: '最簡潔的第二齶化律範例：*kʷ 在 *e 前齶化為 c，隨後 *e > a。',
  },
];

function stripAccentsForDevanagari(iast: string): string {
  return iast
    .normalize('NFD')
    .replace(/[\u0301\u0300\u0302]/g, '')
    .normalize('NFC');
}

/**
 * Interactive step-by-step PIE → Proto-Indo-Iranian → Vedic Sanskrit sound-law simulator.
 */
export function derivePieToSanskrit(rawInput: string): DerivationResult {
  const cleaned = rawInput.trim();
  const normalizedPresetKey = cleaned.replace(/^\*/, '').normalize('NFC').toLowerCase();
  const matchedPreset = PIE_DERIVATION_PRESETS.find(
    (p) => p.pie.replace(/^\*/, '').normalize('NFC').toLowerCase() === normalizedPresetKey,
  );

  let form = cleaned.replace(/^\*/, '').trim();
  // Normalize common user ASCII/Unicode PIE spellings
  form = form
    .normalize('NFC')
    .replace(/ḱ/g, 'k̑')
    .replace(/ǵ/g, 'g̑')
    .replace(/h1/g, 'h₁')
    .replace(/h2/g, 'h₂')
    .replace(/h3/g, 'h₃')
    .replace(/k\^w|kw/g, 'kʷ')
    .replace(/g\^w|gw/g, 'gʷ')
    .replace(/u̯/g, 'w')
    .replace(/i̯/g, 'y')
    .replace(/bh/g, 'bʰ')
    .replace(/dh/g, 'dʰ')
    .replace(/gh/g, 'gʰ');

  const steps: DerivationStep[] = [];
  const pushStep = (stage: string, ruleZh: string, nextForm: string, explanationZh: string) => {
    if (nextForm !== form) {
      steps.push({ stage, ruleZh, before: `*${form}`, after: `*${nextForm}`, explanationZh });
      form = nextForm;
    }
  };

  // Preserve accent position loosely by stripping acute for rule matching while keeping clean IAST
  const noAccent = form
    .normalize('NFD')
    .replace(/[\u0301\u0300]/g, '')
    .normalize('NFC');
  form = noAccent;

  // 1. Laryngeal coloring, compensatory lengthening, and voiceless aspirates
  {
    let next = form;
    // Initial laryngeal before vowel/syllabic resonant drops
    next = next.replace(/^[hH][₁₂₃]?(?=[aeoēōāiuwyrmnl])/g, '');
    // Special *sth₂ before consonant -> sthi (or stha before vowel)
    next = next.replace(/([ptk])h₂(?=[ptkbdgmnrls])/g, '$1ʰi');
    // Voiceless stop + h₂ before vowel -> voiceless aspirate
    next = next.replace(/([ptk])h₂(?=[aeoēōāiu])/g, '$1ʰ');
    // Vowel + laryngeal + consonant/end -> lengthened vowel
    next = next
      .replace(/e[hH][₁₂₃](?=[ptkbdgmnrlswy]|$)/g, 'ē')
      .replace(/o[hH][₁₂₃](?=[ptkbdgmnrlswy]|$)/g, 'ō')
      .replace(/a[hH][₁₂₃](?=[ptkbdgmnrlswy]|$)/g, 'ā')
      .replace(/i[hH][₁₂₃](?=[ptkbdgmnrlswy]|$)/g, 'ī')
      .replace(/u[hH][₁₂₃](?=[ptkbdgmnrlswy]|$)/g, 'ū');
    // Interconsonantal laryngeal -> Sanskrit i (PII *H > i)
    next = next.replace(/(?<=[ptkbdgmnrlswyʰ])[hH][₁₂₃](?=[ptkbdgmnrlswy])/g, 'i');
    // Remaining laryngeals drop
    next = next.replace(/[hH][₁₂₃]?/g, '');
    pushStep(
      'Stage 1 · 晚期 PIE 喉音演變',
      '喉音理論（Laryngeal Theory）',
      next,
      '喉音 *h₁/*h₂/*h₃ 脫落並觸發補償延長（*VH C > V̄C）、輔音間元音化為 i（*CHC > i）或使清塞音送氣（*Th₂ > Th）。',
    );
  }

  // 2. Satəm palatovelars (*k̑, *g̑, *g̑ʰ -> *ć, *j́, *j́ʰ)
  {
    const next = form
      .replace(/k̑/g, 'ć')
      .replace(/g̑ʰ/g, 'j́ʰ')
      .replace(/g̑/g, 'j́');
    pushStep(
      'Stage 2 · 原始印度-伊朗語',
      'Satəm 齶軟齶音噝音化',
      next,
      'PIE 齶軟齶音 *k̑, *g̑, *g̑ʰ 前化為印伊語噝塞擦音 *ć, *j́, *j́ʰ（後續演變為梵語 ś, j, h）。',
    );
  }

  // 3. Law of Palatals (before PIE *e, *ē, *i, *ī, *y) + Labiovelar delabialization
  {
    let next = form;
    // Palatalize velars & labiovelars before front vowels *e, *ē, *i, *ī, *y
    next = next
      .replace(/kʷ?(?=[eēiīy])/g, 'c')
      .replace(/gʷ?ʰ(?=[eēiīy])/g, 'jʰ')
      .replace(/gʷ?(?=[eēiīy])/g, 'j');
    // Delabialize remaining labiovelars
    next = next.replace(/kʷ/g, 'k').replace(/gʷʰ/g, 'gʰ').replace(/gʷ/g, 'g');
    pushStep(
      'Stage 3 · 原始印度-伊朗語',
      '第二齶化律（Law of Palatals）',
      next,
      '唇軟齶音與軟齶音在 PIE 前元音 *e/*i/*y 前齶化為 c, j, jʰ（隨後其餘唇軟齶音去圓唇併入 k, g, gʰ）。',
    );
  }

  // 4. Syllabic resonants (*m̥, *n̥ -> a; *r̥, *l̥ -> ṛ)
  {
    const next = form
      .replace(/m̥|n̥/g, 'a')
      .replace(/r̥|l̥/g, 'ṛ');
    pushStep(
      'Stage 4 · 原始印度-伊朗語',
      '成音節響音演變（Syllabic Resonants）',
      next,
      '成音節鼻音 *m̥, *n̥ 元音化為短 a；成音節流音 *r̥, *l̥ 保留為梵語元音 ṛ。',
    );
  }

  // 5. Brugmann's Law (*o in open syllable -> ā) & Indo-Iranian Vowel Merger (*e, *o -> a) + Diphthongs
  {
    let next = form;
    // Diphthongs *ey/*oy/*ay -> e, *ew/*ow/*aw -> o (before C or end)
    next = next
      .replace(/[eoa]y(?=[ptkbdgmnrlscjśṣzʰ]|$)/g, 'e')
      .replace(/[eoa]w(?=[ptkbdgmnrlscjśṣzʰ]|$)/g, 'o');
    // Brugmann's Law heuristic: *o followed by single resonant/consonant + vowel (excluding final -os/-om)
    next = next.replace(/o(?=[rlmnw][aeoēōāiu])/g, 'ā');
    // Vowel merger: *e, *o -> a ; *ē, *ō -> ā (skip e/o just created from diphthongs? Protect via placeholder)
    const protectedNext = form
      .replace(/[eoa]y(?=[ptkbdgmnrlscjśṣzʰ]|$)/g, 'Ē')
      .replace(/[eoa]w(?=[ptkbdgmnrlscjśṣzʰ]|$)/g, 'Ō')
      .replace(/o(?=[rlmnw][aeoēōāiu])/g, 'ā')
      .replace(/[eo]/g, 'a')
      .replace(/[ēō]/g, 'ā')
      .replace(/Ē/g, 'e')
      .replace(/Ō/g, 'o');
    next = protectedNext;
    pushStep(
      'Stage 5 · 原始印度-伊朗語',
      '印伊元音大合流與雙元音單元音化',
      next,
      'PIE *e, *o, *a 合流為 a（*ē, *ō, *ā > ā）；開音節 *o 依布魯格曼律拉長為 ā；雙元音 *ey/*oy > e、*ew/*ow > o。',
    );
  }

  // 6. RUKI sound law & Retroflexion (*nisd- > nīḍ-, RUKI s > ṣ, ṣt > ṣṭ)
  {
    let next = form;
    // Voiced *z cluster from RUKI + voiced dental (*isd -> īḍ, *usd -> ūḍ)
    next = next
      .replace(/isd/g, 'īḍ')
      .replace(/usd/g, 'ūḍ')
      .replace(/rsd/g, 'ṛḍ');
    // Simplification of reduplicated *stist- -> tist-
    next = next.replace(/^sti(?=st)/g, 'ti');
    // RUKI: s after i, ī, u, ū, e, o, r, ṛ, k (not at word end and not before r)
    next = next.replace(/(?<=[iīuūeorṛk])s(?![r$]|$)/g, 'ṣ');
    // Retroflex assimilation after ṣ
    next = next.replace(/ṣtʰ/g, 'ṣṭʰ').replace(/ṣt/g, 'ṣṭ');
    pushStep(
      'Stage 6 · 印伊 → 吠陀音變',
      'RUKI 捲舌音律與同化（ṣatva）',
      next,
      '在 r/ṛ, u, k, i 之後的 *s 捲舌化為 ṣ（並帶動後接 t > ṭ）；濁噝音 *z 脫落同時觸發補償延長與捲舌化（*isd > īḍ）。',
    );
  }

  // 7. Bartholomae's Law (Dʰ + T -> D + Dʰ)
  {
    const next = form
      .replace(/bʰt/g, 'bdʰ')
      .replace(/dʰt/g, 'ddʰ')
      .replace(/gʰt/g, 'gdʰ');
    pushStep(
      'Stage 7 · 原始印度-伊朗語',
      '巴托洛梅律（Bartholomae’s Law）',
      next,
      '濁送氣塞音 + 清塞音順行同化為「濁不送氣 + 濁送氣」（如 *dʰ + t > ddh、*bʰ + t > bdh）。',
    );
  }

  // 8. Grassmann's Law (dissimilation of two aspirates in one word)
  {
    let next = form;
    // If at least two ʰ markers exist, strip the first one
    if ((next.match(/ʰ/g) || []).length >= 2) {
      next = next.replace(/ʰ/, '');
    }
    pushStep(
      'Stage 8 · 吠陀梵語音變',
      '格拉斯曼送氣異化律（Grassmann’s Law）',
      next,
      '同詞出現兩個送氣塞音時，前一個送氣塞音失去送氣（如 *dʰadʰāti > dadhāti、*bʰuddʰa > buddha）。',
    );
  }

  // 9. Final Sanskrit reflexes (ć > ś, j́ > j, j́ʰ/jʰ > h, w > v, nc > ñc, -ār > -ā, final -s > -ḥ, Cʰ -> Ch)
  {
    let next = form
      .replace(/ć/g, 'ś')
      .replace(/j́ʰ|jʰ/g, 'h')
      .replace(/j́/g, 'j')
      .replace(/w/g, 'v')
      .replace(/n(?=c|j)/g, 'ñ')
      .replace(/([ptkbdgcjṭḍ])ʰ/g, '$1h')
      .replace(/ār$/, 'ā')
      .replace(/s$/, 'ḥ');
    pushStep(
      'Stage 9 · 吠陀／古典梵語定型',
      '梵語音系定型與詞尾連音',
      next,
      '噝音 *ć > ś、濁齶送氣 > h、半元音 w > v、鼻音同部位同化（nc > ñc）、詞尾 *-s 轉為止氣音 -ḥ（visarga）。',
    );
  }

  // Convert final step's `after` to drop leading `*` for attested reflex
  const finalIast = matchedPreset ? matchedPreset.attestedVedic : form;
  let finalDevanagari = matchedPreset ? matchedPreset.attestedDev : '';
  if (!finalDevanagari) {
    try {
      finalDevanagari = Sanscript.t(stripAccentsForDevanagari(finalIast), 'iast', 'devanagari');
    } catch {
      finalDevanagari = finalIast;
    }
  }

  return {
    input: cleaned.startsWith('*') ? cleaned : `*${cleaned}`,
    finalIast,
    finalDevanagari,
    steps,
    matchedPreset,
  };
}

export interface OpenIeProject {
  id: string;
  name: string;
  organization: string;
  license: string;
  statusInPrakriya: 'bundled' | 'linked';
  url: string;
  repoUrl?: string;
  descriptionZh: string;
  sanskritValueZh: string;
}

export const OPEN_IE_PROJECTS: OpenIeProject[] = [
  {
    id: 'iecor',
    name: 'IE-CoR — Indo-European Cognate Relationships (v1.1)',
    organization: 'Max Planck Institute for Evolutionary Anthropology (Heggarty, Anderson & Scarborough 2024)',
    license: 'CC BY 4.0',
    statusInPrakriya: 'bundled',
    url: 'https://iecor.clld.org/',
    repoUrl: 'https://github.com/lexibank/iecor',
    descriptionZh:
      '當代最權威的開源印歐語同源關係 CLDF 資料庫（支撐 2023 年《Science》封面級論文與 2025 年《Scientific Data》資料論文），涵蓋 160 種古今印歐語言、170 個核心概念、25,731 條詞彙與專家審訂的 EWAia / LIV² / NIL 詞源注釋。',
    sanskritValueZh:
      '已完整編譯離線整合至本平台：收錄 167 條早期吠陀梵語（含重音與天城體）、136 條 PIE 構擬詞根，跨 10 大印歐語支（含吐火羅語 A/B、于闐語、粟特語、阿維斯陀語、赫梯語、古希臘語、拉丁語、哥德語）並與梵語詞彙表雙向關聯。',
  },
  {
    id: 'ud-vedic',
    name: 'Universal Dependencies — Vedic Sanskrit (UD_Sanskrit-Vedic)',
    organization: 'University of Zurich & Heinrich Heine University Düsseldorf (Hellwig, Scarlata, Ackermann, Widmer)',
    license: 'CC BY-SA 4.0',
    statusInPrakriya: 'bundled',
    url: 'https://universaldependencies.org/treebanks/sa_vedic/index.html',
    repoUrl: 'https://github.com/UniversalDependencies/UD_Sanskrit-Vedic',
    descriptionZh:
      '《梨俱吠陀》與吠陀散文的依存句法樹庫，提供印歐比較句法研究（語序、格功能、動名詞與小品詞）的黃金標準語料。',
    sanskritValueZh:
      '已整合至「語法參考 → 語料與樹庫」分頁，可點擊檢視每一詞的 DCS 詞元、形態標記與依存句法中心語。',
  },
  {
    id: 'proiel',
    name: 'PROIEL Treebank — Old Indo-European Parallel Corpus',
    organization: 'University of Oslo (Dag Haug et al.)',
    license: 'CC BY-NC-SA 3.0',
    statusInPrakriya: 'linked',
    url: 'https://proiel.github.io/',
    repoUrl: 'https://github.com/proiel/proiel-treebank',
    descriptionZh:
      '古印歐語平行句法樹庫，涵蓋古希臘語、拉丁語、哥德語、古教會斯拉夫語與古典亞美尼亞語，附帶資訊結構與語法標註，是印歐歷史比較句法學的核心基礎設施。',
    sanskritValueZh:
      '可與 UD_Sanskrit-Vedic 對讀，比較吠陀梵語、荷馬希臘語與拉丁語的絕對格（Locative/Genitive/Ablative Absolute）、中動態與語氣系統。',
  },
  {
    id: 'utexas-lrc',
    name: 'UT Austin LRC — Indo-European Lexicon (Pokorny) & EIEOL',
    organization: 'Linguistics Research Center, University of Texas at Austin',
    license: 'Open Educational Resource',
    statusInPrakriya: 'linked',
    url: 'https://lrc.la.utexas.edu/lex',
    descriptionZh:
      '德州大學奧斯汀分校語言學研究中心維護的 Pokorny《印歐語詞源辭典》（IEW）線上主詞根索引，以及 Early Indo-European Online（EIEOL）免費古印歐語精讀課程（含吠陀梵語、赫梯語、吐火羅語、阿維斯陀語、古希臘語、拉丁語、哥德語、古教會斯拉夫語）。',
    sanskritValueZh:
      '極適合從梵語延伸學習阿維斯陀語（伊朗語支）與吐火羅語（絲路佛典語支），並反查 Pokorny 傳統詞根編號。',
  },
  {
    id: 'starostinpie',
    name: 'CLDF Lexibank — Starostin PIE & Dyen IE Wordlists',
    organization: 'CLDF / Lexibank Consortium (MPI-EVA)',
    license: 'CC BY 4.0',
    statusInPrakriya: 'linked',
    url: 'https://github.com/SequenceComparison/starostinpie',
    repoUrl: 'https://github.com/lexibank',
    descriptionZh:
      '以標準化 Cross-Linguistic Data Format（CLDF）封裝的印歐語計算歷史語言學基準資料集（含 Starostin PIE 與 Dyen 1992 詞表），供音韻對應與同源詞自動檢測研究使用。',
    sanskritValueZh:
      '與 IE-CoR 同屬 CLDF 生態系，方便對印歐語音段對齊（phonetic alignment）與同源分群演算法做進階探索。',
  },
  {
    id: 'wiktionary-pie',
    name: 'Wiktionary — Proto-Indo-European Reconstructions & Descendant Trees',
    organization: 'Wikimedia Community (CC BY-SA 4.0)',
    license: 'CC BY-SA 4.0',
    statusInPrakriya: 'linked',
    url: 'https://en.wiktionary.org/wiki/Category:Proto-Indo-European_roots',
    descriptionZh:
      '由語言學愛好者與學者共同協作的開放式 PIE 詞根庫（大量引用 LIV²、NIL、EWAia、De Vaan、Beekes、Kroonen 等當代萊頓／德國印歐詞源辭典），提供最完整的派生樹狀圖。',
    sanskritValueZh:
      '可從任意梵語單詞快速追查其 PIE 詞根、各類派生後綴（*-tó-, *-ti-, *-ter-）與全語族後裔。',
  },
];
