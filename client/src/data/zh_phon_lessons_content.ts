import { ZH_PHON_LESSONS_PART1, type ZhPhonLessonContent } from './zh_phon_lessons_part1';
import { ZH_PHON_LESSONS_PART2 } from './zh_phon_lessons_part2';

export type {
  ZhPhonBlock,
  ZhPhonDrill,
  ZhPhonExampleCard,
  ZhPhonLessonContent,
  ZhPhonTable,
} from './zh_phon_lessons_part1';

export const ZH_PHON_UNITS_CONTENT: Record<string, ZhPhonLessonContent> = {
  ...ZH_PHON_LESSONS_PART1,
  ...ZH_PHON_LESSONS_PART2,
};
