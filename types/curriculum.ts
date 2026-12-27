/**
 * Prakriyā — Unified Curriculum, Lesson Unit, Audio Shadowing,
 * Leipzig Glossing, Speijer Syntax Deep-Dive & Tibetan Ume/Khyug Script Studio Schema.
 */

export type TrackId =
  | 'sanskrit_core'
  | 'tibetan_classical'
  | 'tibetan_old'
  | 'tibetan_lhasa'
  | 'tibetan_scripts'
  | 'sa_bo_bridge'
  | 'tangut_core'
  | 'chinese_phonology';

export type LessonTabId =
  | 'overview'
  | 'phonetics_sandhi'
  | 'grammar_paradigms'
  | 'vocabulary'
  | 'readings_gloss'
  | 'drills_syntax';

export interface TextbookMappingBadge {
  source:
    | 'Maurer'
    | 'Goldman'
    | 'AVG'
    | 'Bandeng_SKT2025'
    | 'LuoHong'
    | 'YeShaoyong'
    | 'LittleRedBook'
    | 'Speijer'
    | 'UBC'
    | 'Columbia'
    | 'Bialek2022'
    | 'Bialek2026'
    | 'Hahn'
    | 'Bentor'
    | 'Hill2000'
    | 'Tournadre'
    | 'Samuels'
    | 'GawneHill2017'
    | 'LhasaReader'
    | 'Solonin2026'
    | 'Beaudoin2024'
    | 'Jacques2014'
    | 'LaiEtAl2020'
    | 'Gong2025'
    | 'Ji2023'
    | 'Nishida1989'
    | 'Gao2025'
    | 'Zhang2022';
  label: string; // e.g., "L1–2", "Ch. 3 (pp. 45–62)", "§45–47"
  note?: string;
}

export interface SandhiRuleExample {
  id: string;
  category: 'vowel' | 'visarga' | 'consonant' | 'retroflexion' | 'tibetan_case_sandhi';
  ruleFormula: string; // e.g., "-aḥ + a- → -o ’-"
  ruleTitleZh: string;
  ruleTitleEn: string;
  leftIast: string;
  rightIast: string;
  resultIast: string;
  leftDevanagari?: string;
  rightDevanagari?: string;
  resultDevanagari?: string;
  explanationZh: string;
  explanationEn: string;
}

export interface ParadigmTableCell {
  formDevanagari?: string;
  formIast?: string;
  formTibetan?: string;
  formWylie?: string;
  /** Highlight morphological segments: stem | connector | ending */
  segments?: Array<{
    text: string;
    role: 'prefix' | 'stem' | 'connector' | 'ending' | 'augment';
  }>;
  audioSrc?: string;
}

export interface ParadigmTable {
  id: string;
  titleZh: string;
  titleEn: string;
  subtitle?: string;
  sourceRef?: string; // e.g., "Little Red Book #1 · 葉少勇 p.4"
  columns: string[];
  rows: Array<{
    rowLabelZh: string;
    rowLabelEn: string;
    cells: ParadigmTableCell[];
  }>;
}

export interface PaninianDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  role: 'root' | 'prefix' | 'vikarana' | 'suffix' | 'ending' | 'result' | 'karaka';
}

export interface LeipzigGlossSentence {
  id: string;
  num?: string;
  sourceRef?: string;
  /** Raw \ex / \gla / \glb / \glc / \ft format compatible with Vyutpatti GlossBlock.tsx */
  rawGlossBlock: string;
  devanagari?: string;
  iast?: string;
  tibetan?: string;
  wylie?: string;
  sandhiSplit?: string;
  translationZh: string;
  translationEn: string;
  audioSrc?: string;
  youtubeClipId?: string;
  grammarNotesZh?: string;
}

