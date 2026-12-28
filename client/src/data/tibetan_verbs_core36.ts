/**
 * Curated Core Classical Tibetan Verbs (36 High-Frequency Verbs)
 * Complete 7-dimension paradigm dataset:
 * Present / Perfective / Future / Imperative / Meaning (En+Zh) / Autonomy (aut./het.) / Transitivity (TR/INTR)
 */

export type VerbAutonomy = 'aut' | 'het';
export type VerbTransitivity = 'TR' | 'INTR';

export type VerbDimensionId =
  | 'present'
  | 'perfective'
  | 'future'
  | 'imperative'
  | 'meaning'
  | 'autonomy'
  | 'transitivity';

export interface TibetanCoreVerb {
  id: string;
  deck: 'core36' | 'verbinator';
  presentTib: string;
  presentWylie: string;
  perfectiveTib: string;
  perfectiveWylie: string;
  futureTib: string;
  futureWylie: string;
  imperativeTib: string; // '–' when non-existent
  imperativeWylie: string; // '–' when non-existent
  meaningEn: string;
  meaningZh: string;
  autonomy: VerbAutonomy;
  autonomyNoteZh?: string;
  transitivity: VerbTransitivity;
  syntax?: string;
}

export const VERB_DIMENSIONS: Array<{
  id: VerbDimensionId;
  labelZh: string;
  shortZh: string;
  tibLabel: string;
  enLabel: string;
}> = [
  { id: 'present', labelZh: '現時幹 (Present)', shortZh: '現時幹', tibLabel: 'ད་ལྟ་བ།', enLabel: 'Present Stem' },
  { id: 'perfective', labelZh: '過去幹 (Perfective)', shortZh: '過去幹', tibLabel: 'འདས་པ།', enLabel: 'Perfective Stem' },
  { id: 'future', labelZh: '未來幹 (Future)', shortZh: '未來幹', tibLabel: 'མ་འོངས་པ།', enLabel: 'Future Stem' },
  { id: 'imperative', labelZh: '命令式 (Imperative)', shortZh: '命令式', tibLabel: 'སྐུལ་ཚིག', enLabel: 'Imperative Form' },
  { id: 'meaning', labelZh: '動詞詞義 (Meaning)', shortZh: '詞義', tibLabel: 'དོན།', enLabel: 'Meaning' },
  { id: 'autonomy', labelZh: '自主／非自主 (aut./het.)', shortZh: '自主性', tibLabel: 'ཐ་དད་／ཐ་མི་དད།', enLabel: 'Autonomous / Heteronomous' },
  { id: 'transitivity', labelZh: '及物／不及物 (TR/INTR)', shortZh: '及物性', tibLabel: 'བྱ་བྱེད།', enLabel: 'Transitive / Intransitive' },
];

