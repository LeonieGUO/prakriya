/**
 * Interactive Color-Coded Sandhi Lab Data
 * - 4 semantic Sandhi families with memory taglines & CSS tokens
 * - 8 × 7 Color-Clustered Vowel Sandhi Matrix (5 visual mechanism clusters)
 * - Live Visarga (-ḥ) & Consonant (-t / -m / -k) Collision Combiner
 * - Exact boundary-highlighted IAST/Devanāgarī anatomy & memory hooks for all 18 rules
 * - Bidirectional Quiz items (Merge + Padaccheda reverse splitting)
 */

export type SandhiCategoryKey = 'vowel' | 'visarga' | 'retroflexion' | 'consonant';

export interface SandhiCategoryMeta {
  key: SandhiCategoryKey;
  labelZh: string;
  sanskritLabel: string;
  taglineZh: string;
  colorVar: string;
  bgVar: string;
  borderVar: string;
}

export const SANDHI_CATEGORY_META: Record<SandhiCategoryKey, SandhiCategoryMeta> = {
  vowel: {
    key: 'vowel',
    labelZh: '元音連音',
    sanskritLabel: 'Svara Sandhi',
    taglineZh: '同類拉長 · a 遇異元音升級（Guṇa/Vṛddhi）· i/u/ṛ 變滑音',
    colorVar: 'var(--sandhi-vowel)',
    bgVar: 'var(--sandhi-vowel-bg)',
    borderVar: 'var(--sandhi-vowel-bd)',
  },
  visarga: {
    key: 'visarga',
    labelZh: '止聲連音',
    sanskritLabel: 'Visarga Sandhi',
    taglineZh: '詞尾 -ḥ 變形記：遇濁變 o / r，遇清音同化為擦音 ś / ṣ / s',
    colorVar: 'var(--sandhi-visarga)',
    bgVar: 'var(--sandhi-visarga-bg)',
    borderVar: 'var(--sandhi-visarga-bd)',
  },
  retroflexion: {
    key: 'retroflexion',
    labelZh: '頂化規則',
    sanskritLabel: 'ṇatva & ṣatva',
    taglineZh: '捲舌磁場：ṛ/r/ṣ 隔空吸彎 n→ṇ，RUKI 條件吸彎 s→ṣ',
    colorVar: 'var(--sandhi-retro)',
    bgVar: 'var(--sandhi-retro-bg)',
    borderVar: 'var(--sandhi-retro-bd)',
  },
  consonant: {
    key: 'consonant',
    labelZh: '輔音連音',
    sanskritLabel: 'Hal Sandhi',
    taglineZh: '向右看齊：前輔音隨後續聲母的濁音、鼻音或發音部位同化',
    colorVar: 'var(--sandhi-cons)',
    bgVar: 'var(--sandhi-cons-bg)',
    borderVar: 'var(--sandhi-cons-bd)',
  },
};

export type VowelMechType = 'dirgha' | 'guna' | 'vrddhi' | 'yan' | 'ayadi';

export interface VowelMechMeta {
  key: VowelMechType;
  labelZh: string;
  shortLabel: string;
  mnemonicZh: string;
  colorVar: string;
  bgVar: string;
}

export const VOWEL_MECH_META: Record<VowelMechType, VowelMechMeta> = {
  dirgha: {
    key: 'dirgha',
    labelZh: '同類拉長（Savarna-dīrgha）',
    shortLabel: '同類拉長',
    mnemonicZh: '對角線規則：同部位元音撞在一起，直接合併成「長元音」（ā, ī, ū, ṝ）',
    colorVar: 'var(--sandhi-vowel)',
    bgVar: 'var(--sandhi-vowel-bg)',
  },
  guna: {
    key: 'guna',
    labelZh: 'Guṇa 強化（二合階）',
    shortLabel: 'Guṇa 強化',
    mnemonicZh: '第一行左半：a/ā 遇單純異元音 i/u/ṛ，融合升一階為 e / o / ar',
    colorVar: 'var(--sandhi-guna)',
    bgVar: 'var(--sandhi-guna-bg)',
  },
  vrddhi: {
    key: 'vrddhi',
    labelZh: 'Vṛddhi 增合（最高階）',
    shortLabel: 'Vṛddhi 增合',
    mnemonicZh: '第一行右半：a/ā 遇複合元音 e/ai/o/au，一步到位升頂為 ai / au',
    colorVar: 'var(--sandhi-vrddhi)',
    bgVar: 'var(--sandhi-vrddhi-bg)',
  },
  yan: {
    key: 'yan',
    labelZh: '半元音化（Yaṇ）',
    shortLabel: '半元音化',
    mnemonicZh: 'i/u/ṛ 遇異元音讓位變滑音：i→y、u→v、ṛ→r，後元音原樣接上',
    colorVar: 'var(--sandhi-yan)',
    bgVar: 'var(--sandhi-yan-bg)',
  },
  ayadi: {
    key: 'ayadi',
    labelZh: '略音 / 滑音拆解（Avagraha / Ayādi）',
    shortLabel: '略音／拆滑音',
    mnemonicZh: 'e/o 遇短 a- 吞掉 a- 留 ऽ；其餘複合元音拆成 ay / av / āy / āv（詞尾 y/v 常省寫）',
    colorVar: 'var(--sandhi-ayadi)',
    bgVar: 'var(--sandhi-ayadi-bg)',
  },
};

export interface VowelMatrixCell {
  result: string;
  mech: VowelMechType;
  leftParts: [string, string]; // [stem, tail]
  rightParts: [string, string]; // [head, rest]
  resParts: [string, string, string]; // [prefix, merged, suffix]
  leftDev: string;
  rightDev: string;
  resultDev: string;
  glossZh: string;
  tipZh: string;
}

export const VOWEL_MATRIX_ROWS = [
  { key: 'a', label: '-a / -ā', dev: 'अ / आ' },
  { key: 'i', label: '-i / -ī', dev: 'इ / ई' },
  { key: 'u', label: '-u / -ū', dev: 'उ / ऊ' },
  { key: 'r', label: '-ṛ', dev: 'ऋ' },
  { key: 'e', label: '-e', dev: 'ए' },
  { key: 'o', label: '-o', dev: 'ओ' },
  { key: 'ai', label: '-ai', dev: 'ऐ' },
  { key: 'au', label: '-au', dev: 'औ' },
] as const;

export const VOWEL_MATRIX_COLS = [
  { key: 'a', label: 'a-', dev: 'अ' },
  { key: 'aa', label: 'ā-', dev: 'आ' },
  { key: 'i', label: 'i- / ī-', dev: 'इ/ई' },
  { key: 'u', label: 'u- / ū-', dev: 'उ/ऊ' },
  { key: 'r', label: 'ṛ-', dev: 'ऋ' },
  { key: 'e', label: 'e- / ai-', dev: 'ए/ऐ' },
  { key: 'o', label: 'o- / au-', dev: 'ओ/औ' },
] as const;

export type RowKey = (typeof VOWEL_MATRIX_ROWS)[number]['key'];
export type ColKey = (typeof VOWEL_MATRIX_COLS)[number]['key'];

