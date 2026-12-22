/**
 * Rich Pedagogical Data for Prakriyā Sanskrit Core Track (U01–U05 Complete Content)
 * Synthesizing Maurer, Goldman, 北塔《梵語入門》, 羅鴻《雅言拾級》, 葉少勇《梵語寶典》,
 * Medhā Michika (AVG), McComas Taylor (Little Red Book), Arṇanidhi, Stenzler, UBC, Columbia, & Speijer.
 */

export interface PhonologyCell {
  devanagari: string;
  iast: string;
  ipa: string;
  noteZh?: string;
}

export interface VowelPhonologyRow {
  placeZh: string;
  placeSkt: string;
  placeEn: string;
  short: PhonologyCell | null;
  long: PhonologyCell[];
}

export const DEVANAGARI_AUDIO_MAP: Record<string, string> = {
  // 13 Svara (Vowels) — UBC Sanskrit Learning Tools (Prof. Adheesh Sathaye)
  'अ': '/audio/devanagari/a.mp3',
  'आ': '/audio/devanagari/aa.mp3',
  'इ': '/audio/devanagari/i.mp3',
  'ई': '/audio/devanagari/ii.mp3',
  'उ': '/audio/devanagari/u.mp3',
  'ऊ': '/audio/devanagari/uu.mp3',
  'ऋ': '/audio/devanagari/rv.mp3',
  'ॠ': '/audio/devanagari/rrv.mp3',
  'ऌ': '/audio/devanagari/lv.mp3',
  'ए': '/audio/devanagari/e.mp3',
  'ऐ': '/audio/devanagari/ai.mp3',
  'ओ': '/audio/devanagari/o.mp3',
  'औ': '/audio/devanagari/au.mp3',
  // 33 Vyañjana (Consonants)
  'क': '/audio/devanagari/ka.mp3',
  'ख': '/audio/devanagari/kha.mp3',
  'ग': '/audio/devanagari/ga.mp3',
  'घ': '/audio/devanagari/gha.mp3',
  'ङ': '/audio/devanagari/nga.mp3',
  'ह': '/audio/devanagari/ha.mp3',
  'च': '/audio/devanagari/ca.mp3',
  'छ': '/audio/devanagari/cha.mp3',
  'ज': '/audio/devanagari/ja.mp3',
  'झ': '/audio/devanagari/jha.mp3',
  'ञ': '/audio/devanagari/nya.mp3',
  'य': '/audio/devanagari/ya.mp3',
  'श': '/audio/devanagari/sha.mp3',
  'ट': '/audio/devanagari/tta.mp3',
  'ठ': '/audio/devanagari/ttha.mp3',
  'ड': '/audio/devanagari/dda.mp3',
  'ढ': '/audio/devanagari/ddha.mp3',
  'ण': '/audio/devanagari/nna.mp3',
  'र': '/audio/devanagari/ra.mp3',
  'ष': '/audio/devanagari/ssa.mp3',
  'त': '/audio/devanagari/ta.mp3',
  'थ': '/audio/devanagari/tha.mp3',
  'द': '/audio/devanagari/da.mp3',
  'ध': '/audio/devanagari/dha.mp3',
  'न': '/audio/devanagari/na.mp3',
  'ल': '/audio/devanagari/la.mp3',
  'स': '/audio/devanagari/sa.mp3',
  'प': '/audio/devanagari/pa.mp3',
  'फ': '/audio/devanagari/pha.mp3',
  'ब': '/audio/devanagari/ba.mp3',
  'भ': '/audio/devanagari/bha.mp3',
  'म': '/audio/devanagari/ma.mp3',
  'व': '/audio/devanagari/va.mp3',
};

export const SVARA_PHONOLOGY_ROWS: VowelPhonologyRow[] = [
  {
    placeZh: '喉音（軟腭）',
    placeSkt: 'kaṇṭhya',
    placeEn: 'Velar',
    short: { devanagari: 'अ', iast: 'a', ipa: 'ə', noteZh: '固有短元音，輔音默認附帶' },
    long: [{ devanagari: 'आ', iast: 'ā', ipa: 'aː', noteZh: '長喉元音，音長為短元音兩拍' }],
  },
  {
    placeZh: '硬腭音',
    placeSkt: 'tālavya',
    placeEn: 'Palatal',
    short: { devanagari: 'इ', iast: 'i', ipa: 'i' },
    long: [{ devanagari: 'ई', iast: 'ī', ipa: 'iː' }],
  },
  {
    placeZh: '唇音',
    placeSkt: 'oṣṭhya',
    placeEn: 'Labial',
    short: { devanagari: 'उ', iast: 'u', ipa: 'u' },
    long: [{ devanagari: 'ऊ', iast: 'ū', ipa: 'uː' }],
  },
  {
    placeZh: '頂音（捲舌）',
    placeSkt: 'mūrdhanya',
    placeEn: 'Retroflex',
    short: { devanagari: 'ऋ', iast: 'ṛ', ipa: 'r̩', noteZh: '成音節捲舌顫音' },
    long: [{ devanagari: 'ॠ', iast: 'ṝ', ipa: 'r̩ː', noteZh: '長捲舌元音，見於親屬名詞複數屬格等' }],
  },
  {
    placeZh: '齒音',
    placeSkt: 'dantya',
    placeEn: 'Dental',
    short: { devanagari: 'ऌ', iast: 'ḷ', ipa: 'l̩', noteZh: '罕見成音節邊音，主要見於詞根 √kḷp' },
    long: [],
  },
  {
    placeZh: '喉腭二合音',
    placeSkt: 'kaṇṭhatālavya',
    placeEn: 'Palato-Velar',
    short: null,
    long: [
      { devanagari: 'ए', iast: 'e', ipa: 'eː', noteZh: 'Guṇa 複合長元音（永長）' },
      { devanagari: 'ऐ', iast: 'ai', ipa: 'aiː', noteZh: 'Vṛddhi 雙元音（永長）' },
    ],
  },
  {
    placeZh: '喉唇二合音',
    placeSkt: 'kaṇṭhoṣṭhya',
    placeEn: 'Labio-Velar',
    short: null,
    long: [
      { devanagari: 'ओ', iast: 'o', ipa: 'oː', noteZh: 'Guṇa 複合長元音（永長）' },
      { devanagari: 'औ', iast: 'au', ipa: 'auː', noteZh: 'Vṛddhi 雙元音（永長）' },
    ],
  },
];

export interface PhonologyRow {
  placeZh: string;
  placeSkt: string;
  placeEn: string;
  cells: Array<PhonologyCell | null>; // 7 columns: unv-unasp, unv-asp, v-unasp, v-asp, nasal, semivowel, sibilant/aspirate
}

export const PHONOLOGY_COLUMNS = [
  { zh: '清不送氣', skt: 'aghoṣa alpaprāṇa' },
  { zh: '清送氣', skt: 'aghoṣa mahāprāṇa' },
  { zh: '濁不送氣', skt: 'ghoṣavat alpaprāṇa' },
  { zh: '濁送氣', skt: 'ghoṣavat mahāprāṇa' },
  { zh: '鼻音', skt: 'anunāsika' },
  { zh: '半元音', skt: 'antaḥstha' },
  { zh: '擦／氣音', skt: 'ūṣman' },
];

