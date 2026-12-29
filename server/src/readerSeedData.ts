import type {
  ReaderDocumentRecord,
  ReaderFolderRecord,
  ReaderOutlineItem,
  ReaderParagraphItem,
  ReaderTagRecord,
} from './readerTypes.js';

const SEED_TS = '2026-12-24T00:00:00.000Z';

export const READER_FOLDER_IDS = {
  KB_DISCOVERIES: 'folder-kb-discoveries',
  ONLINE_SANSKRIT: 'folder-online-sanskrit',
  ONLINE_TIBETAN: 'folder-online-tibetan',
  TEXTBOOKS_SANSKRIT: 'folder-textbooks-sanskrit',
  TEXTBOOKS_TIBETAN_LIT: 'folder-textbooks-tibetan-lit',
  TEXTBOOKS_TIBETAN_SPOKEN: 'folder-textbooks-tibetan-spoken',
  CHARTS_REF: 'folder-charts-reference',
} as const;

export function getSeedFolders(): ReaderFolderRecord[] {
  return [
    {
      id: READER_FOLDER_IDS.KB_DISCOVERIES,
      name: '知識庫結構化發現與跨書關聯',
      description: '從全庫原典教材結構化整理發掘的跨書對勘總譜、歷時演化與類型學專題報告（自動納入 NotebookLM 來源）',
      icon: 'sparkles',
      createdAt: SEED_TS,
      links: [],
    },
    {
      id: READER_FOLDER_IDS.ONLINE_SANSKRIT,
      name: '梵語線上課程與語料庫',
      description: 'Columbia Introductory Sanskrit、UBC Sanskrit、LearnSanskrit、DCS 與數位辭書',
      icon: 'globe',
      createdAt: SEED_TS,
      links: [
        {
          id: 'link-columbia-home',
          title: 'Columbia Introductory Sanskrit (Guy Leavitt)',
          url: 'https://www.introductory-sanskrit.com/',
          note: '哥倫比亞大學 43 課初階梵語課程（Deshpande + Goldman 講義與表格）',
          embeddable: true,
          createdAt: SEED_TS,
        },
        {
          id: 'link-columbia-tables',
          title: 'Columbia — Paradigm & Sandhi Tables',
          url: 'https://www.introductory-sanskrit.com/tables.html',
          note: '現在時系統、名詞代詞變格表、外連音與內連音速查表',
          embeddable: true,
          createdAt: SEED_TS,
        },
        {
          id: 'link-ubc-home',
          title: 'UBC Sanskrit Learning Tools (Prof. Adheesh Sathaye)',
          url: 'https://ubcsanskrit.ca/',
          note: 'UBC 梵語 18 課互動工具（配 Goldman Devavāṇīpraveśikā）',
          embeddable: true,
          createdAt: SEED_TS,
        },
        {
          id: 'link-learnsanskrit',
          title: 'LearnSanskrit.org — Complete Grammar Guide',
          url: 'https://www.learnsanskrit.org/guide/',
          note: '現代清晰版梵語語法全書（語音、句子、名詞、動詞、複合詞、連音）',
          embeddable: true,
          createdAt: SEED_TS,
        },
        {
          id: 'link-ambuda',
          title: 'Ambuda — Digital Sanskrit Library & Parser',
          url: 'https://ambuda.org/',
          note: '開源梵語經典文本庫、逐詞解析器與詞典',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-cologne-dict',
          title: 'Cologne Digital Sanskrit Dictionaries (MW / Apte / PW)',
          url: 'https://www.sanskrit-lexicon.uni-koeln.de/',
          note: '科隆大學權威梵語辭書群（Monier-Williams、Böhtlingk、Edgerton BHS）',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-dcs',
          title: 'Digital Corpus of Sanskrit (DCS · Oliver Hellwig)',
          url: 'https://sanskrit-linguistics.org/dcs/',
          note: '人工校勘分詞、詞元化與形態標註梵語語料庫',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-aksharamukha',
          title: 'Aksharamukha Script Converter (120+ Indic Scripts)',
          url: 'https://www.aksharamukha.com/converter',
          note: '支援悉曇體、蘭札體、天城體、婆羅米、藏文咒字即時轉寫',
          embeddable: false,
          createdAt: SEED_TS,
        },
      ],
    },
    {
      id: READER_FOLDER_IDS.ONLINE_TIBETAN,
      name: '藏語線上辭書、語料與工具',
      description: 'DharmaMitra、BDRC、THL、Rangjung Yeshe、Verbinator 2000 與 Lotsawa House',
      icon: 'globe',
      createdAt: SEED_TS,
      links: [
        {
          id: 'link-dharmamitra',
          title: 'DharmaMitra — Sanskrit & Tibetan Philological AI / OCR',
          url: 'https://dharmamitra.org/',
          note: '梵藏佛教文獻檢索、平行語料對勘與高精度 OCR',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-bdrc',
          title: 'BDRC — Buddhist Digital Resource Center',
          url: 'https://library.bdrc.io/',
          note: '全球最大藏文與梵文寫本、刻本數位圖書館',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-thl-dict',
          title: 'THL Tibetan to English Translation Tool',
          url: 'https://www.thlib.org/reference/dictionaries/tibetan-dictionary/translate.php',
          note: '維吉尼亞大學藏英分詞與多辭書聯查工具',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-rywiki',
          title: 'Rangjung Yeshe Wiki — Dharma Dictionary',
          url: 'https://rywiki.tsadra.org/',
          note: '藏英佛學名相大辭典（收錄大量《翻譯名義大集》梵藏對照）',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-verbinator',
          title: 'Verbinator 2000 (Nathan W. Hill · SOAS Open Access)',
          url: 'https://eprints.soas.ac.uk/11333/',
          note: '古典藏語動詞四時詞幹與及物性權威辭典公開 PDF',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-lotsawa',
          title: 'Lotsawa House — Classical Tibetan Bilingual Readings',
          url: 'https://www.lotsawahouse.org/',
          note: '藏英雙語佛典精讀（含大量注疏與禮讚文本）',
          embeddable: false,
          createdAt: SEED_TS,
        },
        {
          id: 'link-otdo',
          title: 'Old Tibetan Documents Online (OTDO · ILCAA Tokyo)',
          url: 'https://otdo.aa-ken.jp/',
          note: '敦煌古藏文寫本（吐蕃編年史、大事紀年、古藏文傳記）檢索庫',
          embeddable: false,
          createdAt: SEED_TS,
        },
      ],
    },
    {
      id: READER_FOLDER_IDS.TEXTBOOKS_SANSKRIT,
      name: '梵語經典教材（本機 PDF 書庫）',
      description: 'Goldman、Maurer、Speijer、AVG、Little Red Book、葉少勇、羅鴻等系統教材',
      icon: 'book',
      createdAt: SEED_TS,
      links: [],
    },
    {
      id: READER_FOLDER_IDS.TEXTBOOKS_TIBETAN_LIT,
      name: '書面藏語與古藏語教材（本機 PDF 書庫）',
      description: 'Bialek 2022/2026、Michael Hahn、Yael Bentor、Hill Verbinator 2000',
      icon: 'book',
      createdAt: SEED_TS,
      links: [],
    },
    {
      id: READER_FOLDER_IDS.TEXTBOOKS_TIBETAN_SPOKEN,
      name: '拉薩口語與據素教材（本機 PDF 書庫）',
      description: 'Tournadre & Dorje、Gawne & Hill 2017、Samuels、周季文拉薩音與口語讀本',
      icon: 'book',
      createdAt: SEED_TS,
      links: [],
    },
    {
      id: READER_FOLDER_IDS.CHARTS_REF,
      name: '語法掛圖與速查手冊',
      description: '高解析梵語總表、Stenzler 捲舌化規律圖與公開經典語法綱要',
      icon: 'chart',
      createdAt: SEED_TS,
      links: [],
    },
  ];
}

