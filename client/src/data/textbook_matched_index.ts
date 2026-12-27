import { TEXTBOOK_MATCHED_SANSKRIT_1 } from './textbook_matched_sanskrit_1';
import { TEXTBOOK_MATCHED_SANSKRIT_2 } from './textbook_matched_sanskrit_2';
import { TEXTBOOK_MATCHED_TIBETAN_CLASSICAL } from './textbook_matched_tibetan_classical';
import { TEXTBOOK_MATCHED_TIBETAN_OTHER } from './textbook_matched_tibetan_other';
import type { UnitTextbookBundle } from './textbook_matched_types';

export * from './textbook_matched_types';

export const ALL_UNIT_TEXTBOOK_BUNDLES: Record<string, UnitTextbookBundle> = {
  ...TEXTBOOK_MATCHED_SANSKRIT_1,
  ...TEXTBOOK_MATCHED_SANSKRIT_2,
  ...TEXTBOOK_MATCHED_TIBETAN_CLASSICAL,
  ...TEXTBOOK_MATCHED_TIBETAN_OTHER,
};

export function getUnitTextbookBundle(unitId: string): UnitTextbookBundle | undefined {
  return ALL_UNIT_TEXTBOOK_BUNDLES[unitId];
}
