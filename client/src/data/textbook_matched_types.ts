/**
 * Unified Schema for Textbook-Matched Examples, Readings & Exercises
 * Paired Directly with Lesson Knowledge Points across ALL Prakriyā Tracks.
 */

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
  /** Which grammarBlock (0-based index) inside the lesson this example directly illustrates */
  grammarBlockIndex: number;
  /** Textbook key from SOURCE_CATALOG */
  source: string;
  /** Exact chapter / section / page citation, e.g. "北塔 L1 p.50" */
  sourceRef: string;
  /** Optional override docId (defaults to SOURCE_TO_READER_DOC[source]) */
  readerDocId?: string;
  /** Optional PDF page number for 1-click jump into Textbook Reader */
  readerPage?: number;
  /** Original Devanāgarī or Tibetan Unicode */
  script: string;
  /** IAST or EWTS Wylie / Lhasa phonetic transcription */
  translit: string;
  /** Clear Traditional Chinese translation */
  translationZh: string;
  /** Step-by-step grammatical breakdown explicitly tied to the knowledge point */
  analysisZh: string;
}

export interface MatchedTextbookReading {
  id: string;
  source: string;
  sourceRef: string;
  readerDocId?: string;
  readerPage?: number;
  titleZh: string;
  /** Which knowledge points in this lesson appear in this reading passage */
  linkedTopics: string[];
  /** Raw \num / \ex / \gla / \glb / \glc / \ft Leipzig Gloss block */
  rawGloss: string;
  /** Detailed knowledge-point-integrated grammatical & philological walkthrough */
  walkthroughZh: string;
  /** Optional Sanskrit ↔ Tibetan parallel */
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
  /** Exact answer string (for mcq, matches one of options; for open exercises, short summary) */
  answer: string;
  /** Optional target-script model answer (for open translation/transformation exercises) */
  answerScript?: string;
  answerTranslit?: string;
  /** Step-by-step grammatical explanation tying the answer back to the chapter's knowledge point */
  explanationZh: string;
}

export interface UnitTextbookBundle {
  unitId: string;
  examples: MatchedKnowledgeExample[];
  readings: MatchedTextbookReading[];
  exercises: MatchedTextbookExercise[];
}

export function resolveReaderDocId(source: string, explicitDocId?: string): string | undefined {
  return explicitDocId || SOURCE_TO_READER_DOC[source];
}