export function getSeedTags(): ReaderTagRecord[] {
  return [
    { id: 'tag-sanskrit', name: '梵語', color: 'gold', createdAt: SEED_TS },
    { id: 'tag-tibetan', name: '古典藏語', color: 'indigo', createdAt: SEED_TS },
    { id: 'tag-old-tibetan', name: '古藏語', color: 'teal', createdAt: SEED_TS },
    { id: 'tag-lhasa', name: '拉薩口語', color: 'emerald', createdAt: SEED_TS },
    { id: 'tag-online', name: '線上課程', color: 'sky', createdAt: SEED_TS },
    { id: 'tag-grammar', name: '語法參考', color: 'gold', createdAt: SEED_TS },
    { id: 'tag-reader', name: '原典讀本', color: 'rose', createdAt: SEED_TS },
  ];
}

function makeDocFromSections(spec: {
  id: string;
  title: string;
  authors: string;
  citation: string;
  sourceLang: string;
  category: ReaderDocumentRecord['category'];
  originType: ReaderDocumentRecord['originType'];
  folderId: string;
  sortOrder: number;
  tags: string[];
  sourceUrl?: string;
  embeddableUrl?: string;
  imageUrl?: string;
  sections: Array<{
    headingEn: string;
    headingZh: string;
    level?: 1 | 2 | 3;
    pageRange?: string;
    webUrl?: string;
    paragraphs: Array<{
      source: string;
      translation: string;
      kind?: ReaderParagraphItem['kind'];
      webUrl?: string;
      glossMarkdown?: string;
    }>;
  }>;
  footnotes?: Array<{ noteId: string; source: string; translation: string }>;
}): ReaderDocumentRecord {
  const paragraphs: ReaderParagraphItem[] = [];
  const outline: ReaderOutlineItem[] = [];
  let idx = 0;

  for (const sec of spec.sections) {
    const level = sec.level ?? 1;
    const hId = `${spec.id}-h-${idx}`;
    const prefix = '#'.repeat(level + 1);
    paragraphs.push({
      id: hId,
      index: idx,
      kind: 'heading',
      headingLevel: level + 1,
      source: `${prefix} ${sec.headingEn}`,
      translation: `${prefix} ${sec.headingZh}`,
      pageRange: sec.pageRange,
      webUrl: sec.webUrl,
    });
    outline.push({
      id: `ol-${hId}`,
      paragraphId: hId,
      paragraphIndex: idx,
      title: sec.headingZh,
      sourceTitle: sec.headingEn,
      level,
      webUrl: sec.webUrl,
      source: 'curated',
    });
    idx += 1;

    for (const p of sec.paragraphs) {
      paragraphs.push({
        id: `${spec.id}-p-${idx}`,
        index: idx,
        kind: p.kind ?? 'paragraph',
        source: p.source,
        translation: p.translation,
        pageRange: sec.pageRange,
        webUrl: p.webUrl ?? sec.webUrl,
        glossMarkdown: p.glossMarkdown,
      });
      idx += 1;
    }
  }

  if (spec.footnotes) {
    for (const fn of spec.footnotes) {
      paragraphs.push({
        id: `${spec.id}-fn-${fn.noteId}`,
        index: idx,
        kind: 'footnote',
        noteId: fn.noteId,
        noteType: 'footnote',
        source: `[^${fn.noteId}]: ${fn.source}`,
        translation: `[^${fn.noteId}]: ${fn.translation}`,
      });
      idx += 1;
    }
  }

  return {
    id: spec.id,
    title: spec.title,
    authors: spec.authors,
    citation: spec.citation,
    sourceLang: spec.sourceLang,
    category: spec.category,
    originType: spec.originType,
    folderId: spec.folderId,
    sortOrder: spec.sortOrder,
    tags: spec.tags,
    sourceUrl: spec.sourceUrl,
    embeddableUrl: spec.embeddableUrl,
    imageUrl: spec.imageUrl,
    paragraphs,
    outline,
    createdAt: SEED_TS,
    updatedAt: SEED_TS,
  };
}