export interface YouTubeRecitationClip {
  id: string;
  titleZh: string;
  titleEn: string;
  videoId: string;
  startSeconds: number;
  endSeconds?: number;
  meter?: string; // e.g., "Anuṣṭubh (Śloka)", "Śārdūlavikrīḍita"
  tradition?: string;
  verses: Array<{
    timeSec: number;
    devanagari: string;
    iast: string;
    translationZh: string;
  }>;
}

export interface SpeijerSyntaxCard {
  id: string;
  sections: string; // e.g., "Speijer §1–§4, §31–§35"
  titleZh: string;
  titleEn: string;
  summaryZh: string;
  summaryEn: string;
  classicExamples: Array<{
    devanagari: string;
    iast: string;
    sourceText: string; // e.g., "Pañcatantra", "Nala 1.30"
    translationZh: string;
    translationEn: string;
  }>;
}

export interface DrillItem {
  id: string;
  type:
    | 'sandhi_join'
    | 'sandhi_split'
    | 'paradigm_fill'
    | 'morphology_parse'
    | 'script_decode'
    | 'translation_match'
    | 'tibetan_verb_stem'
    | 'evidential_choice';
  promptZh: string;
  promptEn: string;
  stimulusScript?: string;
  stimulusTranslit?: string;
  /** For Tibetan Ume/Khyug drills, forces specific calligraphic font class */
  stimulusFontStyle?: 'uchen' | 'ume_betsu' | 'ume_tsugring' | 'khyug_yig' | 'drutsa';
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  hintZh?: string;
  explanationZh: string;
}

/** Dedicated schema for Tibetan Ume (dbu med) & Khyug yig (ʼkhyug yig) Script Recognition Studio */
export type TibetanScriptStyle = 'uchen' | 'ume_betsu' | 'ume_tsugring' | 'khyug_yig' | 'drutsa';

export interface TibetanSyllableAnatomy {
  id: string;
  unicode: string;
  wylie: string;
  lhasaPronunciation: string;
  tone: 'high' | 'low';
  tier: 'single_consonant' | 'vowel_sign' | 'stacked_head_sub' | 'complex_cluster' | 'old_tibetan_archaic' | 'contraction_bskungs_yig';
  parts: {
    prefix?: string;
    superscript?: string;
    root: string;
    subscript?: string;
    vowel?: string;
    suffix?: string;
    postSuffix?: string;
    isDaDrag?: boolean;
    isGiguInverse?: boolean;
  };
  /** Visual paleographic cues explaining how Ume / Khyug yig transforms this syllable */
  umeVisualNoteZh: string;
  khyugVisualNoteZh: string;
  commonConfusionWith?: string[];
  glossZh?: string;
  glossEn?: string;
}

export interface CurriculumUnit {
  id: string; // e.g., "sa-u01", "bo-cl-u01", "bo-sc-u01"
  track: TrackId;
  unitNumber: number;
  stage: 'foundation' | 'elementary' | 'intermediate' | 'advanced';
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  estimatedHours: number;
  objectivesZh: string[];
  objectivesEn: string[];
  sourceMappings: TextbookMappingBadge[];
  /** Unit-specific content (populated in Phase 3/4) */
  sandhiRules?: SandhiRuleExample[];
  paninianDiagrams?: Array<{
    titleZh: string;
    nodes: PaninianDiagramNode[];
    captionZh: string;
  }>;
  paradigmTables?: ParadigmTable[];
  vocabIds?: string[];
  readings?: LeipzigGlossSentence[];
  drills?: DrillItem[];
  speijerDeepDives?: SpeijerSyntaxCard[];
  youtubeClipIds?: string[];
  status: 'planned' | 'prototype' | 'complete';
}

export interface CurriculumRoadmap {
  project: 'Prakriyā';
  version: string;
  generatedAt: string;
  tracks: Array<{
    id: TrackId;
    titleZh: string;
    titleEn: string;
    descriptionZh: string;
    accentColor: string;
    units: CurriculumUnit[];
  }>;
}
