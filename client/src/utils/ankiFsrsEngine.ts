/**
 * Anki-compatible FSRS-6 Spaced Repetition Engine for Prakriyā
 * Powered by open-spaced-repetition/ts-fsrs (MIT License) — the official TypeScript
 * implementation of Anki's Free Spaced Repetition Scheduler (FSRS-6).
 */
import {
  createEmptyCard,
  fsrs,
  FSRSVersion,
  generatorParameters,
  Rating,
  State,
  type Card,
  type Grade,
  type ReviewLog,
} from 'ts-fsrs';
import roadmapData from '../data/curriculum_roadmap.json';
import { getUnitTextbookBundle } from '../data/textbook_matched_index';
import type { TextbookVocabEntry } from '../data/textbook_matched_types';
import { fetchLocalState, saveLocalState } from './stateApi';
import { fetchUnitTextbookCorpus } from './textbookCorpusLoader';

export { Rating, State, FSRSVersion };
export type { Card, Grade, ReviewLog };

export type AnkiPillarId =
  | 'sanskrit'
  | 'classical_tibetan'
  | 'old_tibetan'
  | 'spoken_tibetan'
  | 'tangut'
  | 'zh_phon';

export interface AnkiPillarUnitMeta {
  id: string;
  unitNumber: number;
  titleZh: string;
  labelPrefix: string; // e.g. '第 01 課' or '第 01 章'
}

export interface AnkiPillarConfig {
  id: AnkiPillarId;
  nameZh: string;
  shortNameZh: string;
  scriptSample: string;
  scriptClass: string;
  scriptLang?: string;
  accentColor: string;
  accentSoft: string;
  subtitleZh: string;
  estimatedVocabCount: number;
  unitNoun: '課' | '章';
  units: AnkiPillarUnitMeta[];
}

function getTrackUnits(trackIds: string[], unitNoun: '課' | '章'): AnkiPillarUnitMeta[] {
  const tracks = roadmapData.tracks.filter((t) => trackIds.includes(t.id));
  const out: AnkiPillarUnitMeta[] = [];
  for (const t of tracks) {
    for (const u of t.units) {
      out.push({
        id: u.id,
        unitNumber: u.unitNumber,
        titleZh: u.titleZh,
        labelPrefix:
          t.id === 'sa_bo_bridge'
            ? `梵藏對勘 ${String(u.unitNumber).padStart(2, '0')}`
            : `第 ${String(u.unitNumber).padStart(2, '0')} ${unitNoun}`,
      });
    }
  }
  return out;
}