const COLUMBIA_LESSONS: Array<{
  num: string;
  en: string;
  zh: string;
  path: string;
  detailEn: string;
  detailZh: string;
  subLinks?: Array<{ label: string; path: string }>;
}> = [
  {
    num: 'Tables',
    en: 'Reference Tables: Present System, Declensions & Sandhi',
    zh: '核心速查總表：現在時系統、變格表、外連音與內連音',
    path: '/tables.html',
    detailEn:
      'Quick-reference summary charts covering the thematic Present System (-a stems), vowel & pronoun paradigms, External Sandhi (bāhya-sandhi), and Internal Sandhi (abhyantara-sandhi).[^1]',
    detailZh:
      '哥倫比亞大學課程核心速查表：涵蓋 -a 詞幹現在時系統、元音名詞與代詞變格總表、外連音（詞際連音）與內連音（詞內連音）規則。[^1]',
    subLinks: [
      { label: '11 -अ Present System', path: '/11--2309-pres-system.html' },
      { label: '-V / Pron. Paradigms', path: '/-v--pron-paradigms.html' },
      { label: 'External Sandhi', path: '/external-sandhi.html' },
      { label: 'Internal Sandhi', path: '/internal-sandhi.html' },
    ],
  },
  {
    num: 'L01',
    en: 'Lesson 1 — Sound & Script (Vowels, Semivowels, Sparśa, Spirants)',
    zh: '第 1 課 — 語音與天城體（元音、半元音、塞音、擦音與書寫）',
    path: '/1-sound--script.html',
    detailEn:
      'Introduces the scientific Pāṇinian phonetic inventory (svara, antaḥstha, sparśa, ūṣman), articulation points (sthāna), voicing/aspiration, and Devanāgarī script reading & writing drills.',
    detailZh:
      '介紹波你尼語音學分類（元音、半元音、二十五塞音、擦音）、五處發音部位（喉顎捲舌齒唇）、清濁送氣對立，以及天城體字母讀寫與五組書寫練習。',
    subLinks: [
      { label: 'Vowels & Semivowels', path: '/vowels--semivowels.html' },
      { label: 'Sparśa & Spirants', path: '/spar347a--spirants.html' },
      { label: 'Script Drills', path: '/1-script.html' },
    ],
  },
  {
    num: 'L02',
    en: 'Lesson 2 — The Sentence (Predication & Conjugation)',
    zh: '第 2 課 — 梵語句子結構（謂述與動詞變位）',
    path: '/2-the-sentence.html',
    detailEn:
      'Builds complete verbal predication with Parasmaipada present indicative endings across three persons (prathama/madhyama/uttama) and three numbers (singular, dual, plural).',
    detailZh:
      '建立基本梵語謂語句結構：為他言（Parasmaipada）現在時直陳式的人稱（三／二／一人稱）與單雙複三數變位，並搭配詞彙與變位閃卡。',
    subLinks: [
      { label: 'Predication', path: '/2-predication.html' },
      { label: 'Conjugation', path: '/2-conjugation.html' },
    ],
  },
  {
    num: 'L03',
    en: 'Lesson 3 — Cases 1–2 (Nominative & Accusative), Apposition, Basic Sandhi',
    zh: '第 3 課 — 第一、二格（主格／業格）、同位語與基礎連音',
    path: '/3-cases-1-2-s.html',
    detailEn:
      'Explains kārakas and grammatical cases (vibhakti), masculine/neuter -a stem nominative and accusative forms, apposition, and initial word-boundary sandhi.',
    detailZh:
      '講解格（vibhakti）與論元角色（kāraka）概念、陽性與中性 -a 詞幹主格與業格形態、名詞同位修飾及最初階詞際連音。',
    subLinks: [
      { label: 'Nom./Acc.', path: '/3-nomacc.html' },
      { label: 'Apposition', path: '/3-apposition.html' },
      { label: 'Basic Sandhi', path: '/3-sandhi.html' },
    ],
  },
  {
    num: 'L04',
    en: 'Lesson 4 — Thematic Verb Classes: Gaṇas 4, 6, 10',
    zh: '第 4 課 — 有主題元音動詞類：第 4、6、10 類（Gaṇas）',
    path: '/4-ga7751as-4-6-10.html',
    detailEn:
      'Contrasts stem formation across all four thematic present classes: Class 1 (guṇa + -a), Class 4 (-ya), Class 6 (unmodified root + -a), and Class 10 (strengthening + -aya).',
    detailZh:
      '完整對照四個主題動詞類（-a 類）的現在時詞幹構造：第 1 類（二合＋a）、第 4 類（加 -ya）、第 6 類（弱詞根＋a）、第 10 類（詞根強化＋-aya）。',
  },
  {
    num: 'L05',
    en: 'Lesson 5 — Cases 3–7 & Vocative (-a Stems)',
    zh: '第 5 課 — 第三至第七格與呼格（-a 詞幹全格變）',
    path: '/5-cases-3.html',
    detailEn:
      'Completes the full 8-case declension of masculine and neuter -a stems (Instrumental, Dative, Ablative, Genitive, Locative, Vocative) with syntactic usage handouts.',
    detailZh:
      '補全陽性與中性 -a 詞幹完整八格變化（具格、為格、從格、屬格、處格與呼格），並附語法講義說明各格核心句法功能。',
    subLinks: [
      { label: 'Cases 3–7 & Voc.', path: '/5-cases-3-7-voc.html' },
      { label: 'Handouts', path: '/handouts.html' },
    ],
  },
  {
    num: 'L06',
    en: 'Lesson 6 — Parasmaipada Present System: Imperfect, Optative, Imperative',
    zh: '第 6 課 — 為他言現在時系統：未完成過去時、祈願式、命令式',
    path: '/6-p-impfv-opt.html',
    detailEn:
      'Derives Imperfect (laṅ with augment a-), Optative (vidhi-liṅ with -ī-/-e-), and Imperative (loṭ) directly from the present stem.',
    detailZh:
      '由現在時詞幹統一派生出三大核心動詞範疇：未完成過去時（加前增 a- 與次級詞尾）、祈願式（加 -e-／-ī-）與命令式。',
    subLinks: [
      { label: 'Present System', path: '/present-system.html' },
      { label: 'Imperfect', path: '/imperfect.html' },
      { label: 'Optative', path: '/optative.html' },
      { label: 'Imperative', path: '/imperative.html' },
    ],
  },
  {
    num: 'L07–L08',
    en: 'Lessons 7–8 — Personal Pronouns, Relative यत् (yat), Feminine -ā / -ī / -ū Stems',
    zh: '第 7–8 課 — 一二三人稱代詞、關係代詞 यत् 與陰性 -ā/-ī/-ū 變格',
    path: '/8-235123402381--231023122314.html',
    detailEn:
      'Covers asmad (1st), yuṣmad (2nd), tad (3rd) pronouns, ya–ta relative–correlative clauses (the backbone of Classical Sanskrit syntax), and feminine long-vowel nouns.',
    detailZh:
      '涵蓋第一、二、三人稱代詞（asmad / yuṣmad / tad）、古典梵語最具特色的關係－呼應複句（ya- ... ta-），以及陰性長元音 -ā / -ī / -ū 詞幹變格。',
    subLinks: [
      { label: 'L7: 1/2/3 Pronouns', path: '/7-123-pron.html' },
      { label: 'L8: Relative Clauses', path: '/relative-clauses.html' },
    ],
  },
  {
    num: 'L09–L11',
    en: 'Lessons 9–11 — -i/-u Stems, Ātmanepada Present System & Vowel Sandhi',
    zh: '第 9–11 課 — -i/-u 詞幹、為自言（Ātmanepada）全系統與元音連音',
    path: '/10-256-pres-s.html',
    detailEn:
      'Introduces masculine/feminine -i/-u declensions, full Ātmanepada (middle voice) conjugation across Present, Imperfect, Optative, and Imperative, plus systematic Vowel Sandhi.',
    detailZh:
      '系統講授陽陰性 -i/-u 詞幹變格、為自言（中間態 Ātmanepada）的現在時／未完成過去時／祈願式／命令式，以及完整的元音連音規律。',
    subLinks: [
      { label: 'L9: MF -i/-u & Sandhi', path: '/9-mf--2311-2313-s.html' },
      { label: 'L10: Ātmanepada Present', path: '/256tmanepada-present.html' },
      { label: 'L10: Vowel Sandhi', path: '/vowel-sandhi.html' },
      { label: 'L11: Ā. Impf/Opt/Impv', path: '/11-256-imfvopt.html' },
    ],
  },
  {
    num: 'L12–L15',
    en: 'Lessons 12–15 — Gerund, Infinitive, -ṛ Stems, Neuter -i/-u/-ṛ & Upasargas',
    zh: '第 12–15 課 — 連續體、不定式、-ṛ 詞幹、中性 -i/-u/-ṛ 與動詞前綴（Upasargas）',
    path: '/12-gerund-inf.html',
    detailEn:
      'Covers indeclinable verbal forms (-tvā / -ya gerunds & -tum infinitives), kinship/agent -ṛ stems (pitṛ, kartṛ), consonant sandhi, and verbal prefixes (upasarga).',
    detailZh:
      '掌握古典梵語敘事連環句核心——連續體（-tvā / -ya）與不定式（-tum），親屬與施動者 -ṛ 詞幹、輔音連音與動詞前綴（upasarga）。',
    subLinks: [
      { label: 'L12: Gerund', path: '/gerund.html' },
      { label: 'L13: -ṛ Stems & Cons. Sandhi', path: '/13--2315-cons-s.html' },
      { label: 'L14: Neuter -i/-u/-ṛ', path: '/14-n--2311---2313--2315.html' },
      { label: 'L15: Upasargas (उपसर्गाः)', path: '/15-23132346236023522381232723662307.html' },
    ],
  },
  {
    num: 'L16–L22',
    en: 'Lessons 16–22 — Passive, -sya Future, Consonant Stems & Participles (Pres./Past)',
    zh: '第 16–22 課 — 被動態、-sya 將來時、輔音詞幹與現在／過去分詞',
    path: '/16-passive.html',
    detailEn:
      'Transition to intermediate syntax: Karmaṇi prayoga (passive with -ya + Ātmanepada), General Future (-sya/-iṣya), Consonant-final nouns, Present Participles (-ant / -māna), and Past Participles (-ta / -tavat).[^2]',
    detailZh:
      '邁入中階句法關鍵模組：被動態（karmaṇi prayoga，以具格表施事者）、一般將來時（-sya / -iṣya）、輔音結尾名詞、現在分詞（-ant / -māna）與過去分詞（-ta / -tavat）。[^2]',
    subLinks: [
      { label: 'L16: Passive Overview', path: '/16-overview-the-passive.html' },
      { label: 'L17: -sya Future', path: '/17--236023812351-future.html' },
      { label: 'L19: -C Nouns', path: '/19--c-nouns.html' },
      { label: 'L20: P. Pres. Participle', path: '/20-p-pres-ptc.html' },
      { label: 'L21: Ā. Pres. Participle', path: '/21-256-pres-ptc.html' },
    ],
  },
  {
    num: 'L23–L35',
    en: 'Lessons 23–35 — Athematic Verbs (Classes 2,3,5,7,8,9), Samāsa, Absolutes & Gerundives',
    zh: '第 23–35 課 — 無主題元音動詞、複合詞（Samāsa）、獨立處格與必當分詞',
    path: '/21-34.html',
    detailEn:
      'Covers multi-stem consonant nouns, all six athematic present verb classes (Classes 2, 3, 5, 7, 8, 9), full Sanskrit compounding (Samāsa: Tatpuruṣa, Karmadhāraya, Bahuvrīhi, Dvandva, Avyayībhāva), Locative/Genitive Absolutes, numerals, and Gerundives (-ya/-tavya/-anīya).',
    detailZh:
      '涵蓋雙詞幹與三詞幹輔音名詞、六大無主題動詞類（第 2、3、5、7、8、9 類的強弱交替）、完整複合詞體系（依主、持業、有財、相違、鄰近釋）、獨立處格／屬格、數詞及必當分詞（Gerundive）。',
  },
  {
    num: 'L36–L43',
    en: 'Lessons 36–43 — Perfect (Liṭ), Aorist (Luṅ), Secondary Conjugations & Subhāṣitāni',
    zh: '第 36–43 課 — 完成時（Liṭ）、不定過去時（Luṅ）、派生動詞與梵語格言詩',
    path: '/subh2577779it257ni.html',
    detailEn:
      'Advanced classical morphology: Reduplicated & Periphrastic Perfect (liṭ), Aorist (luṅ), Conditional, Desiderative (sannanta), Intensive (yaṅanta), Denominative, plus curated classical Subhāṣitāni readings.',
    detailZh:
      '進階古典文獻形態學：重疊與迂迴完成時（liṭ）、七種不定過去時（luṅ）、條件式、願望動詞、強調動詞、名動詞，並附《梵語格言詩（Subhāṣitāni）》精讀頁。',
    subLinks: [
      { label: 'Subhāṣitāni Readings', path: '/subh2577779it257ni.html' },
      { label: 'Course Syllabus', path: '/syllabus.html' },
      { label: 'Full Contents', path: '/contents.html' },
    ],
  },
];

