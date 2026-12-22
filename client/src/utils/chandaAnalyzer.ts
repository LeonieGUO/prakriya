import chandaData from '../data/chanda_meters.json';
import {
  autoDetectSanskritScheme,
  toDevanagari,
  toIast,
  type SanskritSchemeId,
} from './sanskritScript';

export interface ChandaMeterRecord {
  nameDev: string;
  class: 'sama' | 'ardhasama' | 'matra' | 'special';
  ganaDev: string;
  pattern: string; // e.g. "GGLGGLLGLGG" or "odd|even" for ardhasama
  syllables: number;
  matras: number;
  yati: string;
}

export const ALL_CHANDA_METERS: ChandaMeterRecord[] = (chandaData.meters || []) as ChandaMeterRecord[];

export interface ScannedSyllable {
  textIast: string;
  textDev: string;
  weight: 'L' | 'G';
  matra: 1 | 2;
  reasonZh: string;
  isPadaFinal: boolean;
}

export interface GanaChunk {
  code: string; // y, m, t, r, j, bh, n, s, l, g
  dev: string; // य, म, त, र, ज, भ, न, स, ल, ग
  pattern: string;
}

export interface ScannedPada {
  index: number;
  rawText: string;
  iast: string;
  devanagari: string;
  syllables: ScannedSyllable[];
  pattern: string;
  matraCount: number;
  ganas: GanaChunk[];
  matchedMeters: MeterMatch[];
}

export interface MeterMatch {
  nameDev: string;
  nameIast: string;
  meterClass: 'sama' | 'ardhasama' | 'matra' | 'special';
  ganaDev: string;
  expectedPattern: string;
  yati: string;
  exact: boolean; // exact vs pāda-final guruvikalpa or structural match
  noteZh: string;
}

export interface VerseScanResult {
  detectedScheme: SanskritSchemeId;
  padas: ScannedPada[];
  verseLevelMatches: MeterMatch[];
  totalSyllables: number;
  totalMatras: number;
}

const GANA_MAP: Record<string, { code: string; dev: string }> = {
  LGG: { code: 'ya', dev: 'य' },
  GGG: { code: 'ma', dev: 'म' },
  GGL: { code: 'ta', dev: 'त' },
  GLG: { code: 'ra', dev: 'र' },
  LGL: { code: 'ja', dev: 'ज' },
  GLL: { code: 'bha', dev: 'भ' },
  LLL: { code: 'na', dev: 'न' },
  LLG: { code: 'sa', dev: 'स' },
};

export function patternToGanas(pattern: string): GanaChunk[] {
  const chunks: GanaChunk[] = [];
  let i = 0;
  while (i + 3 <= pattern.length) {
    const tri = pattern.slice(i, i + 3);
    const hit = GANA_MAP[tri] || { code: '?', dev: '?' };
    chunks.push({ code: hit.code, dev: hit.dev, pattern: tri });
    i += 3;
  }
  while (i < pattern.length) {
    const ch = pattern[i];
    chunks.push({
      code: ch === 'G' ? 'ga' : 'la',
      dev: ch === 'G' ? 'ग' : 'ल',
      pattern: ch,
    });
    i += 1;
  }
  return chunks;
}

// Ordered longest-first so diphthongs (ai, au) and aspirated stops (kh, bh, etc.) tokenize atomically
const IAST_VOWELS = ['ai', 'au', 'ā', 'ī', 'ū', 'ṝ', 'ḹ', 'e', 'o', 'a', 'i', 'u', 'ṛ', 'ḷ'];
const LONG_VOWELS = new Set(['ai', 'au', 'ā', 'ī', 'ū', 'ṝ', 'ḹ', 'e', 'o']);
const IAST_CONSONANTS = [
  'kh',
  'gh',
  'ch',
  'jh',
  'ṭh',
  'ḍh',
  'th',
  'dh',
  'ph',
  'bh',
  'k',
  'g',
  'ṅ',
  'c',
  'j',
  'ñ',
  'ṭ',
  'ḍ',
  'ṇ',
  't',
  'd',
  'n',
  'p',
  'b',
  'm',
  'y',
  'r',
  'l',
  'v',
  'ś',
  'ṣ',
  's',
  'h',
];
const CODA_MARKS = new Set(['ṃ', 'ṁ', 'ḥ']);

