/**
 * Unified Learning Progress & Exact-Position Resume Engine
 * Persists per-pillar last unit, last track, exact step/tab, per-unit visited steps,
 * preferred Tibetan script font, and Tibetan Step 0 (Script Studio) status in BOTH
 * localStorage (zero-latency startup) and local disk /api/state (data/prakriya_state.json).
 */
import roadmapData from '../data/curriculum_roadmap.json';
import { saveLocalState } from './stateApi';

export type ProgressPillarId =
  | 'sanskrit'
  | 'classical_tibetan'
  | 'old_tibetan'
  | 'spoken_tibetan'
  | 'tangut'
  | 'zh_phon';

export interface PillarProgressRecord {
  lastUnitId?: string;
  lastTrack?: string;
  lastStep?: string;
  lastStepLabel?: string;
  lastUnitNumber?: number;
  lastUnitTitle?: string;
  lastFont?: string;
  studioDone?: boolean;
  updatedAt?: string;
  unitSteps: Record<string, string[]>;
  unitLastStep: Record<string, string>;
}

export interface LearningProgressState {
  lastPillar?: ProgressPillarId;
  lastUpdatedAt?: string;
  pillars: Partial<Record<ProgressPillarId, PillarProgressRecord>>;
}

export const LEARNING_PROGRESS_KEY = 'prakriya_learning_progress_v1';
export const LEARNING_PROGRESS_EVENT = 'prakriya-learning-progress';

const ALL_PILLARS: ProgressPillarId[] = [
  'sanskrit',
  'classical_tibetan',
  'old_tibetan',
  'spoken_tibetan',
  'tangut',
  'zh_phon',
];

const PILLAR_TRACK_MAP: Record<ProgressPillarId, string[]> = {
  sanskrit: ['sanskrit_core'],
  classical_tibetan: ['tibetan_classical', 'sa_bo_bridge'],
  old_tibetan: ['tibetan_old'],
  spoken_tibetan: ['tibetan_lhasa'],
  tangut: ['tangut_core'],
  zh_phon: ['chinese_phonology'],
};

export const PILLAR_META: Record<
  ProgressPillarId,
  { nameZh: string; shortZh: string; unitNoun: '課' | '章'; accentColor: string }
> = {
  sanskrit: { nameZh: '梵語', shortZh: '梵語', unitNoun: '課', accentColor: 'var(--accent)' },
  classical_tibetan: { nameZh: '古典藏語書面語', shortZh: '古典藏語', unitNoun: '課', accentColor: 'var(--tibetan)' },
  old_tibetan: { nameZh: '古藏語（Bialek 2026）', shortZh: '古藏語', unitNoun: '章', accentColor: '#a78bfa' },
  spoken_tibetan: { nameZh: '現代拉薩藏語口語', shortZh: '藏語口語', unitNoun: '課', accentColor: 'var(--emerald)' },
  tangut: { nameZh: '西夏語', shortZh: '西夏語', unitNoun: '章', accentColor: 'var(--tangut)' },
  zh_phon: { nameZh: '漢語音韻學', shortZh: '漢語音韻', unitNoun: '課', accentColor: 'var(--phonology)' },
};

function createEmptyPillarRecord(): PillarProgressRecord {
  return {
    unitSteps: {},
    unitLastStep: {},
  };
}

function normalizePillarRecord(raw: unknown): PillarProgressRecord {
  if (!raw || typeof raw !== 'object') return createEmptyPillarRecord();
  const r = raw as Partial<PillarProgressRecord>;
  return {
    lastUnitId: typeof r.lastUnitId === 'string' ? r.lastUnitId : undefined,
    lastTrack: typeof r.lastTrack === 'string' ? r.lastTrack : undefined,
    lastStep: typeof r.lastStep === 'string' ? r.lastStep : undefined,
    lastStepLabel: typeof r.lastStepLabel === 'string' ? r.lastStepLabel : undefined,
    lastUnitNumber: typeof r.lastUnitNumber === 'number' ? r.lastUnitNumber : undefined,
    lastUnitTitle: typeof r.lastUnitTitle === 'string' ? r.lastUnitTitle : undefined,
    lastFont: typeof r.lastFont === 'string' ? r.lastFont : undefined,
    studioDone: Boolean(r.studioDone),
    updatedAt: typeof r.updatedAt === 'string' ? r.updatedAt : undefined,
    unitSteps: r.unitSteps && typeof r.unitSteps === 'object' ? { ...r.unitSteps } : {},
    unitLastStep: r.unitLastStep && typeof r.unitLastStep === 'object' ? { ...r.unitLastStep } : {},
  };
}

