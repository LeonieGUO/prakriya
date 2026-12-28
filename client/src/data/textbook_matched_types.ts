/**
 * Unified Schema for Exhaustive Textbook-Matched Examples, Readings, Exercises & Unit Vocabularies
 * Paired Directly with Lesson Knowledge Points across ALL Six Prakriyā Learning Pillars.
 */

export type PillarScriptKind = 'sanskrit' | 'tibetan' | 'tangut' | 'zh_phon';

export const SOURCE_TO_READER_DOC: Record<string, string> = {
  Bandeng_SKT2025: 'book-sa-bandeng-2025',
  LuoHong: 'book-sa-luohong-yayan',
  YeShaoyong: 'book-sa-ye-shaoyong',
  AVG: 'book-sa-avg-basic',
  UBC: 'online-ubc-sanskrit',
  Columbia: 'online-columbia-sanskrit',
  Goldman: 'book-sa-goldman-devavani',
  Maurer: 'book-sa-maurer-vol1',
  MaurerVol2: 'book-sa-maurer-vol2',
  LittleRedBook: 'book-sa-little-red-book',
  Speijer: 'book-sa-speijer-syntax',
  Bialek2022: 'book-bo-bialek-2022',
  Bialek2026: 'book-bo-bialek-2026-old',
  Hahn: 'book-bo-hahn-en',
  HahnDe: 'book-bo-hahn-de',
  Bentor: 'book-bo-bentor-reader',
  Hill2000: 'book-bo-hill-verbinator',
  Tournadre: 'book-lh-tournadre',
  GawneHill2017: 'book-lh-gawne-hill',
  Samuels: 'book-lh-samuels',
  LhasaReader: 'book-lh-reader',
  ZhouJiwen: 'book-lh-zhou-jiwen',
};

export interface MatchedKnowledgeExample {
  id: string;
  /** Which grammarBlock (0-based index) inside the lesson this example illustrates (-1 or omitted = unit-level gallery) */
  grammarBlockIndex: number;
  /** Textbook key from SOURCE_CATALOG */
  source: string;
  /** Exact chapter / section / page citation, e.g. "Bialek 2022 L1 §1.3 p.42" */
  sourceRef: string;
  /** Original textbook lesson grouping pill, e.g. "Bialek L1", "Hahn L6", "Maurer L3" */
  lessonGroup?: string;
  /** Optional item numbering from the textbook, e.g. "(1)", "Ex. 12" */
  itemNumber?: string;
  /** Optional override docId (defaults to SOURCE_TO_READER_DOC[source]) */
  readerDocId?: string;
  /** Optional PDF page number for 1-click jump into Textbook Reader */
  readerPage?: number;
  /** Original Devanāgarī, Tibetan Unicode, Tangut Unicode, or Chinese characters */
  script: string;
  /** IAST, EWTS Wylie, Lhasa phonetic, Tangut reconstruction, or Middle/Old Chinese IPA */
  translit: string;
  /** Clear Modern Chinese translation */
  translationZh: string;
  /** Full Leipzig Interlinear Gloss block (\num / \ex / \gla / \glb / \glc / \ft) */
  rawGloss?: string;
  /** Dedicated original textbook author commentary / explanatory note */
  authorCommentaryZh?: string;
  /** Custom label for author commentary, e.g. "Maurer 原著詳解" / "Bialek 原著註釋" */
  authorCommentaryLabel?: string;
  /** Step-by-step grammatical breakdown explicitly tied to the knowledge point */
  analysisZh: string;
}

export interface MatchedTextbookReading {
  id: string;
  source: string;
  sourceRef: string;
  lessonGroup?: string;
  readerDocId?: string;
  readerPage?: number;
  titleZh: string;
  /** Which knowledge points in this lesson appear in this reading passage */
  linkedTopics: string[];
  /** Raw \num / \ex / \gla / \glb / \glc / \ft Leipzig Gloss block */
  rawGloss: string;
  /** Detailed knowledge-point-integrated grammatical & philological walkthrough */
  walkthroughZh: string;
  /** Dedicated original textbook author commentary */
  authorCommentaryZh?: string;
  authorCommentaryLabel?: string;
  /** Optional Sanskrit ↔ Tibetan / parallel text */
  parallelText?: {
    label: string;
    script: string;
    translit: string;
    isTibetan?: boolean;
  };
}

export type ExerciseKind =
  | 'mcq'
  | 'translate_to_zh'
  | 'translate_to_target'
  | 'transform'
  | 'sandhi'
  | 'parse';

export interface MatchedTextbookExercise {
  id: string;
  source: string;
  sourceRef: string;
  /** Original textbook lesson grouping pill, e.g. "Maurer Lesson 1", "Bialek Lesson 3", "Hahn Lesson 7" */
  lessonGroup?: string;
  /** Original exercise sentence number in the textbook, e.g. "1", "2", "15" */
  itemNumber?: string;
  readerDocId?: string;
  readerPage?: number;
  kind: ExerciseKind;
  /** Exact knowledge point drilled by this exercise */
  linkedTopicZh: string;
  promptZh: string;
  stimulusScript?: string;
  stimulusTranslit?: string;
  /** Present when kind === 'mcq' */
  options?: string[];
  /** Exact answer string (for mcq, matches one of options; for open exercises, Modern Chinese translation / model answer) */
  answer: string;
  /** Optional target-script model answer (for open translation/transformation exercises) */
  answerScript?: string;
  answerTranslit?: string;
  /** Full Leipzig Interlinear Gloss block (\num / \ex / \gla / \glb / \glc / \ft) for every exercise sentence */
  rawGloss?: string;
  /** Dedicated original textbook author's commentary on this exercise (e.g. Maurer's Commentary, Bialek's Notes, Hahn's Anmerkungen) */
  authorCommentaryZh?: string;
  /** Custom label for author commentary, e.g. "Maurer 原著詳解 (Commentary)" */
  authorCommentaryLabel?: string;
  /** Step-by-step grammatical explanation tying the answer back to the chapter's knowledge point */
  explanationZh: string;
}

export interface TextbookVocabEntry {
  id: string;
  source: string;
  /** Original textbook lesson label, e.g. "Maurer L1", "Bialek L1", "Hahn L7", "Samuels U1" */
  lessonGroup: string;
  /** Script headword (Devanāgarī, Tibetan Unicode, Tangut Unicode, or Chinese character/term) */
  script: string;
  /** Transliteration / phonetic reconstruction (IAST, Wylie, Lhasa IPA, Gong Tangut, MC/OC IPA) */
  translit: string;
  /** Part of speech / gender / verb class / rime group */
  pos?: string;
  /** Clear Traditional Chinese meaning */
  glossZh: string;
  /** Original English/German textbook gloss (when applicable) */
  glossEn?: string;
  /** Extra philological notes: verb stems (v1-v4), ablaut ΣA/ΣB, directional prefix, fanqie, cognates */
  notesZh?: string;
  readerPage?: number;
}

export interface UnitTextbookBundle {
  unitId: string;
  examples: MatchedKnowledgeExample[];
  readings: MatchedTextbookReading[];
  exercises: MatchedTextbookExercise[];
  vocab?: TextbookVocabEntry[];
}

export interface CorpusUnitSummary {
  examples: number;
  readings: number;
  exercises: number;
  vocab: number;
  sources: string[];
}

export interface CorpusManifest {
  generatedAt: string;
  units: Record<string, CorpusUnitSummary>;
}

export function resolveReaderDocId(source: string, explicitDocId?: string): string | undefined {
  return explicitDocId || SOURCE_TO_READER_DOC[source];
}
