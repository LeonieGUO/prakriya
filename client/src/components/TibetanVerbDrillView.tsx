import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  Check,
  CheckCircle2,
  Download,
  Eye,
  EyeOff,
  Flame,
  Grid,
  Layers,
  RotateCcw,
  Shuffle,
  Sparkles,
  Target,
  Undo2,
  XCircle,
} from 'lucide-react';
import {
  createEmptyCard,
  fsrs,
  FSRSVersion,
  generatorParameters,
  Rating,
  State,
  type Card,
  type Grade,
} from 'ts-fsrs';
import {
  CORE_36_TIBETAN_VERBS,
  VERB_DIMENSIONS,
  getStemDisplay,
  isNoImperative,
  matchTibetanStem,
  type TibetanCoreVerb,
  type VerbAutonomy,
  type VerbDimensionId,
  type VerbTransitivity,
} from '../data/tibetan_verbs_core36';
import verbinatorData from '../data/tibetan_verbinator.json';
import {
  formatFsrsIntervalZh,
  getCardStateLabelZh,
  getTodayKey,
  type SerializedFsrsCard,
} from '../utils/ankiFsrsEngine';
import { fetchLocalState, saveLocalState } from '../utils/stateApi';

type VerbStudioMode = 'matrix' | 'anki' | 'quiz' | 'table';
type VerbDeckId = 'core36' | 'extended';
type MatrixCueMode = 'present' | 'meaning' | 'random_stem';

interface VerbDimStats {
  attempts: number;
  correct: number;
}

interface TibetanVerbStore {
  cards: Record<string, SerializedFsrsCard>; // key = `${verbId}::${dimension}`
  dimStats: Record<VerbDimensionId, VerbDimStats>;
  dailyReviewed: Record<string, number>;
}

const VERB_STORAGE_KEY = 'prakriya_tibetan_verb_fsrs_v1';

function createEmptyDimStats(): Record<VerbDimensionId, VerbDimStats> {
  return {
    present: { attempts: 0, correct: 0 },
    perfective: { attempts: 0, correct: 0 },
    future: { attempts: 0, correct: 0 },
    imperative: { attempts: 0, correct: 0 },
    meaning: { attempts: 0, correct: 0 },
    autonomy: { attempts: 0, correct: 0 },
    transitivity: { attempts: 0, correct: 0 },
  };
}

function createEmptyVerbStore(): TibetanVerbStore {
  return {
    cards: {},
    dimStats: createEmptyDimStats(),
    dailyReviewed: {},
  };
}

function readVerbStore(): TibetanVerbStore {
  try {
    const raw = localStorage.getItem(VERB_STORAGE_KEY);
    if (!raw) return createEmptyVerbStore();
    const parsed = JSON.parse(raw) as Partial<TibetanVerbStore>;
    return {
      cards: parsed.cards && typeof parsed.cards === 'object' ? parsed.cards : {},
      dimStats: { ...createEmptyDimStats(), ...(parsed.dimStats || {}) },
      dailyReviewed: parsed.dailyReviewed && typeof parsed.dailyReviewed === 'object' ? parsed.dailyReviewed : {},
    };
  } catch {
    return createEmptyVerbStore();
  }
}

let verbSyncTimer: ReturnType<typeof setTimeout> | null = null;

