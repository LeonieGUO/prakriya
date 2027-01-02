/**
 * Complete Content for ALL 45 Tibetan & Sanskrit–Tibetan Bridge Units (Modularized):
 * - Classical Literary Tibetan (8 units: bo-cl-u01..u08) & Bridge (2 units: bridge-u01..u02) — Hahn, Bialek 2022, Bentor, Hill Verbinator 2000
 * - Old Literary Tibetan (20 chapters: bo-ot-u01..u20) — Joanna Bialek《Old Literary Tibetan》(Brill, 2026, Ch. 1–20)
 * - Modern Lhasa Spoken & Evidentiality (15 units: bo-lh-u01..u15) — Samuels U1–U15, Tournadre L1–41, Gawne & Hill 2017, Zhou Jiwen, Lhasa Reader
 */
import { CLASSICAL_TIBETAN_CORE_LESSONS } from './classical_tibetan_lessons';
import { OLD_TIBETAN_BIALEK_LESSONS } from './old_tibetan_lessons_bialek';
import { SPOKEN_TIBETAN_SAMUELS_LESSONS } from './spoken_tibetan_lessons_samuels';

export interface TibetanLessonTable {
  titleZh: string;
  sourceRef: string;
  headers: string[];
  rows: string[][];
}

export interface TibetanLessonGrammarBlock {
  titleZh: string;
  badge: string;
  bodyZh: string;
  pills?: string[];
  /** Optional paradigm/reference table(s) embedded directly inside this exact grammar topic */
  tables?: TibetanLessonTable[];
  /** Optional keywords/patterns used to route ONLY topic-relevant corpus examples into this section */
  exampleKeywords?: string[];
  /** Optional explicit fallback corpus grammarBlockIndex if the section maps to a specific corpus bucket */
  corpusBlockIndex?: number;
}

export interface TibetanLessonContent {
  unitId: string;
  grammarBlocks: TibetanLessonGrammarBlock[];
  tables?: TibetanLessonTable[];
  readings?: Array<{
    id: string;
    title: string;
    rawGloss: string;
    noteZh?: string;
    sanskritParallel?: { dev: string; iast: string };
  }>;
  drills: Array<{
    id: string;
    promptZh: string;
    stimulusTib?: string;
    options: string[];
    answer: string;
    explanationZh: string;
  }>;
}

export const TIBETAN_UNITS_CONTENT: Record<string, TibetanLessonContent> = {
  ...CLASSICAL_TIBETAN_CORE_LESSONS,
  ...OLD_TIBETAN_BIALEK_LESSONS,
  ...SPOKEN_TIBETAN_SAMUELS_LESSONS,
};