export const CORE_36_TIBETAN_VERBS: TibetanCoreVerb[] = [
  {
    id: 'tv36-01-skye',
    deck: 'core36',
    presentTib: 'སྐྱེ་',
    presentWylie: 'skye',
    perfectiveTib: 'སྐྱེས་',
    perfectiveWylie: 'skyes',
    futureTib: 'སྐྱེ་',
    futureWylie: 'skye',
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to be born',
    meaningZh: '出生；生起',
    autonomy: 'het',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-02-skyob',
    deck: 'core36',
    presentTib: 'སྐྱོབ་',
    presentWylie: 'skyob',
    perfectiveTib: 'བསྐྱབས་',
    perfectiveWylie: 'bskyabs',
    futureTib: 'བསྐྱབ་',
    futureWylie: 'bskyab',
    imperativeTib: 'སྐྱོབས་',
    imperativeWylie: 'skyobs',
    meaningEn: 'to guard, to protect',
    meaningZh: '守護、保護、救護',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-03-gebs',
    deck: 'core36',
    presentTib: 'འགེབས་',
    presentWylie: "'gebs",
    perfectiveTib: 'བཀབ་',
    perfectiveWylie: 'bkab',
    futureTib: 'དགབ་',
    futureWylie: 'dgab',
    imperativeTib: 'ཁོབ་',
    imperativeWylie: 'khob',
    meaningEn: 'to cover',
    meaningZh: '覆蓋、遮蓋',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-04-gro',
    deck: 'core36',
    presentTib: 'འགྲོ་',
    presentWylie: "'gro",
    perfectiveTib: 'སོང་',
    perfectiveWylie: 'song',
    futureTib: 'འགྲོ་',
    futureWylie: "'gro",
    imperativeTib: 'སོང་',
    imperativeWylie: 'song',
    meaningEn: 'to go',
    meaningZh: '去、前往、行走',
    autonomy: 'aut',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-05-gcod',
    deck: 'core36',
    presentTib: 'གཅོད་',
    presentWylie: 'gcod',
    perfectiveTib: 'བཅད་',
    perfectiveWylie: 'bcad',
    futureTib: 'གཅད་',
    futureWylie: 'gcad',
    imperativeTib: 'ཆོད་',
    imperativeWylie: 'chod',
    meaningEn: 'to cut',
    meaningZh: '切斷、斬斷、斷除',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-06-char',
    deck: 'core36',
    presentTib: 'འཆར་',
    presentWylie: "'char",
    perfectiveTib: 'ཤར་',
    perfectiveWylie: 'shar',
    futureTib: 'འཆར་',
    futureWylie: "'char",
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to rise (sun)',
    meaningZh: '升起（日出）；顯現',
    autonomy: 'het',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-07-chi',
    deck: 'core36',
    presentTib: 'འཆི་',
    presentWylie: "'chi",
    perfectiveTib: 'ཤི་',
    perfectiveWylie: 'shi',
    futureTib: 'འཆི་',
    futureWylie: "'chi",
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to die',
    meaningZh: '死亡、逝世',
    autonomy: 'het',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-08-jug',
    deck: 'core36',
    presentTib: 'འཇུག་',
    presentWylie: "'jug",
    perfectiveTib: 'བཅུག་',
    perfectiveWylie: 'bcug',
    futureTib: 'གཞུག་',
    futureWylie: 'gzhug',
    imperativeTib: 'ཆུག་',
    imperativeWylie: 'chug',
    meaningEn: 'to cause, let happen',
    meaningZh: '使令、令發生、放入',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-09-joms',
    deck: 'core36',
    presentTib: 'འཇོམས་',
    presentWylie: "'joms",
    perfectiveTib: 'བཅོམ་',
    perfectiveWylie: 'bcom',
    futureTib: 'གཞོམ་',
    futureWylie: 'gzhom',
    imperativeTib: 'ཆོམས་',
    imperativeWylie: 'chom(s)',
    meaningEn: 'to conquer',
    meaningZh: '降伏、征服、摧毀',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-10-rnyed',
    deck: 'core36',
    presentTib: 'རྙེད་',
    presentWylie: 'rnyed',
    perfectiveTib: 'བརྙེད་',
    perfectiveWylie: 'brnyed',
    futureTib: 'བརྙེད་',
    futureWylie: 'brnyed',
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to obtain, to acquire',
    meaningZh: '獲得、覓得',
    autonomy: 'het',
    autonomyNoteZh: '原則為非自主 (het.)，但複合表達 དབུ་རྙེད་ (dbu rnyed) 作自主 (aut.) 用。',
    transitivity: 'TR',
  },
  {
    id: 'tv36-11-gtong',
    deck: 'core36',
    presentTib: 'གཏོང་',
    presentWylie: 'gtong',
    perfectiveTib: 'བཏང་',
    perfectiveWylie: 'btang',
    futureTib: 'གཏང་',
    futureWylie: 'gtang',
    imperativeTib: 'ཐོང་',
    imperativeWylie: 'thong',
    meaningEn: 'to let go, to send',
    meaningZh: '放開、派遣、發送',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-12-lta',
    deck: 'core36',
    presentTib: 'ལྟ་',
    presentWylie: 'lta',
    perfectiveTib: 'བལྟས་',
    perfectiveWylie: 'bltas',
    futureTib: 'བལྟ་',
    futureWylie: 'blta',
    imperativeTib: 'ལྟོས་',
    imperativeWylie: 'ltos',
    meaningEn: 'to look at',
    meaningZh: '觀看、注視',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-13-ston',
    deck: 'core36',
    presentTib: 'སྟོན་',
    presentWylie: 'ston',
    perfectiveTib: 'བསྟན་',
    perfectiveWylie: 'bstan',
    futureTib: 'བསྟན་',
    futureWylie: 'bstan',
    imperativeTib: 'སྟོན་',
    imperativeWylie: 'ston',
    meaningEn: 'to teach',
    meaningZh: '教導、開示、顯示',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-14-mthong',
    deck: 'core36',
    presentTib: 'མཐོང་',
    presentWylie: 'mthong',
    perfectiveTib: 'མཐོང་',
    perfectiveWylie: 'mthong',
    futureTib: 'མཐོང་',
    futureWylie: 'mthong',
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to see',
    meaningZh: '看見、目睹',
    autonomy: 'het',
    transitivity: 'TR',
  },
  {
    id: 'tv36-15-dri',
    deck: 'core36',
    presentTib: 'འདྲི་',
    presentWylie: "'dri",
    perfectiveTib: 'དྲིས་',
    perfectiveWylie: 'dris',
    futureTib: 'འདྲི་',
    futureWylie: "'dri",
    imperativeTib: 'དྲིས་',
    imperativeWylie: 'dris',
    meaningEn: 'to ask',
    meaningZh: '詢問、提問',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-16-dren',
    deck: 'core36',
    presentTib: 'འདྲེན་',
    presentWylie: "'dren",
    perfectiveTib: 'དྲངས་',
    perfectiveWylie: 'drangs',
    futureTib: 'དྲང་',
    futureWylie: 'drang',
    imperativeTib: 'དྲོངས་',
    imperativeWylie: 'drongs',
    meaningEn: 'to pull at, to guide',
    meaningZh: '牽引、引導、迎請',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-17-sdod',
    deck: 'core36',
    presentTib: 'སྡོད་',
    presentWylie: 'sdod',
    perfectiveTib: 'བསྡད་',
    perfectiveWylie: 'bsdad',
    futureTib: 'བསྡད་',
    futureWylie: 'bsdad',
    imperativeTib: 'བསྡད་',
    imperativeWylie: 'bsdad',
    meaningEn: 'to sit',
    meaningZh: '坐、停留、安住',
    autonomy: 'aut',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-18-dpyod',
    deck: 'core36',
    presentTib: 'དཔྱོད་',
    presentWylie: 'dpyod',
    perfectiveTib: 'དཔྱད་',
    perfectiveWylie: 'dpyad',
    futureTib: 'དཔྱད་',
    futureWylie: 'dpyad',
    imperativeTib: 'དཔྱོད་',
    imperativeWylie: 'dpyod',
    meaningEn: 'to examine',
    meaningZh: '審察、檢驗、觀察',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-19-spong',
    deck: 'core36',
    presentTib: 'སྤོང་',
    presentWylie: 'spong',
    perfectiveTib: 'སྤངས་',
    perfectiveWylie: 'spangs',
    futureTib: 'སྤང་',
    futureWylie: 'spang',
    imperativeTib: 'སྤོངས་',
    imperativeWylie: 'spongs',
    meaningEn: 'to give up, to avoid',
    meaningZh: '捨棄、斷除、遠離',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-20-phrad',
    deck: 'core36',
    presentTib: 'འཕྲད་',
    presentWylie: "'phrad",
    perfectiveTib: 'ཕྲད་',
    perfectiveWylie: 'phrad',
    futureTib: 'འཕྲད་',
    futureWylie: "'phrad",
    imperativeTib: 'འཕྲད་',
    imperativeWylie: "'phrad",
    meaningEn: 'to meet',
    meaningZh: '遇見、相逢',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-21-byed',
    deck: 'core36',
    presentTib: 'བྱེད་',
    presentWylie: 'byed',
    perfectiveTib: 'བྱས་',
    perfectiveWylie: 'byas',
    futureTib: 'བྱ་',
    futureWylie: 'bya',
    imperativeTib: 'བྱོས་',
    imperativeWylie: 'byos',
    meaningEn: 'to make',
    meaningZh: '作、製造、行持',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-22-byung',
    deck: 'core36',
    presentTib: 'འབྱུང་',
    presentWylie: "'byung",
    perfectiveTib: 'བྱུང་',
    perfectiveWylie: 'byung',
    futureTib: 'འབྱུང་',
    futureWylie: "'byung",
    imperativeTib: '–',
    imperativeWylie: '–',
    meaningEn: 'to occur; to happen',
    meaningZh: '發生、生起、出現',
    autonomy: 'het',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-23-byed-div',
    deck: 'core36',
    presentTib: 'འབྱེད་',
    presentWylie: "'byed",
    perfectiveTib: 'ཕྱེ་',
    perfectiveWylie: 'phye',
    futureTib: 'དབྱེ་',
    futureWylie: 'dbye',
    imperativeTib: 'ཕྱེས་',
    imperativeWylie: 'phyes',
    meaningEn: 'to divide',
    meaningZh: '分開、區分、打開',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-24-bri',
    deck: 'core36',
    presentTib: 'འབྲི་',
    presentWylie: "'bri",
    perfectiveTib: 'བྲིས་',
    perfectiveWylie: 'bris',
    futureTib: 'བྲི་',
    futureWylie: 'bri',
    imperativeTib: 'བྲིས་',
    imperativeWylie: 'bris',
    meaningEn: 'to write',
    meaningZh: '書寫、撰寫',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-25-sbyin',
    deck: 'core36',
    presentTib: 'སྦྱིན་',
    presentWylie: 'sbyin',
    perfectiveTib: 'བྱིན་',
    perfectiveWylie: 'byin',
    futureTib: 'སྦྱིན་',
    futureWylie: 'sbyin',
    imperativeTib: 'བྱིན་',
    imperativeWylie: 'byin',
    meaningEn: 'to give',
    meaningZh: '給予、布施',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-26-smra',
    deck: 'core36',
    presentTib: 'སྨྲ་',
    presentWylie: 'smra',
    perfectiveTib: 'སྨྲས་',
    perfectiveWylie: 'smras',
    futureTib: 'སྨྲ་',
    futureWylie: 'smra',
    imperativeTib: 'སྨྲོས་',
    imperativeWylie: 'smros',
    meaningEn: 'to speak',
    meaningZh: '說、言說、宣說',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-27-tshong',
    deck: 'core36',
    presentTib: 'འཚོང་',
    presentWylie: "'tshong",
    perfectiveTib: 'བཙོངས་',
    perfectiveWylie: 'btsongs',
    futureTib: 'བཙོང་',
    futureWylie: 'btsong',
    imperativeTib: 'ཚོངས་',
    imperativeWylie: 'tshongs',
    meaningEn: 'to sell',
    meaningZh: '販賣、出售',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-28-tshol',
    deck: 'core36',
    presentTib: 'འཚོལ་',
    presentWylie: "'tshol",
    perfectiveTib: 'བཙལ་',
    perfectiveWylie: 'btsal',
    futureTib: 'བཙལ་',
    futureWylie: 'btsal',
    imperativeTib: 'ཚོལ་',
    imperativeWylie: 'tshol',
    meaningEn: 'to seek, to search',
    meaningZh: '尋求、尋找',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-29-dzin',
    deck: 'core36',
    presentTib: 'འཛིན་',
    presentWylie: "'dzin",
    perfectiveTib: 'བཟུང་',
    perfectiveWylie: 'bzung',
    futureTib: 'གཟུང་',
    futureWylie: 'gzung',
    imperativeTib: 'ཟུངས་',
    imperativeWylie: 'zungs',
    meaningEn: 'to hold, to grasp',
    meaningZh: '執持、握持、掌握',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-30-za',
    deck: 'core36',
    presentTib: 'ཟ་',
    presentWylie: 'za',
    perfectiveTib: 'བཟས་',
    perfectiveWylie: 'bzas',
    futureTib: 'བཟའ་',
    futureWylie: "bza'",
    imperativeTib: 'ཟོ་ / ཟོས་',
    imperativeWylie: 'zo / zos',
    meaningEn: 'to eat',
    meaningZh: '吃、食用',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-31-ong',
    deck: 'core36',
    presentTib: 'འོང་',
    presentWylie: "'ong",
    perfectiveTib: 'འོངས་',
    perfectiveWylie: "'ongs",
    futureTib: 'འོང་',
    futureWylie: "'ong",
    imperativeTib: 'ཤོག་',
    imperativeWylie: 'shog',
    meaningEn: 'to come',
    meaningZh: '來、到來',
    autonomy: 'aut',
    transitivity: 'INTR',
  },
  {
    id: 'tv36-32-sems',
    deck: 'core36',
    presentTib: 'སེམས་',
    presentWylie: 'sems',
    perfectiveTib: 'བསམས་',
    perfectiveWylie: 'bsams',
    futureTib: 'བསམ་',
    futureWylie: 'bsam',
    imperativeTib: 'སོམས་ / སེམས་',
    imperativeWylie: 'som(s) / sems',
    meaningEn: 'to think',
    meaningZh: '思惟、思考',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-33-srung',
    deck: 'core36',
    presentTib: 'སྲུང་',
    presentWylie: 'srung',
    perfectiveTib: 'བསྲུངས་',
    perfectiveWylie: 'bsrungs',
    futureTib: 'བསྲུང་',
    futureWylie: 'bsrung',
    imperativeTib: 'སྲུངས་',
    imperativeWylie: 'srungs',
    meaningEn: 'to guard, to protect',
    meaningZh: '護持、守衛、持戒',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-34-slu',
    deck: 'core36',
    presentTib: 'སླུ་',
    presentWylie: 'slu',
    perfectiveTib: 'བསླུས་',
    perfectiveWylie: 'bslus',
    futureTib: 'བསླུ་',
    futureWylie: 'bslu',
    imperativeTib: 'སླུས་',
    imperativeWylie: 'slus',
    meaningEn: 'to deceive',
    meaningZh: '欺騙、誑惑',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-35-slob',
    deck: 'core36',
    presentTib: 'སློབ་',
    presentWylie: 'slob',
    perfectiveTib: 'བསླབས་',
    perfectiveWylie: 'bslabs',
    futureTib: 'བསླབ་',
    futureWylie: 'bslab',
    imperativeTib: 'སློབས་',
    imperativeWylie: 'slobs',
    meaningEn: 'to learn',
    meaningZh: '學習、修學',
    autonomy: 'aut',
    transitivity: 'TR',
  },
  {
    id: 'tv36-36-gsod',
    deck: 'core36',
    presentTib: 'གསོད་',
    presentWylie: 'gsod',
    perfectiveTib: 'བསད་',
    perfectiveWylie: 'bsad',
    futureTib: 'གསད་',
    futureWylie: 'gsad',
    imperativeTib: 'སོད་',
    imperativeWylie: 'sod',
    meaningEn: 'to kill',
    meaningZh: '殺害、斷命',
    autonomy: 'aut',
    transitivity: 'TR',
  },
];