export const VOWEL_MATRIX: Record<RowKey, Record<ColKey, VowelMatrixCell>> = {
  a: {
    a: {
      result: 'ā',
      mech: 'dirgha',
      leftParts: ['n', 'a'],
      rightParts: ['a', 'sti'],
      resParts: ['n', 'ā', 'sti'],
      leftDev: 'न',
      rightDev: 'अस्ति',
      resultDev: 'नास्ति',
      glossZh: '不存在（非有）',
      tipZh: 'a + a 同類相撞 → 合併為長元音 ā。',
    },
    aa: {
      result: 'ā',
      mech: 'dirgha',
      leftParts: ['him', 'a'],
      rightParts: ['ā', 'layaḥ'],
      resParts: ['him', 'ā', 'layaḥ'],
      leftDev: 'हिम',
      rightDev: 'आलयः',
      resultDev: 'हिमालयः',
      glossZh: '喜馬拉雅（雪之居所）',
      tipZh: '不論短長組合（a+ā / ā+a / ā+ā），同類一律合為 ā。',
    },
    i: {
      result: 'e',
      mech: 'guna',
      leftParts: ['mah', 'ā'],
      rightParts: ['i', 'ndraḥ'],
      resParts: ['mah', 'e', 'ndraḥ'],
      leftDev: 'महा',
      rightDev: 'इन्द्रः',
      resultDev: 'महेन्द्रः',
      glossZh: '大因陀羅',
      tipZh: 'a 類 + i 類 → 歷史上本來就是雙元音 *ai，在梵語中單化為長音 e（Guṇa）。',
    },
    u: {
      result: 'o',
      mech: 'guna',
      leftParts: ['sūry', 'a'],
      rightParts: ['u', 'dayaḥ'],
      resParts: ['sūry', 'o', 'dayaḥ'],
      leftDev: 'सूर्य',
      rightDev: 'उदयः',
      resultDev: 'सूर्योदयः',
      glossZh: '日出',
      tipZh: 'a 類 + u 類 → 歷史上 *au 單化為長音 o（Guṇa）。',
    },
    r: {
      result: 'ar',
      mech: 'guna',
      leftParts: ['mah', 'ā'],
      rightParts: ['ṛ', 'ṣiḥ'],
      resParts: ['mah', 'ar', 'ṣiḥ'],
      leftDev: 'महा',
      rightDev: 'ऋषिः',
      resultDev: 'महर्षिः',
      glossZh: '大仙人',
      tipZh: 'a/ā + ṛ → ar（ṛ 的 Guṇa 階），r 在天城體變成上置 repha（र्षि）。',
    },
    e: {
      result: 'ai',
      mech: 'vrddhi',
      leftParts: ['tatr', 'a'],
      rightParts: ['e', 'va'],
      resParts: ['tatr', 'ai', 'va'],
      leftDev: 'तत्र',
      rightDev: 'एव',
      resultDev: 'तत्रैव',
      glossZh: '就在那裡',
      tipZh: 'a/ā 遇本來就含 a 的 e/ai，再疊一層 a → 升頂變 Vṛddhi 階 ai！',
    },
    o: {
      result: 'au',
      mech: 'vrddhi',
      leftParts: ['jal', 'a'],
      rightParts: ['o', 'ghaḥ'],
      resParts: ['jal', 'au', 'ghaḥ'],
      leftDev: 'जल',
      rightDev: 'ओघः',
      resultDev: 'जलौघः',
      glossZh: '洪流',
      tipZh: 'a/ā 遇 o/au → 升頂變 Vṛddhi 階 au！',
    },
  },
  i: {
    a: {
      result: 'ya',
      mech: 'yan',
      leftParts: ['yad', 'i'],
      rightParts: ['a', 'pi'],
      resParts: ['yad', 'ya', 'pi'],
      leftDev: 'यदि',
      rightDev: 'अपि',
      resultDev: 'यद्यपि',
      glossZh: '即使、雖然',
      tipZh: 'i/ī 遇到異元音 a-，立刻縮成半元音 y，與前輔音合體（द्य）。',
    },
    aa: {
      result: 'yā',
      mech: 'yan',
      leftParts: ['it', 'i'],
      rightParts: ['ā', 'di'],
      resParts: ['it', 'yā', 'di'],
      leftDev: 'इति',
      rightDev: 'आदि',
      resultDev: 'इत्यादि',
      glossZh: '等等（以此為首）',
      tipZh: 'i → y，後面的長元音 ā 完整保留（त्य + ा = त्या）。',
    },
    i: {
      result: 'ī',
      mech: 'dirgha',
      leftParts: ['mun', 'i'],
      rightParts: ['i', 'ndraḥ'],
      resParts: ['mun', 'ī', 'ndraḥ'],
      leftDev: 'मुनि',
      rightDev: 'इन्द्रः',
      resultDev: 'मुनीन्द्रः',
      glossZh: '牟尼之王（佛陀尊號）',
      tipZh: '同類對角線：i/ī + i/ī → 長元音 ī。',
    },
    u: {
      result: 'yu',
      mech: 'yan',
      leftParts: ['it', 'i'],
      rightParts: ['u', 'vāca'],
      resParts: ['it', 'yu', 'vāca'],
      leftDev: 'इति',
      rightDev: 'उवाच',
      resultDev: 'इत्युवाच',
      glossZh: '如是說',
      tipZh: '經典高頻句式！看到 इत्युवाच 先把 त्य 還原成 ति + उ。',
    },
    r: {
      result: 'yṛ',
      mech: 'yan',
      leftParts: ['nad', 'ī'],
      rightParts: ['ṛ', 'ddhiḥ'],
      resParts: ['nad', 'yṛ', 'ddhiḥ'],
      leftDev: 'नदी',
      rightDev: 'ऋद्धिः',
      resultDev: 'नद्यृद्धिः',
      glossZh: '河之豐饒',
      tipZh: 'i/ī 遇任何異元音一律變 y，連 ṛ 也不例外。',
    },
    e: {
      result: 'ye',
      mech: 'yan',
      leftParts: ['prat', 'i'],
      rightParts: ['e', 'kam'],
      resParts: ['prat', 'ye', 'kam'],
      leftDev: 'प्रति',
      rightDev: 'एकम्',
      resultDev: 'प्रत्येकम्',
      glossZh: '每一個（獨覺 pratyeka 之源）',
      tipZh: '佛經熟詞 प्रत्येक（獨覺）= प्रति + एक！i → y 後直接戴上 e 附標。',
    },
    o: {
      result: 'yo',
      mech: 'yan',
      leftParts: ['dad', 'i'],
      rightParts: ['o', 'danam'],
      resParts: ['dad', 'yo', 'danam'],
      leftDev: 'दधि',
      rightDev: 'ओदनम्',
      resultDev: 'दध्योदनम्',
      glossZh: '乳酪拌飯',
      tipZh: 'i → y，後面的 o 原樣接上（ध्यो）。',
    },
  },
  u: {
    a: {
      result: 'va',
      mech: 'yan',
      leftParts: ['s', 'u'],
      rightParts: ['a', 'sti'],
      resParts: ['s', 'va', 'sti'],
      leftDev: 'सु',
      rightDev: 'अस्ति',
      resultDev: 'स्वस्ति',
      glossZh: '吉祥（萬字 svastika 之源）',
      tipZh: 'u/ū 遇異元音一律變半元音 v：सु + अस्ति → स्वस्ति！',
    },
    aa: {
      result: 'vā',
      mech: 'yan',
      leftParts: ['s', 'u'],
      rightParts: ['ā', 'gatam'],
      resParts: ['s', 'vā', 'gatam'],
      leftDev: 'सु',
      rightDev: 'आगतम्',
      resultDev: 'स्वागतम्',
      glossZh: '歡迎（善來）',
      tipZh: '超好記：सु（善）+ आगतम्（來）→ स्वागतम्（svāgatam）！',
    },
    i: {
      result: 'vi',
      mech: 'yan',
      leftParts: ['sādh', 'u'],
      rightParts: ['i', 'ti'],
      resParts: ['sādh', 'vi', 'ti'],
      leftDev: 'साधु',
      rightDev: 'इति',
      resultDev: 'साध्विति',
      glossZh: '「善哉」如是',
      tipZh: 'u → v，與前輔音合體為 ध्व，再接短 i（ध्वि）。',
    },
    u: {
      result: 'ū',
      mech: 'dirgha',
      leftParts: ['gur', 'u'],
      rightParts: ['u', 'padeśaḥ'],
      resParts: ['gur', 'ū', 'padeśaḥ'],
      leftDev: 'गुरु',
      rightDev: 'उपदेशः',
      resultDev: 'गुरूपदेशः',
      glossZh: '上師口訣',
      tipZh: '同類對角線：u/ū + u/ū → 長元音 ū。',
    },
    r: {
      result: 'vṛ',
      mech: 'yan',
      leftParts: ['gur', 'u'],
      rightParts: ['ṛ', 'ṇam'],
      resParts: ['gur', 'vṛ', 'ṇam'],
      leftDev: 'गुरु',
      rightDev: 'ऋणम्',
      resultDev: 'गुर्वृणम्',
      glossZh: '師恩之債',
      tipZh: 'u → v，與 ṛ 結合為 वृ。',
    },
    e: {
      result: 've',
      mech: 'yan',
      leftParts: ['an', 'u'],
      rightParts: ['e', 'ṣaṇam'],
      resParts: ['an', 've', 'ṣaṇam'],
      leftDev: 'अनु',
      rightDev: 'एषणम्',
      resultDev: 'अन्वेषणम्',
      glossZh: '探求、尋覓',
      tipZh: '前綴 अनु- 遇元音超常見：anu + eṣaṇam → anveṣaṇam。',
    },
    o: {
      result: 'vo',
      mech: 'yan',
      leftParts: ['gur', 'u'],
      rightParts: ['o', 'jaḥ'],
      resParts: ['gur', 'vo', 'jaḥ'],
      leftDev: 'गुरु',
      rightDev: 'ओजः',
      resultDev: 'गुर्वोजः',
      glossZh: '上師威光',
      tipZh: 'u → v，後面的 o 原樣保留。',
    },
  },
  r: {
    a: {
      result: 'ra',
      mech: 'yan',
      leftParts: ['pit', 'ṛ'],
      rightParts: ['a', 'rthaḥ'],
      resParts: ['pit', 'ra', 'rthaḥ'],
      leftDev: 'पितृ',
      rightDev: 'अर्थः',
      resultDev: 'पित्रर्थः',
      glossZh: '為了父親',
      tipZh: 'ṛ 遇異元音變半元音 r：त् + र = त्र！',
    },
    aa: {
      result: 'rā',
      mech: 'yan',
      leftParts: ['māt', 'ṛ'],
      rightParts: ['ā', 'jñā'],
      resParts: ['māt', 'rā', 'jñā'],
      leftDev: 'मातृ',
      rightDev: 'आज्ञा',
      resultDev: 'मात्राज्ञा',
      glossZh: '母命',
      tipZh: 'ṛ → r，接上 ā 成為 त्रा。',
    },
    i: {
      result: 'ri',
      mech: 'yan',
      leftParts: ['pit', 'ṛ'],
      rightParts: ['i', 'cchā'],
      resParts: ['pit', 'ri', 'cchā'],
      leftDev: 'पितृ',
      rightDev: 'इच्छा',
      resultDev: 'पित्रिच्छा',
      glossZh: '父願',
      tipZh: 'ṛ → r，與 i 合為 त्रि。',
    },
    u: {
      result: 'ru',
      mech: 'yan',
      leftParts: ['māt', 'ṛ'],
      rightParts: ['u', 'padeśaḥ'],
      resParts: ['māt', 'ru', 'padeśaḥ'],
      leftDev: 'मातृ',
      rightDev: 'उपदेशः',
      resultDev: 'मात्रुपदेशः',
      glossZh: '母教',
      tipZh: 'ṛ → r，與 u 合為 त्रु。',
    },
    r: {
      result: 'ṝ',
      mech: 'dirgha',
      leftParts: ['pit', 'ṛ'],
      rightParts: ['ṛ', 'ṇam'],
      resParts: ['pit', 'ṝ', 'ṇam'],
      leftDev: 'पितृ',
      rightDev: 'ऋणम्',
      resultDev: 'पितॄणम्',
      glossZh: '父債',
      tipZh: '同類對角線：ṛ + ṛ → 長捲舌元音 ṝ（ॄ）。',
    },
    e: {
      result: 're',
      mech: 'yan',
      leftParts: ['pit', 'ṛ'],
      rightParts: ['e', 'va'],
      resParts: ['pit', 're', 'va'],
      leftDev: 'पितृ',
      rightDev: 'एव',
      resultDev: 'पित्रेव',
      glossZh: '唯父而已',
      tipZh: 'ṛ → r，後面的 e 原樣保留。',
    },
    o: {
      result: 'ro',
      mech: 'yan',
      leftParts: ['pit', 'ṛ'],
      rightParts: ['o', 'jaḥ'],
      resParts: ['pit', 'ro', 'jaḥ'],
      leftDev: 'पितृ',
      rightDev: 'ओजः',
      resultDev: 'पित्रोजः',
      glossZh: '父之威光',
      tipZh: 'ṛ → r，後面的 o 原樣保留。',
    },
  },
  e: {
    a: {
      result: 'e ’',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['a', 'tra'],
      resParts: ['van', 'e ’', 'tra'],
      leftDev: 'वने',
      rightDev: 'अत्र',
      resultDev: 'वनेऽत्र',
      glossZh: '在此林中',
      tipZh: '超常見！-e 吃掉後面的短 a-，留下略音符 ऽ（Avagraha）標示「這裡原本有個 a」。',
    },
    aa: {
      result: 'a ā',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['ā', 'gataḥ'],
      resParts: ['van', 'a ā', 'gataḥ'],
      leftDev: 'वने',
      rightDev: 'आगतः',
      resultDev: 'वन आगतः',
      glossZh: '來到林中',
      tipZh: '-e 本為 ay，在詞尾遇非 a 元音時脫落 y，變成 -a 並留下斷音（不再合併！）。',
    },
    i: {
      result: 'a i',
      mech: 'ayadi',
      leftParts: ['t', 'e'],
      rightParts: ['i', 'ha'],
      resParts: ['t', 'a i', 'ha'],
      leftDev: 'ते',
      rightDev: 'इह',
      resultDev: 'त इह',
      glossZh: '他們在此',
      tipZh: '-e → -ay → -a（y 脫落後不再與 i 合併為 e，保持隔音 hiatus）。',
    },
    u: {
      result: 'a u',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['u', 'paviśati'],
      resParts: ['van', 'a u', 'paviśati'],
      leftDev: 'वने',
      rightDev: 'उपविशति',
      resultDev: 'वन उपविशति',
      glossZh: '坐於林中',
      tipZh: '-e 遇 u- 同樣變 -a + 隔音，切勿再次融合！',
    },
    r: {
      result: 'a ṛ',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['ṛ', 'ṣiḥ'],
      resParts: ['van', 'a ṛ', 'ṣiḥ'],
      leftDev: 'वने',
      rightDev: 'ऋषिः',
      resultDev: 'वन ऋषिः',
      glossZh: '林中仙人',
      tipZh: '詞尾 -e 遇非 a 元音一律還原為 -a 並隔開。',
    },
    e: {
      result: 'a e',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['e', 'va'],
      resParts: ['van', 'a e', 'va'],
      leftDev: 'वने',
      rightDev: 'एव',
      resultDev: 'वन एव',
      glossZh: '就在林中',
      tipZh: '詞尾 -e 遇 e- 變 -a e-（保留空隙，不可合為 ai）。',
    },
    o: {
      result: 'a o',
      mech: 'ayadi',
      leftParts: ['van', 'e'],
      rightParts: ['o', 'ṣadhiḥ'],
      resParts: ['van', 'a o', 'ṣadhiḥ'],
      leftDev: 'वने',
      rightDev: 'ओषधिः',
      resultDev: 'वन ओषधिः',
      glossZh: '林中藥草',
      tipZh: '詞尾 -e 遇 o- 變 -a o-。',
    },
  },
  o: {
    a: {
      result: 'o ’',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['a', 'tra'],
      resParts: ['prabh', 'o ’', 'tra'],
      leftDev: 'प्रभो',
      rightDev: 'अत्र',
      resultDev: 'प्रभोऽत्र',
      glossZh: '尊主啊，在此',
      tipZh: '與 -e + a- 完全對稱：-o 吃掉短 a- 並留下 ऽ（Avagraha）。',
    },
    aa: {
      result: 'a ā',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['ā', 'gaccha'],
      resParts: ['prabh', 'a ā', 'gaccha'],
      leftDev: 'प्रभो',
      rightDev: 'आगच्छ',
      resultDev: 'प्रभ आगच्छ',
      glossZh: '尊主請來',
      tipZh: '-o → -av → 詞尾 v 脫落剩 -a（詞內則保留 av，如 bho + ati → bhavati）。',
    },
    i: {
      result: 'a i',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['i', 'ha'],
      resParts: ['prabh', 'a i', 'ha'],
      leftDev: 'प्रभो',
      rightDev: 'इह',
      resultDev: 'प्रभ इह',
      glossZh: '尊主在此',
      tipZh: '詞尾 -o 遇非 a 元音變 -a 並保留隔音（詞內為 av，如 go + indra → gavendra）。',
    },
    u: {
      result: 'a u',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['u', 'ttiṣṭha'],
      resParts: ['prabh', 'a u', 'ttiṣṭha'],
      leftDev: 'प्रभो',
      rightDev: 'उत्तिष्ठ',
      resultDev: 'प्रभ उत्तिष्ठ',
      glossZh: '尊主請起',
      tipZh: '-o 遇非 a 元音變 -a + 隔音。',
    },
    r: {
      result: 'a ṛ',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['ṛ', 'ṣiḥ'],
      resParts: ['prabh', 'a ṛ', 'ṣiḥ'],
      leftDev: 'प्रभो',
      rightDev: 'ऋषिः',
      resultDev: 'प्रभ ऋषिः',
      glossZh: '尊主，仙人',
      tipZh: '-o 遇 ṛ- 變 -a ṛ-。',
    },
    e: {
      result: 'a e',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['e', 'hi'],
      resParts: ['prabh', 'a e', 'hi'],
      leftDev: 'प्रभो',
      rightDev: 'एहि',
      resultDev: 'प्रभ एहि',
      glossZh: '尊主請來',
      tipZh: '-o 遇 e- 變 -a e-。',
    },
    o: {
      result: 'a o',
      mech: 'ayadi',
      leftParts: ['prabh', 'o'],
      rightParts: ['o', 'm'],
      resParts: ['prabh', 'a o', 'm'],
      leftDev: 'प्रभो',
      rightDev: 'ओम्',
      resultDev: 'प्रभ ओम्',
      glossZh: '尊主，唵',
      tipZh: '-o 遇 o- 變 -a o-。',
    },
  },
  ai: {
    a: {
      result: 'ā a',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['a', 'dadāt'],
      resParts: ['tasy', 'ā a', 'dadāt'],
      leftDev: 'तस्यै',
      rightDev: 'अददात्',
      resultDev: 'तस्या अददात्',
      glossZh: '給了她',
      tipZh: '-ai 本為 āy，詞尾遇任何元音都脫落 y 剩 -ā 並留空隙（詞內為 āy，如 nai + aka → nāyaka）。',
    },
    aa: {
      result: 'ā ā',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['ā', 'sanam'],
      resParts: ['tasy', 'ā ā', 'sanam'],
      leftDev: 'तस्यै',
      rightDev: 'आसनम्',
      resultDev: 'तस्या आसनम्',
      glossZh: '給她的座位',
      tipZh: '-ai 遇任何元音皆拆作 ā(y) → 詞尾寫作 ā 並隔音。',
    },
    i: {
      result: 'ā i',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['i', 'dam'],
      resParts: ['tasy', 'ā i', 'dam'],
      leftDev: 'तस्यै',
      rightDev: 'इदम्',
      resultDev: 'तस्या इदम्',
      glossZh: '給她的這個',
      tipZh: '不會與後面的 i 合併，讀時保持兩音分開。',
    },
    u: {
      result: 'ā u',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['u', 'ktam'],
      resParts: ['tasy', 'ā u', 'ktam'],
      leftDev: 'तस्यै',
      rightDev: 'उक्तम्',
      resultDev: 'तस्या उक्तम्',
      glossZh: '對她說的話',
      tipZh: '-ai → -ā + 隔音。',
    },
    r: {
      result: 'ā ṛ',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['ṛ', 'tam'],
      resParts: ['tasy', 'ā ṛ', 'tam'],
      leftDev: 'तस्यै',
      rightDev: 'ऋतम्',
      resultDev: 'तस्या ऋतम्',
      glossZh: '向她示真理',
      tipZh: '-ai → -ā + 隔音。',
    },
    e: {
      result: 'ā e',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['e', 'tat'],
      resParts: ['tasy', 'ā e', 'tat'],
      leftDev: 'तस्यै',
      rightDev: 'एतत्',
      resultDev: 'तस्या एतत्',
      glossZh: '給她的這物',
      tipZh: '-ai → -ā + 隔音。',
    },
    o: {
      result: 'ā o',
      mech: 'ayadi',
      leftParts: ['tasy', 'ai'],
      rightParts: ['o', 'danam'],
      resParts: ['tasy', 'ā o', 'danam'],
      leftDev: 'तस्यै',
      rightDev: 'ओदनम्',
      resultDev: 'तस्या ओदनम्',
      glossZh: '給她的飯',
      tipZh: '-ai → -ā + 隔音。',
    },
  },
  au: {
    a: {
      result: 'āva',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['a', 'tra'],
      resParts: ['t', 'āva', 'tra'],
      leftDev: 'तौ',
      rightDev: 'अत्र',
      resultDev: 'तावत्र',
      glossZh: '他倆在這裡',
      tipZh: '注意！-au 拆作 āv 且 v「保留不脫落」，連寫為 तावत्र！',
    },
    aa: {
      result: 'āvā',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['ā', 'gatau'],
      resParts: ['t', 'āvā', 'gatau'],
      leftDev: 'तौ',
      rightDev: 'आगतौ',
      resultDev: 'तावागतौ',
      glossZh: '他倆來了',
      tipZh: '-au 拆成 āv，v 與後續任何元音直接拼合！',
    },
    i: {
      result: 'āvi',
      mech: 'ayadi',
      leftParts: ['dv', 'au'],
      rightParts: ['i', 'mau'],
      resParts: ['dv', 'āvi', 'mau'],
      leftDev: 'द्वौ',
      rightDev: 'इमौ',
      resultDev: 'द्वाविमौ',
      glossZh: '這兩個',
      tipZh: '雙數 -au 遇元音極常見：看到 -āv + 元音立刻還原成雙數 -au！',
    },
    u: {
      result: 'āvu',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['u', 'bhau'],
      resParts: ['t', 'āvu', 'bhau'],
      leftDev: 'तौ',
      rightDev: 'उभौ',
      resultDev: 'तावुभौ',
      glossZh: '他倆兩位',
      tipZh: '-au → āv，直接接 u 成為 वु。',
    },
    r: {
      result: 'āvṛ',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['ṛ', 'ṣī'],
      resParts: ['t', 'āvṛ', 'ṣī'],
      leftDev: 'तौ',
      rightDev: 'ऋषी',
      resultDev: 'तावृषी',
      glossZh: '那兩位仙人',
      tipZh: '-au → āv，接 ṛ 成為 वृ。',
    },
    e: {
      result: 'āve',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['e', 'va'],
      resParts: ['t', 'āve', 'va'],
      leftDev: 'तौ',
      rightDev: 'एव',
      resultDev: 'तावेव',
      glossZh: '就是他倆',
      tipZh: '-au → āv，接 e 成為 वे。',
    },
    o: {
      result: 'āvo',
      mech: 'ayadi',
      leftParts: ['t', 'au'],
      rightParts: ['o', 'danam'],
      resParts: ['t', 'āvo', 'danam'],
      leftDev: 'तौ',
      rightDev: 'ओदनम्',
      resultDev: 'तावोदनम्',
      glossZh: '他倆……米飯',
      tipZh: '-au → āv，接 o 成為 वो。',
    },
  },
};