export const ANKI_PILLARS: Record<AnkiPillarId, AnkiPillarConfig> = {
  sanskrit: {
    id: 'sanskrit',
    nameZh: '梵語',
    shortNameZh: '梵語',
    scriptSample: 'संस्कृतम्',
    scriptClass: 'devanagari-text',
    scriptLang: 'sa',
    accentColor: 'var(--accent)',
    accentSoft: 'var(--accent-soft)',
    subtitleZh: 'Maurer 全兩冊・羅鴻講義分課全量詞卡（天城體 × IAST）',
    estimatedVocabCount: 3614,
    unitNoun: '課',
    units: getTrackUnits(['sanskrit_core'], '課'),
  },
  classical_tibetan: {
    id: 'classical_tibetan',
    nameZh: '古典藏語書面語',
    shortNameZh: '古典藏語',
    scriptSample: 'བོད་ཡིག་གསར་བཅད།',
    scriptClass: 'tib-uchen',
    scriptLang: 'bo',
    accentColor: 'var(--tibetan)',
    accentSoft: 'var(--tibetan-soft)',
    subtitleZh: 'Bialek 2022・Hahn・Bentor 及梵藏對勘全量詞卡（烏金體 × EWTS）',
    estimatedVocabCount: 3083,
    unitNoun: '課',
    units: getTrackUnits(['tibetan_classical', 'sa_bo_bridge'], '課'),
  },
  old_tibetan: {
    id: 'old_tibetan',
    nameZh: '古藏語（Bialek 2026）',
    shortNameZh: '古藏語',
    scriptSample: 'བོད་ཡིག་རྙིང་པ།',
    scriptClass: 'tib-dunhuang',
    scriptLang: 'bo',
    accentColor: '#a78bfa',
    accentSoft: 'rgba(167, 139, 250, 0.14)',
    subtitleZh: 'Bialek《Old Literary Tibetan》(2026) 全 20 章敦煌古藏文詞卡',
    estimatedVocabCount: 683,
    unitNoun: '章',
    units: getTrackUnits(['tibetan_old'], '章'),
  },
  spoken_tibetan: {
    id: 'spoken_tibetan',
    nameZh: '現代拉薩藏語口語',
    shortNameZh: '藏語口語',
    scriptSample: 'ལྷ་སའི་ཁ་སྐད།',
    scriptClass: 'tib-uchen',
    scriptLang: 'bo',
    accentColor: 'var(--emerald)',
    accentSoft: 'var(--success-soft)',
    subtitleZh: 'Samuels 全 15 課 × Tournadre MST 拉薩口語詞卡（含高低調與敬語）',
    estimatedVocabCount: 761,
    unitNoun: '課',
    units: getTrackUnits(['tibetan_lhasa'], '課'),
  },
  tangut: {
    id: 'tangut',
    nameZh: '西夏語',
    shortNameZh: '西夏語',
    scriptSample: '𗼇𗟲',
    scriptClass: 'tangut-text',
    scriptLang: 'txg',
    accentColor: 'var(--tangut)',
    accentSoft: 'var(--tangut-soft)',
    subtitleZh: '三部十二章全量核心詞卡（西夏字 × 龔煌城／李範文擬音與動詞幹交替）',
    estimatedVocabCount: 491,
    unitNoun: '章',
    units: getTrackUnits(['tangut_core'], '章'),
  },
  zh_phon: {
    id: 'zh_phon',
    nameZh: '漢語音韻學',
    shortNameZh: '漢語音韻',
    scriptSample: '切韻・廣韻',
    scriptClass: 'font-semibold',
    scriptLang: 'zh-Hant',
    accentColor: 'var(--phonology)',
    accentSoft: 'var(--phonology-soft)',
    subtitleZh: '《廣韻》聲韻調、重紐、古今音變律、上古三十部與《中原音韻》核心詞條卡',
    estimatedVocabCount: 454,
    unitNoun: '課',
    units: getTrackUnits(['chinese_phonology'], '課'),
  },
};

export const ANKI_PILLAR_ORDER: AnkiPillarId[] = [
  'sanskrit',
  'classical_tibetan',
  'old_tibetan',
  'spoken_tibetan',
  'tangut',
  'zh_phon',
];

export interface AnkiVocabCard {
  id: string;
  pillarId: AnkiPillarId;
  unitId: string;
  unitNumber: number;
  unitLabel: string;
  unitTitle: string;
  source: string;
  lessonGroup: string;
  script: string;
  translit: string;
  pos: string;
  posCategory: string;
  glossZh: string;
  glossEn?: string;
  notesZh?: string;
  readerPage?: number;
}

export interface SerializedFsrsCard {
  due: string;
  stability: number;
  difficulty: number;
  elapsed_days?: number;
  scheduled_days: number;
  learning_steps?: number;
  reps: number;
  lapses: number;
  state: number;
  last_review?: string;
}

export interface AnkiDeckSettings {
  requestRetention: 0.85 | 0.9 | 0.95;
  dailyNewLimit: 10 | 20 | 30 | 50 | 999;
  shuffleNew: boolean;
}

export interface AnkiPillarStore {
  cards: Record<string, SerializedFsrsCard>;
  buried: Record<string, string>; // cardId -> YYYY-MM-DD
  suspended: string[];
  dailyHistory: Record<string, { reviewed: number; newSeen: number; correct: number }>;
  settings: AnkiDeckSettings;
}

export type AnkiFsrsRootStore = Partial<Record<AnkiPillarId, AnkiPillarStore>>;

const STORAGE_KEY = 'prakriya_anki_fsrs_v1';

export const DEFAULT_DECK_SETTINGS: AnkiDeckSettings = {
  requestRetention: 0.9,
  dailyNewLimit: 20,
  shuffleNew: false,
};

export function getTodayKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function classifyPosCategory(pos?: string): string {
  const p = (pos || '').toLowerCase();
  if (!p) return '其他詞條';
  if (
    p.includes('v.') ||
    p.includes('verb') ||
    p.includes('動詞') ||
    p.includes('√') ||
    p.includes('root') ||
    p.includes('詞根') ||
    p.includes('cl.')
  ) {
    return '動詞與詞根';
  }
  if (
    p.includes('n.') ||
    p.includes('noun') ||
    p.includes('名詞') ||
    p.includes('m.') ||
    p.includes('f.') ||
    p.includes('nt.') ||
    p.includes('專名')
  ) {
    return '名詞與專名';
  }
  if (p.includes('adj') || p.includes('adv') || p.includes('形容') || p.includes('副詞')) {
    return '形容詞與副詞';
  }
  if (
    p.includes('pron') ||
    p.includes('part') ||
    p.includes('conj') ||
    p.includes('prep') ||
    p.includes('post') ||
    p.includes('ind.') ||
    p.includes('助詞') ||
    p.includes('代詞') ||
    p.includes('格') ||
    p.includes('虛詞') ||
    p.includes('繫詞')
  ) {
    return '虛詞・代詞・助詞';
  }
  return '術語・字例與其他';
}