export const PHONOLOGY_MATRIX: PhonologyRow[] = [
  {
    placeZh: '喉音（軟腭）',
    placeSkt: 'kaṇṭhya',
    placeEn: 'Velar',
    cells: [
      { devanagari: 'क', iast: 'ka', ipa: 'kə' },
      { devanagari: 'ख', iast: 'kha', ipa: 'kʰə' },
      { devanagari: 'ग', iast: 'ga', ipa: 'ɡə' },
      { devanagari: 'घ', iast: 'gha', ipa: 'ɡʱə' },
      { devanagari: 'ङ', iast: 'ṅa', ipa: 'ŋə', noteZh: '僅見於喉音前如 aṅga' },
      null,
      { devanagari: 'ह', iast: 'ha', ipa: 'ɦə', noteZh: '濁喉擦音' },
    ],
  },
  {
    placeZh: '硬腭音',
    placeSkt: 'tālavya',
    placeEn: 'Palatal',
    cells: [
      { devanagari: 'च', iast: 'ca', ipa: 'tɕə' },
      { devanagari: 'छ', iast: 'cha', ipa: 'tɕʰə' },
      { devanagari: 'ज', iast: 'ja', ipa: 'dʑə' },
      { devanagari: 'झ', iast: 'jha', ipa: 'dʑʱə' },
      { devanagari: 'ञ', iast: 'ña', ipa: 'ɲə' },
      { devanagari: 'य', iast: 'ya', ipa: 'jə' },
      { devanagari: 'श', iast: 'śa', ipa: 'ɕə', noteZh: '舌面清擦音' },
    ],
  },
  {
    placeZh: '頂音（捲舌）',
    placeSkt: 'mūrdhanya',
    placeEn: 'Retroflex',
    cells: [
      { devanagari: 'ट', iast: 'ṭa', ipa: 'ʈə' },
      { devanagari: 'ठ', iast: 'ṭha', ipa: 'ʈʰə' },
      { devanagari: 'ड', iast: 'ḍa', ipa: 'ɖə' },
      { devanagari: 'ढ', iast: 'ḍha', ipa: 'ɖʱə' },
      { devanagari: 'ण', iast: 'ṇa', ipa: 'ɳə', noteZh: '頂化規則產物 rāmeṇa' },
      { devanagari: 'र', iast: 'ra', ipa: 'rə' },
      { devanagari: 'ष', iast: 'ṣa', ipa: 'ʂə', noteZh: 'RUKI 捲舌擦音' },
    ],
  },
  {
    placeZh: '齒音',
    placeSkt: 'dantya',
    placeEn: 'Dental',
    cells: [
      { devanagari: 'त', iast: 'ta', ipa: 't̪ə' },
      { devanagari: 'थ', iast: 'tha', ipa: 't̪ʰə' },
      { devanagari: 'द', iast: 'da', ipa: 'd̪ə' },
      { devanagari: 'ध', iast: 'dha', ipa: 'd̪ʱə' },
      { devanagari: 'न', iast: 'na', ipa: 'n̪ə' },
      { devanagari: 'ल', iast: 'la', ipa: 'l̪ə' },
      { devanagari: 'स', iast: 'sa', ipa: 's̪ə' },
    ],
  },
  {
    placeZh: '唇音',
    placeSkt: 'oṣṭhya',
    placeEn: 'Labial',
    cells: [
      { devanagari: 'प', iast: 'pa', ipa: 'pə' },
      { devanagari: 'फ', iast: 'pha', ipa: 'pʰə' },
      { devanagari: 'ब', iast: 'ba', ipa: 'bə' },
      { devanagari: 'भ', iast: 'bha', ipa: 'bʱə' },
      { devanagari: 'म', iast: 'ma', ipa: 'mə' },
      { devanagari: 'व', iast: 'va', ipa: 'ʋə', noteZh: '齒唇半元音' },
      null,
    ],
  },
];

export const VOWEL_GRADATION_TABLE = [
  { series: 'a 類', simple: 'अ a / आ ā', guna: 'अ a', vrddhi: 'आ ā', semivowel: '—', example: '√gam → gacchati / gāmin' },
  { series: 'i 類', simple: 'इ i / ई ī', guna: 'ए e', vrddhi: 'ऐ ai', semivowel: 'य् y', example: '√nī → nayati (e+a→aya) / nāyaka' },
  { series: 'u 類', simple: 'उ u / ऊ ū', guna: 'ओ o', vrddhi: 'औ au', semivowel: 'व् v', example: '√bhū → bhavati (o+a→ava) / bhāva' },
  { series: 'ṛ 類', simple: 'ऋ ṛ / ॠ ṝ', guna: 'अर् ar', vrddhi: 'आर् ār', semivowel: 'र् r', example: '√kṛ → karoti / kāra' },
  { series: 'ḷ 類', simple: 'ऌ ḷ', guna: 'अल् al', vrddhi: 'आल् āl', semivowel: 'ल् l', example: '√kḷp → kalpate / kalpa' },
];

export interface SandhiRuleItem {
  id: string;
  unitId: string;
  category: 'vowel' | 'visarga' | 'retroflexion' | 'consonant';
  formula: string;
  titleZh: string;
  leftDev: string;
  rightDev: string;
  resultDev: string;
  leftIast: string;
  rightIast: string;
  resultIast: string;
  noteZh: string;
  sourceRef: string;
}