const UBC_LESSONS: Array<{
  num: string;
  en: string;
  zh: string;
  path: string;
  detailEn: string;
  detailZh: string;
  subLinks?: Array<{ label: string; path: string }>;
}> = [
  {
    num: 'L01–L03',
    en: 'Lessons 1–3 — Phonology, Devanāgarī Script & Sandhi',
    zh: '第 1–3 課 — 語音總表、天城體書寫導師與連音規則',
    path: '/lesson1/devan%C4%81gar%C4%AB.html',
    detailEn:
      'Interactive Devanāgarī phonology chart with studio audio recordings (also bundled offline in Prakriyā), writing tutor, post-consonantal vowels, conjunct clusters, Guṇa/Vṛddhi gradation, and Sandhi matrices.',
    detailZh:
      '包含互動天城體語音發音表（46 音真人錄音已同步離線收錄於 Prakriyā）、筆順導師、元音附標與複合輔音表、二合／長合母音強化及完整連音表。',
    subLinks: [
      { label: 'L1: Phonology Chart', path: '/lesson1/devan%C4%81gar%C4%AB.html' },
      { label: 'L2: Writing Tutor', path: '/lesson2/writingtutor.html' },
      { label: 'L2: Conjuncts', path: '/lesson2/conjuncts.html' },
      { label: 'L3: Sandhi Rules', path: '/lesson3/sandhirules.html' },
      { label: 'L3: Sandhi Charts', path: '/lesson3/sandhicharts.html' },
    ],
  },
  {
    num: 'L04–L06',
    en: 'Lessons 4–6 — Present Indicative, -a/-ā/-i/-u Nouns, Pronouns & K-Y-T Correlatives',
    zh: '第 4–6 課 — 現在時直陳式、-a/-ā/-i/-u 變格、代詞與 K-Y-T 呼應句',
    path: '/lesson4/verbs-la%E1%B9%AD.html',
    detailEn:
      'Follows Goldman Devavāṇīpraveśikā Lessons 4–6: Present Indicative (laṭ), √as, Case Meanings, Personal & Demonstrative pronouns, and the Interrogative–Relative–Correlative (K-Y-T) system.',
    detailZh:
      '緊密對應 Goldman《Devavāṇīpraveśikā》第 4–6 課：現在時直陳式（laṭ）、繫動詞 √as、八格語義總覽、人稱與指示代詞，以及疑問－關係－呼應（K-Y-T）句式。',
    subLinks: [
      { label: 'L4: Case Meanings', path: '/lesson4/cases.html' },
      { label: 'L5: Nouns in -ā', path: '/lesson5/nouns-%C4%81.html' },
      { label: 'L6: K-Y-T Correlatives', path: '/lesson6/rel-corr.html' },
    ],
  },
  {
    num: 'L07–L11',
    en: 'Lessons 7–11 — All 10 Gaṇas, Imperfect, Passive, PPP/PAP, Imperative & Gerund',
    zh: '第 7–11 課 — 十類動詞、未完成過去時、被動態、過去分詞、命令式與連續體',
    path: '/lesson7/ganas.html',
    detailEn:
      'Dedicated interactive pages for every single one of the 10 verbal classes (bhū through cur), -an / -as / -ṛ / -ant consonant stems, Imperfect (laṅ), Passive (karmaṇi prayoga), Past Passive/Active Participles (kta / ktavatu), Imperative (loṭ), and Gerund (tvā / lyap).',
    detailZh:
      '為全部十大動詞類（第 1 類 bhū 至第 10 類 cur）提供逐類詳解，並系統講解 -an / -as / -ṛ / -ant 輔音變格、未完成過去時、被動態、過去被動／主動分詞、命令式與連續體。',
    subLinks: [
      { label: 'L7: 10 Gaṇas Overview', path: '/lesson7/ganas.html' },
      { label: 'L8: Imperfect (laṅ)', path: '/lesson8/imperfect.html' },
      { label: 'L9: Passive', path: '/lesson9/passive.html' },
      { label: 'L10: Past Passive Participle', path: '/lesson10/ppp.html' },
      { label: 'L11: Gerund (tvā/lyap)', path: '/lesson11/gerund.html' },
    ],
  },
  {
    num: 'L12–L16',
    en: 'Lessons 12–16 — Nominal Compounds (Samāsa Parts 1–3), Infinitive, Optative, Participles & Future',
    zh: '第 12–16 課 — 六合釋複合詞（Samāsa 1–3）、不定式、祈願式、現在分詞與將來時',
    path: '/lesson12/samasa1.html',
    detailEn:
      'Step-by-step mastery of Sanskrit Nominal Composition (Karmadhāraya, Tatpuruṣa, Upapada, Bahuvrīhi, Dvigu, Dvandva, Avyayībhāva), Infinitive (tumun), Optative (vidhi-liṅ), Present Participle, and Simple Future (lṛṭ).',
    detailZh:
      '分三課徹底拆解梵語複合詞（持業、依主、次字、有財、帶數、相違、鄰近釋），配以不定式（tumun）、祈願式（vidhi-liṅ）、現在分詞與一般將來時（lṛṭ）。',
    subLinks: [
      { label: 'L12: Samāsa Part 1', path: '/lesson12/samasa1.html' },
      { label: 'L13: Samāsa Part 2', path: '/lesson13/samasa2.html' },
      { label: 'L14: Samāsa Part 3 & Optative', path: '/lesson14/samasa3.html' },
      { label: 'L15: Present Participle', path: '/lesson15/prespart.html' },
      { label: 'L16: Simple Future (lṛṭ)', path: '/lesson16/future.html' },
    ],
  },
];