function writeVerbStore(next: TibetanVerbStore): void {
  try {
    localStorage.setItem(VERB_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  if (verbSyncTimer) clearTimeout(verbSyncTimer);
  verbSyncTimer = setTimeout(() => {
    void saveLocalState({ ankiFsrs: { tibetan_verbs_v1: next } });
  }, 500);
}

function toFsrsCard(raw: SerializedFsrsCard | undefined, now: Date): Card {
  const base = createEmptyCard(now);
  if (!raw) return base;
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

function fromFsrsCard(card: Card): SerializedFsrsCard {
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

interface VerbinatorRaw {
  id: string;
  presentWylie: string;
  presentTib: string;
  pastWylie: string;
  pastTib: string;
  futureWylie: string;
  futureTib: string;
  impWylie: string;
  impTib: string;
  volitionality: string;
  transitivity: string;
  syntax: string;
  meaning: string;
}

function buildExtendedVerbs(): TibetanCoreVerb[] {
  const coreKeys = new Set(CORE_36_TIBETAN_VERBS.map((v) => v.presentWylie.replace(/[’ʼ]/g, "'")));
  const extra: TibetanCoreVerb[] = [];
  for (const r of verbinatorData.verbs as VerbinatorRaw[]) {
    if (r.volitionality !== 'voluntary' && r.volitionality !== 'involuntary') continue;
    if (r.transitivity !== 'transitive' && r.transitivity !== 'intransitive') continue;
    if (!r.presentTib || !r.pastTib || !r.futureTib || !r.meaning) continue;
    const wNorm = (r.presentWylie || '').replace(/[’ʼ]/g, "'");
    if (coreKeys.has(wNorm)) continue;
    const shortMean = r.meaning.split(';')[0].replace(/^1\.\s*/, '').trim().slice(0, 68);
    if (!shortMean) continue;
    const noImp = !r.impTib || r.impWylie === '—' || r.impWylie === '-' || r.impWylie === '–';
    extra.push({
      id: `tvext-${r.id}`,
      deck: 'verbinator',
      presentTib: r.presentTib,
      presentWylie: r.presentWylie,
      perfectiveTib: r.pastTib,
      perfectiveWylie: r.pastWylie,
      futureTib: r.futureTib,
      futureWylie: r.futureWylie,
      imperativeTib: noImp ? '–' : r.impTib,
      imperativeWylie: noImp ? '–' : r.impWylie,
      meaningEn: shortMean,
      meaningZh: shortMean,
      autonomy: r.volitionality === 'voluntary' ? 'aut' : 'het',
      transitivity: r.transitivity === 'transitive' ? 'TR' : 'INTR',
      syntax: r.syntax || undefined,
    });
  }
  return [...CORE_36_TIBETAN_VERBS, ...extra];
}

interface VerbDimCard {
  key: string;
  verb: TibetanCoreVerb;
  dim: VerbDimensionId;
  cueDim: 'present' | 'perfective' | 'future' | 'imperative';
}

interface MultiQuizItem {
  verb: TibetanCoreVerb;
  dim: VerbDimensionId;
  promptLabel: string;
  promptTib?: string;
  promptWylie?: string;
  promptSub?: string;
  options: Array<{ id: string; primary: string; secondary?: string; isTib?: boolean }>;
  correctId: string;
}

function exportTibetanVerbsTsv(verbs: TibetanCoreVerb[], label: string): void {
  const clean = (s?: string) => (s || '').replace(/[\t\r\n]+/g, ' ').trim();
  const lines = [
    '#separator:tab',
    '#html:false',
    '#notetype:Basic',
    `#deck:Prakriya::Classical_Tibetan_Verbs_${label}`,
    '#tags column:8',
    '#columns:Present\tPerfective\tFuture\tImperative\tMeaning\tAutonomy\tTransitivity\tTags',
  ];
  for (const v of verbs) {
    const p = `${clean(v.presentTib)} (${clean(v.presentWylie)})`;
    const perf = `${clean(v.perfectiveTib)} (${clean(v.perfectiveWylie)})`;
    const fut = `${clean(v.futureTib)} (${clean(v.futureWylie)})`;
    const imp = isNoImperative(v.imperativeWylie) ? '–' : `${clean(v.imperativeTib)} (${clean(v.imperativeWylie)})`;
    const mean = v.meaningZh === v.meaningEn ? clean(v.meaningEn) : `${clean(v.meaningZh)} / ${clean(v.meaningEn)}`;
    const aut = v.autonomyNoteZh ? `${v.autonomy}. (${clean(v.autonomyNoteZh)})` : `${v.autonomy}.`;
    const tr = v.transitivity;
    const tag = `prakriya tibetan_verb ${v.autonomy} ${v.transitivity}`;
    lines.push([p, perf, fut, imp, mean, aut, tr, tag].join('\t'));
  }
  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Prakriya_Tibetan_Verbs_${label}_Anki.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function TibetanVerbDrillView({
  fontCssClass = 'tib-uchen',
  embedded = false,
  onBackHome,
  onOpenClassicalSyllabus,
  onOpenVerbCenter,
}: {
  fontCssClass?: string;
  embedded?: boolean;
  onBackHome?: () => void;
  onOpenClassicalSyllabus?: () => void;
  onOpenVerbCenter?: () => void;
}) {
  const [mode, setMode] = useState<VerbStudioMode>('matrix');
  const [deckId, setDeckId] = useState<VerbDeckId>('core36');
  const [hideWylie, setHideWylie] = useState(false);
  const [store, setStore] = useState<TibetanVerbStore>(readVerbStore);

  // Hydrate from local server on mount
  useEffect(() => {
    void fetchLocalState().then((st) => {
      const remote = (st?.ankiFsrs as Record<string, unknown> | undefined)?.tibetan_verbs_v1 as
        | TibetanVerbStore
        | undefined;
      if (!remote || typeof remote !== 'object') return;
      setStore((prev) => {
        const mergedCards = { ...(remote.cards || {}), ...prev.cards };
        const next: TibetanVerbStore = {
          cards: mergedCards,
          dimStats: prev.dimStats,
          dailyReviewed: { ...(remote.dailyReviewed || {}), ...prev.dailyReviewed },
        };
        try {
          localStorage.setItem(VERB_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    });
  }, []);

  const persistStore = useCallback((updater: (prev: TibetanVerbStore) => TibetanVerbStore) => {
    setStore((prev) => {
      const next = updater(prev);
      writeVerbStore(next);
      return next;
    });
  }, []);

  const allExtendedVerbs = useMemo(() => buildExtendedVerbs(), []);
  const activeVerbs = useMemo(
    () => (deckId === 'core36' ? CORE_36_TIBETAN_VERBS : allExtendedVerbs),
    [deckId, allExtendedVerbs],
  );

  const scheduler = useMemo(
    () => fsrs(generatorParameters({ request_retention: 0.9, enable_fuzz: true, enable_short_term: true })),
    [],
  );

  const [nowTick, setNowTick] = useState<number>(() => Date.now());
  const now = useMemo(() => new Date(nowTick), [nowTick]);
  const todayKey = getTodayKey(now);
  const reviewedToday = store.dailyReviewed[todayKey] || 0;

  // ==================== MODE 1: FULL 7-DIMENSION MATRIX DRILL ====================
  const [matrixCueMode, setMatrixCueMode] = useState<MatrixCueMode>('present');
  const [matrixOrder, setMatrixOrder] = useState<string[]>(() =>
    CORE_36_TIBETAN_VERBS.map((v) => v.id),
  );
  const [matrixIdx, setMatrixIdx] = useState(0);
  const [matrixCueStem, setMatrixCueStem] = useState<'present' | 'perfective' | 'future' | 'imperative'>('present');

  // User inputs for Matrix Drill
  const [inPres, setInPres] = useState('');
  const [inPerf, setInPerf] = useState('');
  const [inFut, setInFut] = useState('');
  const [inImp, setInImp] = useState('');
  const [inImpNone, setInImpNone] = useState(false);
  const [inAut, setInAut] = useState<VerbAutonomy | null>(null);
  const [inTrans, setInTrans] = useState<VerbTransitivity | null>(null);
  const [inMeaningId, setInMeaningId] = useState<string | null>(null);
  const [matrixSubmitted, setMatrixSubmitted] = useState(false);

  const resetMatrixInputs = useCallback(() => {
    setInPres('');
    setInPerf('');
    setInFut('');
    setInImp('');
    setInImpNone(false);
    setInAut(null);
    setInTrans(null);
    setInMeaningId(null);
    setMatrixSubmitted(false);
  }, []);

  useEffect(() => {
    setMatrixOrder(activeVerbs.map((v) => v.id));
    setMatrixIdx(0);
    resetMatrixInputs();
  }, [deckId, activeVerbs, resetMatrixInputs]);

  const verbMap = useMemo(() => {
    const m = new Map<string, TibetanCoreVerb>();
    for (const v of activeVerbs) m.set(v.id, v);
    return m;
  }, [activeVerbs]);

  const currentMatrixVerb = verbMap.get(matrixOrder[matrixIdx]) || activeVerbs[0];

  // Pick a random non-empty cue stem when matrixCueMode === 'random_stem'
  useEffect(() => {
    if (!currentMatrixVerb) return;
    if (matrixCueMode === 'present') {
      setMatrixCueStem('present');
    } else if (matrixCueMode === 'random_stem') {
      const candidates: Array<'present' | 'perfective' | 'future' | 'imperative'> = [
        'perfective',
        'future',
      ];
      if (!isNoImperative(currentMatrixVerb.imperativeWylie)) candidates.push('imperative');
      setMatrixCueStem(candidates[Math.floor(Math.random() * candidates.length)]);
    }
  }, [currentMatrixVerb, matrixCueMode, matrixIdx]);

  // 4 meaning options for current matrix verb
  const matrixMeaningOptions = useMemo(() => {
    if (!currentMatrixVerb) return [];
    const others = activeVerbs
      .filter((v) => v.id !== currentMatrixVerb.id && v.meaningEn !== currentMatrixVerb.meaningEn)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [currentMatrixVerb, ...others].sort(() => Math.random() - 0.5);
  }, [currentMatrixVerb, activeVerbs]);

  const matrixEval = useMemo(() => {
    if (!currentMatrixVerb || !matrixSubmitted) return null;
    const presLocked = matrixCueMode === 'present' || (matrixCueMode === 'random_stem' && matrixCueStem === 'present');
    const perfLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'perfective';
    const futLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'future';
    const impLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'imperative';
    const meaningLocked = matrixCueMode === 'meaning';

    const results: Array<{ dim: VerbDimensionId; tested: boolean; ok: boolean; expected: string; user: string }> = [
      {
        dim: 'present',
        tested: !presLocked,
        ok: presLocked || matchTibetanStem(inPres, currentMatrixVerb.presentTib, currentMatrixVerb.presentWylie),
        expected: `${currentMatrixVerb.presentTib} (${currentMatrixVerb.presentWylie})`,
        user: inPres || '（未填）',
      },
      {
        dim: 'perfective',
        tested: !perfLocked,
        ok: perfLocked || matchTibetanStem(inPerf, currentMatrixVerb.perfectiveTib, currentMatrixVerb.perfectiveWylie),
        expected: `${currentMatrixVerb.perfectiveTib} (${currentMatrixVerb.perfectiveWylie})`,
        user: inPerf || '（未填）',
      },
      {
        dim: 'future',
        tested: !futLocked,
        ok: futLocked || matchTibetanStem(inFut, currentMatrixVerb.futureTib, currentMatrixVerb.futureWylie),
        expected: `${currentMatrixVerb.futureTib} (${currentMatrixVerb.futureWylie})`,
        user: inFut || '（未填）',
      },
      {
        dim: 'imperative',
        tested: !impLocked,
        ok:
          impLocked ||
          matchTibetanStem(
            inImpNone ? '–' : inImp,
            currentMatrixVerb.imperativeTib,
            currentMatrixVerb.imperativeWylie,
          ),
        expected: isNoImperative(currentMatrixVerb.imperativeWylie)
          ? '–（無命令式）'
          : `${currentMatrixVerb.imperativeTib} (${currentMatrixVerb.imperativeWylie})`,
        user: inImpNone ? '–（無命令式）' : inImp || '（未填）',
      },
      {
        dim: 'meaning',
        tested: !meaningLocked,
        ok: meaningLocked || inMeaningId === currentMatrixVerb.id,
        expected: `${currentMatrixVerb.meaningZh} · "${currentMatrixVerb.meaningEn}"`,
        user: inMeaningId ? verbMap.get(inMeaningId)?.meaningZh || '（未選）' : '（未選）',
      },
      {
        dim: 'autonomy',
        tested: true,
        ok: inAut === currentMatrixVerb.autonomy,
        expected: currentMatrixVerb.autonomy === 'aut' ? 'aut. 自主' : 'het. 非自主',
        user: inAut ? (inAut === 'aut' ? 'aut. 自主' : 'het. 非自主') : '（未選）',
      },
      {
        dim: 'transitivity',
        tested: true,
        ok: inTrans === currentMatrixVerb.transitivity,
        expected: currentMatrixVerb.transitivity === 'TR' ? 'TR 及物' : 'INTR 不及物',
        user: inTrans ? (inTrans === 'TR' ? 'TR 及物' : 'INTR 不及物') : '（未選）',
      },
    ];

    const testedList = results.filter((r) => r.tested);
    const passed = testedList.filter((r) => r.ok).length;
    return { results, passed, total: testedList.length };
  }, [
    currentMatrixVerb,
    matrixSubmitted,
    matrixCueMode,
    matrixCueStem,
    inPres,
    inPerf,
    inFut,
    inImp,
    inImpNone,
    inMeaningId,
    inAut,
    inTrans,
    verbMap,
  ]);

  const handleSubmitMatrix = () => {
    if (!currentMatrixVerb || matrixSubmitted) return;
    setMatrixSubmitted(true);
    // Compute & persist per-dimension stats right away
    const presLocked = matrixCueMode === 'present' || (matrixCueMode === 'random_stem' && matrixCueStem === 'present');
    const perfLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'perfective';
    const futLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'future';
    const impLocked = matrixCueMode === 'random_stem' && matrixCueStem === 'imperative';
    const meaningLocked = matrixCueMode === 'meaning';

    const checks: Array<{ dim: VerbDimensionId; ok: boolean }> = [];
    if (!presLocked)
      checks.push({ dim: 'present', ok: matchTibetanStem(inPres, currentMatrixVerb.presentTib, currentMatrixVerb.presentWylie) });
    if (!perfLocked)
      checks.push({ dim: 'perfective', ok: matchTibetanStem(inPerf, currentMatrixVerb.perfectiveTib, currentMatrixVerb.perfectiveWylie) });
    if (!futLocked)
      checks.push({ dim: 'future', ok: matchTibetanStem(inFut, currentMatrixVerb.futureTib, currentMatrixVerb.futureWylie) });
    if (!impLocked)
      checks.push({
        dim: 'imperative',
        ok: matchTibetanStem(inImpNone ? '–' : inImp, currentMatrixVerb.imperativeTib, currentMatrixVerb.imperativeWylie),
      });
    if (!meaningLocked) checks.push({ dim: 'meaning', ok: inMeaningId === currentMatrixVerb.id });
    checks.push({ dim: 'autonomy', ok: inAut === currentMatrixVerb.autonomy });
    checks.push({ dim: 'transitivity', ok: inTrans === currentMatrixVerb.transitivity });

    const reviewTime = new Date();
    const tKey = getTodayKey(reviewTime);
    persistStore((prev) => {
      const nextCards = { ...prev.cards };
      const nextDimStats = { ...prev.dimStats };
      for (const ch of checks) {
        const curStat = nextDimStats[ch.dim] || { attempts: 0, correct: 0 };
        nextDimStats[ch.dim] = {
          attempts: curStat.attempts + 1,
          correct: curStat.correct + (ch.ok ? 1 : 0),
        };
        const cardKey = `${currentMatrixVerb.id}::${ch.dim}`;
        const fc = toFsrsCard(nextCards[cardKey], reviewTime);
        const out = scheduler.repeat(fc, reviewTime)[ch.ok ? Rating.Good : Rating.Again];
        nextCards[cardKey] = fromFsrsCard(out.card);
      }
      return {
        ...prev,
        cards: nextCards,
        dimStats: nextDimStats,
        dailyReviewed: {
          ...prev.dailyReviewed,
          [tKey]: (prev.dailyReviewed[tKey] || 0) + checks.length,
        },
      };
    });
    setNowTick(Date.now());
  };

  const goNextMatrixVerb = useCallback(
    (delta: number) => {
      setMatrixIdx((i) => (i + delta + matrixOrder.length) % Math.max(1, matrixOrder.length));
      resetMatrixInputs();
    },
    [matrixOrder.length, resetMatrixInputs],
  );

  // ==================== MODE 2: ANKI FSRS-6 PER-DIMENSION FLASHCARD DECK ====================
  const [ankiDimFilter, setAnkiDimFilter] = useState<'all' | VerbDimensionId>('all');
  const [ankiFlipped, setAnkiFlipped] = useState(false);
  const [ankiUndo, setAnkiUndo] = useState<
    Array<{ key: string; dim: VerbDimensionId; prevRaw?: SerializedFsrsCard; wasCorrect: boolean }>
  >([]);

  const allDimCards = useMemo<VerbDimCard[]>(() => {
    const out: VerbDimCard[] = [];
    for (const v of activeVerbs) {
      for (const d of VERB_DIMENSIONS) {
        if (ankiDimFilter !== 'all' && d.id !== ankiDimFilter) continue;
        // When testing Present stem, cue with Perfective stem (reverse stem recall!)
        const cueDim: 'present' | 'perfective' | 'future' | 'imperative' =
          d.id === 'present' ? 'perfective' : 'present';
        out.push({
          key: `${v.id}::${d.id}`,
          verb: v,
          dim: d.id,
          cueDim,
        });
      }
    }
    return out;
  }, [activeVerbs, ankiDimFilter]);

  const ankiQueue = useMemo(() => {
    const nowMs = now.getTime();
    const learnAheadMs = nowMs + 20 * 60 * 1000;
    const learnDueNow: Array<{ item: VerbDimCard; dueMs: number }> = [];
    const learnUpcoming: Array<{ item: VerbDimCard; dueMs: number }> = [];
    const reviewDue: Array<{ item: VerbDimCard; dueMs: number }> = [];
    const fresh: VerbDimCard[] = [];
    let mature = 0;

    for (const item of allDimCards) {
      const raw = store.cards[item.key];
      if (!raw || raw.state === State.New) {
        fresh.push(item);
        continue;
      }
      const dueMs = raw.due ? Date.parse(raw.due) : nowMs;
      if (raw.state === State.Learning || raw.state === State.Relearning) {
        if (dueMs <= nowMs) learnDueNow.push({ item, dueMs });
        else if (dueMs <= learnAheadMs) learnUpcoming.push({ item, dueMs });
      } else if (raw.state === State.Review) {
        if ((raw.scheduled_days || 0) >= 21) mature += 1;
        if (dueMs <= nowMs) reviewDue.push({ item, dueMs });
      }
    }

    learnDueNow.sort((a, b) => a.dueMs - b.dueMs);
    learnUpcoming.sort((a, b) => a.dueMs - b.dueMs);
    reviewDue.sort((a, b) => a.dueMs - b.dueMs);

    // Interleave fresh cards across all 7 dimensions when 'all' is selected so user doesn't see 36 present stems in a row
    const interleavedFresh =
      ankiDimFilter === 'all'
        ? [...fresh].sort((a, b) => {
            const hA = (a.verb.id.charCodeAt(5) * 31 + a.dim.charCodeAt(0) * 17) % 97;
            const hB = (b.verb.id.charCodeAt(5) * 31 + b.dim.charCodeAt(0) * 17) % 97;
            return hA - hB;
          })
        : fresh;

    return {
      ordered: [
        ...learnDueNow.map((x) => x.item),
        ...reviewDue.map((x) => x.item),
        ...interleavedFresh,
        ...learnUpcoming.map((x) => x.item),
      ],
      newCount: fresh.length,
      learningCount: learnDueNow.length + learnUpcoming.length,
      reviewCount: reviewDue.length,
      matureCount: mature,
    };
  }, [allDimCards, store.cards, now, ankiDimFilter]);

  const currentAnkiItem = ankiQueue.ordered[0];
  const currentAnkiFsrs = useMemo(
    () => (currentAnkiItem ? toFsrsCard(store.cards[currentAnkiItem.key], now) : null),
    [currentAnkiItem, store.cards, now],
  );
  const ankiPreviews = useMemo(() => {
    if (!currentAnkiFsrs) return null;
    const rep = scheduler.repeat(currentAnkiFsrs, now);
    return {
      [Rating.Again]: formatFsrsIntervalZh(rep[Rating.Again].card.due, now),
      [Rating.Hard]: formatFsrsIntervalZh(rep[Rating.Hard].card.due, now),
      [Rating.Good]: formatFsrsIntervalZh(rep[Rating.Good].card.due, now),
      [Rating.Easy]: formatFsrsIntervalZh(rep[Rating.Easy].card.due, now),
    };
  }, [currentAnkiFsrs, scheduler, now]);

  const gradeAnkiItem = useCallback(
    (item: VerbDimCard, grade: Grade) => {
      const t = new Date();
      const tKey = getTodayKey(t);
      const prevRaw = store.cards[item.key];
      const fc = toFsrsCard(prevRaw, t);
      const out = scheduler.repeat(fc, t)[grade];
      const ok = grade !== Rating.Again;

      setAnkiUndo((prev) => [...prev.slice(-19), { key: item.key, dim: item.dim, prevRaw, wasCorrect: ok }]);
      persistStore((prev) => {
        const curStat = prev.dimStats[item.dim] || { attempts: 0, correct: 0 };
        return {
          ...prev,
          cards: { ...prev.cards, [item.key]: fromFsrsCard(out.card) },
          dimStats: {
            ...prev.dimStats,
            [item.dim]: { attempts: curStat.attempts + 1, correct: curStat.correct + (ok ? 1 : 0) },
          },
          dailyReviewed: { ...prev.dailyReviewed, [tKey]: (prev.dailyReviewed[tKey] || 0) + 1 },
        };
      });
      setAnkiFlipped(false);
      setNowTick(Date.now());
    },
    [store.cards, scheduler, persistStore],
  );

  const undoAnkiItem = useCallback(() => {
    const last = ankiUndo[ankiUndo.length - 1];
    if (!last) return;
    setAnkiUndo((p) => p.slice(0, -1));
    const tKey = getTodayKey();
    persistStore((prev) => {
      const nextCards = { ...prev.cards };
      if (last.prevRaw) nextCards[last.key] = last.prevRaw;
      else delete nextCards[last.key];
      const curStat = prev.dimStats[last.dim] || { attempts: 0, correct: 0 };
      return {
        ...prev,
        cards: nextCards,
        dimStats: {
          ...prev.dimStats,
          [last.dim]: {
            attempts: Math.max(0, curStat.attempts - 1),
            correct: Math.max(0, curStat.correct - (last.wasCorrect ? 1 : 0)),
          },
        },
        dailyReviewed: {
          ...prev.dailyReviewed,
          [tKey]: Math.max(0, (prev.dailyReviewed[tKey] || 1) - 1),
        },
      };
    });
    setAnkiFlipped(false);
    setNowTick(Date.now());
  }, [ankiUndo, persistStore]);

  // ==================== MODE 3: RAPID 7-DIMENSION QUIZ ====================
  const [quizSize, setQuizSize] = useState<14 | 21 | 35>(21);
  const [quizItems, setQuizItems] = useState<MultiQuizItem[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizMissed, setQuizMissed] = useState<Array<{ verb: TibetanCoreVerb; dim: VerbDimensionId }>>([]);
  const [quizDone, setQuizDone] = useState(false);

  const buildQuizQuestion = useCallback(
    (verb: TibetanCoreVerb, dim: VerbDimensionId): MultiQuizItem => {
      const others = activeVerbs.filter((v) => v.id !== verb.id).sort(() => Math.random() - 0.5);

      if (dim === 'autonomy') {
        return {
          verb,
          dim,
          promptLabel: '請判斷此動詞的【自主性 autonomous / heteronomous】',
          promptTib: verb.presentTib,
          promptWylie: verb.presentWylie,
          promptSub: `${verb.meaningZh} ("${verb.meaningEn}")`,
          options: [
            { id: 'aut', primary: 'aut. · 自主可控動詞（tha dad pa）', secondary: '動作由施事者主動控制，通常有命令式' },
            { id: 'het', primary: 'het. · 非自主動詞（tha mi dad pa）', secondary: '自然發生或非意志控制，通常無命令式' },
          ],
          correctId: verb.autonomy,
        };
      }

      if (dim === 'transitivity') {
        return {
          verb,
          dim,
          promptLabel: '請判斷此動詞的【及物性 TR / INTR】',
          promptTib: verb.presentTib,
          promptWylie: verb.presentWylie,
          promptSub: `${verb.meaningZh} ("${verb.meaningEn}")`,
          options: [
            { id: 'TR', primary: 'TR · 及物動詞 (Transitive)', secondary: '帶直接受詞／賓語論元' },
            { id: 'INTR', primary: 'INTR · 不及物動詞 (Intransitive)', secondary: '單論元或位移／狀態動詞' },
          ],
          correctId: verb.transitivity,
        };
      }

      if (dim === 'meaning') {
        const dists = others.filter((o) => o.meaningEn !== verb.meaningEn).slice(0, 3);
        const opts = [verb, ...dists]
          .sort(() => Math.random() - 0.5)
          .map((x) => ({
            id: x.id,
            primary: x.meaningZh,
            secondary: x.meaningEn !== x.meaningZh ? `"${x.meaningEn}"` : undefined,
          }));
        return {
          verb,
          dim,
          promptLabel: '請選出此藏語動詞的【詞義】',
          promptTib: verb.presentTib,
          promptWylie: verb.presentWylie,
          promptSub: `過去幹：${verb.perfectiveTib} (${verb.perfectiveWylie})`,
          options: opts,
          correctId: verb.id,
        };
      }

      if (dim === 'present') {
        // Reverse stem recognition: given Perfective + Meaning, pick Present stem
        const dists = others.filter((o) => o.presentWylie !== verb.presentWylie).slice(0, 3);
        const opts = [verb, ...dists]
          .sort(() => Math.random() - 0.5)
          .map((x) => ({
            id: x.id,
            primary: x.presentTib,
            secondary: x.presentWylie,
            isTib: true,
          }));
        return {
          verb,
          dim,
          promptLabel: '逆推【現時幹 Present Stem】— 以下過去幹對應哪個現時幹？',
          promptTib: verb.perfectiveTib,
          promptWylie: verb.perfectiveWylie,
          promptSub: `詞義：${verb.meaningZh} ("${verb.meaningEn}")`,
          options: opts,
          correctId: verb.id,
        };
      }

      // perfective, future, imperative
      const targetStem = getStemDisplay(verb, dim);
      const usedWylie = new Set<string>([targetStem.isNone ? '__NONE__' : targetStem.wylie]);
      const optList: Array<{ id: string; primary: string; secondary?: string; isTib?: boolean }> = [
        {
          id: '__CORRECT__',
          primary: targetStem.isNone ? '–（無命令式）' : targetStem.tib,
          secondary: targetStem.isNone ? '非自主動詞無命令式' : targetStem.wylie,
          isTib: !targetStem.isNone,
        },
      ];

      // For imperative, always include "無命令式 (–)" as a plausible distractor if target HAS one!
      if (dim === 'imperative' && !targetStem.isNone) {
        usedWylie.add('__NONE__');
        optList.push({
          id: '__DIST_NONE__',
          primary: '–（無命令式）',
          secondary: '非自主動詞無命令式',
          isTib: false,
        });
      }

      for (const o of others) {
        if (optList.length >= 4) break;
        const st = getStemDisplay(o, dim);
        const key = st.isNone ? '__NONE__' : st.wylie;
        if (usedWylie.has(key)) continue;
        usedWylie.add(key);
        optList.push({
          id: o.id,
          primary: st.isNone ? '–（無命令式）' : st.tib,
          secondary: st.isNone ? '非自主動詞無命令式' : st.wylie,
          isTib: !st.isNone,
        });
      }

      const dimMeta = VERB_DIMENSIONS.find((d) => d.id === dim)!;
      return {
        verb,
        dim,
        promptLabel: `請選出此動詞的【${dimMeta.labelZh}】`,
        promptTib: verb.presentTib,
        promptWylie: verb.presentWylie,
        promptSub: `${verb.meaningZh} ("${verb.meaningEn}")`,
        options: optList.sort(() => Math.random() - 0.5),
        correctId: '__CORRECT__',
      };
    },
    [activeVerbs],
  );

  const startQuizRound = useCallback(
    (customPairs?: Array<{ verb: TibetanCoreVerb; dim: VerbDimensionId }>) => {
      let pairs: Array<{ verb: TibetanCoreVerb; dim: VerbDimensionId }>;
      if (customPairs && customPairs.length > 0) {
        pairs = [...customPairs].sort(() => Math.random() - 0.5);
      } else {
        // Ensure EVERY SINGLE ONE of the 7 dimensions is evenly represented!
        const dims = VERB_DIMENSIONS.map((d) => d.id);
        const shuffledVerbs = [...activeVerbs].sort(() => Math.random() - 0.5);
        pairs = [];
        for (let i = 0; i < quizSize; i += 1) {
          const v = shuffledVerbs[i % shuffledVerbs.length];
          const dim = dims[i % dims.length];
          pairs.push({ verb: v, dim });
        }
        pairs.sort(() => Math.random() - 0.5);
      }
      setQuizItems(pairs.map((p) => buildQuizQuestion(p.verb, p.dim)));
      setQuizIdx(0);
      setQuizPicked(null);
      setQuizCorrect(0);
      setQuizStreak(0);
      setQuizMissed([]);
      setQuizDone(false);
    },
    [activeVerbs, quizSize, buildQuizQuestion],
  );

  useEffect(() => {
    if (mode === 'quiz') startQuizRound();
  }, [mode, deckId, quizSize]);

  const activeQuizItem = quizItems[quizIdx];

  const handlePickQuiz = useCallback(
    (optId: string) => {
      if (!activeQuizItem || quizPicked !== null) return;
      setQuizPicked(optId);
      const ok = optId === activeQuizItem.correctId;
      if (ok) {
        setQuizCorrect((c) => c + 1);
        setQuizStreak((s) => s + 1);
      } else {
        setQuizStreak(0);
        setQuizMissed((prev) => [...prev, { verb: activeQuizItem.verb, dim: activeQuizItem.dim }]);
      }
      // Sync to FSRS-6 & dimension stats
      const t = new Date();
      const tKey = getTodayKey(t);
      const key = `${activeQuizItem.verb.id}::${activeQuizItem.dim}`;
      persistStore((prev) => {
        const fc = toFsrsCard(prev.cards[key], t);
        const out = scheduler.repeat(fc, t)[ok ? Rating.Good : Rating.Again];
        const curStat = prev.dimStats[activeQuizItem.dim] || { attempts: 0, correct: 0 };
        return {
          ...prev,
          cards: { ...prev.cards, [key]: fromFsrsCard(out.card) },
          dimStats: {
            ...prev.dimStats,
            [activeQuizItem.dim]: { attempts: curStat.attempts + 1, correct: curStat.correct + (ok ? 1 : 0) },
          },
          dailyReviewed: { ...prev.dailyReviewed, [tKey]: (prev.dailyReviewed[tKey] || 0) + 1 },
        };
      });
      setNowTick(Date.now());
    },
    [activeQuizItem, quizPicked, persistStore, scheduler],
  );

  const handleNextQuiz = useCallback(() => {
    if (quizIdx + 1 >= quizItems.length) setQuizDone(true);
    else {
      setQuizIdx((i) => i + 1);
      setQuizPicked(null);
    }
  }, [quizIdx, quizItems.length]);

  // Keyboard shortcuts for Anki & Quiz modes
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (mode === 'anki' && currentAnkiItem) {
        if (e.code === 'Space') {
          e.preventDefault();
          if (!ankiFlipped) setAnkiFlipped(true);
          else gradeAnkiItem(currentAnkiItem, Rating.Good);
        } else if (ankiFlipped && e.key === '1') {
          e.preventDefault();
          gradeAnkiItem(currentAnkiItem, Rating.Again);
        } else if (ankiFlipped && e.key === '2') {
          e.preventDefault();
          gradeAnkiItem(currentAnkiItem, Rating.Hard);
        } else if (ankiFlipped && e.key === '3') {
          e.preventDefault();
          gradeAnkiItem(currentAnkiItem, Rating.Good);
        } else if (ankiFlipped && e.key === '4') {
          e.preventDefault();
          gradeAnkiItem(currentAnkiItem, Rating.Easy);
        } else if ((e.key === 'z' || e.key === 'Z') && ankiUndo.length > 0) {
          e.preventDefault();
          undoAnkiItem();
        }
      } else if (mode === 'quiz' && activeQuizItem && !quizDone) {
        if (quizPicked === null && ['1', '2', '3', '4'].includes(e.key)) {
          const opt = activeQuizItem.options[Number(e.key) - 1];
          if (opt) {
            e.preventDefault();
            handlePickQuiz(opt.id);
          }
        } else if (quizPicked !== null && (e.code === 'Space' || e.code === 'Enter')) {
          e.preventDefault();
          handleNextQuiz();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    mode,
    currentAnkiItem,
    ankiFlipped,
    gradeAnkiItem,
    ankiUndo.length,
    undoAnkiItem,
    activeQuizItem,
    quizDone,
    quizPicked,
    handlePickQuiz,
    handleNextQuiz,
  ]);

  // ==================== MODE 4: REFERENCE TABLE MASK STATE ====================
  const [maskedCols, setMaskedCols] = useState<Record<string, boolean>>({});
  const [peekCells, setPeekCells] = useState<Record<string, boolean>>({});
  const [tableFilterAut, setTableFilterAut] = useState<'all' | VerbAutonomy>('all');
  const [tableFilterTr, setTableFilterTr] = useState<'all' | VerbTransitivity>('all');

  const filteredTableVerbs = useMemo(() => {
    return activeVerbs.filter((v) => {
      if (tableFilterAut !== 'all' && v.autonomy !== tableFilterAut) return false;
      if (tableFilterTr !== 'all' && v.transitivity !== tableFilterTr) return false;
      return true;
    });
  }, [activeVerbs, tableFilterAut, tableFilterTr]);

  const toggleMaskCol = (col: string) => {
    setMaskedCols((prev) => ({ ...prev, [col]: !prev[col] }));
    setPeekCells({});
  };

  // Weakest dimension finder
  const weakestDim = useMemo(() => {
    const scored = VERB_DIMENSIONS.map((d) => {
      const s = store.dimStats[d.id] || { attempts: 0, correct: 0 };
      const acc = s.attempts > 0 ? s.correct / s.attempts : -1;
      return { ...d, attempts: s.attempts, correct: s.correct, acc };
    });
    const attempted = scored.filter((x) => x.attempts > 0);
    if (attempted.length === 0) return null;
    return attempted.sort((a, b) => a.acc - b.acc)[0];
  }, [store.dimStats]);

  const renderAnkiTargetAnswer = (verb: TibetanCoreVerb, dim: VerbDimensionId) => {
    if (dim === 'autonomy') {
      return (
        <div className="space-y-1.5">
          <div className="text-[24px] font-semibold" style={{ color: verb.autonomy === 'aut' ? 'var(--emerald)' : '#a78bfa' }}>
            {verb.autonomy === 'aut' ? 'aut. · 自主可控 (autonomous)' : 'het. · 非自主 (heteronomous)'}
          </div>
          {verb.autonomyNoteZh && (
            <div className="text-[13px]" style={{ color: 'var(--accent)' }}>
              ⚠ {verb.autonomyNoteZh}
            </div>
          )}
        </div>
      );
    }
    if (dim === 'transitivity') {
      return (
        <div className="text-[24px] font-semibold" style={{ color: verb.transitivity === 'TR' ? 'var(--tibetan)' : '#f59e0b' }}>
          {verb.transitivity === 'TR' ? 'TR · 及物動詞 (transitive)' : 'INTR · 不及物動詞 (intransitive)'}
        </div>
      );
    }
    if (dim === 'meaning') {
      return (
        <div className="space-y-1">
          <div className="text-[24px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            {verb.meaningZh}
          </div>
          <div className="text-[15px]" style={{ color: 'var(--text-secondary)' }}>
            “{verb.meaningEn}”
          </div>
        </div>
      );
    }
    const st = getStemDisplay(verb, dim);
    return st.isNone ? (
      <div className="text-[22px] font-semibold" style={{ color: 'var(--text-muted)' }}>
        –（無命令式 · 非自主動詞）
      </div>
    ) : (
      <div className="space-y-1">
        <div className={`${fontCssClass} text-[38px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
          {st.tib}
        </div>
        <div className="iast-text text-[18px]" style={{ color: 'var(--tibetan)' }}>
          {st.wylie}
        </div>
      </div>
    );
  };

  return (
    <div className={embedded ? 'space-y-5' : 'max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-6 apple-enter'}>
      {/* Breadcrumb when standalone */}
      {!embedded && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
                style={{ color: 'var(--text-muted)' }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>首頁</span>
              </button>
            )}
            {onOpenClassicalSyllabus && (
              <>
                <span className="opacity-25 text-xs">·</span>
                <button
                  type="button"
                  onClick={onOpenClassicalSyllabus}
                  className="text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 hover:underline"
                  style={{ color: 'var(--tibetan)' }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>古典藏語路線</span>
                </button>
              </>
            )}
            {onOpenVerbCenter && (
              <>
                <span className="opacity-25 text-xs">·</span>
                <button
                  type="button"
                  onClick={onOpenVerbCenter}
                  className="text-[13px] font-medium cursor-pointer bg-transparent border-0 p-0 hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  748 變化動詞表 & Verbinator
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setHideWylie((v) => !v)}
            className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
          >
            {hideWylie ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span>{hideWylie ? '已隱藏轉寫（盲讀藏文）' : '隱藏轉寫練盲讀'}</span>
          </button>
        </div>
      )}

      {/* Hero Banner + Mode Switcher */}
      <header className="paper-card rounded-[24px] p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${fontCssClass} text-[21px] leading-none`} style={{ color: 'var(--tibetan)' }}>
                བྱ་ཚིག་དུས་གསུམ།
              </span>
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
              >
                7 維度全考 · Anki FSRS-6 ({FSRSVersion})
              </span>
              <span
                className="text-[11.5px] font-mono px-2 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
              >
                今日已測 {reviewedToday} 維次
              </span>
            </div>
            <h1
              className="apple-display text-[23px] sm:text-[27px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              古典藏語動詞全維度抽卡器
            </h1>
            <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
              逐一測驗每個動詞的 <strong>現時幹・過去幹・未來幹・命令式（含無命令式 `–`）・中英詞義・自主／非自主（aut./het.）・及物／不及物（TR/INTR）</strong> 全部 7 大維度。
            </p>
          </div>

          {/* Deck selector: Core 36 vs Extended Verbinator */}
          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setDeckId('core36')}
              className="px-3 py-1.5 rounded-full text-[12px] font-medium cursor-pointer"
              style={{
                backgroundColor: deckId === 'core36' ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                color: deckId === 'core36' ? 'var(--tibetan)' : 'var(--text-secondary)',
                border: `1px solid ${deckId === 'core36' ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
              }}
            >
              核心精選 36 動詞（精校）
            </button>
            <button
              type="button"
              onClick={() => setDeckId('extended')}
              className="px-3 py-1.5 rounded-full text-[12px] font-medium cursor-pointer"
              style={{
                backgroundColor: deckId === 'extended' ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                color: deckId === 'extended' ? 'var(--tibetan)' : 'var(--text-secondary)',
                border: `1px solid ${deckId === 'extended' ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
              }}
            >
              Verbinator 擴充庫 ({allExtendedVerbs.length})
            </button>
          </div>
        </div>

        {/* 4-Mode Apple Segmented Switcher */}
        <div
          className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="apple-segmented inline-flex flex-wrap items-center p-1">
            {(
              [
                { id: 'matrix', label: '① 全 7 維度一次考透', icon: Grid },
                { id: 'anki', label: '② Anki FSRS 分維抽卡', icon: Layers },
                { id: 'quiz', label: '③ 極速多維四選一', icon: Target },
                { id: 'table', label: '④ 總覽表 & 弱點雷達', icon: BarChart3 },
              ] as const
            ).map((m) => {
              const Icon = m.icon;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  data-active={mode === m.id}
                  className="apple-segmented-item px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {embedded && (
            <button
              type="button"
              onClick={() => setHideWylie((v) => !v)}
              className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              {hideWylie ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span>{hideWylie ? '盲讀模式中' : '隱藏轉寫'}</span>
            </button>
          )}
        </div>
      </header>

      {/* ==================== MODE 1: FULL 7-DIMENSION ACTIVE RECALL MATRIX ==================== */}
      {mode === 'matrix' && currentMatrixVerb && (
        <div className="space-y-4">
          {/* Cue selector + verb jumper */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                已知題幹：
              </span>
              {(
                [
                  { id: 'present', label: '給現時幹（考其餘 6 維）' },
                  { id: 'meaning', label: '給詞義（考全 4 幹＋語法）' },
                  { id: 'random_stem', label: '給過去／未來／命令式（逆推全表！）' },
                ] as const
              ).map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setMatrixCueMode(c.id);
                    resetMatrixInputs();
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: matrixCueMode === c.id ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                    color: matrixCueMode === c.id ? 'var(--tibetan)' : 'var(--text-secondary)',
                    border: `1px solid ${matrixCueMode === c.id ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setMatrixOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
                  setMatrixIdx(0);
                  resetMatrixInputs();
                }}
                className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>洗牌重抽</span>
              </button>
              <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                第 {matrixIdx + 1} / {matrixOrder.length} 詞
              </span>
            </div>
          </div>

          <div className="paper-card rounded-[26px] overflow-hidden">
            {/* Prompt Banner */}
            <div
              className="px-6 sm:px-8 py-6 border-b text-center space-y-2"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
            >
              {matrixCueMode === 'meaning' ? (
                <>
                  <div className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--tibetan)' }}>
                    已知詞義 · 請填寫完整四時幹與語法屬性
                  </div>
                  <div className="text-[26px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {currentMatrixVerb.meaningZh}
                  </div>
                  <div className="text-[14.5px]" style={{ color: 'var(--text-secondary)' }}>
                    “{currentMatrixVerb.meaningEn}”
                  </div>
                </>
              ) : (
                (() => {
                  const cueStem = getStemDisplay(currentMatrixVerb, matrixCueStem);
                  const dimMeta = VERB_DIMENSIONS.find((d) => d.id === matrixCueStem)!;
                  return (
                    <>
                      <div className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--tibetan)' }}>
                        已知【{dimMeta.labelZh}】· 請補全所有其餘維度
                      </div>
                      <div className={`${fontCssClass} text-[40px] sm:text-[48px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                        {cueStem.tib}
                      </div>
                      {!hideWylie && (
                        <div className="iast-text text-[18px]" style={{ color: 'var(--tibetan)' }}>
                          {cueStem.wylie}
                        </div>
                      )}
                    </>
                  );
                })()
              )}
            </div>

            {/* 7-Dimension Interactive Grid */}
            <div className="p-6 sm:p-8 space-y-6">
              {/* Row 1: The 4 Stems */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                    一、四時詞幹（輸入 EWTS 轉寫如 <code>bcad</code> 或藏文皆可）
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>支援省略音節點與變體如 chom(s) / zo</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {(
                    [
                      {
                        id: 'present' as const,
                        label: '現時幹 Present',
                        tib: 'ད་ལྟ་བ།',
                        locked: matrixCueMode === 'present' || (matrixCueMode === 'random_stem' && matrixCueStem === 'present'),
                        val: inPres,
                        setVal: setInPres,
                        placeholder: "如 'gebs / འགེབས་",
                      },
                      {
                        id: 'perfective' as const,
                        label: '過去幹 Perfective',
                        tib: 'འདས་པ།',
                        locked: matrixCueMode === 'random_stem' && matrixCueStem === 'perfective',
                        val: inPerf,
                        setVal: setInPerf,
                        placeholder: '如 bkab / བཀབ་',
                      },
                      {
                        id: 'future' as const,
                        label: '未來幹 Future',
                        tib: 'མ་འོངས་པ།',
                        locked: matrixCueMode === 'random_stem' && matrixCueStem === 'future',
                        val: inFut,
                        setVal: setInFut,
                        placeholder: '如 dgab / དགབ་',
                      },
                      {
                        id: 'imperative' as const,
                        label: '命令式 Imperative',
                        tib: 'སྐུལ་ཚིག',
                        locked: matrixCueMode === 'random_stem' && matrixCueStem === 'imperative',
                        val: inImp,
                        setVal: setInImp,
                        placeholder: '如 khob 或點無命令式',
                      },
                    ] as const
                  ).map((slot) => {
                    const evalItem = matrixEval?.results.find((r) => r.dim === slot.id);
                    const stemInfo = getStemDisplay(currentMatrixVerb, slot.id);
                    return (
                      <div
                        key={slot.id}
                        className="rounded-2xl p-3.5 space-y-2"
                        style={{
                          backgroundColor: evalItem && evalItem.tested
                            ? evalItem.ok
                              ? 'var(--success-soft)'
                              : 'rgba(248, 113, 113, 0.12)'
                            : 'var(--bg-subtle)',
                          border: `1px solid ${
                            evalItem && evalItem.tested
                              ? evalItem.ok
                                ? 'var(--success-border)'
                                : 'rgba(248, 113, 113, 0.4)'
                              : 'var(--border-hairline)'
                          }`,
                        }}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                            {slot.label}
                          </span>
                          <span className={`${fontCssClass} text-[12px]`} style={{ color: 'var(--text-muted)' }}>
                            {slot.tib}
                          </span>
                        </div>

                        {slot.locked ? (
                          <div className="py-1.5">
                            <div className={`${fontCssClass} text-[22px] leading-snug`} style={{ color: 'var(--tibetan)' }}>
                              {stemInfo.tib}
                            </div>
                            {!hideWylie && (
                              <div className="iast-text text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                                {stemInfo.wylie}（題幹）
                              </div>
                            )}
                          </div>
                        ) : (
                          <>
                            <input
                              type="text"
                              disabled={matrixSubmitted || (slot.id === 'imperative' && inImpNone)}
                              value={slot.id === 'imperative' && inImpNone ? '–（無命令式）' : slot.val}
                              onChange={(e) => slot.setVal(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' && !matrixSubmitted) handleSubmitMatrix();
                              }}
                              placeholder={slot.placeholder}
                              className="w-full rounded-xl px-3 py-2 text-[13.5px] font-mono outline-none disabled:opacity-70"
                              style={{
                                backgroundColor: 'var(--bg-card)',
                                color: 'var(--text-primary)',
                                border: '1px solid var(--border-hairline)',
                              }}
                            />
                            {slot.id === 'imperative' && !matrixSubmitted && (
                              <button
                                type="button"
                                onClick={() => {
                                  setInImpNone((v) => !v);
                                  if (!inImpNone) setInImp('');
                                }}
                                className="w-full py-1 rounded-lg text-[11px] font-medium cursor-pointer"
                                style={{
                                  backgroundColor: inImpNone ? 'rgba(167, 139, 250, 0.2)' : 'var(--bg-card)',
                                  color: inImpNone ? '#a78bfa' : 'var(--text-muted)',
                                  border: `1px solid ${inImpNone ? '#a78bfa' : 'var(--border-hairline)'}`,
                                }}
                              >
                                {inImpNone ? '✓ 已標記：無命令式 (–)' : '標記為「無命令式 (–)」'}
                              </button>
                            )}
                          </>
                        )}

                        {matrixSubmitted && !slot.locked && (
                          <div className="pt-1 border-t text-[12px]" style={{ borderColor: 'var(--border-hairline)' }}>
                            <div className="flex items-center gap-1 font-semibold" style={{ color: evalItem?.ok ? 'var(--emerald)' : '#f87171' }}>
                              {evalItem?.ok ? <Check className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                              <span>標準答案：</span>
                            </div>
                            <div className={`${fontCssClass} text-[20px] mt-0.5`} style={{ color: 'var(--text-primary)' }}>
                              {stemInfo.tib}
                            </div>
                            <div className="iast-text text-[12px]" style={{ color: 'var(--tibetan)' }}>
                              {stemInfo.wylie}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Row 2: Autonomy (aut./het.) & Transitivity (TR/INTR) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Autonomy */}
                <div
                  className="rounded-2xl p-4 space-y-2.5"
                  style={{
                    backgroundColor: matrixSubmitted
                      ? inAut === currentMatrixVerb.autonomy
                        ? 'var(--success-soft)'
                        : 'rgba(248, 113, 113, 0.12)'
                      : 'var(--bg-subtle)',
                    border: `1px solid ${
                      matrixSubmitted
                        ? inAut === currentMatrixVerb.autonomy
                          ? 'var(--success-border)'
                          : 'rgba(248, 113, 113, 0.4)'
                        : 'var(--border-hairline)'
                    }`,
                  }}
                >
                  <div className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    二、自主／非自主（autonomous / heteronomous）
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'aut' as const, label: 'aut. 自主可控', sub: 'tha dad pa' },
                        { id: 'het' as const, label: 'het. 非自主', sub: 'tha mi dad pa' },
                      ] as const
                    ).map((opt) => {
                      const selected = inAut === opt.id;
                      const isCorrectOpt = matrixSubmitted && currentMatrixVerb.autonomy === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={matrixSubmitted}
                          onClick={() => setInAut(opt.id)}
                          className="rounded-xl px-3 py-2.5 text-left cursor-pointer disabled:cursor-default transition-all"
                          style={{
                            backgroundColor: isCorrectOpt
                              ? 'var(--success-soft)'
                              : selected
                                ? 'var(--tibetan-soft)'
                                : 'var(--bg-card)',
                            border: `1px solid ${
                              isCorrectOpt
                                ? 'var(--emerald)'
                                : selected
                                  ? 'var(--tibetan)'
                                  : 'var(--border-hairline)'
                            }`,
                          }}
                        >
                          <div className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {opt.label}
                          </div>
                          <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {matrixSubmitted && currentMatrixVerb.autonomyNoteZh && (
                    <div className="text-[12px] pt-1" style={{ color: 'var(--accent)' }}>
                      註：{currentMatrixVerb.autonomyNoteZh}
                    </div>
                  )}
                </div>

                {/* Transitivity */}
                <div
                  className="rounded-2xl p-4 space-y-2.5"
                  style={{
                    backgroundColor: matrixSubmitted
                      ? inTrans === currentMatrixVerb.transitivity
                        ? 'var(--success-soft)'
                        : 'rgba(248, 113, 113, 0.12)'
                      : 'var(--bg-subtle)',
                    border: `1px solid ${
                      matrixSubmitted
                        ? inTrans === currentMatrixVerb.transitivity
                          ? 'var(--success-border)'
                          : 'rgba(248, 113, 113, 0.4)'
                        : 'var(--border-hairline)'
                    }`,
                  }}
                >
                  <div className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    三、及物／不及物（trans. / intrans.）
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(
                      [
                        { id: 'TR' as const, label: 'TR 及物動詞', sub: 'Transitive' },
                        { id: 'INTR' as const, label: 'INTR 不及物', sub: 'Intransitive' },
                      ] as const
                    ).map((opt) => {
                      const selected = inTrans === opt.id;
                      const isCorrectOpt = matrixSubmitted && currentMatrixVerb.transitivity === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={matrixSubmitted}
                          onClick={() => setInTrans(opt.id)}
                          className="rounded-xl px-3 py-2.5 text-left cursor-pointer disabled:cursor-default transition-all"
                          style={{
                            backgroundColor: isCorrectOpt
                              ? 'var(--success-soft)'
                              : selected
                                ? 'var(--tibetan-soft)'
                                : 'var(--bg-card)',
                            border: `1px solid ${
                              isCorrectOpt
                                ? 'var(--emerald)'
                                : selected
                                  ? 'var(--tibetan)'
                                  : 'var(--border-hairline)'
                            }`,
                          }}
                        >
                          <div className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {opt.label}
                          </div>
                          <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Row 3: Meaning 4-choice (when cue !== meaning) */}
              {matrixCueMode !== 'meaning' && (
                <div className="space-y-2">
                  <div className="text-[12px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    四、動詞詞義選擇（English / 中文）
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {matrixMeaningOptions.map((opt) => {
                      const picked = inMeaningId === opt.id;
                      const right = opt.id === currentMatrixVerb.id;
                      let bg = 'var(--bg-subtle)';
                      let border = 'var(--border-hairline)';
                      if (matrixSubmitted) {
                        if (right) {
                          bg = 'var(--success-soft)';
                          border = 'var(--success-border)';
                        } else if (picked && !right) {
                          bg = 'rgba(248, 113, 113, 0.14)';
                          border = 'rgba(248, 113, 113, 0.45)';
                        }
                      } else if (picked) {
                        bg = 'var(--tibetan-soft)';
                        border = 'var(--tibetan)';
                      }
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={matrixSubmitted}
                          onClick={() => setInMeaningId(opt.id)}
                          className="rounded-xl px-4 py-3 text-left cursor-pointer disabled:cursor-default flex items-center justify-between gap-2"
                          style={{ backgroundColor: bg, border: `1px solid ${border}` }}
                        >
                          <div>
                            <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {opt.meaningZh}
                            </div>
                            {opt.meaningEn !== opt.meaningZh && (
                              <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                                “{opt.meaningEn}”
                              </div>
                            )}
                          </div>
                          {matrixSubmitted && right && <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--emerald)' }} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Submit / Score & Next Bar */}
              <div
                className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goNextMatrixVerb(-1)}
                    className="soft-cta px-3.5 py-2 text-[12.5px] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>上一詞</span>
                  </button>
                  {matrixSubmitted && matrixEval && (
                    <span
                      className="text-[13.5px] font-semibold px-3 py-1.5 rounded-full"
                      style={{
                        backgroundColor:
                          matrixEval.passed === matrixEval.total ? 'var(--success-soft)' : 'var(--accent-soft)',
                        color: matrixEval.passed === matrixEval.total ? 'var(--emerald)' : 'var(--accent)',
                      }}
                    >
                      本詞得分：{matrixEval.passed} / {matrixEval.total} 維（已同步至 FSRS-6）
                    </span>
                  )}
                </div>

                {!matrixSubmitted ? (
                  <button
                    type="button"
                    onClick={handleSubmitMatrix}
                    className="primary-cta px-6 py-2.5 text-[14px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    <span>批改全維度答案（Enter）</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goNextMatrixVerb(1)}
                    className="primary-cta px-6 py-2.5 text-[14px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <span>下一個動詞</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================== MODE 2: ANKI FSRS-6 PER-DIMENSION FLASHCARD DECK ==================== */}
      {mode === 'anki' && (
        <div className="space-y-4">
          {/* Dimension Filter Pills + Live Queue */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setAnkiDimFilter('all');
                  setAnkiFlipped(false);
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: ankiDimFilter === 'all' ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                  color: ankiDimFilter === 'all' ? 'var(--tibetan)' : 'var(--text-secondary)',
                  border: `1px solid ${ankiDimFilter === 'all' ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                }}
              >
                全 7 維度混合 ({activeVerbs.length * 7} 卡)
              </button>
              {VERB_DIMENSIONS.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setAnkiDimFilter(d.id);
                    setAnkiFlipped(false);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: ankiDimFilter === d.id ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                    color: ankiDimFilter === d.id ? 'var(--tibetan)' : 'var(--text-secondary)',
                    border: `1px solid ${ankiDimFilter === d.id ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {d.shortZh}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[11.5px] font-mono tabular-nums">
              <span style={{ color: '#60a5fa' }}>新 {ankiQueue.newCount}</span>
              <span style={{ color: '#f59e0b' }}>學 {ankiQueue.learningCount}</span>
              <span style={{ color: 'var(--emerald)' }}>複 {ankiQueue.reviewCount}</span>
              {ankiUndo.length > 0 && (
                <button
                  type="button"
                  onClick={undoAnkiItem}
                  className="soft-cta px-2.5 py-1 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Undo2 className="w-3 h-3" />
                  <span>撤銷 (Z)</span>
                </button>
              )}
            </div>
          </div>

          {!currentAnkiItem || !currentAnkiFsrs || !ankiPreviews ? (
            <div className="paper-card rounded-[24px] p-10 text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 mx-auto" style={{ color: 'var(--emerald)' }} />
              <div className="text-[18px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                此維度目前排程已全部完成！
              </div>
              <button
                type="button"
                onClick={() => setMode('quiz')}
                className="primary-cta px-5 py-2 text-[13px] cursor-pointer"
              >
                前往多維度四選一抽考
              </button>
            </div>
          ) : (
            (() => {
              const v = currentAnkiItem.verb;
              const dimMeta = VERB_DIMENSIONS.find((d) => d.id === currentAnkiItem.dim)!;
              const cueStem = getStemDisplay(v, currentAnkiItem.cueDim);
              const badge = getCardStateLabelZh(currentAnkiFsrs.state);
              return (
                <div
                  className="paper-card rounded-[26px] overflow-hidden"
                  style={{ borderColor: ankiFlipped ? 'var(--tibetan)' : 'var(--border-hairline)' }}
                >
                  <div
                    className="px-6 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center gap-2 text-[12px]">
                      <span
                        className="px-2 py-0.5 rounded-md font-semibold"
                        style={{ backgroundColor: badge.bg, color: badge.color }}
                      >
                        {badge.label}
                      </span>
                      <span
                        className="px-2.5 py-0.5 rounded-full font-semibold"
                        style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                      >
                        考點：{dimMeta.labelZh}
                      </span>
                    </div>
                    <span className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      Space 翻面 · 1–4 FSRS 評分 · Z 撤銷
                    </span>
                  </div>

                  {/* Card Face */}
                  <div
                    onClick={() => {
                      if (!ankiFlipped) setAnkiFlipped(true);
                    }}
                    className={`px-6 sm:px-10 py-10 min-h-[290px] flex flex-col items-center justify-center text-center space-y-5 ${
                      !ankiFlipped ? 'cursor-pointer' : ''
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                        {currentAnkiItem.dim === 'present'
                          ? '已知【過去幹 Perfective】→ 請說出【現時幹 Present】'
                          : `請回答此動詞的【${dimMeta.labelZh}】`}
                      </div>
                      <div className={`${fontCssClass} text-[44px] sm:text-[52px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                        {cueStem.tib}
                      </div>
                      {!hideWylie && (
                        <div className="iast-text text-[18px]" style={{ color: 'var(--tibetan)' }}>
                          {cueStem.wylie}
                        </div>
                      )}
                      {currentAnkiItem.dim !== 'meaning' && (
                        <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                          {v.meaningZh}（“{v.meaningEn}”）
                        </div>
                      )}
                    </div>

                    {ankiFlipped ? (
                      <div
                        className="w-full max-w-2xl pt-6 border-t space-y-5 step-reveal"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {renderAnkiTargetAnswer(v, currentAnkiItem.dim)}

                        {/* Full 7-dimension paradigm summary strip on every card back */}
                        <div
                          className="rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-left"
                          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                        >
                          {(
                            [
                              { id: 'present' as const, label: '現時 Pres.' },
                              { id: 'perfective' as const, label: '過去 Perf.' },
                              { id: 'future' as const, label: '未來 Fut.' },
                              { id: 'imperative' as const, label: '命令 Imp.' },
                            ] as const
                          ).map((col) => {
                            const st = getStemDisplay(v, col.id);
                            const hl = currentAnkiItem.dim === col.id;
                            return (
                              <div
                                key={col.id}
                                className="rounded-xl p-2"
                                style={hl ? { backgroundColor: 'var(--tibetan-soft)' } : undefined}
                              >
                                <div className="text-[10.5px] font-mono" style={{ color: hl ? 'var(--tibetan)' : 'var(--text-muted)' }}>
                                  {col.label}
                                </div>
                                <div className={`${fontCssClass} text-[20px] mt-0.5`} style={{ color: 'var(--text-primary)' }}>
                                  {st.tib}
                                </div>
                                <div className="iast-text text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
                                  {st.wylie}
                                </div>
                              </div>
                            );
                          })}
                          <div
                            className="col-span-2 sm:col-span-4 pt-2 border-t flex flex-wrap items-center justify-between gap-2 text-[12px]"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            <span style={{ color: 'var(--text-secondary)' }}>
                              詞義：<strong style={{ color: 'var(--text-primary)' }}>{v.meaningZh}</strong> (“{v.meaningEn}”)
                            </span>
                            <div className="flex items-center gap-1.5 font-mono">
                              <span
                                className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                                style={{
                                  backgroundColor: v.autonomy === 'aut' ? 'var(--success-soft)' : 'rgba(167, 139, 250, 0.16)',
                                  color: v.autonomy === 'aut' ? 'var(--emerald)' : '#a78bfa',
                                }}
                              >
                                {v.autonomy}. {v.autonomy === 'aut' ? '自主' : '非自主'}
                              </span>
                              <span
                                className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                                style={{
                                  backgroundColor: v.transitivity === 'TR' ? 'var(--tibetan-soft)' : 'rgba(245, 158, 11, 0.14)',
                                  color: v.transitivity === 'TR' ? 'var(--tibetan)' : '#f59e0b',
                                }}
                              >
                                {v.transitivity}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setAnkiFlipped(true);
                        }}
                        className="primary-cta px-7 py-2.5 text-[14px] font-medium inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>顯示答案與全四幹表（Space）</span>
                      </button>
                    )}
                  </div>

                  {ankiFlipped && (
                    <div
                      className="px-6 py-4 border-t grid grid-cols-2 sm:grid-cols-4 gap-2.5 step-reveal"
                      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                    >
                      {(
                        [
                          { grade: Rating.Again as Grade, k: '1', label: '重來', color: '#f87171', bg: 'rgba(248,113,113,0.12)', bd: 'rgba(248,113,113,0.32)' },
                          { grade: Rating.Hard as Grade, k: '2', label: '困難', color: '#fbbf24', bg: 'rgba(251,191,36,0.12)', bd: 'rgba(251,191,36,0.32)' },
                          { grade: Rating.Good as Grade, k: '3', label: '良好', color: 'var(--emerald)', bg: 'var(--success-soft)', bd: 'var(--success-border)' },
                          { grade: Rating.Easy as Grade, k: '4', label: '簡單', color: '#60a5fa', bg: 'rgba(96,165,250,0.12)', bd: 'rgba(96,165,250,0.32)' },
                        ] as const
                      ).map((b) => (
                        <button
                          key={b.k}
                          type="button"
                          onClick={() => gradeAnkiItem(currentAnkiItem, b.grade)}
                          className="rounded-2xl px-3 py-3 text-center cursor-pointer transition-transform active:scale-[0.98]"
                          style={{ backgroundColor: b.bg, border: `1px solid ${b.bd}` }}
                        >
                          <div className="text-[11px] font-mono font-medium mb-0.5" style={{ color: b.color }}>
                            {ankiPreviews[b.grade]}
                          </div>
                          <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            <span className="opacity-55 font-mono text-[12px] mr-1">[{b.k}]</span>
                            {b.label}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()
          )}
        </div>
      )}

      {/* ==================== MODE 3: RAPID 7-DIMENSION 4-CHOICE QUIZ ==================== */}
      {mode === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
              每輪均勻涵蓋全部 7 大維度（現時／過去／未來／命令／詞義／aut.-het.／TR-INTR）
            </span>
            <div className="flex items-center gap-1.5">
              {([14, 21, 35] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setQuizSize(n)}
                  className="px-2.5 py-1 rounded-lg text-[11.5px] font-mono cursor-pointer"
                  style={{
                    backgroundColor: quizSize === n ? 'var(--tibetan-soft)' : 'var(--bg-subtle)',
                    color: quizSize === n ? 'var(--tibetan)' : 'var(--text-secondary)',
                    border: `1px solid ${quizSize === n ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {n} 題
                </button>
              ))}
              <button
                type="button"
                onClick={() => startQuizRound()}
                className="soft-cta px-3 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>重新抽題</span>
              </button>
            </div>
          </div>

          {quizDone ? (
            <div className="paper-card rounded-[24px] p-8 text-center space-y-5">
              <div className="space-y-1.5">
                <div className="text-[12px] font-mono" style={{ color: 'var(--tibetan)' }}>
                  7 維度全考完成 · 已同步 FSRS-6 記憶曲線
                </div>
                <h2 className="apple-display text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  正確率 {Math.round((quizCorrect / Math.max(1, quizItems.length)) * 100)}%（{quizCorrect} / {quizItems.length}）
                </h2>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {quizMissed.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQuizRound(quizMissed)}
                    className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>只重測錯題 ({quizMissed.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startQuizRound()}
                  className="soft-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>再測一輪 ({quizSize} 題)</span>
                </button>
              </div>
            </div>
          ) : activeQuizItem ? (
            <div className="paper-card rounded-[26px] overflow-hidden">
              <div className="h-[3px]" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <div
                  className="h-full"
                  style={{
                    width: `${((quizIdx + (quizPicked ? 1 : 0)) / Math.max(1, quizItems.length)) * 100}%`,
                    backgroundColor: 'var(--tibetan)',
                    transition: 'width 240ms var(--ease-out)',
                  }}
                />
              </div>
              <div
                className="px-6 py-3 flex items-center justify-between text-[12px] border-b"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-center gap-2">
                  <span className="font-mono font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    第 {quizIdx + 1} / {quizItems.length} 題
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                  >
                    {VERB_DIMENSIONS.find((d) => d.id === activeQuizItem.dim)?.shortZh}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span style={{ color: 'var(--emerald)' }}>答對 {quizCorrect}</span>
                  {quizStreak >= 2 && (
                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                      <Flame className="w-3.5 h-3.5" /> {quizStreak}
                    </span>
                  )}
                </div>
              </div>

              <div className="px-6 sm:px-10 py-8 space-y-7">
                <div className="text-center space-y-2">
                  <div className="text-[12.5px] font-medium" style={{ color: 'var(--tibetan)' }}>
                    {activeQuizItem.promptLabel}
                  </div>
                  {activeQuizItem.promptTib && (
                    <div className={`${fontCssClass} text-[44px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                      {activeQuizItem.promptTib}
                    </div>
                  )}
                  {!hideWylie && activeQuizItem.promptWylie && (
                    <div className="iast-text text-[18px]" style={{ color: 'var(--tibetan)' }}>
                      {activeQuizItem.promptWylie}
                    </div>
                  )}
                  {activeQuizItem.promptSub && (
                    <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                      {activeQuizItem.promptSub}
                    </div>
                  )}
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    activeQuizItem.options.length === 2 ? 'sm:grid-cols-2 max-w-2xl' : 'sm:grid-cols-2 max-w-3xl'
                  } gap-3 mx-auto`}
                >
                  {activeQuizItem.options.map((opt, idx) => {
                    const picked = quizPicked === opt.id;
                    const right = opt.id === activeQuizItem.correctId;
                    const answered = quizPicked !== null;
                    let bg = 'var(--bg-subtle)';
                    let bd = 'var(--border-hairline)';
                    if (answered) {
                      if (right) {
                        bg = 'var(--success-soft)';
                        bd = 'var(--success-border)';
                      } else if (picked && !right) {
                        bg = 'rgba(248,113,113,0.14)';
                        bd = 'rgba(248,113,113,0.45)';
                      }
                    }
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => handlePickQuiz(opt.id)}
                        className="rounded-2xl p-4 text-left flex items-start gap-3 cursor-pointer disabled:cursor-default"
                        style={{ backgroundColor: bg, border: `1px solid ${bd}` }}
                      >
                        <span
                          className="w-6 h-6 rounded-lg text-[11.5px] font-mono font-semibold shrink-0 inline-flex items-center justify-center mt-0.5"
                          style={{
                            backgroundColor: answered && right ? 'var(--emerald)' : 'var(--bg-card)',
                            color: answered && right ? '#fff' : 'var(--text-muted)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {idx + 1}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div
                            className={opt.isTib ? `${fontCssClass} text-[24px] leading-snug` : 'text-[14.5px] font-semibold'}
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {opt.primary}
                          </div>
                          {opt.secondary && (
                            <div
                              className={opt.isTib ? 'iast-text text-[13px]' : 'text-[12px] mt-0.5'}
                              style={{ color: opt.isTib ? 'var(--tibetan)' : 'var(--text-muted)' }}
                            >
                              {opt.secondary}
                            </div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {quizPicked !== null && (
                  <div
                    className="max-w-3xl mx-auto rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 step-reveal"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="space-y-1 text-[12.5px]">
                      <div
                        className="font-semibold"
                        style={{ color: quizPicked === activeQuizItem.correctId ? 'var(--emerald)' : '#f87171' }}
                      >
                        {quizPicked === activeQuizItem.correctId ? '✓ 正確！' : '✗ 記錯了，請核對完整四幹：'}
                      </div>
                      <div className="flex flex-wrap items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
                        <span>Pres. {activeQuizItem.verb.presentWylie}</span>
                        <span>·</span>
                        <span>Perf. {activeQuizItem.verb.perfectiveWylie}</span>
                        <span>·</span>
                        <span>Fut. {activeQuizItem.verb.futureWylie}</span>
                        <span>·</span>
                        <span>Imp. {activeQuizItem.verb.imperativeWylie}</span>
                        <span>·</span>
                        <span>{activeQuizItem.verb.autonomy}. / {activeQuizItem.verb.transitivity}</span>
                      </div>
                      {activeQuizItem.verb.autonomyNoteZh && (
                        <div style={{ color: 'var(--accent)' }}>⚠ {activeQuizItem.verb.autonomyNoteZh}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleNextQuiz}
                      className="primary-cta px-5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <span>{quizIdx + 1 >= quizItems.length ? '查看成績' : '下一題 (Space)'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* ==================== MODE 4: 7-DIMENSION RADAR + MASKABLE VERB TABLE ==================== */}
      {mode === 'table' && (
        <div className="space-y-5">
          {/* 7-Dimension Mastery Bars */}
          <div className="paper-card rounded-[22px] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  7 大動詞維度掌握儀表板
                </h2>
                <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  點擊任一維度卡片即可直接進入該維度的 Anki FSRS 專項強化抽卡
                </p>
              </div>
              <div className="flex items-center gap-2">
                {weakestDim && (
                  <button
                    type="button"
                    onClick={() => {
                      setAnkiDimFilter(weakestDim.id);
                      setMode('anki');
                      setAnkiFlipped(false);
                    }}
                    className="primary-cta px-3.5 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>專攻最弱維度：{weakestDim.shortZh}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => exportTibetanVerbsTsv(activeVerbs, deckId)}
                  className="soft-cta px-3.5 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>匯出 Anki TSV ({activeVerbs.length})</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
              {VERB_DIMENSIONS.map((d) => {
                const st = store.dimStats[d.id] || { attempts: 0, correct: 0 };
                const pct = st.attempts > 0 ? Math.round((st.correct / st.attempts) * 100) : null;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setAnkiDimFilter(d.id);
                      setMode('anki');
                      setAnkiFlipped(false);
                    }}
                    className="rounded-xl p-3 text-left cursor-pointer space-y-1.5 transition-all"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="text-[11.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {d.shortZh}
                    </div>
                    <div
                      className="text-[18px] font-semibold font-mono tabular-nums"
                      style={{
                        color: pct === null ? 'var(--text-muted)' : pct >= 80 ? 'var(--emerald)' : pct >= 60 ? '#fbbf24' : '#f87171',
                      }}
                    >
                      {pct === null ? '—' : `${pct}%`}
                    </div>
                    <div className="text-[10.5px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      已測 {st.attempts} 次
                    </div>
                    <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct || 0}%`, backgroundColor: 'var(--tibetan)' }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Maskable Full Reference Table */}
          <div className="paper-card rounded-[22px] overflow-hidden">
            <div
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                <span style={{ color: 'var(--text-muted)' }}>遮罩自測欄位：</span>
                {(
                  [
                    { id: 'perfective', label: '過去幹' },
                    { id: 'future', label: '未來幹' },
                    { id: 'imperative', label: '命令式' },
                    { id: 'meaning', label: '詞義' },
                    { id: 'autonomy', label: 'aut./het.' },
                    { id: 'transitivity', label: 'TR/INTR' },
                  ] as const
                ).map((col) => (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => toggleMaskCol(col.id)}
                    className="px-2.5 py-1 rounded-full font-medium cursor-pointer"
                    style={{
                      backgroundColor: maskedCols[col.id] ? 'var(--tibetan-soft)' : 'var(--bg-card)',
                      color: maskedCols[col.id] ? 'var(--tibetan)' : 'var(--text-secondary)',
                      border: `1px solid ${maskedCols[col.id] ? 'var(--tibetan)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {maskedCols[col.id] ? `已遮 ${col.label}` : `遮 ${col.label}`}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-1.5 text-[11.5px]">
                {(['all', 'aut', 'het'] as const).map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setTableFilterAut(a)}
                    className="px-2 py-0.5 rounded-md cursor-pointer"
                    style={{
                      backgroundColor: tableFilterAut === a ? 'var(--bg-selected)' : 'transparent',
                      color: tableFilterAut === a ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {a === 'all' ? '全部' : `${a}.`}
                  </button>
                ))}
                <span className="opacity-25">|</span>
                {(['all', 'TR', 'INTR'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTableFilterTr(t)}
                    className="px-2 py-0.5 rounded-md cursor-pointer"
                    style={{
                      backgroundColor: tableFilterTr === t ? 'var(--bg-selected)' : 'transparent',
                      color: tableFilterTr === t ? 'var(--text-primary)' : 'var(--text-muted)',
                    }}
                  >
                    {t === 'all' ? '全部' : t}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr
                    className="text-[11px] uppercase tracking-wider border-b whitespace-nowrap"
                    style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline)' }}
                  >
                    <th className="py-2.5 px-3.5 font-medium">現時幹 Pres.</th>
                    <th className="py-2.5 px-3.5 font-medium">過去幹 Perf.</th>
                    <th className="py-2.5 px-3.5 font-medium">未來幹 Fut.</th>
                    <th className="py-2.5 px-3.5 font-medium">命令式 Imp.</th>
                    <th className="py-2.5 px-3.5 font-medium">詞義</th>
                    <th className="py-2.5 px-3.5 font-medium">aut./het.</th>
                    <th className="py-2.5 px-3.5 font-medium">TR/INTR</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                  {filteredTableVerbs.slice(0, 120).map((v) => {
                    const renderMaskedCell = (colKey: string, content: ReactNode) => {
                      const cellId = `${v.id}:${colKey}`;
                      const hidden = maskedCols[colKey] && !peekCells[cellId];
                      return (
                        <td
                          className={`py-2.5 px-3.5 align-top ${hidden ? 'cursor-pointer' : ''}`}
                          onClick={() => {
                            if (hidden) setPeekCells((p) => ({ ...p, [cellId]: true }));
                          }}
                        >
                          {hidden ? (
                            <span
                              className="inline-block px-2 py-0.5 rounded text-[11px] select-none whitespace-nowrap"
                              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                            >
                              點擊核對
                            </span>
                          ) : (
                            content
                          )}
                        </td>
                      );
                    };

                    return (
                      <tr key={v.id}>
                        <td className="py-2.5 px-3.5 align-top whitespace-nowrap">
                          <span className={`${fontCssClass} text-[19px] mr-1.5`} style={{ color: 'var(--text-primary)' }}>
                            {v.presentTib}
                          </span>
                          {!hideWylie && (
                            <span className="iast-text text-[12px]" style={{ color: 'var(--tibetan)' }}>
                              {v.presentWylie}
                            </span>
                          )}
                        </td>
                        {renderMaskedCell(
                          'perfective',
                          <span className="whitespace-nowrap">
                            <span className={`${fontCssClass} text-[19px] mr-1.5`}>{v.perfectiveTib}</span>
                            {!hideWylie && <span className="iast-text text-[12px] opacity-75">{v.perfectiveWylie}</span>}
                          </span>,
                        )}
                        {renderMaskedCell(
                          'future',
                          <span className="whitespace-nowrap">
                            <span className={`${fontCssClass} text-[19px] mr-1.5`}>{v.futureTib}</span>
                            {!hideWylie && <span className="iast-text text-[12px] opacity-75">{v.futureWylie}</span>}
                          </span>,
                        )}
                        {renderMaskedCell(
                          'imperative',
                          isNoImperative(v.imperativeWylie) ? (
                            <span style={{ color: 'var(--text-muted)' }}>–</span>
                          ) : (
                            <span className="whitespace-nowrap">
                              <span className={`${fontCssClass} text-[19px] mr-1.5`}>{v.imperativeTib}</span>
                              {!hideWylie && <span className="iast-text text-[12px] opacity-75">{v.imperativeWylie}</span>}
                            </span>
                          ),
                        )}
                        {renderMaskedCell(
                          'meaning',
                          <div>
                            <div style={{ color: 'var(--text-primary)' }}>{v.meaningZh}</div>
                            {v.meaningEn !== v.meaningZh && (
                              <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                                “{v.meaningEn}”
                              </div>
                            )}
                          </div>,
                        )}
                        {renderMaskedCell(
                          'autonomy',
                          <div>
                            <span
                              className="inline-block px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold"
                              style={{
                                backgroundColor: v.autonomy === 'aut' ? 'var(--success-soft)' : 'rgba(167,139,250,0.16)',
                                color: v.autonomy === 'aut' ? 'var(--emerald)' : '#a78bfa',
                              }}
                            >
                              {v.autonomy}.
                            </span>
                            {v.autonomyNoteZh && (
                              <div className="text-[10.5px] mt-1 max-w-[150px]" style={{ color: 'var(--accent)' }}>
                                {v.autonomyNoteZh}
                              </div>
                            )}
                          </div>,
                        )}
                        {renderMaskedCell(
                          'transitivity',
                          <span
                            className="inline-block px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold"
                            style={{
                              backgroundColor: v.transitivity === 'TR' ? 'var(--tibetan-soft)' : 'rgba(245,158,11,0.14)',
                              color: v.transitivity === 'TR' ? 'var(--tibetan)' : '#f59e0b',
                            }}
                          >
                            {v.transitivity}
                          </span>,
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