export const SANDHI_LAB_RULES: SandhiRuleItem[] = [
  {
    id: 's-v1',
    unitId: 'sa-u02',
    category: 'vowel',
    formula: 'a/ā + a/ā → ā',
    titleZh: '同類單純元音合併（Savarna-dīrgha）',
    leftDev: 'न',
    rightDev: 'अस्ति',
    resultDev: 'नास्ति',
    leftIast: 'na',
    rightIast: 'asti',
    resultIast: 'nāsti',
    noteZh: '相同部位的短／長元音相接時合併為對應長元音（i/ī+i/ī→ī，u/ū+u/ū→ū，ṛ+ṛ→ṝ）。',
    sourceRef: '葉少勇 p.2 · UBC L3 · 北塔 p.50',
  },
  {
    id: 's-v2',
    unitId: 'sa-u02',
    category: 'vowel',
    formula: 'a/ā + i/ī → e',
    titleZh: 'Guṇa 融合（a/ā + i/ī → e）',
    leftDev: 'महा',
    rightDev: 'इन्द्रः',
    resultDev: 'महेन्द्रः',
    leftIast: 'mahā',
    rightIast: 'indraḥ',
    resultIast: 'mahendraḥ',
    noteZh: 'a/ā 與異類單純元音相接產生 Guṇa：+i/ī→e，+u/ū→o（如 sūrya + udaya → sūryodaya），+ṛ→ar（mahā + ṛṣi → maharṣi）。',
    sourceRef: '葉少勇 p.2 · Goldman L3',
  },
  {
    id: 's-v3',
    unitId: 'sa-u02',
    category: 'vowel',
    formula: 'a/ā + e/ai → ai；a/ā + o/au → au',
    titleZh: 'Vṛddhi 融合',
    leftDev: 'तत्र',
    rightDev: 'एव',
    resultDev: 'तत्रैव',
    leftIast: 'tatra',
    rightIast: 'eva',
    resultIast: 'tatraiva',
    noteZh: 'a/ā 遇複合元音（e/ai/o/au）強化為最高階 Vṛddhi（ai / au）。',
    sourceRef: '葉少勇 p.2 · UBC L3',
  },
  {
    id: 's-v4',
    unitId: 'sa-u02',
    category: 'vowel',
    formula: 'i/ī + 異元音 → y；u/ū + 異元音 → v',
    titleZh: '半元音化（Yaṇ Sandhi）',
    leftDev: 'इति',
    rightDev: 'उवाच',
    resultDev: 'इत्युवाच',
    leftIast: 'iti',
    rightIast: 'uvāca',
    resultIast: 'ity uvāca',
    noteZh: 'i/ī、u/ū、ṛ 後接不同元音時，分別轉為對應半元音 y、v、r。',
    sourceRef: '葉少勇 p.2 · 羅鴻 L4',
  },
  {
    id: 's-v5',
    unitId: 'sa-u02',
    category: 'vowel',
    formula: '-e/-o + a- → -e ’- / -o ’-',
    titleZh: 'Avagraha 略音（Pūrvarūpa）',
    leftDev: 'वने',
    rightDev: 'अत्र',
    resultDev: 'वनेऽत्र',
    leftIast: 'vane',
    rightIast: 'atra',
    resultIast: 'vane ’tra',
    noteZh: '詞尾 -e 或 -o 後接短 a- 時，a- 脫落並在天城體以略音符 ऽ（avagraha）標記。',
    sourceRef: '葉少勇 p.2 · 北塔 L2',
  },
  {
    id: 's-vis1',
    unitId: 'sa-u05',
    category: 'visarga',
    formula: '-aḥ + a- → -o ’-',
    titleZh: '止聲 -aḥ 遇短 a- 變 -o 並略去 a-',
    leftDev: 'रामः',
    rightDev: 'अवदत्',
    resultDev: 'रामोऽवदत्',
    leftIast: 'rāmaḥ',
    rightIast: 'avadat',
    resultIast: 'rāmo ’vadat',
    noteZh: '古典梵語最高頻連音之一！閱讀時看到 -o ’- 應立刻還原為 -aḥ + a-。',
    sourceRef: '02.zip Visarga Sandhi p.4 · 北塔 L3',
  },
  {
    id: 's-vis2',
    unitId: 'sa-u05',
    category: 'visarga',
    formula: '-aḥ + 濁輔音 → -o + 濁輔音',
    titleZh: '止聲 -aḥ 遇濁輔音變 -o',
    leftDev: 'नृपः',
    rightDev: 'गच्छति',
    resultDev: 'नृपो गच्छति',
    leftIast: 'nṛpaḥ',
    rightIast: 'gacchati',
    resultIast: 'nṛpo gacchati',
    noteZh: '凡濁塞音、鼻音、半元音 y/r/l/v 與濁喉音 h 之前，-aḥ 一律變為 -o。',
    sourceRef: '02.zip Visarga Sandhi p.5 · 北塔 L3',
  },
  {
    id: 's-vis3',
    unitId: 'sa-u05',
    category: 'visarga',
    formula: '-aḥ + 非 a 元音 → -a + 元音（不再連音）',
    titleZh: '止聲 -aḥ 遇其他元音脫落 ḥ',
    leftDev: 'रामः',
    rightDev: 'उवाच',
    resultDev: 'राम उवाच',
    leftIast: 'rāmaḥ',
    rightIast: 'uvāca',
    resultIast: 'rāma uvāca',
    noteZh: '止聲脫落後露出的 -a 與後續元音「不可」再進行元音融合（保留 hiātus）。',
    sourceRef: '02.zip Visarga Sandhi p.4 · 葉少勇 p.2',
  },
  {
    id: 's-vis4',
    unitId: 'sa-u05',
    category: 'visarga',
    formula: '-ḥ + c/ch → -ś；+ ṭ/ṭh → -ṣ；+ t/th → -s',
    titleZh: '止聲遇清塞音同化為對應擦音',
    leftDev: 'नृपः',
    rightDev: 'च',
    resultDev: 'नृपश्च',
    leftIast: 'nṛpaḥ',
    rightIast: 'ca',
    resultIast: 'nṛpaś ca',
    noteZh: '依後續清塞音發音部位同化：硬腭 c/ch→ś、捲舌 ṭ/ṭh→ṣ、齒音 t/th→s；遇 k/kh/p/ph 則保持 ḥ 不變。',
    sourceRef: '02.zip Visarga Sandhi p.7 · 葉少勇 p.2',
  },
  {
    id: 's-vis5',
    unitId: 'sa-u05',
    category: 'visarga',
    formula: '非 a/ā 元音 + ḥ + 濁音 → -r',
    titleZh: '非 a/ā 止聲遇濁音還原為 -r',
    leftDev: 'मुनिः',
    rightDev: 'वदति',
    resultDev: 'मुनिर्वदति',
    leftIast: 'muniḥ',
    rightIast: 'vadati',
    resultIast: 'munir vadati',
    noteZh: '若後面緊接 r-，則前一個 -r 脫落且其前短元音拉長（如 punar + rāmaḥ → punā rāmaḥ）。',
    sourceRef: '02.zip Visarga Sandhi p.6 · 北塔 L4',
  },
  {
    id: 's-ret1',
    unitId: 'sa-u05',
    category: 'retroflexion',
    formula: 'ṛ/ṝ/r/ṣ … n → ṇ（中隔僅限元音、喉音、唇音、y/v/h/ṃ）',
    titleZh: '頂化律（ṇatva，Stenzler §45）',
    leftDev: 'राम',
    rightDev: '+ एन',
    resultDev: 'रामेण',
    leftIast: 'rāma',
    rightIast: '+ ena',
    resultIast: 'rāmeṇa',
    noteZh: '對比 ratha + ena → rathena（因中間出現齒音 th 阻斷舌尖捲舌狀態，故 n 不頂化）。',
    sourceRef: 'Cerebralisations-Gesetz.jpg §45 · 北塔 p.58',
  },
  {
    id: 's-ret2',
    unitId: 'sa-u05',
    category: 'retroflexion',
    formula: 'RUKI（r/u/k/i 非 a/ā）+ s → ṣ',
    titleZh: 'RUKI 擦音頂化律（ṣatva，Stenzler §46）',
    leftDev: 'वाक्',
    rightDev: '+ सु',
    resultDev: 'वाक्षु',
    leftIast: 'vāk',
    rightIast: '+ su',
    resultIast: 'vākṣu',
    noteZh: '詞內 s 前方為 k、r、l 或非 a/ā 元音（如 i/u/e/o）且後方非 r/ṛ 時，s 變為捲舌 ṣ（如 muni + su → muniṣu）。',
    sourceRef: 'Cerebralisations-Gesetz.jpg §46 · 葉少勇 p.3',
  },
];

export interface ParadigmRowData {
  labelZh: string;
  labelEn: string;
  cells: Array<{
    dev: string;
    iast: string;
    stem?: string;
    ending?: string;
  }>;
}

export interface ParadigmTableData {
  id: string;
  unitId: string;
  titleZh: string;
  titleEn: string;
  sourceRef: string;
  columns: string[];
  rows: ParadigmRowData[];
}