export function createEmptyPillarStore(): AnkiPillarStore {
  return {
    cards: {},
    buried: {},
    suspended: [],
    dailyHistory: {},
    settings: { ...DEFAULT_DECK_SETTINGS },
  };
}

export function readRootFsrsStore(): AnkiFsrsRootStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') return parsed as AnkiFsrsRootStore;
  } catch {
    // ignore
  }
  return {};
}

export function readPillarStore(pillarId: AnkiPillarId): AnkiPillarStore {
  const root = readRootFsrsStore();
  const existing = root[pillarId];
  if (!existing || typeof existing !== 'object') return createEmptyPillarStore();
  return {
    cards: existing.cards && typeof existing.cards === 'object' ? existing.cards : {},
    buried: existing.buried && typeof existing.buried === 'object' ? existing.buried : {},
    suspended: Array.isArray(existing.suspended) ? existing.suspended : [],
    dailyHistory: existing.dailyHistory && typeof existing.dailyHistory === 'object' ? existing.dailyHistory : {},
    settings: {
      ...DEFAULT_DECK_SETTINGS,
      ...(existing.settings || {}),
    },
  };
}

let diskSyncTimer: ReturnType<typeof setTimeout> | null = null;

export function writePillarStore(pillarId: AnkiPillarId, nextStore: AnkiPillarStore): void {
  const root = readRootFsrsStore();
  root[pillarId] = nextStore;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(root));
  } catch {
    // quota fallback
  }
  if (diskSyncTimer) clearTimeout(diskSyncTimer);
  diskSyncTimer = setTimeout(() => {
    void saveLocalState({ ankiFsrs: root as Record<string, unknown> });
  }, 500);
}

let hydratedFromServer = false;

export async function hydrateFsrsFromLocalServer(): Promise<AnkiFsrsRootStore> {
  const local = readRootFsrsStore();
  if (hydratedFromServer) return local;
  hydratedFromServer = true;
  const serverState = await fetchLocalState();
  const remote = serverState?.ankiFsrs as AnkiFsrsRootStore | undefined;
  if (!remote || typeof remote !== 'object') return local;

  const merged: AnkiFsrsRootStore = { ...local };
  let changed = false;
  for (const pid of ANKI_PILLAR_ORDER) {
    const r = remote[pid];
    if (!r || typeof r !== 'object') continue;
    const l = merged[pid];
    if (!l) {
      merged[pid] = r;
      changed = true;
      continue;
    }
    const mergedCards: Record<string, SerializedFsrsCard> = { ...l.cards };
    for (const [cid, rc] of Object.entries(r.cards || {})) {
      const lc = mergedCards[cid];
      if (!lc) {
        mergedCards[cid] = rc;
        changed = true;
      } else {
        const lt = lc.last_review ? Date.parse(lc.last_review) : 0;
        const rt = rc.last_review ? Date.parse(rc.last_review) : 0;
        if (rt > lt) {
          mergedCards[cid] = rc;
          changed = true;
        }
      }
    }
    merged[pid] = {
      ...l,
      cards: mergedCards,
      dailyHistory: { ...(r.dailyHistory || {}), ...(l.dailyHistory || {}) },
    };
  }
  if (changed) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    } catch {
      // ignore
    }
  }
  return merged;
}

export function serializeCard(card: Card): SerializedFsrsCard {
  return {
    due: card.due instanceof Date ? card.due.toISOString() : String(card.due),
    stability: card.stability,
    difficulty: card.difficulty,
    scheduled_days: card.scheduled_days,
    learning_steps: card.learning_steps,
    reps: card.reps,
    lapses: card.lapses,
    state: card.state,
    last_review: card.last_review
      ? card.last_review instanceof Date
        ? card.last_review.toISOString()
        : String(card.last_review)
      : undefined,
  };
}