interface Phoneme {
  kind: 'V' | 'C' | 'M'; // Vowel, Consonant, Anusvara/Visarga
  text: string;
}

function tokenizeIastPhonemes(iast: string): Phoneme[] {
  // Normalize case, strip punctuation/dandas/digits/avagraha
  const cleaned = iast
    .toLowerCase()
    .replace(/[।॥|,.;:!?()[\]{}"'ऽ0-9०-९\-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const out: Phoneme[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (ch === ' ') {
      i += 1;
      continue;
    }
    if (CODA_MARKS.has(ch)) {
      out.push({ kind: 'M', text: ch });
      i += 1;
      continue;
    }
    // Check vowels (2-char first)
    let matched = false;
    for (const v of IAST_VOWELS) {
      if (cleaned.startsWith(v, i)) {
        out.push({ kind: 'V', text: v });
        i += v.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Check consonants (2-char aspirated first)
    for (const c of IAST_CONSONANTS) {
      if (cleaned.startsWith(c, i)) {
        out.push({ kind: 'C', text: c });
        i += c.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;

    // Unknown char: skip
    i += 1;
  }
  return out;
}

/**
 * Scan a single Sanskrit pāda (in IAST) into syllables + Piṅgala Laghu/Guru weights.
 */
export function scanPadaIast(rawLine: string, iastLine: string, padaIndex: number): ScannedPada {
  const phonemes = tokenizeIastPhonemes(iastLine);
  const vowelIndices: number[] = [];
  phonemes.forEach((p, idx) => {
    if (p.kind === 'V') vowelIndices.push(idx);
  });

  const syllables: ScannedSyllable[] = [];
  for (let vi = 0; vi < vowelIndices.length; vi++) {
    const vIdx = vowelIndices[vi];
    const prevVIdx = vi === 0 ? -1 : vowelIndices[vi - 1];
    const nextVIdx = vi + 1 < vowelIndices.length ? vowelIndices[vi + 1] : phonemes.length;

    // Onset consonants before this vowel (skip any coda marks already attached to previous syllable)
    let startIdx = prevVIdx + 1;
    if (vi > 0) {
      while (startIdx < vIdx && phonemes[startIdx].kind === 'M') {
        startIdx += 1;
      }
    }
    // Trailing anusvara / visarga right after this vowel
    let endIdx = vIdx + 1;
    let hasAnusvaraOrVisarga = false;
    while (endIdx < nextVIdx && phonemes[endIdx].kind === 'M') {
      hasAnusvaraOrVisarga = true;
      endIdx += 1;
    }

    // Count consonants between this vowel (after M) and the next vowel (or end of pāda)
    let followingConsonants = 0;
    for (let k = endIdx; k < nextVIdx; k++) {
      if (phonemes[k].kind === 'C') followingConsonants += 1;
    }

    // If this is the final syllable of the pāda, include trailing consonants (halanta) in its surface text
    const isPadaFinal = vi === vowelIndices.length - 1;
    const displayEnd = isPadaFinal ? phonemes.length : endIdx;
    const sylIast = phonemes
      .slice(startIdx, displayEnd)
      .map((p) => p.text)
      .join('');
    const sylDev = toDevanagari(sylIast, 'iast');

    const vowelText = phonemes[vIdx].text;
    const isLongVowel = LONG_VOWELS.has(vowelText);
    const hasSamyoga = followingConsonants >= 2;
    const hasFinalCodaConsonant = isPadaFinal && followingConsonants >= 1;

    let weight: 'L' | 'G' = 'L';
    let reasonZh = '短元音且無連輔音（輕音 Laghu）';

    if (isLongVowel) {
      weight = 'G';
      reasonZh = `長元音／雙元音「${vowelText}」（重音 Guru）`;
    } else if (hasAnusvaraOrVisarga) {
      weight = 'G';
      reasonZh = '短元音後接隨韻（ṃ）或止聲（ḥ）（重音 Guru）';
    } else if (hasSamyoga) {
      weight = 'G';
      reasonZh = '短元音後接雙重輔音（Saṃyoga 位置成重，Guru）';
    } else if (hasFinalCodaConsonant) {
      weight = 'G';
      reasonZh = '句末閉音節輔音收尾（重音 Guru）';
    }

    syllables.push({
      textIast: sylIast,
      textDev: sylDev,
      weight,
      matra: weight === 'G' ? 2 : 1,
      reasonZh,
      isPadaFinal,
    });
  }

  const pattern = syllables.map((s) => s.weight).join('');
  const matraCount = syllables.reduce((acc, s) => acc + s.matra, 0);
  const ganas = patternToGanas(pattern);

  // Match against hrishikeshrt/chanda Samavṛtta meters
  const matchedMeters: MeterMatch[] = [];
  for (const m of ALL_CHANDA_METERS) {
    if (m.class !== 'sama') continue;
    if (m.pattern.length !== pattern.length) continue;
    if (m.pattern === pattern) {
      matchedMeters.push({
        nameDev: m.nameDev,
        nameIast: toIast(m.nameDev, 'devanagari'),
        meterClass: 'sama',
        ganaDev: m.ganaDev,
        expectedPattern: m.pattern,
        yati: m.yati,
        exact: true,
        noteZh: `完全吻合 ${m.syllables} 音節均勻體（Samavṛtta）`,
      });
    } else if (
      pattern.length >= 4 &&
      m.pattern.slice(0, -1) === pattern.slice(0, -1) &&
      m.pattern.endsWith('G') &&
      pattern.endsWith('L')
    ) {
      // Pādānte guruvikalpa: final Laghu can count as Guru at pāda end
      matchedMeters.push({
        nameDev: m.nameDev,
        nameIast: toIast(m.nameDev, 'devanagari'),
        meterClass: 'sama',
        ganaDev: m.ganaDev,
        expectedPattern: m.pattern,
        yati: m.yati,
        exact: false,
        noteZh: '依「句末輕音可作重（Pādānte guruvikalpa）」規則吻合',
      });
    }
  }

  // Anuṣṭubh / Śloka check per 8-syllable pāda
  if (pattern.length === 8) {
    const tail567 = pattern.slice(4, 7); // 5th, 6th, 7th syllables (0-indexed 4,5,6)
    if (tail567 === 'LGG') {
      matchedMeters.unshift({
        nameDev: 'अनुष्टुभ् / श्लोक (विषमपाद · पथ्या)',
        nameIast: 'Anuṣṭubh / Śloka (Odd Pāda · Pathyā)',
        meterClass: 'special',
        ganaDev: '× × × × ल ग ग ×',
        expectedPattern: 'XXXXLGGX',
        yati: '8',
        exact: true,
        noteZh: '第 5–7 音節為 L-G-G（य-गण），標準頌詩奇數句（Pathyā）',
      });
    } else if (tail567 === 'LGL') {
      matchedMeters.unshift({
        nameDev: 'अनुष्टुभ् / श्लोक (समपाद)',
        nameIast: 'Anuṣṭubh / Śloka (Even Pāda)',
        meterClass: 'special',
        ganaDev: '× × × × ल ग ल ×',
        expectedPattern: 'XXXXLGLX',
        yati: '8',
        exact: true,
        noteZh: '第 5–7 音節為 L-G-L（ज-गण），標準頌詩偶數句',
      });
    } else if (['LLL', 'GLL', 'GGG', 'GLG'].includes(tail567)) {
      matchedMeters.push({
        nameDev: 'अनुष्टुभ् / श्लोक (विपुला變體)',
        nameIast: 'Anuṣṭubh / Śloka (Vipulā Variant)',
        meterClass: 'special',
        ganaDev: '× × × × (विपुला) ×',
        expectedPattern: 'XXXXXXX',
        yati: '8',
        exact: false,
        noteZh: `8 音節頌詩奇數句 Vipulā 變體（第 5–7 音節為 ${tail567}）`,
      });
    }
  }

  return {
    index: padaIndex,
    rawText: rawLine,
    iast: iastLine,
    devanagari: toDevanagari(iastLine, 'iast'),
    syllables,
    pattern,
    matraCount,
    ganas,
    matchedMeters,
  };
}

/**
 * Split user verse input into logical pādas (newlines or single/double daṇḍa) and scan the entire verse.
 */
export function analyzeSanskritVerse(rawInput: string, forcedScheme?: SanskritSchemeId): VerseScanResult {
  const detectedScheme = forcedScheme || autoDetectSanskritScheme(rawInput);

  // Split by newlines or daṇḍas (। ॥)
  const rawLines = rawInput
    .replace(/॥/g, '\n')
    .replace(/।/g, '\n')
    .replace(/\|\|/g, '\n')
    .replace(/\|/g, '\n')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0);

  // If user pasted 2 long 16-syllable Śloka half-verses (hemistichs), check and keep lines cleanly
  const padas: ScannedPada[] = [];
  rawLines.forEach((line) => {
    const iastLine = detectedScheme === 'iast' ? line : toIast(line, detectedScheme);
    const scanned = scanPadaIast(line, iastLine, padas.length);
    if (scanned.syllables.length > 0) {
      padas.push(scanned);
    }
  });

  const verseLevelMatches: MeterMatch[] = [];

  if (padas.length >= 2) {
    // 1. Check uniform Samavṛtta across all pādas
    const commonNames = new Map<string, { match: MeterMatch; count: number; allExact: boolean }>();
    for (const p of padas) {
      for (const m of p.matchedMeters) {
        if (m.meterClass !== 'sama') continue;
        const prev = commonNames.get(m.nameDev);
        if (!prev) {
          commonNames.set(m.nameDev, { match: m, count: 1, allExact: m.exact });
        } else {
          prev.count += 1;
          prev.allExact = prev.allExact && m.exact;
        }
      }
    }
    for (const entry of commonNames.values()) {
      if (entry.count === padas.length) {
        verseLevelMatches.push({
          ...entry.match,
          exact: entry.allExact,
          noteZh: `全詩 ${padas.length} 句皆吻合「${entry.match.nameDev}」（Samavṛtta 均勻格律）`,
        });
      }
    }

    // 2. Check Upajāti (all pādas 11 syllables, each matching Indravajrā or Upendravajrā, mixed!)
    const indra = 'GGLGGLLGLG';
    const upendra = 'LGLGGLLGLG';
    if (
      padas.every((p) => p.pattern.length === 11 && (p.pattern.startsWith(indra) || p.pattern.startsWith(upendra)))
    ) {
      const hasIndra = padas.some((p) => p.pattern.startsWith(indra));
      const hasUpendra = padas.some((p) => p.pattern.startsWith(upendra));
      if (hasIndra && hasUpendra) {
        verseLevelMatches.unshift({
          nameDev: 'उपजाति (इन्द्रवज्रा + उपेन्द्रवज्रा)',
          nameIast: 'Upajāti (Indravajrā + Upendravajrā)',
          meterClass: 'special',
          ganaDev: 'त/ज + त + ज + ग + ग',
          expectedPattern: '(G/L)GLGGLLGLGG',
          yati: '5,6',
          exact: true,
          noteZh: '11 音節經典混合格律：各句依首音節輕重自由交錯 Indravajrā 與 Upendravajrā（如《俱舍論》《佛所行讚》常用）',
        });
      }
    }

    // 3. Check Anuṣṭubh / Śloka across 2 or 4 pādas (or 2 16-syllable hemistichs)
    const all8 = padas.every((p) => p.pattern.length === 8);
    const all16 = padas.every((p) => p.pattern.length === 16);
    if (all8 && (padas.length === 2 || padas.length === 4)) {
      const evenOk = padas.every((p, idx) => (idx % 2 === 1 ? p.pattern.slice(4, 7) === 'LGL' : true));
      if (evenOk) {
        verseLevelMatches.unshift({
          nameDev: 'अनुष्टुभ् / श्लोक',
          nameIast: 'Anuṣṭubh / Śloka',
          meterClass: 'special',
          ganaDev: '奇句 ××××लगग× · 偶句 ××××लगल×',
          expectedPattern: '8×4 (32 音節)',
          yati: '8,8,8,8',
          exact: true,
          noteZh: '古典梵語最核心之 32 音節頌詩（史詩《摩訶婆羅多》《薄伽梵歌》與佛教論典頌文標準體）',
        });
      }
    } else if (all16 && padas.length === 2) {
      const evenOk = padas.every((p) => p.pattern.slice(12, 15) === 'LGL');
      if (evenOk) {
        verseLevelMatches.unshift({
          nameDev: 'अनुष्टुभ् / श्लोक (兩行半頌形式)',
          nameIast: 'Anuṣṭubh / Śloka (2 Hemistichs)',
          meterClass: 'special',
          ganaDev: '前 8 音節奇句 + 後 8 音節偶句 (लगल)',
          expectedPattern: '16×2 (32 音節)',
          yati: '8,8',
          exact: true,
          noteZh: '每行 16 音節（各含兩句 8 音節 Pāda），偶數句第 5–7 音節為標準 L-G-L',
        });
      }
    }

    // 4. Check Ardhasamavṛtta (odd pādas match patOdd, even pādas match patEven)
    for (const m of ALL_CHANDA_METERS) {
      if (m.class !== 'ardhasama' || !m.pattern.includes('|')) continue;
      const [oddPat, evenPat] = m.pattern.split('|');
      const ok = padas.every((p, idx) => {
        const exp = idx % 2 === 0 ? oddPat : evenPat;
        return (
          p.pattern === exp ||
          (p.pattern.length === exp.length &&
            p.pattern.slice(0, -1) === exp.slice(0, -1) &&
            exp.endsWith('G') &&
            p.pattern.endsWith('L'))
        );
      });
      if (ok) {
        verseLevelMatches.push({
          nameDev: m.nameDev,
          nameIast: toIast(m.nameDev, 'devanagari'),
          meterClass: 'ardhasama',
          ganaDev: m.ganaDev,
          expectedPattern: m.pattern,
          yati: m.yati,
          exact: true,
          noteZh: '半均勻格律（Ardhasamavṛtta）：奇偶句各自對稱',
        });
      }
    }

    // 5. Check Āryā (Mātrāvṛtta: 12-18-12-15 or 30-27 mātrās)
    if (
      (padas.length === 4 &&
        padas[0].matraCount === 12 &&
        padas[1].matraCount === 18 &&
        padas[2].matraCount === 12 &&
        padas[3].matraCount === 15) ||
      (padas.length === 2 && padas[0].matraCount === 30 && padas[1].matraCount === 27)
    ) {
      verseLevelMatches.unshift({
        nameDev: 'आर्या (मात्रावृत्त)',
        nameIast: 'Āryā (Mātrāvṛtta)',
        meterClass: 'matra',
        ganaDev: '12 + 18 + 12 + 15 音拍 (Mātrā)',
        expectedPattern: '30 + 27 mātrās',
        yati: '12,18,12,15',
        exact: true,
        noteZh: '經典音拍律（Mātrāvṛtta）：以總音拍數（前聯 30 拍、後聯 27 拍）計律（如《數論頌》《中論》等常見）',
      });
    }
  } else if (padas.length === 1 && padas[0].matchedMeters.length > 0) {
    verseLevelMatches.push(...padas[0].matchedMeters.slice(0, 3));
  }

  return {
    detectedScheme,
    padas,
    verseLevelMatches,
    totalSyllables: padas.reduce((a, p) => a + p.syllables.length, 0),
    totalMatras: padas.reduce((a, p) => a + p.matraCount, 0),
  };
}

export interface ChandaPresetVerse {
  id: string;
  titleZh: string;
  meterHint: string;
  source: string;
  verseDev: string;
  translationZh: string;
}

export const CHANDA_PRESET_VERSES: ChandaPresetVerse[] = [
  {
    id: 'bg-1-1',
    titleZh: '《薄伽梵歌》開篇第一頌',
    meterHint: 'Anuṣṭubh / Śloka（32 音節頌詩）',
    source: 'Bhagavadgītā 1.1',
    verseDev: 'धर्मक्षेत्रे कुरुक्षेत्रे\nसमवेता युयुत्सवः ।\nमामकाः पाण्डवाश्चैव\nकिमकुर्वत सञ्जय ॥',
    translationZh: '三摩耶啊！我族與般度族人渴望戰鬥，齊集於法田俱盧野，他們做了什麼？',
  },
  {
    id: 'akb-1-1',
    titleZh: '世親《阿毘達磨俱舍論》歸敬頌',
    meterHint: 'Indravajrā（11 音節因陀羅金剛律）',
    source: 'Abhidharmakośa 1.1 (DCS)',
    verseDev: 'यः सर्वथा सर्वहतान्धकारः\nसंसारपङ्काज्जगदुज्जहार ।\nतस्मै नमस्कृत्य यथार्थशास्त्रे\nशास्त्रं प्रवक्ष्याम्यभिधर्मकोशम् ॥',
    translationZh: '諸一切種冥滅者，拔眾生出生死泥；敬禮如是如理師，對法藏論我當說。',
  },
  {
    id: 'meghaduta-1',
    titleZh: '迦梨陀娑《雲使》開篇',
    meterHint: 'Mandākrāntā（17 音節慢步律）',
    source: 'Kālidāsa · Meghadūta 1',
    verseDev: 'कश्चित्कान्ताविरहगुरुणा स्वाधिकारात्प्रमत्तः\nशापेनास्तङ्गमितमहिमा वर्षभोग्येण भर्तुः ।\nयक्षश्चक्रे जनकतनयास्नानपुण्योदकेषु\nस्निग्धच्छायातरुषु वसतिं रामगिर्याश्रमेषु ॥',
    translationZh: '某位夜叉因失職遭主君詛咒貶謫一年，備受與愛妻別離之苦，遂棲居於悉多沐浴過的羅摩山聖林之中。',
  },
  {
    id: 'sardulavikridita-sarasvati',
    titleZh: '〈辯才天女讚〉Sarasvatī Vandanā',
    meterHint: 'Śārdūlavikrīḍita（19 音節虎戲律）',
    source: 'Classical Stotra · 19 Syllables',
    verseDev: 'या कुन्देन्दुतुषारहारधवला या शुभ्रवस्त्रावृता\nया वीणावरदण्डमण्डितकरा या श्वेतपद्मासना ।\nया ब्रह्माच्युतशङ्करप्रभृतिभिर्देवैः सदा पूजिता\nसा मां पातु सरस्वती भगवती निःशेषजाड्यापहा ॥',
    translationZh: '潔白如素馨、明月、霜雪與珠鬘，身披素衣、手持妙琵琶、坐白蓮座之辯才天女，願護佑我並盡除一切愚鈍。',
  },
  {
    id: 'vasantatilaka-nitishataka',
    titleZh: '伐致訶利《處世百頌》〈堅毅之士〉',
    meterHint: 'Vasantatilakā（14 音節春點律）',
    source: 'Bhartṛhari · Nītiśataka 27',
    verseDev: 'प्रारभ्यते न खलु विघ्नभयेन नीचैः\nप्रारभ्य विघ्नविहता विरमन्ति मध्याः ।\nविघ्नैः पुनः पुनरपि प्रतिहन्यमानाः\nप्रारब्धमुत्तमजना न परित्यजन्ति ॥',
    translationZh: '下士畏難而不敢始事；中士雖始事而遇障輒止；唯上士屢遭障礙打擊，終不放棄既始之業。',
  },
  {
    id: 'arya-samkhyakarika',
    titleZh: '自在黑《數論頌》開篇第一頌',
    meterHint: 'Āryā（音拍律 30 + 27 Mātrās）',
    source: 'Īśvarakṛṣṇa · Sāṃkhyakārikā 1',
    verseDev: 'दुःखत्रयाभिघाताज्जिज्ञासा तदपघातके हेतौ ।\nदृष्टे सापार्था चेन्नैकान्तात्यन्ततोऽभावात् ॥',
    translationZh: '因受三苦逼迫，故欲探究除苦之因；若謂現見之法已足而無須探究，實則不然，蓋彼不能徹底畢竟離苦。',
  },
  {
    id: 'indravajra-demo',
    titleZh: '迦梨陀娑《沙恭達羅》名句',
    meterHint: 'Indravajrā（11 音節因陀羅金剛律）',
    source: 'Kālidāsa · Abhijñānaśākuntalam 4.22',
    verseDev: 'अर्थो हि कन्या परकीय एव\nतामद्य सम्प्रेष्य परिग्रहीतुः ।\nजातो ममायं विशदः प्रकामं\nप्रत्यर्पितन्यास इवान्तरात्मा ॥',
    translationZh: '女兒本是寄託他人之寶，今送歸夫家，我內心頓覺澄明舒暢，猶如物歸原主。',
  },
];