export const PARADIGM_TABLES: ParadigmTableData[] = [
  {
    id: 'p-bhu-pres',
    unitId: 'sa-u03',
    titleZh: '第 1 類動詞現在式主動（Parasmaipada）：√भू bhū「成為／是」',
    titleEn: 'Class 1 Present Indicative Active: √bhū → bhava- + Tiṅ',
    sourceRef: 'Maurer L1 · 北塔 L1 · Little Red Book · 葉少勇 p.10',
    columns: ['單數 Singular', '雙數 Dual', '複數 Plural'],
    rows: [
      {
        labelZh: '第三人稱 (3rd)',
        labelEn: 'Prathama',
        cells: [
          { dev: 'भवति', iast: 'bhavati', stem: 'bhava-', ending: 'ti' },
          { dev: 'भवतः', iast: 'bhavataḥ', stem: 'bhava-', ending: 'taḥ' },
          { dev: 'भवन्ति', iast: 'bhavanti', stem: 'bhava-', ending: 'nti' },
        ],
      },
      {
        labelZh: '第二人稱 (2nd)',
        labelEn: 'Madhyama',
        cells: [
          { dev: 'भवसि', iast: 'bhavasi', stem: 'bhava-', ending: 'si' },
          { dev: 'भवथः', iast: 'bhavathaḥ', stem: 'bhava-', ending: 'thaḥ' },
          { dev: 'भवथ', iast: 'bhavatha', stem: 'bhava-', ending: 'tha' },
        ],
      },
      {
        labelZh: '第一人稱 (1st)',
        labelEn: 'Uttama',
        cells: [
          { dev: 'भवामि', iast: 'bhavāmi', stem: 'bhavā-', ending: 'mi' },
          { dev: 'भवावः', iast: 'bhavāvaḥ', stem: 'bhavā-', ending: 'vaḥ' },
          { dev: 'भवामः', iast: 'bhavāmaḥ', stem: 'bhavā-', ending: 'maḥ' },
        ],
      },
    ],
  },
  {
    id: 'p-gaja-a-masc',
    unitId: 'sa-u04',
    titleZh: '陽性 -a 詞幹完整八格變格：गज gaja「象」/ नर nara「人」',
    titleEn: 'Masculine -a Stem Declension (All 8 Cases × 3 Numbers)',
    sourceRef: 'Little Red Book #1 · 02.zip Declension a&A · 葉少勇 p.4',
    columns: ['單數 Singular', '雙數 Dual', '複數 Plural'],
    rows: [
      {
        labelZh: '1. 主格 Nom.',
        labelEn: 'Prathamā',
        cells: [
          { dev: 'गजः', iast: 'gajaḥ', stem: 'gaj', ending: 'aḥ' },
          { dev: 'गजौ', iast: 'gajau', stem: 'gaj', ending: 'au' },
          { dev: 'गजाः', iast: 'gajāḥ', stem: 'gaj', ending: 'āḥ' },
        ],
      },
      {
        labelZh: '2. 賓格 Acc.',
        labelEn: 'Dvitīyā',
        cells: [
          { dev: 'गजम्', iast: 'gajam', stem: 'gaj', ending: 'am' },
          { dev: 'गजौ', iast: 'gajau', stem: 'gaj', ending: 'au' },
          { dev: 'गजान्', iast: 'gajān', stem: 'gaj', ending: 'ān' },
        ],
      },
      {
        labelZh: '3. 具格 Ins.',
        labelEn: 'Tṛtīyā',
        cells: [
          { dev: 'गजेन', iast: 'gajena', stem: 'gaj', ending: 'ena' },
          { dev: 'गजाभ्याम्', iast: 'gajābhyām', stem: 'gaj', ending: 'ābhyām' },
          { dev: 'गजैः', iast: 'gajaiḥ', stem: 'gaj', ending: 'aiḥ' },
        ],
      },
      {
        labelZh: '4. 與格 Dat.',
        labelEn: 'Caturthī',
        cells: [
          { dev: 'गजाय', iast: 'gajāya', stem: 'gaj', ending: 'āya' },
          { dev: 'गजाभ्याम्', iast: 'gajābhyām', stem: 'gaj', ending: 'ābhyām' },
          { dev: 'गजेभ्यः', iast: 'gajebhyaḥ', stem: 'gaj', ending: 'ebhyaḥ' },
        ],
      },
      {
        labelZh: '5. 從格 Abl.',
        labelEn: 'Pañcamī',
        cells: [
          { dev: 'गजात्', iast: 'gajāt', stem: 'gaj', ending: 'āt' },
          { dev: 'गजाभ्याम्', iast: 'gajābhyām', stem: 'gaj', ending: 'ābhyām' },
          { dev: 'गजेभ्यः', iast: 'gajebhyaḥ', stem: 'gaj', ending: 'ebhyaḥ' },
        ],
      },
      {
        labelZh: '6. 屬格 Gen.',
        labelEn: 'Ṣaṣṭhī',
        cells: [
          { dev: 'गजस्य', iast: 'gajasya', stem: 'gaj', ending: 'asya' },
          { dev: 'गजयोः', iast: 'gajayoḥ', stem: 'gaj', ending: 'ayoḥ' },
          { dev: 'गजानाम्', iast: 'gajānām', stem: 'gaj', ending: 'ānām' },
        ],
      },
      {
        labelZh: '7. 位格 Loc.',
        labelEn: 'Saptamī',
        cells: [
          { dev: 'गजे', iast: 'gaje', stem: 'gaj', ending: 'e' },
          { dev: 'गजयोः', iast: 'gajayoḥ', stem: 'gaj', ending: 'ayoḥ' },
          { dev: 'गजेषु', iast: 'gajeṣu', stem: 'gaj', ending: 'eṣu' },
        ],
      },
      {
        labelZh: '8. 呼格 Voc.',
        labelEn: 'Sambodhana',
        cells: [
          { dev: 'गज', iast: 'gaja', stem: 'gaj', ending: 'a' },
          { dev: 'गजौ', iast: 'gajau', stem: 'gaj', ending: 'au' },
          { dev: 'गजाः', iast: 'gajāḥ', stem: 'gaj', ending: 'āḥ' },
        ],
      },
    ],
  },
  {
    id: 'p-sena-aa-fem',
    unitId: 'sa-u05',
    titleZh: '陰性 -ā 詞幹完整八格變格：सेना senā「軍隊」/ बाला bālā「少女」',
    titleEn: 'Feminine -ā Stem Declension (Little Red Book #3)',
    sourceRef: 'Little Red Book #3 · 02.zip Declension a&A · 葉少勇 p.4',
    columns: ['單數 Singular', '雙數 Dual', '複數 Plural'],
    rows: [
      {
        labelZh: '1. 主格 Nom.',
        labelEn: 'Prathamā',
        cells: [
          { dev: 'सेना', iast: 'senā', stem: 'sen', ending: 'ā' },
          { dev: 'सेने', iast: 'sene', stem: 'sen', ending: 'e' },
          { dev: 'सेनाः', iast: 'senāḥ', stem: 'sen', ending: 'āḥ' },
        ],
      },
      {
        labelZh: '2. 賓格 Acc.',
        labelEn: 'Dvitīyā',
        cells: [
          { dev: 'सेनाम्', iast: 'senām', stem: 'sen', ending: 'ām' },
          { dev: 'सेने', iast: 'sene', stem: 'sen', ending: 'e' },
          { dev: 'सेनाः', iast: 'senāḥ', stem: 'sen', ending: 'āḥ' },
        ],
      },
      {
        labelZh: '3. 具格 Ins.',
        labelEn: 'Tṛtīyā',
        cells: [
          { dev: 'सेनया', iast: 'senayā', stem: 'sen', ending: 'ayā' },
          { dev: 'सेनाभ्याम्', iast: 'senābhyām', stem: 'sen', ending: 'ābhyām' },
          { dev: 'सेनाभिः', iast: 'senābhiḥ', stem: 'sen', ending: 'ābhiḥ' },
        ],
      },
      {
        labelZh: '4. 與格 Dat.',
        labelEn: 'Caturthī',
        cells: [
          { dev: 'सेनायै', iast: 'senāyai', stem: 'sen', ending: 'āyai' },
          { dev: 'सेनाभ्याम्', iast: 'senābhyām', stem: 'sen', ending: 'ābhyām' },
          { dev: 'सेनाभ्यः', iast: 'senābhyaḥ', stem: 'sen', ending: 'ābhyaḥ' },
        ],
      },
      {
        labelZh: '5. 從格 Abl.',
        labelEn: 'Pañcamī',
        cells: [
          { dev: 'सेनायाः', iast: 'senāyāḥ', stem: 'sen', ending: 'āyāḥ' },
          { dev: 'सेनाभ्याम्', iast: 'senābhyām', stem: 'sen', ending: 'ābhyām' },
          { dev: 'सेनाभ्यः', iast: 'senābhyaḥ', stem: 'sen', ending: 'ābhyaḥ' },
        ],
      },
      {
        labelZh: '6. 屬格 Gen.',
        labelEn: 'Ṣaṣṭhī',
        cells: [
          { dev: 'सेनायाः', iast: 'senāyāḥ', stem: 'sen', ending: 'āyāḥ' },
          { dev: 'सेनयोः', iast: 'senayoḥ', stem: 'sen', ending: 'ayoḥ' },
          { dev: 'सेनानाम्', iast: 'senānām', stem: 'sen', ending: 'ānām' },
        ],
      },
      {
        labelZh: '7. 位格 Loc.',
        labelEn: 'Saptamī',
        cells: [
          { dev: 'सेनायाम्', iast: 'senāyām', stem: 'sen', ending: 'āyām' },
          { dev: 'सेनयोः', iast: 'senayoḥ', stem: 'sen', ending: 'ayoḥ' },
          { dev: 'सेनासु', iast: 'senāsu', stem: 'sen', ending: 'āsu' },
        ],
      },
      {
        labelZh: '8. 呼格 Voc.',
        labelEn: 'Sambodhana',
        cells: [
          { dev: 'सेने', iast: 'sene', stem: 'sen', ending: 'e' },
          { dev: 'सेने', iast: 'sene', stem: 'sen', ending: 'e' },
          { dev: 'सेनाः', iast: 'senāḥ', stem: 'sen', ending: 'āḥ' },
        ],
      },
    ],
  },
];

export interface RichUnitContent {
  unitId: string;
  grammarBlocks: Array<{
    titleZh: string;
    badge: string;
    bodyZh: string;
    formula?: string[];
  }>;
  paninianFlows?: Array<{
    titleZh: string;
    steps: Array<{ label: string; sub: string; accent?: boolean }>;
    result: string;
    captionZh: string;
  }>;
  readings: Array<{
    id: string;
    title: string;
    rawGloss: string;
    sandhiNoteZh?: string;
    tibetanParallel?: { tibetan: string; wylie: string };
  }>;
  drills: Array<{
    id: string;
    promptZh: string;
    stimulus?: string;
    options: string[];
    answer: string;
    explanationZh: string;
  }>;
  speijerCards: Array<{
    sections: string;
    titleZh: string;
    summaryZh: string;
    examples: Array<{ dev: string; iast: string; source: string; zh: string }>;
  }>;
}