export function deserializeCard(raw: SerializedFsrsCard | undefined, now: Date = new Date()): Card {
  if (!raw) return createEmptyCard(now);
  const base = createEmptyCard(now);
  return {
    ...base,
    due: raw.due ? new Date(raw.due) : now,
    stability: typeof raw.stability === 'number' ? raw.stability : 0,
    difficulty: typeof raw.difficulty === 'number' ? raw.difficulty : 0,
    scheduled_days: typeof raw.scheduled_days === 'number' ? raw.scheduled_days : 0,
    learning_steps: typeof raw.learning_steps === 'number' ? raw.learning_steps : 0,
    reps: typeof raw.reps === 'number' ? raw.reps : 0,
    lapses: typeof raw.lapses === 'number' ? raw.lapses : 0,
    state: (raw.state ?? State.New) as State,
    last_review: raw.last_review ? new Date(raw.last_review) : undefined,
  };
}

export function createFsrsScheduler(settings: AnkiDeckSettings) {
  return fsrs(
    generatorParameters({
      request_retention: settings.requestRetention,
      enable_fuzz: true,
      enable_short_term: true,
    }),
  );
}

export function formatFsrsIntervalZh(due: Date, now: Date): string {
  const diffMs = Math.max(0, due.getTime() - now.getTime());
  const mins = Math.round(diffMs / 60000);
  if (mins < 1) return '< 1 分鐘';
  if (mins < 60) return `${mins} 分鐘`;
  const hours = diffMs / 3600000;
  if (hours < 24) return `${Math.round(hours)} 小時`;
  const days = diffMs / 86400000;
  if (days < 30) return `${Math.max(1, Math.round(days))} 天`;
  if (days < 365) {
    const months = days / 30;
    return `${months < 10 ? months.toFixed(1) : Math.round(months)} 個月`;
  }
  const years = days / 365;
  return `${years.toFixed(1)} 年`;
}

export function getCardStateLabelZh(state: State): { label: string; color: string; bg: string } {
  switch (state) {
    case State.New:
      return { label: '新卡', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.14)' };
    case State.Learning:
      return { label: '學習中', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.14)' };
    case State.Relearning:
      return { label: '重學中', color: '#f97316', bg: 'rgba(249, 115, 22, 0.14)' };
    case State.Review:
      return { label: '待複習', color: 'var(--emerald)', bg: 'var(--success-soft)' };
    default:
      return { label: '新卡', color: '#60a5fa', bg: 'rgba(96, 165, 250, 0.14)' };
  }
}

export interface PillarBadgeSummary {
  dueCount: number;
  learningCount: number;
  matureCount: number;
  studiedCount: number;
  reviewedToday: number;
  totalEstimate: number;
}

/**
 * Synchronous lightweight badge summary for Home & Syllabus CTA buttons
 */
export function getPillarBadgeSummary(pillarId: AnkiPillarId): PillarBadgeSummary {
  const cfg = ANKI_PILLARS[pillarId];
  const store = readPillarStore(pillarId);
  const now = Date.now();
  const today = getTodayKey();
  const suspendedSet = new Set(store.suspended);
  let dueCount = 0;
  let learningCount = 0;
  let matureCount = 0;
  let studiedCount = 0;

  for (const [cid, raw] of Object.entries(store.cards)) {
    if (suspendedSet.has(cid)) continue;
    if (store.buried[cid] === today) continue;
    studiedCount += 1;
    const dueMs = raw.due ? Date.parse(raw.due) : now;
    if (raw.state === State.Learning || raw.state === State.Relearning) {
      learningCount += 1;
      if (dueMs <= now + 20 * 60 * 1000) dueCount += 1;
    } else if (raw.state === State.Review) {
      if ((raw.scheduled_days || 0) >= 21) matureCount += 1;
      if (dueMs <= now) dueCount += 1;
    }
  }

  return {
    dueCount,
    learningCount,
    matureCount,
    studiedCount,
    reviewedToday: store.dailyHistory[today]?.reviewed || 0,
    totalEstimate: cfg.estimatedVocabCount,
  };
}