export function readLearningProgress(): LearningProgressState {
  try {
    const raw = localStorage.getItem(LEARNING_PROGRESS_KEY);
    if (!raw) return { pillars: {} };
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    const pillars: Partial<Record<ProgressPillarId, PillarProgressRecord>> = {};
    if (parsed?.pillars && typeof parsed.pillars === 'object') {
      for (const pid of ALL_PILLARS) {
        if (parsed.pillars[pid]) {
          pillars[pid] = normalizePillarRecord(parsed.pillars[pid]);
        }
      }
    }
    return {
      lastPillar: parsed?.lastPillar,
      lastUpdatedAt: parsed?.lastUpdatedAt,
      pillars,
    };
  } catch {
    return { pillars: {} };
  }
}

let diskSaveTimer: ReturnType<typeof setTimeout> | null = null;

function persistLearningProgress(next: LearningProgressState, syncDisk: boolean = true): void {
  try {
    localStorage.setItem(LEARNING_PROGRESS_KEY, JSON.stringify(next));
    window.dispatchEvent(new CustomEvent(LEARNING_PROGRESS_EVENT, { detail: next }));
  } catch {
    // ignore storage quota errors
  }
  if (syncDisk) {
    if (diskSaveTimer) clearTimeout(diskSaveTimer);
    diskSaveTimer = setTimeout(() => {
      void saveLocalState({ learningProgress: next as unknown as Record<string, unknown> });
    }, 350);
  }
}

export function recordStudyCheckpoint(params: {
  pillar: ProgressPillarId;
  unitId: string;
  track?: string;
  step?: string;
  stepLabel?: string;
  unitNumber?: number;
  unitTitle?: string;
  font?: string;
}): LearningProgressState {
  const nowIso = new Date().toISOString();
  const prev = readLearningProgress();
  const existing = normalizePillarRecord(prev.pillars[params.pillar]);

  const prevUnitSteps = Array.isArray(existing.unitSteps[params.unitId])
    ? existing.unitSteps[params.unitId]
    : [];
  const nextUnitSteps =
    params.step && !prevUnitSteps.includes(params.step)
      ? [...prevUnitSteps, params.step]
      : prevUnitSteps;

  const nextUnitLastStep = params.step
    ? { ...existing.unitLastStep, [params.unitId]: params.step }
    : existing.unitLastStep;

  // Visiting any Classical Tibetan lesson implies Step 0 (Script Studio) is already cleared/bypassed
  const studioDone =
    params.pillar === 'classical_tibetan' ? true : existing.studioDone;

  const updatedRecord: PillarProgressRecord = {
    ...existing,
    lastUnitId: params.unitId,
    lastTrack: params.track ?? existing.lastTrack,
    lastStep: params.step ?? existing.lastStep,
    lastStepLabel: params.stepLabel ?? existing.lastStepLabel,
    lastUnitNumber: params.unitNumber ?? existing.lastUnitNumber,
    lastUnitTitle: params.unitTitle ?? existing.lastUnitTitle,
    lastFont: params.font ?? existing.lastFont,
    studioDone,
    updatedAt: nowIso,
    unitSteps: {
      ...existing.unitSteps,
      [params.unitId]: nextUnitSteps,
    },
    unitLastStep: nextUnitLastStep,
  };

  const next: LearningProgressState = {
    lastPillar: params.pillar,
    lastUpdatedAt: nowIso,
    pillars: {
      ...prev.pillars,
      [params.pillar]: updatedRecord,
    },
  };

  persistLearningProgress(next, true);
  return next;
}

export function markTibetanStudioVisited(): LearningProgressState {
  const nowIso = new Date().toISOString();
  const prev = readLearningProgress();
  const existing = normalizePillarRecord(prev.pillars.classical_tibetan);
  if (existing.studioDone) return prev;
  const next: LearningProgressState = {
    ...prev,
    pillars: {
      ...prev.pillars,
      classical_tibetan: {
        ...existing,
        studioDone: true,
        updatedAt: existing.updatedAt || nowIso,
      },
    },
  };
  persistLearningProgress(next, true);
  return next;
}