export const RICH_SANSKRIT_UNITS: Record<string, RichUnitContent> = {
  'sa-u01': {
    unitId: 'sa-u01',
    grammarBlocks: [
      {
        titleZh: '波你尼五處發音系統（Sthāna）與內外努力（Prayatna）',
        badge: '北塔 p.15 · 羅鴻 L1 · Arṇanidhi p.1',
        bodyZh:
          '梵語字母表（varṇamālā）是人類語言史上最早依語音學器官從後到前排列的科學系統：喉（軟腭 kaṇṭhya）→ 硬腭（tālavya）→ 頂／捲舌（mūrdhanya）→ 齒（dantya）→ 唇（oṣṭhya）。每組五個塞音嚴格對稱：清不送氣、清送氣、濁不送氣、濁送氣、鼻音。',
        formula: ['清不送氣 k', '清送氣 kh', '濁不送氣 g', '濁送氣 gh', '鼻音 ṅ'],
      },
      {
        titleZh: '內含短元音 a 與止音符 Virāma（्）',
        badge: 'AVG Vol.1 · 羅鴻 L2 · UBC L2',
        bodyZh:
          '天城體屬於元音附標文字（Abugida）：每個單獨書寫的輔音字符（如 क）預設自帶短元音 a（讀作 ka）。要去掉內含 a 表示純輔音（如詞根 √गम् gam），必須在下方加上斜線 virāma / halanta（्）。其他元音在輔音後皆寫作附標 mātrā（如 का kā、कि ki、की kī、कु ku、कृ kṛ、के ke、को ko）。',
      },
      {
        titleZh: '隨韻（Anusvāra ं ṃ）與止聲（Visarga ः ḥ）',
        badge: '葉少勇 p.1 · 北塔 p.21',
        bodyZh:
          'Anusvāra（ं ṃ）表示元音後的純鼻音化（在塞音前常等同該組同部位鼻音）；Visarga（ः ḥ）表示清氣音呼出（傳統常微弱回響前一個元音，如 naraḥ 讀近 naraha，但切勿讀成重音音節）。',
      },
    ],
    readings: [
      {
        id: 'u01-r1',
        title: '傳統開課禮敬句（AVG Vol.1 & Vol.2 Prayer）',
        rawGloss: `\\num (1.1)
\\ex AVG Alphabet Study Book Prayer
\\gla श्रीगुरुभ्यो नमः ।
\\glb śrī-gurubhyo namaḥ |
\\glc 吉祥-上師.DAT.PL 禮敬.NOM.SG |
\\ft 頂禮吉祥諸上師。`,
        sandhiNoteZh: 'śrīgurubhyaḥ + namaḥ → 止聲 -aḥ 遇濁鼻音 n- 變為 -o（śrīgurubhyo namaḥ）。',
        tibetanParallel: { tibetan: 'དཔལ་ལྡན་བླ་མ་རྣམས་ལ་ཕྱག་འཚལ་ལོ། །', wylie: 'dpal ldan bla ma rnams la phyag ʼtshal lo /' },
      },
    ],
    drills: [
      {
        id: 'u01-d1',
        promptZh: '下列哪一組輔音全部屬於「頂音（捲舌音 mūrdhanya）」？',
        options: ['त थ द ध न', 'ट ठ ड ढ ण', 'च छ ज झ ञ', 'प फ ब भ म'],
        answer: 'ट ठ ड ढ ण',
        explanationZh: 'ट ṭa / ठ ṭha / ड ḍa / ढ ḍha / ण ṇa 為捲舌頂音（舌尖上捲觸硬腭頂）；त 行為齒音，च 行為硬腭音。',
      },
      {
        id: 'u01-d2',
        promptZh: '短元音附標 ि（i-mātrā）書寫時位於輔音的哪一側？',
        stimulus: 'कि (ki)',
        options: ['輔音左側（但發音仍在輔音之後）', '輔音右側', '輔音正下方', '輔音正上方'],
        answer: '輔音左側（但發音仍在輔音之後）',
        explanationZh: '短 i 附標 ि 永遠寫在輔音（或整個合字群）左側，長 ī 附標 ी 才寫在右側；例如 स्ति 讀作 sti。',
      },
      {
        id: 'u01-d3',
        promptZh: '在天城體詞根 √गम् 中，म 下方的斜線 ्（halanta / virāma）作用是什麼？',
        options: ['拉長元音 a', '消除輔音內含的短元音 a，表示純輔音 m', '表示鼻音化', '表示重音'],
        answer: '消除輔音內含的短元音 a，表示純輔音 m',
        explanationZh: '天城體輔音預設帶短 a（म = ma），加上 halanta（म्）後即為純輔音 m。',
      },
    ],
    speijerCards: [],
  },
  'sa-u02': {
    unitId: 'sa-u02',
    grammarBlocks: [
      {
        titleZh: '天城體合字（Saṃyuktākṣara）四大構造原則',
        badge: 'Arṇanidhi p.3–7 · AVG Vol.2 · 羅鴻 L3',
        bodyZh:
          '凡兩三個無間插元音的輔音連寫即組成合字：① 有右豎線的輔音作前件時省去豎線橫接（如 स् + त → स्त sta）；② 無豎線輔音（ट ठ ड ढ द ह）採上下堆疊（如 द् + द → द्द dda）；③ 特殊整體合字必背：क्ष kṣa（क्+ष）、ज्ञ jña（ज्+ञ）、क्त kta（क्+त）、त्त tta（त्+त）、द्य dya（द्+य）；④ 輔音 r 在前寫作頂部鉤 repha（र्+क → र्क rka），在後寫作斜撇 rakāra（प्+र → प्र pra）。',
        formula: ['क् + ष = क्ष kṣa', 'ज् + ञ = ज्ञ jña', 'र् + म = र्म rma', 'प् + र = प्र pra'],
      },
      {
        titleZh: '元音三階強化（Simple → Guṇa → Vṛddhi）',
        badge: 'Arṇanidhi p.2 · 葉少勇 p.2 · UBC L3',
        bodyZh:
          '這是貫穿整個梵語變位、變格與構詞的「總開關」：短長簡單元音（i/ī, u/ū, ṛ/ṝ）加上一層 a 成為 Guṇa（e, o, ar），再加一層 a 成為 Vṛddhi（ai, au, ār）。例如詞根 √भू（bhū）在第 1 類動詞先 Guṇa 變 bho-，接主題元音 -a 連音成 bhava- → bhavati！',
      },
    ],
    paninianFlows: [
      {
        titleZh: '連音與元音強化示範：√भू (bhū) 如何推導出 भवति (bhavati)',
        steps: [
          { label: '√भू bhū', sub: '詞根 Dhātu' },
          { label: 'भो bho', sub: 'Guṇa 強化 (ū → o)', accent: true },
          { label: '+ अ (-a)', sub: '第 1 類主題元音' },
          { label: 'भव bhava', sub: '內部連音 (o + a → ava)', accent: true },
          { label: '+ ति (-ti)', sub: '3SG 主動詞尾 Tiṅ' },
        ],
        result: 'भवति bhavati（他／她／它成為、是）',
        captionZh: '理解一次 Guṇa + 內部連音，就不再死背 bhū → bhavati，而是真正看懂 Prakriyā（波你尼派生過程）！',
      },
    ],
    readings: [
      {
        id: 'u02-r1',
        title: '妙音天女禮讚頌（北塔《梵語入門》2025 版卷首梵藏雙語偈）',
        rawGloss: `\\num (2.1)
\\ex 北塔《梵語入門》p.2 卷首頌
\\gla मानसे रमतां नित्यं सर्वशुक्ला सरस्वती ॥
\\glb mānase ramatāṃ nityaṃ sarva-śuklā sarasvatī ||
\\glc 心意.LOC.SG 悅住.IMP.MID.3SG 恆常.ADV 全-潔白.NOM.SG.F 妙音天女.NOM.SG.F ||
\\ft 願全身潔白之妙音天女，恆常悅住於我心中。`,
        sandhiNoteZh: '留意合字：त्य (tya)、र्व (rva, repha)、क्ल (kla)、स्व (sva)。',
        tibetanParallel: {
          tibetan: 'དབྱངས་ཅན་མ་ནི་ཁོ་བོ་ཡི། །ཡིད་ལ་རིང་དུ་གནས་པར་ཤོག །',
          wylie: 'dbyangs can ma ni kho bo yi / yid la ring du gnas par shog /',
        },
      },
    ],
    drills: [
      {
        id: 'u02-d1',
        promptZh: '合字 प्र（如 प्रभाव prabhāva「威力」）是由哪兩個輔音組成的？',
        stimulus: 'प्र',
        options: ['र् + प (rpa)', 'प् + र (pra)', 'प् + त (pta)', 'त् + र (tra)'],
        answer: 'प् + र (pra)',
        explanationZh: '斜撇 rakāra（्र）附於輔音豎線表示「r 在後」（pra）；若 r 在前則寫成上方彎鉤 repha（र्प rpa）。',
      },
      {
        id: 'u02-d2',
        promptZh: '依元音外連音規則，महा (mahā) + इन्द्रः (indraḥ) 合併後應為？',
        options: ['महाइन्द्रः mahāindraḥ', 'महेन्द्रः mahendraḥ', 'महैन्द्रः mahaindraḥ', 'मह्यिन्द्रः mahyindraḥ'],
        answer: 'महेन्द्रः mahendraḥ',
        explanationZh: 'a/ā + i/ī 融合為 Guṇa 元音 e，故 mahā + indraḥ → mahendraḥ。',
      },
      {
        id: 'u02-d3',
        promptZh: 'इति (iti) + उवाच (uvāca) 發生半元音化連音後的結果為？',
        options: ['इतूवाच itūvāca', 'इत्युवाच ity uvāca', 'इतोवाच itovāca', 'इतिवाच itivāca'],
        answer: 'इत्युवाच ity uvāca',
        explanationZh: '詞尾短 i 遇異類元音 u 時轉為半元音 y（ty + u = त्यु）。',
      },
    ],
    speijerCards: [],
  },
  'sa-u03': {
    unitId: 'sa-u03',
    grammarBlocks: [
      {
        titleZh: '波你尼構詞公式：名詞（Subanta）vs. 動詞（Tiṅanta）',
        badge: 'AVG Basic Structure Topic II · 葉少勇 p.3',
        bodyZh:
          '古典梵語中，每一個真正入句的「詞（pada）」只有兩大結構：名詞性詞（subanta = 詞幹 Prātipadika + 格詞尾 Sup）與動詞性詞（tiṅanta = 詞根 Dhātu + 類標 Vikaraṇa + 人稱詞尾 Tiṅ），其餘不變詞（avyaya）無格位變化。語序預設為主—賓—動（SOV），因格詞尾已標明語法角色，詩歌中語序極為靈活。',
        formula: ['名詞詞幹 Prātipadika + Sup = Subanta', '動詞詞根 Dhātu + Vikaraṇa + Tiṅ = Tiṅanta'],
      },
      {
        titleZh: '第 1 類動詞現在式主動（Bhvādi-gaṇa）核心規則',
        badge: 'Maurer L1–2 · 北塔 L1 · Columbia L2',
        bodyZh:
          '第 1 類動詞（以 √bhū 為代表）構成法：① 詞根元音若可強化則行 Guṇa（如 √ruh → roh-a-ti「生長」）；② 加上主題元音 -a-（在第一人稱 m/v 詞尾前拉長為 -ā-，如 bhavāmi, bhavāvaḥ, bhavāmaḥ）；③ 接上主動現在式詞尾 -ti / -taḥ / -nti / -si / -thaḥ / -tha / -mi / -vaḥ / -maḥ。部分高頻詞根有特殊現在詞幹必背：√gam → gacchati（去）、√sthā → tiṣṭhati（立／住）。',
      },
      {
        titleZh: '陽／中性 -a 詞幹的主格（Nominative）與賓格（Accusative）',
        badge: 'Maurer L1–2 · 羅鴻 L5 · Little Red Book #1–2',
        bodyZh:
          '陽性 -a（如 nṛpa「王」、mārga「道」）：主格單數 -aḥ、雙數 -au、複數 -āḥ；賓格單數 -am、雙數 -au、複數 -ān。\n中性 -a（如 vana「林」、sukha「樂」、dhana「財」）：主格與賓格完全同形——單數 -am、雙數 -e、複數 -āni！留意詞尾 -m 在輔音前常轉寫為隨韻 -ṃ（anusvāra）。',
      },
    ],
    paninianFlows: [
      {
        titleZh: '句子剖析實演：नृपो वनं गच्छति (nṛpo vanaṃ gacchati)',
        steps: [
          { label: 'नृपः nṛpaḥ', sub: 'Kartā 施事 · NOM.SG.M (王)', accent: true },
          { label: 'वनम् vanam', sub: 'Karma 受事／目的地 · ACC.SG.N (森林)' },
          { label: 'गच्छति gacchati', sub: '√gam (I) · PRS.ACT.3SG (前往)', accent: true },
        ],
        result: '「國王前往森林。」（外連音：nṛpaḥ + v- → nṛpo v-；vanam + g- → vanaṃ g-）',
        captionZh: 'Maurer L1–2 與北塔 L1 的核心句型：動詞 √gam 表示移動時，目的地直接用賓格（Accusative）標記，不需介詞。',
      },
    ],
    readings: [
      {
        id: 'u03-r1',
        title: 'Maurer L1–2 基礎句（一）：國王赴林',
        rawGloss: `\\num (3.1)
\\ex Maurer L1–2 · 移動動詞配賓格目的地
\\gla नृपो वनं गच्छति ।
\\glb nṛpo vanaṃ gacchati |
\\glc 王.NOM.SG.M 森林.ACC.SG.N 前往.PRS.ACT.3SG |
\\ft 國王前往森林。`,
        sandhiNoteZh: '還原詞界（padaccheda）：nṛpaḥ vanam gacchati。',
        tibetanParallel: { tibetan: 'རྒྱལ་པོ་ནགས་ཚལ་དུ་འགྲོ་འོ། །', wylie: 'rgyal po nags tshal du ʼgro ʼo /' },
      },
      {
        id: 'u03-r2',
        title: 'Maurer L1–2 基礎句（二）：阿闍梨捨財求樂',
        rawGloss: `\\num (3.2)
\\ex Maurer L1–2 · 陽中性 -a 詞幹對比
\\gla आचार्यः धनं त्यजति सुखं च लभते ।
\\glb ācāryaḥ dhanaṃ tyajati sukhaṃ ca labhate |
\\glc 阿闍梨.NOM.SG.M 財富.ACC.SG.N 捨棄.PRS.ACT.3SG 安樂.ACC.SG.N 與.CONJ 獲得.PRS.MID.3SG |
\\ft 軌範師捨棄財富而獲得安樂。`,
        sandhiNoteZh: 'dhana 與 sukha 皆為中性 -a 詞幹，賓格單數作 -am（輔音前作 -aṃ）；連詞 ca 置於所連接項之後（後置詞）。',
        tibetanParallel: { tibetan: 'སློབ་དཔོན་གྱིས་ནོར་སྤོང་ཞིང་བདེ་བ་ཐོབ་བོ། །', wylie: 'slob dpon gyis nor spong zhing bde ba thob bo /' },
      },
      {
        id: 'u03-r3',
        title: '北塔 L1–2 雙數與複數句：二人語道',
        rawGloss: `\\num (3.3)
\\ex 北塔 L1–2 · 雙數主語與動詞一致
\\gla जनौ मार्गं वदतः ।
\\glb janau mārgaṃ vadataḥ |
\\glc 人.NOM.DU.M 道路.ACC.SG.M 說.PRS.ACT.3DU |
\\ft 兩人宣說道路。`,
        sandhiNoteZh: '梵語嚴格區分單／雙／複三數：主語雙數 janau（-au）必配動詞第三人稱雙數 vadataḥ（-taḥ）。',
      },
    ],
    drills: [
      {
        id: 'u03-d1',
        promptZh: '詞根 √स्था (sthā, I)「站立／住」的第三人稱複數現在式主動（3PL）是？',
        options: ['स्थान्ति sthānti', 'तिष्ठन्ति tiṣṭhanti', 'तिष्ठति tiṣṭhati', 'तिष्ठथ tiṣṭhatha'],
        answer: 'तिष्ठन्ति tiṣṭhanti',
        explanationZh: '√sthā 的現在詞幹為不規則的 tiṣṭha-，複數第三人稱加 -nti → tiṣṭhanti。',
      },
      {
        id: 'u03-d2',
        promptZh: '中性名詞 वन (vana, n.)「森林」的賓格複數（ACC.PL.N）為？',
        options: ['वनान् vanān', 'वनानि vanāni', 'वने vane', 'वनम् vanam'],
        answer: 'वनानि vanāni',
        explanationZh: '中性 -a 詞幹主格與賓格複數為 -āni（vana → vanāni；若詞幹含 r/ṣ/ṛ 則依頂化律變 -āṇi，如 śāstra → śāstrāṇi）。',
      },
      {
        id: 'u03-d3',
        promptZh: '句中「हम／我們（三人以上）前往」對應詞根 √गम् (gam, I) 應寫作？',
        options: ['गच्छामः gacchāmaḥ', 'गच्छावः gacchāvaḥ', 'गच्छामि gacchāmi', 'गच्छन्ति gacchanti'],
        answer: 'गच्छामः gacchāmaḥ',
        explanationZh: '第一人稱複數主動詞尾為 -maḥ，且主題元音 a 在 m/v 前拉長為 ā → gacchāmaḥ。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §1–§4 (Nominal Sentences & Zero Copula)',
        titleZh: '名謂句的「零繫詞」傳統（Verbum Substantivum 省略）',
        summaryZh:
          'Speijer 特別提醒學習者：古典梵語中「A 是 B」這類判斷句，習慣上**不加繫動詞 asti/bhavati**，直接將主語與表語並列為主格（如 aśvaḥ kṛṣṇaḥ「馬是黑的」）。只有在強調「存在」或表現過去／未來時態時，才顯性使用 √as 或 √bhū。',
        examples: [
          {
            dev: 'स ईश्वरः वयं कृपणाः ।',
            iast: 'sa īśvaraḥ, vayaṃ kṛpaṇāḥ |',
            source: 'Pañcatantra (Speijer §2)',
            zh: '「彼為尊主，我等為卑微之人。」（全句無動詞，僅以主格並列構成判斷句）',
          },
        ],
      },
      {
        sections: 'Speijer §31–§45 (Accusative of Goal & Extent)',
        titleZh: '賓格（Dvitīyā）表「運動終點」與「時空延續」',
        summaryZh:
          '除了直接受詞之外，梵語中凡移動動詞（√gam, √yā, √i, √pat, √viś 等）所到達的場所，皆直接以賓格表示（如 vanaṃ gacchati）。此外，時間或空間的「持續長度」亦常用賓格（如 māsam adhīte「研讀一整月」）。',
        examples: [
          {
            dev: 'नृपः सूतम् अवदत् ।',
            iast: 'nṛpaḥ sūtam avadat |',
            source: '02.zip Declension a&A p.4 / Speijer §39',
            zh: '「國王對御者說。」（√vad / √brū 等言語動詞的受話對象亦常採賓格）',
          },
        ],
      },
    ],
  },
  'sa-u04': {
    unitId: 'sa-u04',
    grammarBlocks: [
      {
        titleZh: '波你尼六大行為要素（Kāraka）與八格（Vibhakti）的精準區分',
        badge: 'AVG Basic Structure Topic III (p.11–35)',
        bodyZh:
          'AVG 的核心洞見在於區分語義角色（Kāraka：與動詞直接相關的六種行為參與者）與形態格位（Vibhakti：八種名詞詞尾）：① Kartā 施事 → 主動句主格／被動句具格；② Karma 受事 → 主動句賓格／被動句主格；③ Karaṇa 工具 → 具格（3rd）；④ Sampradāna 領受者 → 與格（4th）；⑤ Apādāna 起點／分離 → 從格（5th）；⑥ Adhikaraṇa 處所／時間 → 位格（7th）。屬格（6th，Sambandha）原則上表名詞間的從屬關係，不屬 Kāraka。',
      },
      {
        titleZh: '有主題動詞全四類總覽（Gaṇa 1, 4, 6, 10）',
        badge: 'Columbia L4 · 北塔 L3 · SKT_GRAMMAR_COMPLETE',
        bodyZh:
          '梵語十大類動詞中，第 1、4、6、10 類都以主題元音 -a 結尾，共用同一套人稱詞尾！差別僅在詞幹構成：① 第 1 類（bhū）：詞根行 Guṇa + -a-（bhavati）；② 第 4 類（div）：不變詞根 + -ya-（√paś→paśyati「見」，√tuṣ→tuṣyati「喜」）；③ 第 6 類（tud）：詞根不 Guṇa 直接 + -a-（√viś→viśati「入」，√likh→likhati「寫」）；④ 第 10 類（cur）：詞根強化 + -aya-（√cur→corayati「盜」，√cint→cintayati「思惟」）。',
        formula: ['I: Guṇa + a', 'IV: Root + ya', 'VI: Root + a', 'X: Guṇa/Vṛddhi + aya'],
      },
    ],
    readings: [
      {
        id: 'u04-r1',
        title: '全八格綜合句：阿闍梨於林中以心宣說正法予弟子',
        rawGloss: `\\num (4.1)
\\ex Kāraka 六要素完整演示句
\\gla आचार्यः वने मनसा शिष्याय धर्मं वदति ।
\\glb ācāryaḥ vane manasā śiṣyāya dharmaṃ vadati |
\\glc 軌範師.NOM.SG 林.LOC.SG 心.INS.SG 弟子.DAT.SG 正法.ACC.SG 說.PRS.ACT.3SG |
\\ft 軌範師在林中以清淨心向弟子宣說正法。`,
        sandhiNoteZh: '一次看齊主格（施事）、位格（處所）、具格（工具）、與格（領受者）、賓格（受事）。',
      },
    ],
    drills: [
      {
        id: 'u04-d1',
        promptZh: '陽性名詞 गज (gaja)「象」的從格單數（ABL.SG：「從象那裡」）是？',
        options: ['गजात् gajāt', 'गजाय gajāya', 'गजस्य gajasya', 'गजे gaje'],
        answer: 'गजात् gajāt',
        explanationZh: '陽／中性 -a 詞幹從格單數一律為 -āt（gajāt），與格單數為 -āya，屬格單數為 -asya，位格單數為 -e。',
      },
      {
        id: 'u04-d2',
        promptZh: '詞根 √विश् (viś) 屬於第 6 類動詞（tud-gaṇa），其第三人稱單數現在式應為？',
        options: ['वेशति veśati', 'विशति viśati', 'विश्यति viśyati', 'वेशयति veśayati'],
        answer: 'विशति viśati',
        explanationZh: '第 6 類動詞最大特色是詞根「不作 Guṇa 強化」，直接加 -a- → viśati（若為第 1 類才會 Guṇa 成 veśati）。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §57–§150 (Instrumental, Dative, Ablative, Genitive, Locative)',
        titleZh: '格位語義擴展：具格表伴隨／原因、從格表比較基準',
        summaryZh:
          '除基本用法外：① 具格配 saha（「與…一起」，置於名詞後）表伴隨，亦常表原因（「由於…」）；② 從格（Ablative）除表空間起點外，亦用於比較句（A 較 B 更…：B 用從格）與「因恐懼／理由」；③ 位格除靜態處所外，亦表「關於某事（Locative of Reference）」。',
        examples: [
          {
            dev: 'पुत्रेण सह पिता वनं गच्छति ।',
            iast: 'putreṇa saha pitā vanaṃ gacchati |',
            source: 'Speijer §58',
            zh: '「父親與兒子一同前往森林。」（saha 支配具格 putreṇa，且 r 觸發頂化 n→ṇ）',
          },
        ],
      },
    ],
  },
  'sa-u05': {
    unitId: 'sa-u05',
    grammarBlocks: [
      {
        titleZh: '止聲連音（Visarga Sandhi）三步決策樹',
        badge: '02.zip Visarga Sandhi · 北塔 L3–4 · 葉少勇 p.2',
        bodyZh:
          '不要死背 20 條零散規則！遇到詞尾 -ḥ 只看兩個條件：① 後接清輔音 → c/ch 變 ś、ṭ/ṭh 變 ṣ、t/th 變 s、其餘（k/p/擦音）維持 ḥ；② 後接濁音（所有元音或濁輔音）→ 看 ḥ 前面的元音：-aḥ 遇濁輔音或短 a- 變 -o（短 a- 略作 ऽ），遇其他元音去 ḥ；-āḥ 一律去 ḥ 剩 -ā；其他元音（i/u/e/o…）+ ḥ 一律還原成 -r！',
        formula: ['清音前：ś / ṣ / s / ḥ', '-aḥ + 濁音 → -o（+a→-o ’-）', '-āḥ + 濁音 → -ā', '非 a/ā + ḥ + 濁音 → -r'],
      },
      {
        titleZh: '內部頂化律（Cerebralisations-Gesetze：Stenzler §45–47）',
        badge: 'Cerebralisations-Gesetz.jpg · 北塔 p.58',
        bodyZh:
          '① ṇatva（n → ṇ）：同一詞內若前方出現 ṛ、ṝ、r、ṣ，且中間只隔元音、喉音、唇音、y/v/h/ṃ（沒有硬腭／捲舌／齒音打斷舌尖位置），則後方的 n（後接元音或 n/m/y/v）自動頂化為 ṇ（如 rāmeṇa、brahmaṇā、akṣṇā；但 rathena 因 th 阻斷不變）。② ṣatva（RUKI）：s 前接 i/u/e/o/r/k 時變為 ṣ（如 vākṣu, muniṣu）。',
      },
    ],
    readings: [
      {
        id: 'u05-r1',
        title: '02.zip Visarga Sandhi 實戰例句：羅摩言說',
        rawGloss: `\\num (5.1)
\\ex Visarga Sandhi 兩大黃金規則對照
\\gla रामोऽवदत् नृपश्च वनं गच्छति ।
\\glb rāmo ’vadat nṛpaś ca vanaṃ gacchati |
\\glc 羅摩.NOM.SG 說.IPFV.ACT.3SG 王.NOM.SG 而.CONJ 森林.ACC.SG 前往.PRS.ACT.3SG |
\\ft 羅摩如是說，而國王前往森林。`,
        sandhiNoteZh: 'rāmaḥ + avadat → rāmo ’vadat；nṛpaḥ + ca → nṛpaś ca。',
      },
    ],
    drills: [
      {
        id: 'u05-d1',
        promptZh: '將 रामः (rāmaḥ) + उवाच (uvāca) 進行止聲連音後的正確結果為？',
        options: ['रामोवाच rāmovāca', 'राम उवाच rāma uvāca', 'रामरुवाच rāmaruvāca', 'रामोऽवाच rāmo ’vāca'],
        answer: 'राम उवाच rāma uvāca',
        explanationZh: '-aḥ 遇非 a 的元音（如 u-）時，止聲脫落且「不再進行元音連音」，寫作 rāma uvāca。',
      },
      {
        id: 'u05-d2',
        promptZh: '為何 राम (rāma) 的具格單數是 रामेण (rāmeṇa)，而 रथ (ratha「戰車」) 卻是 रथेन (rathena)？',
        options: [
          '因為 ratha 中間的齒音 th 阻斷了頂化律（ṇatva）',
          '因為 ratha 是陰性名詞',
          '因為 m 才觸發頂化，th 不觸發',
          '兩者都正確，只是地域方言差別',
        ],
        answer: '因為 ratha 中間的齒音 th 阻斷了頂化律（ṇatva）',
        explanationZh: '依 Stenzler §45：r 與 n 之間只允許隔元音、喉音、唇音（m 屬唇音故不阻斷！）及 y/v/h/ṃ；齒音 th 會令舌尖回位而阻斷頂化。',
      },
      {
        id: 'u05-d3',
        promptZh: '陰性 -ā 詞幹 सेना (senā)「軍隊」的位格單數（LOC.SG：「在軍隊中」）是？',
        options: ['सेने sene', 'सेनायाम् senāyām', 'सेनायाः senāyāḥ', 'सेनया senayā'],
        answer: 'सेनायाम् senāyām',
        explanationZh: '陰性 -ā 詞幹位格單數以 -āyām 結尾（senāyām），具格單數為 -ayā，從／屬格單數為 -āyāḥ。',
      },
    ],
    speijerCards: [
      {
        sections: 'Speijer §18–§24 (Concord of Gender & Number)',
        titleZh: '形容詞與名詞的性、數、格一致（KNG-Kongruenz）',
        summaryZh:
          '形容詞必須隨其所修飾名詞的性、數、格同步變格（如 kṛṣṇaḥ gajaḥ「黑象 m.」、kṛṣṇā senā「黑軍 f.」、kṛṣṇaṃ vanam「黑林 n.」）。若一個形容詞同時修飾多個不同性別的名詞，在古典散文中常取鄰近者之性，或統一以陽性／中性複數統攝。',
        examples: [
          {
            dev: 'कृष्णा सेना नगरं गच्छति ।',
            iast: 'kṛṣṇā senā nagaraṃ gacchati |',
            source: 'Declension a&A 示範句',
            zh: '「黑色的軍隊前往城市。」（形容詞 kṛṣṇa 隨陰性名詞 senā 變為陰性 -ā 詞幹 kṛṣṇā）',
          },
        ],
      },
    ],
  },
};