export function computeStreakDays(history: AnkiPillarStore['dailyHistory']): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i += 1) {
    const key = getTodayKey(cursor);
    const rec = history[key];
    if (rec && rec.reviewed > 0) {
      streak += 1;
    } else if (i === 0) {
      // allow streak to continue from yesterday if user hasn't started today yet
      cursor.setDate(cursor.getDate() - 1);
      continue;
    } else {
      break;
    }
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

const pillarCardsCache = new Map<AnkiPillarId, AnkiVocabCard[]>();

function vocabEntryToAnkiCard(
  v: TextbookVocabEntry,
  pillarId: AnkiPillarId,
  unit: AnkiPillarUnitMeta,
): AnkiVocabCard {
  return {
    id: `${pillarId}:${unit.id}:${v.id}`,
    pillarId,
    unitId: unit.id,
    unitNumber: unit.unitNumber,
    unitLabel: unit.labelPrefix,
    unitTitle: unit.titleZh,
    source: v.source || '',
    lessonGroup: v.lessonGroup || unit.labelPrefix,
    script: (v.script || '').trim(),
    translit: (v.translit || '').trim(),
    pos: (v.pos || '').trim(),
    posCategory: classifyPosCategory(v.pos),
    glossZh: (v.glossZh || v.glossEn || '').trim(),
    glossEn: v.glossEn?.trim() || undefined,
    notesZh: v.notesZh?.trim() || undefined,
    readerPage: v.readerPage,
  };
}

export async function loadPillarAnkiCards(pillarId: AnkiPillarId): Promise<AnkiVocabCard[]> {
  const cached = pillarCardsCache.get(pillarId);
  if (cached) return cached;

  const cfg = ANKI_PILLARS[pillarId];
  const bundles = await Promise.all(
    cfg.units.map(async (u) => {
      const staticBundle = getUnitTextbookBundle(u.id);
      const lazyBundle = await fetchUnitTextbookCorpus(u.id);
      const seenLocal = new Set<string>();
      const merged: TextbookVocabEntry[] = [];
      for (const item of [...(staticBundle?.vocab || []), ...(lazyBundle?.vocab || [])]) {
        if (!item.id || seenLocal.has(item.id)) continue;
        seenLocal.add(item.id);
        if (!item.script && !item.translit) continue;
        if (!item.glossZh && !item.glossEn) continue;
        merged.push(item);
      }
      return { unit: u, vocab: merged };
    }),
  );

  const cards: AnkiVocabCard[] = [];
  const seenGlobal = new Set<string>();
  for (const { unit, vocab } of bundles) {
    for (const v of vocab) {
      const card = vocabEntryToAnkiCard(v, pillarId, unit);
      if (seenGlobal.has(card.id)) continue;
      seenGlobal.add(card.id);
      cards.push(card);
    }
  }

  pillarCardsCache.set(pillarId, cards);
  return cards;
}

export interface AnkiQueueResult {
  learningQueue: AnkiVocabCard[];
  reviewQueue: AnkiVocabCard[];
  newQueue: AnkiVocabCard[];
  orderedQueue: AnkiVocabCard[];
  totalNewRemaining: number;
  matureCount: number;
  suspendedCount: number;
}

export function buildAnkiQueue(
  pool: AnkiVocabCard[],
  store: AnkiPillarStore,
  now: Date,
  extraNewQuota: number = 0,
): AnkiQueueResult {
  const today = getTodayKey(now);
  const suspendedSet = new Set(store.suspended);
  const learningDueNow: Array<{ card: AnkiVocabCard; dueMs: number }> = [];
  const learningUpcoming: Array<{ card: AnkiVocabCard; dueMs: number }> = [];
  const review: Array<{ card: AnkiVocabCard; dueMs: number }> = [];
  const newCards: AnkiVocabCard[] = [];
  let matureCount = 0;
  let suspendedCount = 0;

  const nowMs = now.getTime();
  // End of today for intra-day learning steps catch-up (20 min lookahead, Anki default learn-ahead limit)
  const learnAheadMs = nowMs + 20 * 60 * 1000;

  for (const c of pool) {
    if (suspendedSet.has(c.id)) {
      suspendedCount += 1;
      continue;
    }
    if (store.buried[c.id] === today) continue;

    const raw = store.cards[c.id];
    if (!raw || raw.state === State.New) {
      newCards.push(c);
      continue;
    }
    const dueMs = raw.due ? Date.parse(raw.due) : nowMs;
    if (raw.state === State.Learning || raw.state === State.Relearning) {
      if (dueMs <= nowMs) {
        learningDueNow.push({ card: c, dueMs });
      } else if (dueMs <= learnAheadMs) {
        learningUpcoming.push({ card: c, dueMs });
      }
    } else if (raw.state === State.Review) {
      if ((raw.scheduled_days || 0) >= 21) matureCount += 1;
      if (dueMs <= nowMs) {
        review.push({ card: c, dueMs });
      }
    }
  }

  learningDueNow.sort((a, b) => a.dueMs - b.dueMs);
  learningUpcoming.sort((a, b) => a.dueMs - b.dueMs);
  review.sort((a, b) => a.dueMs - b.dueMs);

  const orderedNew = store.settings.shuffleNew
    ? [...newCards].sort((a, b) => hashSeed(a.id + today) - hashSeed(b.id + today))
    : newCards;

  const newSeenToday = store.dailyHistory[today]?.newSeen || 0;
  const remainingNewBudget =
    store.settings.dailyNewLimit >= 999
      ? orderedNew.length
      : Math.max(0, store.settings.dailyNewLimit - newSeenToday) + extraNewQuota;

  const cappedNew = orderedNew.slice(0, remainingNewBudget);
  const learningQueue = [...learningDueNow, ...learningUpcoming].map((x) => x.card);
  const reviewQueue = review.map((x) => x.card);

  // Authentic Anki order: learning due RIGHT NOW -> due review -> new cards -> upcoming intra-day learning (learn-ahead)
  const orderedQueue = [
    ...learningDueNow.map((x) => x.card),
    ...reviewQueue,
    ...cappedNew,
    ...learningUpcoming.map((x) => x.card),
  ];

  return {
    learningQueue,
    reviewQueue,
    newQueue: cappedNew,
    orderedQueue,
    totalNewRemaining: newCards.length,
    matureCount,
    suspendedCount,
  };
}

function hashSeed(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i += 1) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/**
 * Generates 3 smart distractors from the same language (preferring same POS & distinct gloss)
 */
export function pickSmartDistractors(
  target: AnkiVocabCard,
  fullPool: AnkiVocabCard[],
  count: number = 3,
): AnkiVocabCard[] {
  const normGloss = (s: string) => s.replace(/[（(][^）)]*[）)]/g, '').trim().toLowerCase();
  const targetNorm = normGloss(target.glossZh);
  const targetScript = target.script.trim();

  const samePos: AnkiVocabCard[] = [];
  const otherPos: AnkiVocabCard[] = [];

  for (const c of fullPool) {
    if (c.id === target.id) continue;
    if (c.script.trim() === targetScript) continue;
    const g = normGloss(c.glossZh);
    if (!g || g === targetNorm) continue;
    if (c.posCategory === target.posCategory) {
      samePos.push(c);
    } else {
      otherPos.push(c);
    }
  }

  const pickRandom = (arr: AnkiVocabCard[], needed: number, usedGloss: Set<string>): AnkiVocabCard[] => {
    const copy = [...arr];
    const picked: AnkiVocabCard[] = [];
    while (copy.length > 0 && picked.length < needed) {
      const idx = Math.floor(Math.random() * copy.length);
      const [item] = copy.splice(idx, 1);
      const g = normGloss(item.glossZh);
      if (usedGloss.has(g)) continue;
      usedGloss.add(g);
      picked.push(item);
    }
    return picked;
  };

  const used = new Set<string>([targetNorm]);
  const res = pickRandom(samePos, count, used);
  if (res.length < count) {
    res.push(...pickRandom(otherPos, count - res.length, used));
  }
  return res;
}