/* =========================================================================
   Interactive Visarga (-ḥ) & Consonant (-t / -m / -k) Live Combiner
   ========================================================================= */

export type CombinerLeftKey = 'ah' | 'aah' | 'ih' | 't' | 'm' | 'k';
export type CombinerRightKey =
  | 'short_a'
  | 'other_vowel'
  | 'voiced_cons'
  | 'c_ch'
  | 'tt_tth'
  | 't_th'
  | 'k_p'
  | 'nasal'
  | 'h';

export interface CombinerOutcome {
  category: SandhiCategoryKey;
  stepZh: string;
  formula: string;
  leftDev: string;
  rightDev: string;
  resultDev: string;
  leftParts: [string, string];
  rightParts: [string, string];
  resParts: [string, string, string];
  mnemonicZh: string;
}

export const COMBINER_LEFT_OPTIONS: Array<{
  key: CombinerLeftKey;
  label: string;
  sub: string;
  category: SandhiCategoryKey;
}> = [
  { key: 'ah', label: '-aḥ (-अः)', sub: '短 a + 止聲', category: 'visarga' },
  { key: 'aah', label: '-āḥ (-आः)', sub: '長 ā + 止聲', category: 'visarga' },
  { key: 'ih', label: '-iḥ / -uḥ', sub: '非 a/ā 止聲', category: 'visarga' },
  { key: 't', label: '-t (-त्)', sub: '詞尾齒塞音', category: 'consonant' },
  { key: 'm', label: '-m (-म्)', sub: '詞尾唇鼻音', category: 'consonant' },
  { key: 'k', label: '-k / -p', sub: '詞尾喉／唇塞音', category: 'consonant' },
];

