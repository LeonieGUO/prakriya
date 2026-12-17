/**
 * Prakriyā — Unified Dual-Language Master Lexicon & SRS Schema
 * Supports Sanskrit (sa), Tibetan across 3 diachronic/register layers (bo),
 * Master Bandeng MP3 audio bindings, Verbinator 4-stem Tibetan verbs,
 * and bidirectional Sanskrit-Tibetan philological cross-links.
 */

export type LanguageCode = 'sa' | 'bo';

export type SanskritPos =
  | 'noun'
  | 'adjective'
  | 'verb'
  | 'pronoun'
  | 'adverb'
  | 'indeclinable'
  | 'particle'
  | 'preverb'
  | 'suffix'
  | 'numeral'
  | 'conjunction';

export type TibetanPos =
  | 'noun'
  | 'verb'
  | 'adjective'
  | 'pronoun'
  | 'case_particle'
  | 'final_particle'
  | 'converbal_particle'
  | 'evidential_copula'
  | 'adverb'
  | 'numeral'
  | 'interjection';

export type TibetanRegister = 'old_tibetan' | 'classical_tibetan' | 'lhasa_spoken';

export interface SourceTag {
  /** e.g., "Maurer", "Bandeng", "Goldman", "LuoHong", "Bialek2022", "Bialek2026", "Tournadre", "Hill2000" */
  book: string;
  /** e.g., "L1", "Ch. 4", "§12.3", "p. 58" */
  location: string;
  page?: number;
}

export interface AudioBinding {
  /** Relative URL under /audio/bandeng/ or /audio/tibetan/ */
  src: string;
  speaker: string;
  originalFilename?: string;
  durationSec?: number;
}

export interface SanskritVerbInfo {
  rootIast: string;
  rootDevanagari: string;
  /** Pāṇinian gaṇa 1..10 */
  ganas: number[];
  /** Parasmaipada (P), Ātmanepada (Ā), Ubhayapada (U) */
  pada?: 'P' | 'Ā' | 'U';
  /** seṭ / aniṭ / veṭ */
  itStatus?: 'seṭ' | 'aniṭ' | 'veṭ';
  /** Key attested forms: 3sg Present, PPP (-ta), Gerund (-tvā/-ya), Infinitive (-tum), Future, etc. */
  principalForms: Array<{
    label: string;
    iast: string;
    devanagari: string;
  }>;
}

export interface SanskritNominalInfo {
  stemEnding: string; // e.g., "-a", "-ā", "-i", "-u", "-ṛ", "-an", "-as", "-ant"
  genders: Array<'m' | 'f' | 'n'>;
  /** Reference paradigm ID from McComas Taylor Little Red Book / Ye Shaoyong */
  paradigmId?: string;
}

export interface TibetanVerbStems {
  present?: string;
  past?: string;
  future?: string;
  imperative?: string;
  presentWylie?: string;
  pastWylie?: string;
  futureWylie?: string;
  imperativeWylie?: string;
  /** Volitional / Controlled (tha dad pa) vs Non-volitional (tha mi dad pa) */
  volitionality?: 'controlled' | 'non_controlled' | 'mixed';
  /** Typical case frame e.g. "ERG + ABS", "ABS + DAT/ALL" */
  caseFrame?: string;
  hillVerbinatorRef?: string;
}

export interface TibetanDiachronicLayers {
  /** Old Tibetan orthography (da drag, myi/myed, reversed gigu, etc.) */
  oldTibetan?: {
    unicode: string;
    wylie: string;
    notes?: string;
  };
  /** Classical Tibetan literary standard */
  classical?: {
    unicode: string;
    wylie: string;
  };
  /** Modern Lhasa Spoken Tibetan */
  lhasaSpoken?: {
    unicode: string;
    phonetic: string;
    ipa?: string;
    tone: 'high' | 'low';
    aspiration?: 'aspirated' | 'unaspirated' | 'na';
    evidentialType?: 'egophoric' | 'factual' | 'testimonial' | 'sensory' | 'none';
    honorificEquivalentId?: string;
    honorificUnicode?: string;
    honorificWylie?: string;
  };
}

export interface LexiconEntry {
  id: string;
  language: LanguageCode;
  /** Primary display forms */
  devanagari?: string;
  iast?: string;
  tibetan?: string;
  wylie?: string;
  /** Diacritic-stripped lowercase key for fuzzy search */
  searchKey: string;
  pos: SanskritPos | TibetanPos;
  /** Bilingual scholarly definitions */
  glossZh: string;
  glossEn: string;
  morphologyBreakdown?: string;
  etymologyNotes?: string;
  /** Sanskrit-specific linguistic metadata */
  sanskritVerb?: SanskritVerbInfo;
  sanskritNominal?: SanskritNominalInfo;
  /** Tibetan-specific linguistic metadata */
  tibetanRegisters?: TibetanRegister[];
  tibetanLayers?: TibetanDiachronicLayers;
  tibetanVerb?: TibetanVerbStems;
  /** Bidirectional Mahāvyutpatti-style Sanskrit <-> Tibetan philological bridge */
  crossLingualLinks?: Array<{
    targetEntryId?: string;
    targetLanguage: LanguageCode;
    targetScript: string;
    targetTranslit: string;
    note?: string;
  }>;
  /** Curriculum & source provenance */
  unitIds: string[];
  sourceTags: SourceTag[];
  audio?: AudioBinding[];
  exampleIds?: string[];
  isAdditional?: boolean;
}

/** LocalStorage / IndexedDB SRS state per lexicon entry or script card */
export interface SrsCardProgress {
  cardId: string;
  deckType: 'lexicon_sa' | 'lexicon_bo' | 'devanagari' | 'tibetan_script_ume_khyug';
  easeFactor: number;
  intervalDays: number;
  repetitions: number;
  nextReviewIso: string;
  lastReviewedIso?: string;
  lapses: number;
}