/**
 * Export deck to Anki Desktop-compatible TSV (.txt) with Anki 23.10+ file headers
 */
export function exportDeckToAnkiTsv(cards: AnkiVocabCard[], pillar: AnkiPillarConfig): void {
  const clean = (s?: string) => (s || '').replace(/[\t\r\n]+/g, ' ').trim();
  const lines = [
    '#separator:tab',
    '#html:false',
    '#notetype:Basic',
    `#deck:Prakriya::${pillar.nameZh}`,
    '#tags column:6',
    '#columns:Front\tBack\tTransliteration\tPOS\tNotes\tTags',
  ];
  for (const c of cards) {
    const front = clean(c.script || c.translit);
    const back = clean(c.glossEn ? `${c.glossZh} / ${c.glossEn}` : c.glossZh);
    const translit = clean(c.translit);
    const pos = clean(c.pos);
    const notes = clean(
      [c.notesZh, c.source ? `[${c.source}${c.readerPage ? ` p.${c.readerPage}` : ''}]` : '']
        .filter(Boolean)
        .join(' '),
    );
    const tag = `prakriya ${pillar.id} ${c.unitId.replace(/\s+/g, '_')}`;
    lines.push([front, back, translit, pos, notes, tag].join('\t'));
  }

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Prakriya_${pillar.id}_Anki_Deck.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