export function getSeedDocuments(): ReaderDocumentRecord[] {
  const columbiaDoc = makeDocFromSections({
    id: 'online-columbia-sanskrit',
    title: 'Columbia Introductory Sanskrit · 哥倫比亞大學初階梵語全 43 課線上講義',
    authors: 'Guy Leavitt (Columbia University)',
    citation: 'Introductory Sanskrit (introductory-sanskrit.com), based on Madhav Deshpande Saṃskṛtasubodhinī & Robert Goldman Devavāṇīpraveśikā.',
    sourceLang: 'en',
    category: 'online_resource',
    originType: 'online',
    folderId: READER_FOLDER_IDS.ONLINE_SANSKRIT,
    sortOrder: 1,
    tags: ['梵語', '線上課程', '語法參考'],
    sourceUrl: 'https://www.introductory-sanskrit.com/',
    embeddableUrl: 'https://www.introductory-sanskrit.com/',
    sections: COLUMBIA_LESSONS.map((l) => ({
      headingEn: `${l.num}: ${l.en}`,
      headingZh: `${l.num} · ${l.zh}`,
      level: 1 as const,
      pageRange: l.num,
      webUrl: `https://www.introductory-sanskrit.com${l.path}`,
      paragraphs: [
        {
          source: l.detailEn,
          translation: l.detailZh,
          webUrl: `https://www.introductory-sanskrit.com${l.path}`,
        },
        ...(l.subLinks && l.subLinks.length > 0
          ? [
              {
                kind: 'list' as const,
                source: l.subLinks
                  .map((s) => `- [${s.label}](https://www.introductory-sanskrit.com${s.path})`)
                  .join('\n'),
                translation: l.subLinks
                  .map((s) => `- 直達原站分頁：[${s.label}](https://www.introductory-sanskrit.com${s.path})`)
                  .join('\n'),
                webUrl: `https://www.introductory-sanskrit.com${l.path}`,
              },
            ]
          : []),
      ],
    })),
    footnotes: [
      {
        noteId: '1',
        source:
          'Columbia Introductory Sanskrit supports live embedded web preview directly inside Prakriyā Textbook Reader — switch to the "線上原網頁" tab above to browse every interactive table, flashcard, and quiz page.',
        translation:
          '哥倫比亞梵語網站支援直接在 Prakriyā 教材閱讀器內嵌即時瀏覽：點擊上方「線上原網頁」分頁，即可直接在軟體內翻閱各課原版互動表格、閃卡與測驗頁。',
      },
      {
        noteId: '2',
        source:
          'The passive (karmaṇi prayoga) lesson on the Columbia homepage exemplifies Bhagavad Gītā 5.5 and contrasts English agent-focus with Sanskrit object-agreement.',
        translation:
          '哥倫比亞網站首頁的被動態（karmaṇi prayoga）示範以《薄伽梵歌》5.5 為例，對比英語施事主語與梵語「受事為主格、施事為具格」的語法結構。',
      },
    ],
  });

  const ubcDoc = makeDocFromSections({
    id: 'online-ubc-sanskrit',
    title: 'UBC Sanskrit Learning Tools · 卑詩大學梵語互動教材（18 課全覽）',
    authors: 'Adheesh Sathaye & Tim Bellefleur (University of British Columbia)',
    citation: 'UBC Sanskrit Learning Tools (ubcsanskrit.ca), companion to Goldman Devavāṇīpraveśikā.',
    sourceLang: 'en',
    category: 'online_resource',
    originType: 'online',
    folderId: READER_FOLDER_IDS.ONLINE_SANSKRIT,
    sortOrder: 2,
    tags: ['梵語', '線上課程', '語法參考'],
    sourceUrl: 'https://ubcsanskrit.ca/',
    embeddableUrl: 'https://ubcsanskrit.ca/',
    sections: UBC_LESSONS.map((l) => ({
      headingEn: `${l.num}: ${l.en}`,
      headingZh: `${l.num} · ${l.zh}`,
      level: 1 as const,
      pageRange: l.num,
      webUrl: `https://ubcsanskrit.ca${l.path}`,
      paragraphs: [
        {
          source: l.detailEn,
          translation: l.detailZh,
          webUrl: `https://ubcsanskrit.ca${l.path}`,
        },
        ...(l.subLinks && l.subLinks.length > 0
          ? [
              {
                kind: 'list' as const,
                source: l.subLinks.map((s) => `- [${s.label}](https://ubcsanskrit.ca${s.path})`).join('\n'),
                translation: l.subLinks
                  .map((s) => `- 直達 UBC 原課頁面：[${s.label}](https://ubcsanskrit.ca${s.path})`)
                  .join('\n'),
                webUrl: `https://ubcsanskrit.ca${l.path}`,
              },
            ]
          : []),
      ],
    })),
  });

  const learnSanskritDoc = makeDocFromSections({
    id: 'online-learnsanskrit-guide',
    title: 'LearnSanskrit.org · 現代梵語系統語法指南（Complete Grammar Guide）',
    authors: 'LearnSanskrit.org / Ambuda Contributors',
    citation: 'LearnSanskrit.org Grammar Guide (learnsanskrit.org/guide/), Open Educational Resource.',
    sourceLang: 'en',
    category: 'online_resource',
    originType: 'online',
    folderId: READER_FOLDER_IDS.ONLINE_SANSKRIT,
    sortOrder: 3,
    tags: ['梵語', '線上課程', '語法參考'],
    sourceUrl: 'https://www.learnsanskrit.org/guide/',
    embeddableUrl: 'https://www.learnsanskrit.org/guide/',
    sections: [
      {
        headingEn: 'Part 1: Sounds, Script & Sandhi',
        headingZh: '第一部：語音學座標、天城體與連音',
        webUrl: 'https://www.learnsanskrit.org/guide/sounds/',
        paragraphs: [
          {
            source:
              'Provides crystal-clear phonetic diagrams of Sanskrit articulation points, vowel length (hrasva/dīrgha), nasalization (anusvāra), visarga, and intuitive Sandhi motivations.',
            translation:
              '以現代清晰圖解講解梵語發音部位、短長元音時長、隨韻（anusvāra）、止聲（visarga），並從發音省力機制出發闡明連音原理。',
          },
        ],
      },
      {
        headingEn: 'Part 2: Core Sentences, Verbs & Nominals',
        headingZh: '第二部：核心句法、動詞變位與名詞變格',
        webUrl: 'https://www.learnsanskrit.org/guide/core/',
        paragraphs: [
          {
            source:
              'Introduces verbal roots (dhātu), stems (aṅga), active/middle/passive voices, the ten verb classes, and all eight nominal cases with immediate sentence examples.',
            translation:
              '系統串聯詞根（dhātu）、詞幹（aṅga）、主動／中間／被動語態、十大動詞類與名詞八格，每條規則皆配實例句。',
          },
        ],
      },
      {
        headingEn: 'Part 3: Nominal Compounds (Samāsa) & Secondary Derivation',
        headingZh: '第三部：複合詞（Samāsa）、詞綴派生（Kṛt / Taddhita）與高階語法',
        webUrl: 'https://www.learnsanskrit.org/guide/compounds/',
        paragraphs: [
          {
            source:
              'Breaks down Sanskrit nominal compounds, primary verbal suffixes (kṛt-pratyaya), secondary nominal suffixes (taddhita-pratyaya), and Pāṇinian meta-rules for reading classical kāvya and śāstra.',
            translation:
              '拆解梵語複合詞結構、一次詞尾（kṛt，由動詞根派生的名詞與分詞）及二次詞尾（taddhita，名詞再派生），銜接古典詩律與佛學論書閱讀。',
          },
        ],
      },
    ],
  });

  const tibetanOnlineHubDoc = makeDocFromSections({
    id: 'online-tibetan-philology-hub',
    title: '藏語與梵藏佛學線上權威資源導覽（DharmaMitra · BDRC · THL · OTDO · Verbinator）',
    authors: 'Prakriyā Curated Philological Directory',
    citation: 'Open-access Tibetan & Buddhist philological corpora, lexica, and digital tools.',
    sourceLang: 'en',
    category: 'online_resource',
    originType: 'online',
    folderId: READER_FOLDER_IDS.ONLINE_TIBETAN,
    sortOrder: 1,
    tags: ['古典藏語', '古藏語', '線上課程'],
    sourceUrl: 'https://dharmamitra.org/',
    sections: [
      {
        headingEn: '1. DharmaMitra & BDRC (Parallel Corpora & Manuscripts)',
        headingZh: '一、DharmaMitra 梵藏對勘引擎與 BDRC 藏文寫本總庫',
        webUrl: 'https://dharmamitra.org/',
        paragraphs: [
          {
            source:
              '**DharmaMitra** ([dharmamitra.org](https://dharmamitra.org/)) combines high-accuracy Sanskrit/Tibetan OCR, multilingual Buddhist text search, and Sanskrit–Tibetan–Chinese parallel alignment. Pair it with **BDRC** ([library.bdrc.io](https://library.bdrc.io/)) to inspect original woodblock prints (Derge, Peking, Narthang, Lhasa Kanjur/Tanjur) and Dunhuang manuscripts.',
            translation:
              '**DharmaMitra**（[dharmamitra.org](https://dharmamitra.org/)）整合梵藏高精度 OCR、跨語種佛典檢索與梵藏漢平行語料對勘；搭配 **BDRC 佛教數位資源中心**（[library.bdrc.io](https://library.bdrc.io/)）可直接查閱德格、北京、奈塘、拉薩版大藏經與敦煌古寫本原圖。',
          },
        ],
      },
      {
        headingEn: '2. Dictionaries & Verb Stems (THL, Rangjung Yeshe, Verbinator 2000)',
        headingZh: '二、權威線上藏語辭書與動詞四時詞幹表',
        webUrl: 'https://www.thlib.org/reference/dictionaries/tibetan-dictionary/translate.php',
        paragraphs: [
          {
            source:
              '- **THL Translation Tool** ([thlib.org](https://www.thlib.org/reference/dictionaries/tibetan-dictionary/translate.php)): Instant syllable segmentation + multi-dictionary lookup (Jäschke, Das, Ives Waldo, Rangjung Yeshe, Jim Valby).\n- **Rangjung Yeshe Wiki** ([rywiki.tsadra.org](https://rywiki.tsadra.org/)): Deep Buddhist technical terminology with Sanskrit *Mahāvyutpatti* equivalents.\n- **Verbinator 2000** ([SOAS EPrints](https://eprints.soas.ac.uk/11333/)): Nathan W. Hill’s gold-standard lexicon of Classical Tibetan verb stems (also searchable offline inside Prakriyā’s Verb Lexicon tab!).',
            translation:
              '- **THL 藏英分詞聯查工具**：即時切分藏文詞彙，同步呈現 Jäschke、Das、Rangjung Yeshe 等十餘部辭書釋義。\n- **Rangjung Yeshe Wiki**：佛學名相與《翻譯名義大集》梵藏術語對照最全的公開維基辭典。\n- **Verbinator 2000**（Nathan W. Hill）：古典藏語動詞現在／過去／將來／命令四時詞幹與自主性總表（Prakriyā 內亦已完整離線內建 1,383 條動詞查詢）。',
          },
        ],
      },
      {
        headingEn: '3. Old Tibetan & Bilingual Classical Readings (OTDO & Lotsawa House)',
        headingZh: '三、敦煌古藏文語料庫（OTDO）與古典藏英雙語精讀（Lotsawa House）',
        webUrl: 'https://otdo.aa-ken.jp/',
        paragraphs: [
          {
            source:
              '- **Old Tibetan Documents Online (OTDO)** ([otdo.aa-ken.jp](https://otdo.aa-ken.jp/)): Searchable diplomatic transcriptions of Pelliot tibétain & IOL Tib J Dunhuang manuscripts (Old Tibetan Annals, Chronicle, Rāmāyaṇa) — essential companion to Joanna Bialek’s *Old Literary Tibetan*.\n- **Lotsawa House** ([lotsawahouse.org](https://www.lotsawahouse.org/)): Clean Tibetan–English bilingual classical readings ideal for transitioning from textbook exercises to authentic Tibetan literature.',
            translation:
              '- **OTDO 敦煌古藏文線上資料庫**（東京外國語大學亞非語言文化研究所）：收錄法藏（P.T.）與英藏（IOL Tib J）敦煌寫本精確錄文（《吐蕃大事紀年》《吐蕃編年史》等），是研讀 Bialek《古藏文語法》的最佳線上語料庫。\n- **Lotsawa House**：排版極清朗的藏英對照佛典與藏文經典讀本，非常適合學完初階語法後進行真實文本精讀。',
          },
        ],
      },
    ],
  });

  const chartCompleteDoc = makeDocFromSections({
    id: 'chart-skt-grammar-complete',
    title: '梵語語法全景總掛圖 · SKT_GRAMMAR_COMPLETE（高解析大圖）',
    authors: 'Classical Sanskrit Reference Wall Chart',
    citation: 'Bundled high-resolution grammar overview chart (Declensions, Conjugations, Sandhi & Participles).',
    sourceLang: 'en',
    category: 'chart',
    originType: 'image',
    folderId: READER_FOLDER_IDS.CHARTS_REF,
    sortOrder: 1,
    tags: ['梵語', '語法參考'],
    imageUrl: './charts/skt_grammar_complete.jpg',
    sections: [
      {
        headingEn: 'How to Use This Master Wall Chart',
        headingZh: '全景語法掛圖使用導覽',
        paragraphs: [
          {
            source:
              'This single-sheet reference condenses the entire core morphology of Classical Sanskrit: vowel & consonant declension endings, thematic & athematic verb personal endings, external/internal sandhi matrices, and participial suffixes.',
            translation:
              '本掛圖將古典梵語核心形態學濃縮於單張高清圖表：元音與輔音名詞變格詞尾、主題／無主題動詞人稱詞尾、內外連音矩陣及各類分詞後綴。上方可直接縮放原圖對照查閱。',
          },
        ],
      },
    ],
  });

  const chartCerebralDoc = makeDocFromSections({
    id: 'chart-stenzler-cerebralisation',
    title: 'Stenzler §45–47 梵語捲舌化規律圖 · Cerebralisations-Gesetz (ṇ / ṣ)',
    authors: 'Adolf Friedrich Stenzler (Elementarbuch der Sanskrit-Sprache)',
    citation: 'Stenzler §45–47 Cerebralisations-Gesetz (n → ṇ & s → ṣ / RUKI rule).',
    sourceLang: 'de',
    category: 'chart',
    originType: 'image',
    folderId: READER_FOLDER_IDS.CHARTS_REF,
    sortOrder: 2,
    tags: ['梵語', '語法參考'],
    imageUrl: './charts/cerebralisations_gesetz.jpg',
    sections: [
      {
        headingEn: 'Internal Retroflexion Rules (ṇatva & ṣatva)',
        headingZh: '詞內捲舌化兩大鐵律（n → ṇ 與 s → ṣ）',
        paragraphs: [
          {
            source:
              '1. **ṇatva (n → ṇ)**: Within the same word, dental `n` becomes retroflex `ṇ` when preceded by `ṛ, ṝ, r, ṣ` and followed by a vowel, `n, m, y, v`, provided no palatal, retroflex, or dental consonant intervenes.\n2. **ṣatva / RUKI Rule (s → ṣ)**: Dental `s` becomes retroflex `ṣ` after any vowel other than `a/ā`, or after `k` or `r`, unless followed by `r` or standing at word-final position.',
            translation:
              '1. **ṇatva（n → ṇ）**：同一詞內，齒鼻音 `n` 前方出現 `ṛ / ṝ / r / ṣ` 且後方接元音或 `n, m, y, v`，中間沒有被顎音、捲舌音或齒音阻斷時，一律捲舌化為 `ṇ`（如 *rāmāṇām*）。\n2. **ṣatva / RUKI 律（s → ṣ）**：齒擦音 `s` 位於非 `a/ā` 元音、或 `k / r` 之後（且非詞尾、不接 `r`）時，捲舌化為 `ṣ`（如 *agneṣu*、*vākṣu*）。',
          },
        ],
      },
    ],
  });

  return [
    columbiaDoc,
    ubcDoc,
    learnSanskritDoc,
    tibetanOnlineHubDoc,
    chartCompleteDoc,
    chartCerebralDoc,
  ];
}