export const COMBINER_RIGHT_OPTIONS: Array<{
  key: CombinerRightKey;
  label: string;
  sub: string;
  group: 'vowel' | 'voiced' | 'voiceless';
}> = [
  { key: 'short_a', label: '短 a-', sub: 'अ (avadat)', group: 'vowel' },
  { key: 'other_vowel', label: '其他元音', sub: 'ā/i/u/e/o', group: 'vowel' },
  { key: 'voiced_cons', label: '濁輔音', sub: 'g/d/b/y/r/l/v', group: 'voiced' },
  { key: 'nasal', label: '鼻音', sub: 'n / m', group: 'voiced' },
  { key: 'h', label: '濁喉音 h-', sub: 'ह (hi / harati)', group: 'voiced' },
  { key: 'c_ch', label: '清硬腭', sub: 'c / ch', group: 'voiceless' },
  { key: 'tt_tth', label: '清捲舌', sub: 'ṭ / ṭh', group: 'voiceless' },
  { key: 't_th', label: '清齒音', sub: 't / th', group: 'voiceless' },
  { key: 'k_p', label: '清喉／唇', sub: 'k/kh/p/ph', group: 'voiceless' },
];

export function computeCombinerOutcome(left: CombinerLeftKey, right: CombinerRightKey): CombinerOutcome {
  // 1. -aḥ
  if (left === 'ah') {
    if (right === 'short_a') {
      return {
        category: 'visarga',
        stepZh: '-aḥ 濁化為 -o，後方的短 a- 被吞併並留下略音符 ऽ',
        formula: '-aḥ + a- → -o ’-',
        leftDev: 'रामः',
        rightDev: 'अवदत्',
        resultDev: 'रामोऽवदत्',
        leftParts: ['rām', 'aḥ'],
        rightParts: ['a', 'vadat'],
        resParts: ['rām', 'o ’', 'vadat'],
        mnemonicZh: '看到「-o ’-」，十之八九就是「-aḥ + a-」變來的！',
      };
    }
    if (right === 'other_vowel') {
      return {
        category: 'visarga',
        stepZh: '止聲 ḥ 直接脫落，留下 -a 與後面元音隔開（不再做元音融合）',
        formula: '-aḥ + 非 a 元音 → -a + 元音',
        leftDev: 'रामः',
        rightDev: 'उवाच',
        resultDev: 'राम उवाच',
        leftParts: ['rāma', 'ḥ'],
        rightParts: ['u', 'vāca'],
        resParts: ['rām', 'a u', 'vāca'],
        mnemonicZh: '脫落後露出的 -a 受到「一次性結界」保護，不可再與 u 合成 o！',
      };
    }
    if (right === 'voiced_cons' || right === 'nasal' || right === 'h') {
      return {
        category: 'visarga',
        stepZh: '遇任何濁輔音（含鼻音與 h），-aḥ 一律圓潤地變為 -o',
        formula: '-aḥ + 濁輔音 → -o + 濁輔音',
        leftDev: 'नृपः',
        rightDev: 'गच्छति',
        resultDev: 'नृपो गच्छति',
        leftParts: ['nṛp', 'aḥ'],
        rightParts: ['g', 'acchati'],
        resParts: ['nṛp', 'o g', 'acchati'],
        mnemonicZh: '口訣：「aḥ 遇濁變 o」——古典梵語最高頻主格連音。',
      };
    }
    if (right === 'c_ch') {
      return {
        category: 'visarga',
        stepZh: '止聲 ḥ 受後面硬腭清音 c/ch 影響，同化為同部位硬腭擦音 ś',
        formula: '-ḥ + c/ch → -ś c/ch',
        leftDev: 'नृपः',
        rightDev: 'च',
        resultDev: 'नृपश्च',
        leftParts: ['nṛpa', 'ḥ'],
        rightParts: ['c', 'a'],
        resParts: ['nṛpa', 'ś c', 'a'],
        mnemonicZh: '看後面清音在哪裡發音，ḥ 就變成那個部位的噝音：c→ś、ṭ→ṣ、t→s。',
      };
    }
    if (right === 'tt_tth') {
      return {
        category: 'visarga',
        stepZh: '止聲 ḥ 受捲舌清音 ṭ/ṭh 影響，同化為捲舌擦音 ṣ',
        formula: '-ḥ + ṭ/ṭh → -ṣ ṭ/ṭh',
        leftDev: 'रामः',
        rightDev: 'टीकते',
        resultDev: 'रामष्टीकते',
        leftParts: ['rāma', 'ḥ'],
        rightParts: ['ṭ', 'īkate'],
        resParts: ['rāma', 'ṣ ṭ', 'īkate'],
        mnemonicZh: '硬腭配 ś、捲舌配 ṣ、齒音配 s，部位一對一對齊！',
      };
    }
    if (right === 't_th') {
      return {
        category: 'visarga',
        stepZh: '止聲 ḥ 還原為原始齒音擦音 s（-ḥ 本身就是詞尾 -s 弱化來的）',
        formula: '-ḥ + t/th → -s t/th',
        leftDev: 'नमः',
        rightDev: 'ते',
        resultDev: 'नमस्ते',
        leftParts: ['nama', 'ḥ'],
        rightParts: ['t', 'e'],
        resParts: ['nama', 'st', 'e'],
        mnemonicZh: '最好記的例子：नमः + ते → नमस्ते（namaste，向你致敬）！',
      };
    }
    return {
      category: 'visarga',
      stepZh: '喉音 k/kh 與唇音 p/ph 沒有對應的噝音，止聲 ḥ 保持原樣不變',
      formula: '-ḥ + k/kh/p/ph → -ḥ 不變',
      leftDev: 'रामः',
      rightDev: 'पठति',
      resultDev: 'रामः पठति',
      leftParts: ['rāma', 'ḥ'],
      rightParts: ['p', 'aṭhati'],
      resParts: ['rāma', 'ḥ p', 'aṭhati'],
      mnemonicZh: '「k / p 沒擦音，止聲留原地」：看到 k/kh/p/ph 直接維持 ḥ。',
    };
  }

  // 2. -āḥ
  if (left === 'aah') {
    if (right === 'short_a' || right === 'other_vowel' || right === 'voiced_cons' || right === 'nasal' || right === 'h') {
      return {
        category: 'visarga',
        stepZh: '-āḥ 遇任何濁音（所有元音與濁輔音）直接脫落 ḥ，只剩 -ā！',
        formula: '-āḥ + 任何濁音 → -ā（ḥ 脫落）',
        leftDev: 'नराः',
        rightDev: 'गच्छन्ति',
        resultDev: 'नरा गच्छन्ति',
        leftParts: ['narā', 'ḥ'],
        rightParts: ['g', 'acchanti'],
        resParts: ['nar', 'ā g', 'acchanti'],
        mnemonicZh: '對比記憶：短 -aḥ 遇濁變 -o，長 -āḥ 遇濁直接把 ḥ 丟掉！',
      };
    }
    if (right === 'c_ch' || right === 'tt_tth' || right === 't_th') {
      const map = {
        c_ch: { s: 'ś', rDev: 'च', rIast: 'ca', resDev: 'देवाश्च', resMid: 'ś c', rHead: 'c', rRest: 'a' },
        tt_tth: { s: 'ṣ', rDev: 'टीका', rIast: 'ṭīkā', resDev: 'देवाष्टीका', resMid: 'ṣ ṭ', rHead: 'ṭ', rRest: 'īkā' },
        t_th: { s: 's', rDev: 'तत्र', rIast: 'tatra', resDev: 'देवास्तत्र', resMid: 's t', rHead: 't', rRest: 'atra' },
      }[right];
      return {
        category: 'visarga',
        stepZh: `不論前面是哪種元音，遇清塞音時止聲一律依部位同化為 -${map.s}`,
        formula: `-āḥ + ${map.rHead}- → -ā${map.s} ${map.rHead}-`,
        leftDev: 'देवाः',
        rightDev: map.rDev,
        resultDev: map.resDev,
        leftParts: ['devā', 'ḥ'],
        rightParts: [map.rHead, map.rRest],
        resParts: ['devā', map.resMid, map.rRest],
        mnemonicZh: '清塞音（c/ṭ/t）前面所有止聲規則完全一致：ś / ṣ / s！',
      };
    }
    return {
      category: 'visarga',
      stepZh: '遇喉唇清音 k/kh/p/ph，止聲 ḥ 保持不變',
      formula: '-āḥ + k/kh/p/ph → -āḥ 不變',
      leftDev: 'देवाः',
      rightDev: 'पिबन्ति',
      resultDev: 'देवाः पिबन्ति',
      leftParts: ['devā', 'ḥ'],
      rightParts: ['p', 'ibanti'],
      resParts: ['devā', 'ḥ p', 'ibanti'],
      mnemonicZh: '遇 k/kh/p/ph 止聲永遠不動。',
    };
  }

  // 3. -iḥ / -uḥ (non-a/ā visarga)
  if (left === 'ih') {
    if (right === 'short_a' || right === 'other_vowel' || right === 'voiced_cons' || right === 'nasal' || right === 'h') {
      return {
        category: 'visarga',
        stepZh: '非 a/ā 元音後的止聲，遇任何濁音（元音或濁輔音）一律還原成濁音 -r！',
        formula: 'i/u/e/o + ḥ + 濁音 → -r',
        leftDev: 'मुनिः',
        rightDev: 'वदति',
        resultDev: 'मुनिर्वदति',
        leftParts: ['muni', 'ḥ'],
        rightParts: ['v', 'adati'],
        resParts: ['muni', 'r v', 'adati'],
        mnemonicZh: '三句記死止聲遇濁音：-aḥ 變 o、-āḥ 丟 ḥ、其餘全變 r！（若後面本身是 r- 則前 r 脫落且前元音拉長）',
      };
    }
    if (right === 'c_ch' || right === 'tt_tth' || right === 't_th') {
      const map = {
        c_ch: { s: 'ś', rDev: 'च', resDev: 'मुनिश्च', resMid: 'ś c', rHead: 'c', rRest: 'a' },
        tt_tth: { s: 'ṣ', rDev: 'टीका', resDev: 'मुनिष्टीका', resMid: 'ṣ ṭ', rHead: 'ṭ', rRest: 'īkā' },
        t_th: { s: 's', rDev: 'तत्र', resDev: 'मुनिस्तत्र', resMid: 's t', rHead: 't', rRest: 'atra' },
      }[right];
      return {
        category: 'visarga',
        stepZh: `遇清塞音時與 -aḥ/-āḥ 完全相同，同化為 -${map.s}`,
        formula: `-iḥ + ${map.rHead}- → -i${map.s} ${map.rHead}-`,
        leftDev: 'मुनिः',
        rightDev: map.rDev,
        resultDev: map.resDev,
        leftParts: ['muni', 'ḥ'],
        rightParts: [map.rHead, map.rRest],
        resParts: ['muni', map.resMid, map.rRest],
        mnemonicZh: '遇 c/ṭ/t 時不用管前面是什麼元音，統一變 ś / ṣ / s！',
      };
    }
    return {
      category: 'visarga',
      stepZh: '遇 k/kh/p/ph 保持止聲 ḥ 不變',
      formula: '-iḥ + k/kh/p/ph → -iḥ 不變',
      leftDev: 'मुनिः',
      rightDev: 'कथयति',
      resultDev: 'मुनिः कथयति',
      leftParts: ['muni', 'ḥ'],
      rightParts: ['k', 'athayati'],
      resParts: ['muni', 'ḥ k', 'athayati'],
      mnemonicZh: '遇 k/kh/p/ph 止聲一律保留。',
    };
  }

  // 4. -t (dental stop)
  if (left === 't') {
    if (right === 'short_a' || right === 'other_vowel' || right === 'voiced_cons') {
      return {
        category: 'consonant',
        stepZh: '向右看齊！後面是濁音（含所有元音），清音 -t 立刻濁化為 -d',
        formula: '-t + 濁音/元音 → -d',
        leftDev: 'तत्',
        rightDev: 'अस्ति',
        resultDev: 'तदस्ति',
        leftParts: ['ta', 't'],
        rightParts: ['a', 'sti'],
        resParts: ['ta', 'd a', 'sti'],
        mnemonicZh: '清塞音遇濁變濁：k→g、ṭ→ḍ、t→d、p→b。',
      };
    }
    if (right === 'nasal') {
      return {
        category: 'consonant',
        stepZh: '後面是鼻音 n/m，齒塞音 -t 被磁化成同部位齒鼻音 -n',
        formula: '-t + n/m → -n + n/m',
        leftDev: 'जगत्',
        rightDev: 'नाथः',
        resultDev: 'जगन्नाथः',
        leftParts: ['jaga', 't'],
        rightParts: ['n', 'āthaḥ'],
        resParts: ['jaga', 'nn', 'āthaḥ'],
        mnemonicZh: '遇鼻變鼻：t→n（jagat + nātha → jagannātha 世主）。',
      };
    }
    if (right === 'h') {
      return {
        category: 'consonant',
        stepZh: '雙向同化！-t 濁化為 -d，後面的 h 變成同部位濁送氣 dh → -ddh-',
        formula: '-t + h- → -ddh-',
        leftDev: 'तत्',
        rightDev: 'हि',
        resultDev: 'तद्धि',
        leftParts: ['ta', 't'],
        rightParts: ['h', 'i'],
        resParts: ['ta', 'd dh', 'i'],
        mnemonicZh: '超經典組合：t+h → ddh（如 ud + hāra → uddhāra 拔濟）。',
      };
    }
    if (right === 'c_ch') {
      return {
        category: 'consonant',
        stepZh: '齒音 -t 舌尖往後靠向硬腭，完全同化為 -c（遇 j 則變 -j）',
        formula: '-t + c/ch → -cc / -cch',
        leftDev: 'तत्',
        rightDev: 'च',
        resultDev: 'तच्च',
        leftParts: ['ta', 't'],
        rightParts: ['c', 'a'],
        resParts: ['ta', 'c c', 'a'],
        mnemonicZh: '-t 是變色龍：遇 c 變 c、遇 j 變 j、遇 l 變 l、遇 ś 變 cch！',
      };
    }
    if (right === 'tt_tth') {
      return {
        category: 'consonant',
        stepZh: '齒音 -t 遇捲舌 ṭ/ṭh 舌尖捲起，完全同化為 -ṭ',
        formula: '-t + ṭ/ṭh → -ṭṭ / -ṭṭh',
        leftDev: 'तत्',
        rightDev: 'टीका',
        resultDev: 'तट्टीका',
        leftParts: ['ta', 't'],
        rightParts: ['ṭ', 'īkā'],
        resParts: ['ta', 'ṭ ṭ', 'īkā'],
        mnemonicZh: '-t 緊隨後面發音部位變身：捲舌前就變捲舌 ṭ。',
      };
    }
    return {
      category: 'consonant',
      stepZh: '前後都是清音且不同化（t/th 或 k/p），詞尾 -t 保持清音不變',
      formula: '-t + t/k/p → -t 不變',
      leftDev: 'तत्',
      rightDev: 'फलम्',
      resultDev: 'तत्फलम्',
      leftParts: ['ta', 't'],
      rightParts: ['ph', 'alam'],
      resParts: ['ta', 't ph', 'alam'],
      mnemonicZh: '同為清音且無部位衝突時，保持原貌。',
    };
  }

  // 5. -m (anusvāra)
  if (left === 'm') {
    if (right === 'short_a' || right === 'other_vowel') {
      return {
        category: 'consonant',
        stepZh: '後面是元音（或在句末）時，詞尾 -m 保持純唇鼻音 -m，與元音連讀',
        formula: '-m + 元音 → -m（不變）',
        leftDev: 'धर्मम्',
        rightDev: 'आचरति',
        resultDev: 'धर्ममाचरति',
        leftParts: ['dharma', 'm'],
        rightParts: ['ā', 'carati'],
        resParts: ['dharma', 'm ā', 'carati'],
        mnemonicZh: '口訣：「元音前留 m，輔音前變 ṃ」——全梵語最簡單的一條規則！',
      };
    }
    return {
      category: 'consonant',
      stepZh: '後面是任何輔音時，詞尾 -m 一律寫作頂上鼻點 -ṃ（Anusvāra）',
      formula: '-m + 任何輔音 → -ṃ',
      leftDev: 'धर्मम्',
      rightDev: 'चरति',
      resultDev: 'धर्मं चरति',
      leftParts: ['dharma', 'm'],
      rightParts: ['c', 'arati'],
      resParts: ['dharma', 'ṃ c', 'arati'],
      mnemonicZh: '只要後面不是元音也不是句尾，-m 統統變成頭上一點 ं（ṃ）！',
    };
  }

  // 6. -k / -p
  if (right === 'short_a' || right === 'other_vowel' || right === 'voiced_cons') {
    return {
      category: 'consonant',
      stepZh: '遇元音或濁輔音時，詞尾清塞音濁化為同部位濁塞音（k→g、p→b）',
      formula: '-k/-p + 濁音/元音 → -g/-b',
      leftDev: 'वाक्',
      rightDev: 'अत्र',
      resultDev: 'वागत्र',
      leftParts: ['vā', 'k'],
      rightParts: ['a', 'tra'],
      resParts: ['vā', 'g a', 'tra'],
      mnemonicZh: '與 -t→-d 同理：清塞音在濁音前全部濁化（Jaśtva）。',
    };
  }
  if (right === 'nasal') {
    return {
      category: 'consonant',
      stepZh: '遇鼻音 n/m 時轉為同部位鼻音（k→ṅ、p→m）',
      formula: '-k + m/n → -ṅ + m/n',
      leftDev: 'वाक्',
      rightDev: 'मयम्',
      resultDev: 'वाङ्मयम्',
      leftParts: ['vā', 'k'],
      rightParts: ['m', 'ayam'],
      resParts: ['vā', 'ṅm', 'ayam'],
      mnemonicZh: '喉音 k 的鼻音兄弟就是 ṅ（वाक् + मयम् → वाङ्मयम् 文獻）。',
    };
  }
  if (right === 'h') {
    return {
      category: 'consonant',
      stepZh: '雙向同化：-k 濁化為 -g，後面的 h 變同部位濁送氣 gh',
      formula: '-k + h- → -g gh-',
      leftDev: 'वाक्',
      rightDev: 'हि',
      resultDev: 'वाग्घि',
      leftParts: ['vā', 'k'],
      rightParts: ['h', 'i'],
      resParts: ['vā', 'g gh', 'i'],
      mnemonicZh: 'h 變成前面塞音的「濁送氣版本」：k+h→ggh，t+h→ddh，p+h→bbh。',
    };
  }
  return {
    category: 'consonant',
    stepZh: '遇清塞音時，詞尾清塞音 -k / -p 保持清音不變',
    formula: '-k/-p + 清塞音 → 保持不變',
    leftDev: 'वाक्',
    rightDev: 'तत्र',
    resultDev: 'वाक्तत्र',
    leftParts: ['vā', 'k'],
    rightParts: ['t', 'atra'],
    resParts: ['vā', 'k t', 'atra'],
    mnemonicZh: '清遇清，各守原位不變音。',
  };
}

