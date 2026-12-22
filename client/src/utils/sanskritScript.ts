import Sanscript from '@indic-transliteration/sanscript';

export type SanskritSchemeId =
  | 'devanagari'
  | 'iast'
  | 'iso'
  | 'hk'
  | 'itrans'
  | 'slp1'
  | 'velthuis'
  | 'wx'
  | 'tibetan'
  | 'siddham'
  | 'brahmi'
  | 'grantha'
  | 'sharada'
  | 'newa'
  | 'bengali'
  | 'kannada'
  | 'telugu'
  | 'malayalam'
  | 'tamil'
  | 'sinhala'
  | 'gujarati';

export interface ScriptOption {
  id: SanskritSchemeId;
  labelZh: string;
  labelEn: string;
  group: 'roman' | 'devanagari' | 'buddhist_ancient' | 'indic';
  aksharamukhaName: string;
  sampleNote?: string;
}

export const SANSKRIT_SCRIPT_OPTIONS: ScriptOption[] = [
  // Primary Devanagari & Roman Academic Schemes
  {
    id: 'devanagari',
    labelZh: '天城體',
    labelEn: 'Devanāgarī',
    group: 'devanagari',
    aksharamukhaName: 'Devanagari',
    sampleNote: '現代古典梵語標準印刷字體',
  },
  {
    id: 'iast',
    labelZh: 'IAST 國際轉寫',
    labelEn: 'IAST',
    group: 'roman',
    aksharamukhaName: 'IAST',
    sampleNote: '國際梵語學界通用拉丁轉寫標準',
  },
  {
    id: 'iso',
    labelZh: 'ISO 15919',
    labelEn: 'ISO-15919',
    group: 'roman',
    aksharamukhaName: 'ISO',
    sampleNote: '國際標準化組織南亞文字轉寫（区分 ē / ō / r̥）',
  },
  {
    id: 'hk',
    labelZh: 'Harvard-Kyoto',
    labelEn: 'HK (ASCII)',
    group: 'roman',
    aksharamukhaName: 'HK',
    sampleNote: '無符號純鍵盤輸入（如 kRSNa, ziva）',
  },
  {
    id: 'slp1',
    labelZh: 'SLP1 語料庫編碼',
    labelEn: 'SLP1',
    group: 'roman',
    aksharamukhaName: 'SLP1',
    sampleNote: '單音素單字符（DCS / Cologne 詞典底層編碼）',
  },
  {
    id: 'itrans',
    labelZh: 'ITRANS',
    labelEn: 'ITRANS',
    group: 'roman',
    aksharamukhaName: 'ITRANS',
    sampleNote: '傳統英文鍵盤轉寫（如 shiva, kRRiShNa）',
  },
  {
    id: 'velthuis',
    labelZh: 'Velthuis',
    labelEn: 'Velthuis',
    group: 'roman',
    aksharamukhaName: 'Velthuis',
    sampleNote: 'TeX / Indology 傳統轉寫（如 k.r.s.na）',
  },
  {
    id: 'wx',
    labelZh: 'WX 計算語言學',
    labelEn: 'WX',
    group: 'roman',
    aksharamukhaName: 'WX',
    sampleNote: '印度 NLP / 形態分析器常用編碼',
  },
  // Buddhist & Paleographic Scripts
  {
    id: 'tibetan',
    labelZh: '藏文轉寫（梵咒體）',
    labelEn: 'Tibetan (Lantsa/Uchen)',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Tibetan',
    sampleNote: '藏傳佛教陀羅尼與梵藏對照轉寫',
  },
  {
    id: 'siddham',
    labelZh: '悉曇體',
    labelEn: 'Siddham',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Siddham',
    sampleNote: '唐代東密與漢傳佛教經典常用古梵字',
  },
  {
    id: 'brahmi',
    labelZh: '婆羅米體',
    labelEn: 'Brāhmī',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Brahmi',
    sampleNote: '阿育王銘文與早期印度古文字母體',
  },
  {
    id: 'grantha',
    labelZh: '格蘭塔體',
    labelEn: 'Grantha',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Grantha',
    sampleNote: '南印度傳統抄寫梵語文獻的古文字',
  },
  {
    id: 'sharada',
    labelZh: '夏拉達體',
    labelEn: 'Śāradā',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Sharada',
    sampleNote: '喀什米爾與西北印度梵語寫本古體',
  },
  {
    id: 'newa',
    labelZh: '尼瓦爾體（尼泊爾寫本）',
    labelEn: 'Newa / Pracalit',
    group: 'buddhist_ancient',
    aksharamukhaName: 'Newa',
    sampleNote: '尼泊爾大乘佛教貝葉寫本常用字體',
  },
  // Modern Indic Regional Scripts
  {
    id: 'bengali',
    labelZh: '孟加拉體',
    labelEn: 'Bengali',
    group: 'indic',
    aksharamukhaName: 'Bengali',
  },
  {
    id: 'kannada',
    labelZh: '卡納達體',
    labelEn: 'Kannada',
    group: 'indic',
    aksharamukhaName: 'Kannada',
  },
  {
    id: 'telugu',
    labelZh: '泰盧固體',
    labelEn: 'Telugu',
    group: 'indic',
    aksharamukhaName: 'Telugu',
  },
  {
    id: 'malayalam',
    labelZh: '馬拉雅拉姆體',
    labelEn: 'Malayalam',
    group: 'indic',
    aksharamukhaName: 'Malayalam',
  },
  {
    id: 'gujarati',
    labelZh: '古吉拉特體',
    labelEn: 'Gujarati',
    group: 'indic',
    aksharamukhaName: 'Gujarati',
  },
  {
    id: 'sinhala',
    labelZh: '僧伽羅體',
    labelEn: 'Sinhala',
    group: 'indic',
    aksharamukhaName: 'Sinhala',
  },
  {
    id: 'tamil',
    labelZh: '泰米爾體',
    labelEn: 'Tamil',
    group: 'indic',
    aksharamukhaName: 'Tamil',
  },
];