export function mergeServerLearningProgress(remoteRaw: unknown): LearningProgressState {
  const local = readLearningProgress();
  if (!remoteRaw || typeof remoteRaw !== 'object') return local;
  const remote = remoteRaw as Partial<LearningProgressState>;
  const remotePillars = remote.pillars && typeof remote.pillars === 'object' ? remote.pillars : {};

  const mergedPillars: Partial<Record<ProgressPillarId, PillarProgressRecord>> = { ...local.pillars };
  let changed = false;

  for (const pid of ALL_PILLARS) {
    const r = remotePillars[pid] ? normalizePillarRecord(remotePillars[pid]) : null;
    const l = mergedPillars[pid] ? normalizePillarRecord(mergedPillars[pid]) : null;
    if (!r) continue;
    if (!l) {
      mergedPillars[pid] = r;
      changed = true;
      continue;
    }

    const rTime = r.updatedAt ? Date.parse(r.updatedAt) : 0;
    const lTime = l.updatedAt ? Date.parse(l.updatedAt) : 0;
    const primary = rTime > lTime ? r : l;
    const secondary = rTime > lTime ? l : r;

    // Union visited steps per unit
    const mergedUnitSteps: Record<string, string[]> = { ...secondary.unitSteps };
    for (const [uid, steps] of Object.entries(primary.unitSteps)) {
      const prevArr = Array.isArray(mergedUnitSteps[uid]) ? mergedUnitSteps[uid] : [];
      mergedUnitSteps[uid] = Array.from(new Set([...prevArr, ...(Array.isArray(steps) ? steps : [])]));
    }

    mergedPillars[pid] = {
      ...secondary,
      ...primary,
      studioDone: Boolean(l.studioDone || r.studioDone),
      unitSteps: mergedUnitSteps,
      unitLastStep: { ...secondary.unitLastStep, ...primary.unitLastStep },
    };
    if (rTime > lTime || Object.keys(mergedUnitSteps).length !== Object.keys(l.unitSteps).length) {
      changed = true;
    }
  }

  const rTop = remote.lastUpdatedAt ? Date.parse(remote.lastUpdatedAt) : 0;
  const lTop = local.lastUpdatedAt ? Date.parse(local.lastUpdatedAt) : 0;
  const next: LearningProgressState = {
    lastPillar: rTop > lTop ? remote.lastPillar || local.lastPillar : local.lastPillar || remote.lastPillar,
    lastUpdatedAt: rTop > lTop ? remote.lastUpdatedAt : local.lastUpdatedAt || remote.lastUpdatedAt,
    pillars: mergedPillars,
  };

  if (changed) {
    persistLearningProgress(next, false);
  }
  return next;
}

export function getUnitVisitedSteps(
  progress: LearningProgressState,
  pillar: ProgressPillarId,
  unitId: string,
): string[] {
  const rec = progress.pillars[pillar];
  if (!rec || !rec.unitSteps) return [];
  const arr = rec.unitSteps[unitId];
  return Array.isArray(arr) ? arr : [];
}

export function getUnitLastStep(
  progress: LearningProgressState,
  pillar: ProgressPillarId,
  unitId: string,
): string | undefined {
  return progress.pillars[pillar]?.unitLastStep?.[unitId];
}

export interface PillarResumeTarget {
  pillar: ProgressPillarId;
  unitId: string;
  track?: string;
  step?: string;
  stepLabel?: string;
  unitNumber: number;
  unitTitle: string;
  shouldOpenStudio?: boolean;
  hasInProgressResume: boolean;
  ctaLabel: string;
  resumeSubLabel?: string;
  updatedAt?: string;
}

function getPillarUnitsWithTrack(pillar: ProgressPillarId) {
  const trackIds = PILLAR_TRACK_MAP[pillar];
  const out: Array<{ id: string; unitNumber: number; titleZh: string; trackId: string }> = [];
  for (const tid of trackIds) {
    const tr = roadmapData.tracks.find((t) => t.id === tid);
    if (!tr) continue;
    for (const u of tr.units) {
      out.push({ id: u.id, unitNumber: u.unitNumber, titleZh: u.titleZh, trackId: tid });
    }
  }
  return out;
}

/**
 * Resolves the exact resume point for a pillar:
 * 1. If the user has a saved `lastUnitId` that is NOT yet marked completed, resume RIGHT THERE (exact unit + step!).
 * 2. If `lastUnitId` WAS marked completed, advance to the next uncompleted unit right after it.
 * 3. If the user has completed some units (from before v2.17.0) with no checkpoint yet, pick the first uncompleted unit.
 * 4. Only if brand-new (never opened any unit and never completed any) start at Step 0 / Unit 1.
 */