/* =========================================================================
   Exact Collision-Zone Highlights & Memory Hooks for All 18 SANDHI_LAB_RULES
   ========================================================================= */

export interface RuleVisualAnatomy {
  mnemonicZh: string;
  leftParts: [string, string]; // [stem, highlighted tail]
  rightParts: [string, string]; // [highlighted head, rest]
  resParts: [string, string, string]; // [prefix, highlighted merged, suffix]
}

export const RULE_VISUAL_ANATOMY: Record<string, RuleVisualAnatomy> = {
  's-v1': {
    mnemonicZh: '同門相見，合體拉長（a+a→ā, i+i→ī, u+u→ū）',
    leftParts: ['n', 'a'],
    rightParts: ['a', 'sti'],
    resParts: ['n', 'ā', 'sti'],
  },
  's-v2': {
    mnemonicZh: 'a 遇 i 變 e、遇 u 變 o、遇 ṛ 變 ar（升一階 Guṇa）',
    leftParts: ['mah', 'ā'],
    rightParts: ['i', 'ndraḥ'],
    resParts: ['mah', 'e', 'ndraḥ'],
  },
  's-v3': {
    mnemonicZh: 'a 遇 e/ai 升頂變 ai；遇 o/au 升頂變 au（Vṛddhi）',
    leftParts: ['tatr', 'a'],
    rightParts: ['e', 'va'],
    resParts: ['tatr', 'ai', 'va'],
  },
  's-v4': {
    mnemonicZh: 'i→y、u→v、ṛ→r，讓位變滑音給後面的異元音！',
    leftParts: ['it', 'i'],
    rightParts: ['u', 'vāca'],
    resParts: ['it', 'y u', 'vāca'],
  },
  's-v5': {
    mnemonicZh: '-e / -o 吃掉短 a-，在原地放一顆 ऽ（Avagraha）當記號',
    leftParts: ['van', 'e'],
    rightParts: ['a', 'tra'],
    resParts: ['van', 'e ’', 'tra'],
  },
  's-vis1': {
    mnemonicZh: '閱讀秒認：看到「-o ’-」，立刻拆回「-aḥ + a-」',
    leftParts: ['rām', 'aḥ'],
    rightParts: ['a', 'vadat'],
    resParts: ['rām', 'o ’', 'vadat'],
  },
  's-vis2': {
    mnemonicZh: '濁輔音（g/d/b/n/m/y/r/l/v/h）面前，-aḥ 全變 -o',
    leftParts: ['nṛp', 'aḥ'],
    rightParts: ['g', 'acchati'],
    resParts: ['nṛp', 'o g', 'acchati'],
  },
  's-vis3': {
    mnemonicZh: 'ḥ 脫落後露出的 -a 有防再融合結界，保持空隙',
    leftParts: ['rāma', 'ḥ'],
    rightParts: ['u', 'vāca'],
    resParts: ['rām', 'a u', 'vāca'],
  },
  's-vis4': {
    mnemonicZh: '看清塞音部位配擦音：c→ś、ṭ→ṣ、t→s（k/p 留 ḥ）',
    leftParts: ['nṛpa', 'ḥ'],
    rightParts: ['c', 'a'],
    resParts: ['nṛpa', 'ś c', 'a'],
  },
  's-vis5': {
    mnemonicZh: '非 a/ā 止聲遇濁音，一律還原成 -r',
    leftParts: ['muni', 'ḥ'],
    rightParts: ['v', 'adati'],
    resParts: ['muni', 'r v', 'adati'],
  },
  's-ret1': {
    mnemonicZh: 'r / ṛ / ṣ 隔空吸彎詞內後方的 n→ṇ（遇齒／腭／捲舌輔音即中斷）',
    leftParts: ['r', 'āma'],
    rightParts: ['e', 'na'],
    resParts: ['rāme', 'ṇ', 'a'],
  },
  's-ret2': {
    mnemonicZh: 'RUKI 鐵律：r/u/k/i（非 a/ā）後面的詞內 s 捲舌變 ṣ',
    leftParts: ['vā', 'k'],
    rightParts: ['s', 'u'],
    resParts: ['vā', 'kṣ', 'u'],
  },
  's-hal1': {
    mnemonicZh: '向右看齊：清塞音（k/ṭ/t/p）遇任何濁音或元音全濁化（g/ḍ/d/b）',
    leftParts: ['ta', 't'],
    rightParts: ['a', 'sti'],
    resParts: ['ta', 'd a', 'sti'],
  },
  's-hal2': {
    mnemonicZh: '詞尾 -t 是變色龍：遇 c→cc、遇 j→jj、遇 l→ll、遇 ś→cch',
    leftParts: ['ta', 't'],
    rightParts: ['c', 'a'],
    resParts: ['ta', 'c c', 'a'],
  },
  's-hal3': {
    mnemonicZh: '遇鼻變鼻：塞音在 n/m 前變成同部位鼻音（k→ṅ, t→n, p→m）',
    leftParts: ['vā', 'k'],
    rightParts: ['m', 'ayam'],
    resParts: ['vā', 'ṅm', 'ayam'],
  },
  's-hal4': {
    mnemonicZh: '輔音前變頂點 ṃ，元音前與句尾保持 -m',
    leftParts: ['dharma', 'm'],
    rightParts: ['c', 'arati'],
    resParts: ['dharma', 'ṃ c', 'arati'],
  },
  's-hal5': {
    mnemonicZh: '短元音 + 詞尾 -n 遇元音要雙寫成 -nn（長元音後不雙寫）',
    leftParts: ['tasmi', 'n'],
    rightParts: ['a', 'raṇye'],
    resParts: ['tasmi', 'nn a', 'raṇye'],
  },
  's-hal6': {
    mnemonicZh: '塞音 + h 雙向合體：t+h→ddh、k+h→ggh、p+h→bbh',
    leftParts: ['ta', 't'],
    rightParts: ['h', 'i'],
    resParts: ['ta', 'd dh', 'i'],
  },
};