const DEVANAGARI_RE = /[\u0900-\u097F]/;
const TIBETAN_RE = /[\u0F00-\u0FFF]/;
const IAST_DIACRITIC_RE = /[āīūṛṝḷḹṃṁḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]/;
const ISO_EXTRA_RE = /[ēōr̥l̥ṁ]/;
const SLP1_SPECIFIC_RE = /[fFxXEOCwWqQ]/;
const HK_UPPER_RE = /[AIURTDNMSGLJz]/;

/**
 * Heuristically detect the input Sanskrit transliteration / script scheme.
 */
export function autoDetectSanskritScheme(input: string): SanskritSchemeId {
  const s = input.trim();
  if (!s) return 'iast';
  if (DEVANAGARI_RE.test(s)) return 'devanagari';
  if (TIBETAN_RE.test(s)) return 'tibetan';
  if (ISO_EXTRA_RE.test(s)) return 'iso';
  if (IAST_DIACRITIC_RE.test(s)) return 'iast';
  if (SLP1_SPECIFIC_RE.test(s) && !/[aiu]/.test(s.replace(/[a-z]/g, ''))) {
    // Check strong SLP1 markers like f (ṛ), q (ḍ), w (ṭ), E (ai), O (au)
    if (/[fFxXwWqQ]/.test(s)) return 'slp1';
  }
  if (HK_UPPER_RE.test(s)) return 'hk';
  return 'iast';
}

export function transliterateSanskrit(
  text: string,
  from: SanskritSchemeId,
  to: SanskritSchemeId,
): string {
  if (!text) return '';
  if (from === to) return text;
  try {
    return Sanscript.t(text, from, to);
  } catch {
    return text;
  }
}

export function toDevanagari(text: string, from?: SanskritSchemeId): string {
  if (!text) return '';
  const detected = from || autoDetectSanskritScheme(text);
  if (detected === 'devanagari') return text;
  return transliterateSanskrit(text, detected, 'devanagari');
}

export function toIast(text: string, from?: SanskritSchemeId): string {
  if (!text) return '';
  const detected = from || autoDetectSanskritScheme(text);
  if (detected === 'iast') return text;
  return transliterateSanskrit(text, detected, 'iast');
}

/**
 * Strip diacritics to plain ASCII for fuzzy matching in the lexicon.
 */
export function stripDiacritics(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Produce candidate normalized search terms from a user query in Devanagari, IAST, HK, or SLP1.
 */
export function expandSanskritSearchQueries(rawQuery: string): string[] {
  const trimmed = rawQuery.trim();
  if (!trimmed) return [];
  const results = new Set<string>();
  results.add(trimmed.toLowerCase());
  results.add(stripDiacritics(trimmed));

  // If Devanagari, also add IAST & stripped IAST
  if (DEVANAGARI_RE.test(trimmed)) {
    const iast = toIast(trimmed, 'devanagari');
    results.add(iast.toLowerCase());
    results.add(stripDiacritics(iast));
  } else if (!IAST_DIACRITIC_RE.test(trimmed) && /[A-Z]/.test(trimmed)) {
    // Could be Harvard-Kyoto (e.g., kRSNa, ziva, buddha) or SLP1 (e.g., kfzRa)
    const fromHk = toIast(trimmed, 'hk');
    results.add(fromHk.toLowerCase());
    results.add(stripDiacritics(fromHk));

    const fromSlp1 = toIast(trimmed, 'slp1');
    results.add(fromSlp1.toLowerCase());
    results.add(stripDiacritics(fromSlp1));
  }
  return Array.from(results).filter(Boolean);
}

/**
 * Build a direct Aksharamukha converter URL for 120+ Indic & Buddhist paleographic scripts
 * (Siddham, Rañjanā/Lantsa, Brāhmī, Grantha, Tibetan, Soyombo, Zanabazar, etc.).
 */
export function buildAksharamukhaUrl(
  text: string,
  sourceScheme: SanskritSchemeId = 'iast',
  targetAksharamukha: string = 'Siddham',
): string {
  const sourceOpt = SANSKRIT_SCRIPT_OPTIONS.find((o) => o.id === sourceScheme);
  const srcName = sourceOpt?.aksharamukhaName || 'IAST';
  const params = new URLSearchParams({
    source: srcName,
    target: targetAksharamukha,
    text: text.slice(0, 800),
  });
  return `https://www.aksharamukha.com/converter?${params.toString()}`;
}