/**
 * Normalize Tibetan Uchen or EWTS input for lenient, accurate grading.
 * Supports optional tsheg (་), curly/straight apostrophes ('/’/ʼ), and optional variants like chom(s), zo / zos, som(s) / sems.
 */
export function normalizeStemToken(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/[’‘ʼ`]/g, "'")
    .replace(/་/g, '')
    .replace(/།/g, '')
    .replace(/\s+/g, '');
}

function expandVariants(raw: string): string[] {
  const parts = raw
    .split('/')
    .map((p) => p.trim())
    .filter(Boolean);
  const out = new Set<string>();
  for (const part of parts) {
    const clean = normalizeStemToken(part);
    if (!clean) continue;
    // Handle optional parenthetical suffix e.g. chom(s) or som(s)
    const m = clean.match(/^([a-z']+?)\(([a-z]+)\)$/);
    if (m) {
      out.add(m[1]);
      out.add(m[1] + m[2]);
    } else {
      out.add(clean);
    }
  }
  return Array.from(out);
}

export function isNoImperative(raw: string): boolean {
  const s = raw.trim().toLowerCase();
  return s === '' || s === '-' || s === '–' || s === '—' || s === '無' || s === '无' || s === 'none' || s === 'n/a';
}

export function matchTibetanStem(userInput: string, expectedTib: string, expectedWylie: string): boolean {
  const expIsNone = isNoImperative(expectedWylie) || isNoImperative(expectedTib);
  if (expIsNone) {
    return isNoImperative(userInput);
  }
  const u = normalizeStemToken(userInput);
  if (!u) return false;
  const accepted = new Set<string>([
    ...expandVariants(expectedTib),
    ...expandVariants(expectedWylie),
  ]);
  return accepted.has(u);
}

export function getStemDisplay(verb: TibetanCoreVerb, dim: 'present' | 'perfective' | 'future' | 'imperative'): {
  tib: string;
  wylie: string;
  isNone: boolean;
} {
  if (dim === 'present') {
    return { tib: verb.presentTib, wylie: verb.presentWylie, isNone: false };
  }
  if (dim === 'perfective') {
    return { tib: verb.perfectiveTib, wylie: verb.perfectiveWylie, isNone: false };
  }
  if (dim === 'future') {
    return { tib: verb.futureTib, wylie: verb.futureWylie, isNone: false };
  }
  const isNone = isNoImperative(verb.imperativeWylie) || isNoImperative(verb.imperativeTib);
  return {
    tib: isNone ? '–' : verb.imperativeTib,
    wylie: isNone ? '無命令式 (–)' : verb.imperativeWylie,
    isNone,
  };
}