/* =========================================================================
   Bidirectional Sandhi Quiz Bank (Forward Merge & Reverse Padaccheda)
   ========================================================================= */

export interface SandhiQuizItem {
  id: string;
  category: SandhiCategoryKey;
  leftDev: string;
  rightDev: string;
  leftIast: string;
  rightIast: string;
  resultDev: string;
  resultIast: string;
  mergeDistractors: Array<{ dev: string; iast: string }>;
  splitDistractors: Array<{ leftDev: string; rightDev: string; leftIast: string; rightIast: string }>;
  explanationZh: string;
}

export const SANDHI_QUIZ_BANK: SandhiQuizItem[] = [
  {
    id: 'q-1',
    category: 'vowel',
    leftDev: 'महा',
    rightDev: 'इन्द्रः',
    leftIast: 'mahā',
    rightIast: 'indraḥ',
    resultDev: 'महेन्द्रः',
    resultIast: 'mahendraḥ',
    mergeDistractors: [
      { dev: 'महाइन्द्रः', iast: 'mahāindraḥ' },
      { dev: 'महैन्द्रः', iast: 'mahaindraḥ' },
      { dev: 'मह्यिन्द्रः', iast: 'mahyindraḥ' },
    ],
    splitDistractors: [
      { leftDev: 'महे', rightDev: 'न्द्रः', leftIast: 'mahe', rightIast: 'ndraḥ' },
      { leftDev: 'महा', rightDev: 'एन्द्रः', leftIast: 'mahā', rightIast: 'endraḥ' },
      { leftDev: 'महि', rightDev: 'इन्द्रः', leftIast: 'mahi', rightIast: 'indraḥ' },
    ],
    explanationZh: 'Guṇa 強化：ā + i → e（महा + इन्द्रः → महेन्द्रः）。',
  },
  {
    id: 'q-2',
    category: 'vowel',
    leftDev: 'इति',
    rightDev: 'उवाच',
    leftIast: 'iti',
    rightIast: 'uvāca',
    resultDev: 'इत्युवाच',
    resultIast: 'ity uvāca',
    mergeDistractors: [
      { dev: 'इतोवाच', iast: 'itovāca' },
      { dev: 'इतीवाच', iast: 'itīvāca' },
      { dev: 'इत्वुवाच', iast: 'itvuvāca' },
    ],
    splitDistractors: [
      { leftDev: 'इत्य', rightDev: 'उवाच', leftIast: 'itya', rightIast: 'uvāca' },
      { leftDev: 'इतु', rightDev: 'उवाच', leftIast: 'itu', rightIast: 'uvāca' },
      { leftDev: 'इते', rightDev: 'वाच', leftIast: 'ite', rightIast: 'vāca' },
    ],
    explanationZh: 'Yaṇ 半元音化：i 遇異元音 u → y，拼作 त्यु（इत्युवाच）。',
  },
  {
    id: 'q-3',
    category: 'vowel',
    leftDev: 'सु',
    rightDev: 'आगतम्',
    leftIast: 'su',
    rightIast: 'āgatam',
    resultDev: 'स्वागतम्',
    resultIast: 'svāgatam',
    mergeDistractors: [
      { dev: 'सोगतम्', iast: 'sogatam' },
      { dev: 'सूगतम्', iast: 'sūgatam' },
      { dev: 'स्यागतम्', iast: 'syāgatam' },
    ],
    splitDistractors: [
      { leftDev: 'स्व', rightDev: 'आगतम्', leftIast: 'sva', rightIast: 'āgatam' },
      { leftDev: 'स', rightDev: 'वागतम्', leftIast: 'sa', rightIast: 'vāgatam' },
      { leftDev: 'सि', rightDev: 'आगतम्', leftIast: 'si', rightIast: 'āgatam' },
    ],
    explanationZh: 'Yaṇ 半元音化：u 遇異元音 ā → v，सु + आगतम् → स्वागतम्（歡迎）。',
  },
  {
    id: 'q-4',
    category: 'vowel',
    leftDev: 'तत्र',
    rightDev: 'एव',
    leftIast: 'tatra',
    rightIast: 'eva',
    resultDev: 'तत्रैव',
    resultIast: 'tatraiva',
    mergeDistractors: [
      { dev: 'तत्रेव', iast: 'tatreva' },
      { dev: 'तत्रेऽव', iast: 'tatre ’va' },
      { dev: 'तत्राव', iast: 'tatrāva' },
    ],
    splitDistractors: [
      { leftDev: 'तत्र', rightDev: 'अव', leftIast: 'tatra', rightIast: 'ava' },
      { leftDev: 'तत्रि', rightDev: 'एव', leftIast: 'tatri', rightIast: 'eva' },
      { leftDev: 'तत्रे', rightDev: 'अव', leftIast: 'tatre', rightIast: 'ava' },
    ],
    explanationZh: 'Vṛddhi 增合：a + e → ai（तत्र + एव → तत्रैव）。',
  },
  {
    id: 'q-5',
    category: 'visarga',
    leftDev: 'रामः',
    rightDev: 'अवदत्',
    leftIast: 'rāmaḥ',
    rightIast: 'avadat',
    resultDev: 'रामोऽवदत्',
    resultIast: 'rāmo ’vadat',
    mergeDistractors: [
      { dev: 'राम अवदत्', iast: 'rāma avadat' },
      { dev: 'रामरवदत्', iast: 'rāmar avadat' },
      { dev: 'रामावदत्', iast: 'rāmāvadat' },
    ],
    splitDistractors: [
      { leftDev: 'रामो', rightDev: 'वदत्', leftIast: 'rāmo', rightIast: 'vadat' },
      { leftDev: 'राम', rightDev: 'उवदत्', leftIast: 'rāma', rightIast: 'uvadat' },
      { leftDev: 'रामाः', rightDev: 'अवदत्', leftIast: 'rāmāḥ', rightIast: 'avadat' },
    ],
    explanationZh: '止聲高頻規則：-aḥ + a- → -o ’-（看到 ऽ 立即還原詞首短 a-）。',
  },
  {
    id: 'q-6',
    category: 'visarga',
    leftDev: 'नृपः',
    rightDev: 'च',
    leftIast: 'nṛpaḥ',
    rightIast: 'ca',
    resultDev: 'नृपश्च',
    resultIast: 'nṛpaś ca',
    mergeDistractors: [
      { dev: 'नृपो च', iast: 'nṛpo ca' },
      { dev: 'नृपस्च', iast: 'nṛpas ca' },
      { dev: 'नृपर्च', iast: 'nṛpar ca' },
    ],
    splitDistractors: [
      { leftDev: 'नृपश्', rightDev: 'च', leftIast: 'nṛpaś', rightIast: 'ca' },
      { leftDev: 'नृपत्', rightDev: 'च', leftIast: 'nṛpat', rightIast: 'ca' },
      { leftDev: 'नृपाः', rightDev: 'च', leftIast: 'nṛpāḥ', rightIast: 'ca' },
    ],
    explanationZh: '止聲遇硬腭清音 c 同化為硬腭擦音 ś（नृपः + च → नृपश्च）。',
  },
  {
    id: 'q-7',
    category: 'visarga',
    leftDev: 'मुनिः',
    rightDev: 'वदति',
    leftIast: 'muniḥ',
    rightIast: 'vadati',
    resultDev: 'मुनिर्वदति',
    resultIast: 'munir vadati',
    mergeDistractors: [
      { dev: 'मुन्यो वदति', iast: 'munyo vadati' },
      { dev: 'मुनि वदति', iast: 'muni vadati' },
      { dev: 'मुनिस्वदति', iast: 'munis vadati' },
    ],
    splitDistractors: [
      { leftDev: 'मुनि', rightDev: 'र्वदति', leftIast: 'muni', rightIast: 'rvadati' },
      { leftDev: 'मुनीः', rightDev: 'वदति', leftIast: 'munīḥ', rightIast: 'vadati' },
      { leftDev: 'मुनः', rightDev: 'वदति', leftIast: 'munaḥ', rightIast: 'vadati' },
    ],
    explanationZh: '非 a/ā 元音後的止聲遇濁音（v）一律變為 -r（मुनिर्वदति）。',
  },
  {
    id: 'q-8',
    category: 'visarga',
    leftDev: 'नमः',
    rightDev: 'ते',
    leftIast: 'namaḥ',
    rightIast: 'te',
    resultDev: 'नमस्ते',
    resultIast: 'namaste',
    mergeDistractors: [
      { dev: 'नमो ते', iast: 'namo te' },
      { dev: 'नमश्ते', iast: 'namaśte' },
      { dev: 'नमरते', iast: 'namarte' },
    ],
    splitDistractors: [
      { leftDev: 'नमस्', rightDev: 'ए', leftIast: 'namas', rightIast: 'e' },
      { leftDev: 'नम', rightDev: 'स्ते', leftIast: 'nama', rightIast: 'ste' },
      { leftDev: 'नमाः', rightDev: 'ते', leftIast: 'namāḥ', rightIast: 'te' },
    ],
    explanationZh: '止聲遇齒清音 t 同化為齒擦音 s：नमः + ते → नमस्ते！',
  },
  {
    id: 'q-9',
    category: 'consonant',
    leftDev: 'तत्',
    rightDev: 'अस्ति',
    leftIast: 'tat',
    rightIast: 'asti',
    resultDev: 'तदस्ति',
    resultIast: 'tad asti',
    mergeDistractors: [
      { dev: 'तत्तस्ति', iast: 'tattasti' },
      { dev: 'तचस्ति', iast: 'tacasti' },
      { dev: 'तनस्ति', iast: 'tanasti' },
    ],
    splitDistractors: [
      { leftDev: 'तदा', rightDev: 'अस्ति', leftIast: 'tadā', rightIast: 'asti' },
      { leftDev: 'तत्', rightDev: 'दस्ति', leftIast: 'tat', rightIast: 'dasti' },
      { leftDev: 'तः', rightDev: 'अस्ति', leftIast: 'taḥ', rightIast: 'asti' },
    ],
    explanationZh: 'Jaśtva 濁化：詞尾清塞音 -t 遇元音濁化為 -d（तत् + अस्ति → तदस्ति）。',
  },
  {
    id: 'q-10',
    category: 'consonant',
    leftDev: 'तत्',
    rightDev: 'च',
    leftIast: 'tat',
    rightIast: 'ca',
    resultDev: 'तच्च',
    resultIast: 'tac ca',
    mergeDistractors: [
      { dev: 'तद्च', iast: 'tad ca' },
      { dev: 'तश्च', iast: 'taś ca' },
      { dev: 'तञ्च', iast: 'tañ ca' },
    ],
    splitDistractors: [
      { leftDev: 'तः', rightDev: 'च', leftIast: 'taḥ', rightIast: 'ca' },
      { leftDev: 'तच्', rightDev: 'अ', leftIast: 'tac', rightIast: 'a' },
      { leftDev: 'तात्', rightDev: 'च', leftIast: 'tāt', rightIast: 'ca' },
    ],
    explanationZh: '詞尾齒音 -t 遇硬腭音 c 完全同化為 -c（तत् + च → तच्च）。',
  },
  {
    id: 'q-11',
    category: 'consonant',
    leftDev: 'तत्',
    rightDev: 'हि',
    leftIast: 'tat',
    rightIast: 'hi',
    resultDev: 'तद्धि',
    resultIast: 'tad dhi',
    mergeDistractors: [
      { dev: 'तद्हि', iast: 'tad hi' },
      { dev: 'तत्थि', iast: 'tat thi' },
      { dev: 'तन्हि', iast: 'tan hi' },
    ],
    splitDistractors: [
      { leftDev: 'तत्', rightDev: 'धि', leftIast: 'tat', rightIast: 'dhi' },
      { leftDev: 'तद्', rightDev: 'इ', leftIast: 'tad', rightIast: 'i' },
      { leftDev: 'तः', rightDev: 'हि', leftIast: 'taḥ', rightIast: 'hi' },
    ],
    explanationZh: '雙向同化：-t + h- → -ddh-（तत् + हि → तद्धि）。',
  },
  {
    id: 'q-12',
    category: 'retroflexion',
    leftDev: 'राम',
    rightDev: 'एन',
    leftIast: 'rāma',
    rightIast: 'ena',
    resultDev: 'रामेण',
    resultIast: 'rāmeṇa',
    mergeDistractors: [
      { dev: 'रामेन', iast: 'rāmena' },
      { dev: 'रामाण', iast: 'rāmāṇa' },
      { dev: 'रामैन', iast: 'rāmaina' },
    ],
    splitDistractors: [
      { leftDev: 'राम', rightDev: 'एण', leftIast: 'rāma', rightIast: 'eṇa' },
      { leftDev: 'रामे', rightDev: 'न', leftIast: 'rāme', rightIast: 'na' },
      { leftDev: 'रामि', rightDev: 'एन', leftIast: 'rāmi', rightIast: 'ena' },
    ],
    explanationZh: '先做 a + e 構形，再受詞首 r 隔空觸發頂化律（ṇatva）：中隔 ā, m, e 皆不阻斷捲舌，故 n → ṇ！',
  },
];
