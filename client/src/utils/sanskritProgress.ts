/**
 * Unified Sanskrit Learning Path Progress & Single-Next-Action Resolver
 * Combines Step 0 (7 Devanāgarī Bootcamp stages) + 16 Core Sanskrit Lessons = 23 linear steps.
 */
import roadmapData from '../data/curriculum_roadmap.json';
import { BOOTCAMP_STAGES } from '../data/devanagari_bootcamp';
import { saveLocalState } from './stateApi';

export const BOOTCAMP_STORAGE_KEY = 'prakriya_devanagari_bootcamp_v1';

export const SANSKRIT_CORE_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];

export function readClearedBootcampStages(): string[] {
  try {
    const raw = localStorage.getItem(BOOTCAMP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
  } catch {
    // ignore
  }
  return [];
}

export function writeClearedBootcampStages(ids: string[]): void {
  try {
    localStorage.setItem(BOOTCAMP_STORAGE_KEY, JSON.stringify(ids));
    window.dispatchEvent(new CustomEvent('prakriya-bootcamp-progress', { detail: ids }));
  } catch {
    // ignore
  }
  void saveLocalState({ sanskritBootcampCleared: ids });
}

export interface SanskritNextAction {
  kind: 'bootcamp' | 'lesson';
  stepNumber: number; // 1..23
  totalSteps: number; // 23
  bootcampDoneCount: number;
  bootcampTotal: number;
  lessonDoneCount: number;
  lessonTotal: number;
  overallDoneCount: number;
  overallPct: number;
  // Target details
  bootcampStageIndex?: number;
  bootcampStageTitle?: string;
  lessonUnitId?: string;
  lessonUnitNumber?: number;
  lessonTitleZh?: string;
  // Crisp human-readable CTA labels
  ctaLabel: string;
  shortHint: string;
}

export function resolveSanskritNextAction(
  completedUnits: string[],
  clearedBootcampIds: string[] = readClearedBootcampStages(),
): SanskritNextAction {
  const bootcampTotal = BOOTCAMP_STAGES.length; // 7
  const lessonTotal = SANSKRIT_CORE_UNITS.length; // 16
  const totalSteps = bootcampTotal + lessonTotal; // 23

  const clearedBootcampSet = new Set(clearedBootcampIds);
  const completedUnitSet = new Set(completedUnits);

  const bootcampDoneCount = BOOTCAMP_STAGES.filter((s) => clearedBootcampSet.has(s.id)).length;
  const lessonDoneCount = SANSKRIT_CORE_UNITS.filter((u) => completedUnitSet.has(u.id)).length;
  const overallDoneCount = bootcampDoneCount + lessonDoneCount;
  const overallPct = Math.round((overallDoneCount / Math.max(1, totalSteps)) * 100);

  // If the learner hasn't finished all 7 Devanāgarī Bootcamp stages AND hasn't already moved into lessons,
  // guide them smoothly through the exact next Bootcamp stage first.
  const nextBootcampIdx = BOOTCAMP_STAGES.findIndex((s) => !clearedBootcampSet.has(s.id));
  if (nextBootcampIdx >= 0 && lessonDoneCount === 0) {
    const st = BOOTCAMP_STAGES[nextBootcampIdx];
    return {
      kind: 'bootcamp',
      stepNumber: nextBootcampIdx + 1,
      totalSteps,
      bootcampDoneCount,
      bootcampTotal,
      lessonDoneCount,
      lessonTotal,
      overallDoneCount,
      overallPct,
      bootcampStageIndex: nextBootcampIdx,
      bootcampStageTitle: st.shortTitle,
      ctaLabel:
        bootcampDoneCount === 0
          ? `第 1 步：開始學「${st.shortTitle}」`
          : `繼續第 ${st.num} 步：${st.shortTitle}`,
      shortHint: `字母發音入門（${bootcampDoneCount}/${bootcampTotal}）· 先學 ${st.shortTitle}`,
    };
  }

  // Otherwise guide directly to the next incomplete core lesson (1..16)
  const nextLessonIdx = SANSKRIT_CORE_UNITS.findIndex((u) => !completedUnitSet.has(u.id));
  const targetLesson = nextLessonIdx >= 0 ? SANSKRIT_CORE_UNITS[nextLessonIdx] : SANSKRIT_CORE_UNITS[0];
  const stepNum = bootcampTotal + (nextLessonIdx >= 0 ? nextLessonIdx + 1 : 1);

  return {
    kind: 'lesson',
    stepNumber: stepNum,
    totalSteps,
    bootcampDoneCount,
    bootcampTotal,
    lessonDoneCount,
    lessonTotal,
    overallDoneCount,
    overallPct,
    lessonUnitId: targetLesson.id,
    lessonUnitNumber: targetLesson.unitNumber,
    lessonTitleZh: targetLesson.titleZh,
    ctaLabel: `繼續正課第 ${String(targetLesson.unitNumber).padStart(2, '0')} 課：${targetLesson.titleZh}`,
    shortHint: `正課進度（${lessonDoneCount}/${lessonTotal}）· 第 ${String(targetLesson.unitNumber).padStart(2, '0')} 課`,
  };
}
