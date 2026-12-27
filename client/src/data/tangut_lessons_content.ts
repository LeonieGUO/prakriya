import { TANGUT_LESSONS_PART1, type TangutLessonContent } from './tangut_lessons_part1';
import { TANGUT_LESSONS_PART2 } from './tangut_lessons_part2';

export type {
  TangutDrill,
  TangutGrammarBlock,
  TangutLessonContent,
  TangutParadigmTable,
  TangutReading,
} from './tangut_lessons_part1';

export const TANGUT_UNITS_CONTENT: Record<string, TangutLessonContent> = {
  ...TANGUT_LESSONS_PART1,
  ...TANGUT_LESSONS_PART2,
};
