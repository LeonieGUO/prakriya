import type { TibetanLessonContent } from './tibetan_lessons_content';
import { SPOKEN_TIBETAN_LESSONS_PART1 } from './spoken_tibetan_lessons_part1';
import { SPOKEN_TIBETAN_LESSONS_PART2 } from './spoken_tibetan_lessons_part2';
import { SPOKEN_TIBETAN_LESSONS_PART3 } from './spoken_tibetan_lessons_part3';

/**
 * Complete 15-Unit Colloquial Standard Tibetan Lessons (Modularized across Parts 1–3)
 * Systematically synthesized from all five primary Lhasa Tibetan textbooks:
 *   1. Jonathan Samuels, "Colloquial Tibetan: The Complete Course for Beginners" (Routledge, 2014) Units 1–15 & Grammar Section
 *   2. Nicolas Tournadre & Sangda Dorje, "Manual of Standard Tibetan" (Snow Lion, 2005) L1–L41 & Appendices 1, 3, 6
 *   3. Lauren Gawne & Nathan W. Hill (eds.), "Evidential Systems of Tibetan Languages" (De Gruyter Mouton, 2017) Ch. 1–14
 *   4. 周季文《藏文拼音教材・拉薩音》（19 課）
 *   5. 《拉薩口語讀本》（17 課）
 *
 * Preserves the exact `SPOKEN_TIBETAN_SAMUELS_LESSONS` export contract and aligns grammarBlock indices 0/1/2
 * with `client/public/textbook_corpora/bo-lh-u01..15.json`.
 */
export const SPOKEN_TIBETAN_SAMUELS_LESSONS: Record<string, TibetanLessonContent> = {
  ...SPOKEN_TIBETAN_LESSONS_PART1,
  ...SPOKEN_TIBETAN_LESSONS_PART2,
  ...SPOKEN_TIBETAN_LESSONS_PART3,
};