export interface YouTubeRecitationItem {
  id: string;
  titleZh: string;
  titleEn: string;
  videoId: string;
  startSec: number;
  endSec: number;
  meter: string;
  unitId: string;
  verses: Array<{ dev: string; iast: string; zh: string }>;
}

export const YOUTUBE_RECITATIONS: YouTubeRecitationItem[] = [
  {
    id: 'yt-alphabet-chant',
    titleZh: '梵語字母表（Varṇamālā）標準發音吟誦示範',
    titleEn: 'Traditional Sanskrit Alphabet (Varṇamālā) Pronunciation',
    videoId: 'r6A3qC2B10E',
    startSec: 0,
    endSec: 95,
    meter: 'Śikṣā Articulation',
    unitId: 'sa-u01',
    verses: [
      { dev: 'अ आ इ ई उ ऊ ऋ ॠ ऌ ए ऐ ओ औ अं अः', iast: 'a ā i ī u ū ṛ ṝ ḷ e ai o au aṃ aḥ', zh: '元音（Svara）與隨韻、止聲' },
      { dev: 'क ख ग घ ङ · च छ ज झ ञ · ट ठ ड ढ ण · त थ द ध न · प फ ब भ म', iast: 'ka kha ga gha ṅa · ca cha ja jha ña · ṭa ṭha ḍa ḍha ṇa · ta tha da dha na · pa pha ba bha ma', zh: '五類二十五塞音（Sparśa）' },
    ],
  },
  {
    id: 'yt-subhashita-anushtubh',
    titleZh: '經典 Anuṣṭubh（Śloka）八字四句格言詩吟誦',
    titleEn: 'Classical Subhāṣita Recitation in Anuṣṭubh Meter',
    videoId: 'P0bX6cQ-2L8',
    startSec: 10,
    endSec: 70,
    meter: 'Anuṣṭubh (8×4)',
    unitId: 'sa-u03',
    verses: [
      { dev: 'विद्या ददाति विनयं विनयाद्याति पात्रताम् ।', iast: 'vidyā dadāti vinayaṃ vinayād yāti pātratām |', zh: '學識賦予謙遜，由謙遜生器量；' },
      { dev: 'पात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥', iast: 'pātratvād dhanam āpnoti dhanād dharmaṃ tataḥ sukham ||', zh: '由器量得財富，由財富行正法，由是得安樂。' },
    ],
  },
];