export function resolvePillarResume(
  pillar: ProgressPillarId,
  completedUnits: string[],
  progress: LearningProgressState = readLearningProgress(),
): PillarResumeTarget {
  const meta = PILLAR_META[pillar];
  const units = getPillarUnitsWithTrack(pillar);
  const completedSet = new Set(completedUnits);
  const rec = progress.pillars[pillar];
  const doneCount = units.filter((u) => completedSet.has(u.id)).length;

  const lastUnit = rec?.lastUnitId ? units.find((u) => u.id === rec.lastUnitId) : undefined;

  // Case 1: User has an active in-progress unit they were reading (NOT yet marked completed)
  if (lastUnit && !completedSet.has(lastUnit.id)) {
    const step = rec?.lastStep || rec?.unitLastStep?.[lastUnit.id];
    const stepSuffix = rec?.lastStepLabel ? ` · ${rec.lastStepLabel}` : '';
    const numStr = String(lastUnit.unitNumber).padStart(2, '0');
    const cleanTitle = lastUnit.titleZh.replace(/^第 \d+ [課章] · /, '');
    const prefix =
      lastUnit.trackId === 'sa_bo_bridge'
        ? `梵藏對勘第 ${numStr} 課`
        : `第 ${numStr} ${meta.unitNoun}`;
    return {
      pillar,
      unitId: lastUnit.id,
      track: lastUnit.trackId,
      step,
      stepLabel: rec?.lastStepLabel,
      unitNumber: lastUnit.unitNumber,
      unitTitle: cleanTitle,
      hasInProgressResume: true,
      ctaLabel: `接續${prefix}${stepSuffix}`,
      resumeSubLabel: `上次學到：${prefix} · ${cleanTitle}${stepSuffix}`,
      updatedAt: rec?.updatedAt,
    };
  }

  // Case 2: Classical Tibetan brand-new user who hasn't visited studio or any unit
  if (pillar === 'classical_tibetan' && doneCount === 0 && !lastUnit && !rec?.studioDone) {
    const first = units[0];
    return {
      pillar,
      unitId: first?.id || 'bo-cl-u01',
      track: 'tibetan_classical',
      unitNumber: 1,
      unitTitle: first?.titleZh || '古典藏語語法基礎',
      shouldOpenStudio: true,
      hasInProgressResume: false,
      ctaLabel: '從字母與書體開始',
    };
  }

  // Case 3: Pick next uncompleted unit (preferring the one right after lastUnit if lastUnit was just finished)
  let nextUnit = units.find((u) => !completedSet.has(u.id)) || units[0];
  if (lastUnit && completedSet.has(lastUnit.id)) {
    const idx = units.findIndex((u) => u.id === lastUnit.id);
    if (idx >= 0 && idx + 1 < units.length && !completedSet.has(units[idx + 1].id)) {
      nextUnit = units[idx + 1];
    }
  }

  const numStr = String(nextUnit?.unitNumber || 1).padStart(2, '0');
  const cleanTitle = (nextUnit?.titleZh || '').replace(/^第 \d+ [課章] · /, '');
  const isFresh = doneCount === 0 && !lastUnit;

  let ctaLabel: string;
  if (isFresh) {
    if (pillar === 'old_tibetan') ctaLabel = '從 Bialek 第 1 章開始';
    else if (pillar === 'spoken_tibetan') ctaLabel = '從口語第 1 課開始';
    else if (pillar === 'tangut') ctaLabel = '從西夏語第 1 章開始';
    else if (pillar === 'zh_phon') ctaLabel = '從音韻學第 1 課開始';
    else ctaLabel = `從第 01 ${meta.unitNoun}開始`;
  } else {
    const prefix =
      nextUnit?.trackId === 'sa_bo_bridge'
        ? `梵藏對勘第 ${numStr} 課`
        : `第 ${numStr} ${meta.unitNoun}`;
    ctaLabel = `繼續${prefix}`;
  }

  return {
    pillar,
    unitId: nextUnit?.id || units[0]?.id || '',
    track: nextUnit?.trackId,
    step: nextUnit ? rec?.unitLastStep?.[nextUnit.id] : undefined,
    unitNumber: nextUnit?.unitNumber || 1,
    unitTitle: cleanTitle,
    hasInProgressResume: Boolean(lastUnit || doneCount > 0),
    ctaLabel,
    resumeSubLabel:
      doneCount > 0
        ? `已完成 ${doneCount}/${units.length} ${meta.unitNoun} · 下一站：第 ${numStr} ${meta.unitNoun}`
        : rec?.studioDone && pillar === 'classical_tibetan'
          ? '已完成第 0 步字母入門 · 建議直接進入第 01 課'
          : undefined,
    updatedAt: rec?.updatedAt,
  };
}

export function formatRelativeTimeZh(iso?: string): string {
  if (!iso) return '';
  const ts = Date.parse(iso);
  if (!Number.isFinite(ts)) return '';
  const diffSec = Math.max(0, Math.floor((Date.now() - ts) / 1000));
  if (diffSec < 60) return '剛剛';
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins} 分鐘前`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} 小時前`;
  const days = Math.floor(hours / 24);
  if (days === 1) return '昨天';
  if (days < 30) return `${days} 天前`;
  const months = Math.floor(days / 30);
  return `${months} 個月前`;
}
