import { useCallback, useEffect, useMemo, useState } from 'react';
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
  Layers,
  PauseCircle,
  PlayCircle,
  RotateCcw,
  Search,
  Settings2,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Target,
  Undo2,
  XCircle,
} from 'lucide-react';
import { resolveReaderDocId } from '../data/textbook_matched_types';
import {
  ANKI_PILLARS,
  ANKI_PILLAR_ORDER,
  FSRSVersion,
  Rating,
  State,
  buildAnkiQueue,
  computeStreakDays,
  createEmptyPillarStore,
  createFsrsScheduler,
  deserializeCard,
  exportDeckToAnkiTsv,
  formatFsrsIntervalZh,
  getCardStateLabelZh,
  getTodayKey,
  hydrateFsrsFromLocalServer,
  loadPillarAnkiCards,
  pickSmartDistractors,
  readPillarStore,
  serializeCard,
  writePillarStore,
  type AnkiDeckSettings,
  type AnkiPillarId,
  type AnkiPillarStore,
  type AnkiVocabCard,
  type Grade,
  type ReviewLog,
} from '../utils/ankiFsrsEngine';

type StudioTab = 'review' | 'quiz' | 'stats';
type CardDirection = 'front' | 'blind' | 'reverse';
type QuizDirection = 'script_to_gloss' | 'blind_to_gloss' | 'gloss_to_script';

interface UndoRecord {
  cardId: string;
  prevRaw: AnkiPillarStore['cards'][string] | undefined;
  wasNew: boolean;
  wasCorrect: boolean;
  log?: ReviewLog;
}

interface QuizQuestion {
  target: AnkiVocabCard;
  options: AnkiVocabCard[];
}

function getSourceShortLabel(src: string): string {
  const map: Record<string, string> = {
    Maurer: 'Maurer',
    MaurerVol2: 'Maurer Vol.2',
    LuoHong: '羅鴻',
    Bandeng_SKT2025: '般燈法師',
    Bialek2022: 'Bialek 2022',
    Bialek2026: 'Bialek 2026',
    Hahn: 'Hahn',
    HahnDe: 'Hahn (德)',
    Bentor: 'Bentor',
    Samuels: 'Samuels',
    Tournadre: 'Tournadre MST',
    TangutCorpus: '西夏語教材',
    ZhPhonCorpus: '漢語音韻學',
  };
  return map[src] || src;
}

export function AnkiDeckStudioView({
  pillarId,
  initialUnitId = 'all',
  onChangePillar,
  onBackHome,
  onOpenPillarCourse,
  onOpenReader,
}: {
  pillarId: AnkiPillarId;
  initialUnitId?: string;
  onChangePillar: (nextPillar: AnkiPillarId) => void;
  onBackHome: () => void;
  onOpenPillarCourse: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const pillar = ANKI_PILLARS[pillarId];

  const [tab, setTab] = useState<StudioTab>('review');
  const [cards, setCards] = useState<AnkiVocabCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [store, setStore] = useState<AnkiPillarStore>(() => readPillarStore(pillarId));

  // Scope & card display controls
  const [unitFilter, setUnitFilter] = useState<string>(initialUnitId || 'all');
  const [posFilter, setPosFilter] = useState<string>('all');
  const [direction, setDirection] = useState<CardDirection>('front');
  const [showSettings, setShowSettings] = useState(false);

  // Review session state
  const [flipped, setFlipped] = useState(false);
  const [extraNewQuota, setExtraNewQuota] = useState(0);
  const [undoStack, setUndoStack] = useState<UndoRecord[]>([]);
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [nowTick, setNowTick] = useState<number>(() => Date.now());

  // Quiz session state
  const [quizCount, setQuizCount] = useState<10 | 20 | 30>(20);
  const [quizDirection, setQuizDirection] = useState<QuizDirection>('script_to_gloss');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPickedId, setQuizPickedId] = useState<string | null>(null);
  const [quizCorrectCount, setQuizCorrectCount] = useState(0);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizBestStreak, setQuizBestStreak] = useState(0);
  const [quizMissed, setQuizMissed] = useState<AnkiVocabCard[]>([]);
  const [quizDone, setQuizDone] = useState(false);

  // Stats/Browser state
  const [browserFilter, setBrowserFilter] = useState<'all' | 'due' | 'mature' | 'lapses' | 'suspended'>('all');
  const [browserQuery, setBrowserQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Load pillar cards & hydrate disk FSRS state when pillar changes
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setUnitFilter(initialUnitId || 'all');
    setPosFilter('all');
    setFlipped(false);
    setExtraNewQuota(0);
    setUndoStack([]);
    setConfirmReset(false);
    setStore(readPillarStore(pillarId));

    void Promise.all([loadPillarAnkiCards(pillarId), hydrateFsrsFromLocalServer()]).then(
      ([loadedCards]) => {
        if (cancelled) return;
        setCards(loadedCards);
        setStore(readPillarStore(pillarId));
        setLoading(false);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [pillarId, initialUnitId]);

  // Periodically refresh nowTick so intra-day learning cards (1m / 5m / 10m) surface accurately
  useEffect(() => {
    const id = setInterval(() => setNowTick(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);

  const persistStore = useCallback(
    (updater: (prev: AnkiPillarStore) => AnkiPillarStore) => {
      setStore((prev) => {
        const next = updater(prev);
        writePillarStore(pillarId, next);
        return next;
      });
    },
    [pillarId],
  );

  const scheduler = useMemo(() => createFsrsScheduler(store.settings), [store.settings]);

  const posCategories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const c of cards) {
      if (unitFilter !== 'all' && c.unitId !== unitFilter) continue;
      counts.set(c.posCategory, (counts.get(c.posCategory) || 0) + 1);
    }
    return Array.from(counts.entries()).sort((a, b) => b[1] - a[1]);
  }, [cards, unitFilter]);

  const unitCounts = useMemo(() => {
    const m = new Map<string, number>();
    for (const c of cards) {
      m.set(c.unitId, (m.get(c.unitId) || 0) + 1);
    }
    return m;
  }, [cards]);

  const filteredPool = useMemo(() => {
    return cards.filter((c) => {
      if (unitFilter !== 'all' && c.unitId !== unitFilter) return false;
      if (posFilter !== 'all' && c.posCategory !== posFilter) return false;
      return true;
    });
  }, [cards, unitFilter, posFilter]);

  const now = useMemo(() => new Date(nowTick), [nowTick]);

  const queue = useMemo(
    () => buildAnkiQueue(filteredPool, store, now, extraNewQuota),
    [filteredPool, store, now, extraNewQuota],
  );

  const currentCard: AnkiVocabCard | undefined = queue.orderedQueue[0];

  const currentFsrsCard = useMemo(() => {
    if (!currentCard) return null;
    return deserializeCard(store.cards[currentCard.id], now);
  }, [currentCard, store.cards, now]);

  const ratingPreviews = useMemo(() => {
    if (!currentFsrsCard) return null;
    const res = scheduler.repeat(currentFsrsCard, now);
    return {
      [Rating.Again]: {
        record: res[Rating.Again],
        intervalLabel: formatFsrsIntervalZh(res[Rating.Again].card.due, now),
      },
      [Rating.Hard]: {
        record: res[Rating.Hard],
        intervalLabel: formatFsrsIntervalZh(res[Rating.Hard].card.due, now),
      },
      [Rating.Good]: {
        record: res[Rating.Good],
        intervalLabel: formatFsrsIntervalZh(res[Rating.Good].card.due, now),
      },
      [Rating.Easy]: {
        record: res[Rating.Easy],
        intervalLabel: formatFsrsIntervalZh(res[Rating.Easy].card.due, now),
      },
    };
  }, [currentFsrsCard, scheduler, now]);

  const currentRetrievability = useMemo(() => {
    if (!currentFsrsCard || currentFsrsCard.state === State.New) return null;
    try {
      const r = scheduler.retrievability(currentFsrsCard, now);
      return typeof r === 'number' && Number.isFinite(r) ? Math.round(r * 100) : null;
    } catch {
      return null;
    }
  }, [currentFsrsCard, scheduler, now]);

  const todayKey = getTodayKey(now);
  const reviewedToday = store.dailyHistory[todayKey]?.reviewed || 0;
  const streakDays = useMemo(() => computeStreakDays(store.dailyHistory), [store.dailyHistory]);

  const applyCardGrade = useCallback(
    (card: AnkiVocabCard, grade: Grade, recordUndo: boolean = true) => {
      const reviewTime = new Date();
      const tKey = getTodayKey(reviewTime);
      const prevRaw = store.cards[card.id];
      const fsrsCard = deserializeCard(prevRaw, reviewTime);
      const wasNew = !prevRaw || prevRaw.state === State.New;
      const outcome = scheduler.repeat(fsrsCard, reviewTime)[grade];
      const nextSerialized = serializeCard(outcome.card);
      const isCorrect = grade !== Rating.Again;

      if (recordUndo) {
        setUndoStack((prev) => [
          ...prev.slice(-19),
          {
            cardId: card.id,
            prevRaw,
            wasNew,
            wasCorrect: isCorrect,
            log: outcome.log,
          },
        ]);
      }

      persistStore((prev) => {
        const prevDay = prev.dailyHistory[tKey] || { reviewed: 0, newSeen: 0, correct: 0 };
        return {
          ...prev,
          cards: {
            ...prev.cards,
            [card.id]: nextSerialized,
          },
          dailyHistory: {
            ...prev.dailyHistory,
            [tKey]: {
              reviewed: prevDay.reviewed + 1,
              newSeen: prevDay.newSeen + (wasNew ? 1 : 0),
              correct: prevDay.correct + (isCorrect ? 1 : 0),
            },
          },
        };
      });

      setSessionReviewed((n) => n + 1);
      setFlipped(false);
      setNowTick(Date.now());
    },
    [store.cards, scheduler, persistStore],
  );

  const handleUndo = useCallback(() => {
    const last = undoStack[undoStack.length - 1];
    if (!last) return;
    setUndoStack((prev) => prev.slice(0, -1));
    const tKey = getTodayKey();
    persistStore((prev) => {
      const nextCards = { ...prev.cards };
      if (last.prevRaw) {
        nextCards[last.cardId] = last.prevRaw;
      } else {
        delete nextCards[last.cardId];
      }
      const prevDay = prev.dailyHistory[tKey];
      const nextHistory = { ...prev.dailyHistory };
      if (prevDay) {
        nextHistory[tKey] = {
          reviewed: Math.max(0, prevDay.reviewed - 1),
          newSeen: Math.max(0, prevDay.newSeen - (last.wasNew ? 1 : 0)),
          correct: Math.max(0, prevDay.correct - (last.wasCorrect ? 1 : 0)),
        };
      }
      return { ...prev, cards: nextCards, dailyHistory: nextHistory };
    });
    setFlipped(false);
    setNowTick(Date.now());
  }, [undoStack, persistStore]);

  const handleBuryCurrent = useCallback(() => {
    if (!currentCard) return;
    const tKey = getTodayKey();
    persistStore((prev) => ({
      ...prev,
      buried: { ...prev.buried, [currentCard.id]: tKey },
    }));
    setFlipped(false);
  }, [currentCard, persistStore]);

  const handleToggleSuspend = useCallback(
    (cardId: string) => {
      persistStore((prev) => {
        const exists = prev.suspended.includes(cardId);
        return {
          ...prev,
          suspended: exists
            ? prev.suspended.filter((id) => id !== cardId)
            : [...prev.suspended, cardId],
        };
      });
      setFlipped(false);
    },
    [persistStore],
  );

  const handleForgetCard = useCallback(
    (cardId: string) => {
      persistStore((prev) => {
        const nextCards = { ...prev.cards };
        delete nextCards[cardId];
        return { ...prev, cards: nextCards };
      });
    },
    [persistStore],
  );

  const updateSettings = useCallback(
    (patch: Partial<AnkiDeckSettings>) => {
      persistStore((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...patch },
      }));
    },
    [persistStore],
  );

  // ==================== QUIZ BUILDER ====================
  const startNewQuizRound = useCallback(
    (customTargets?: AnkiVocabCard[]) => {
      const sourcePool = customTargets && customTargets.length > 0 ? customTargets : filteredPool;
      if (sourcePool.length === 0) {
        setQuizQuestions([]);
        setQuizDone(false);
        return;
      }

      let selected: AnkiVocabCard[];
      if (customTargets && customTargets.length > 0) {
        selected = [...customTargets].sort(() => Math.random() - 0.5);
      } else {
        // Prioritize due/learning cards first, then fill randomly from scope
        const dueIds = new Set([...queue.learningQueue, ...queue.reviewQueue].map((c) => c.id));
        const prioritized = sourcePool.filter((c) => dueIds.has(c.id));
        const rest = sourcePool.filter((c) => !dueIds.has(c.id)).sort(() => Math.random() - 0.5);
        selected = [...prioritized, ...rest].slice(0, Math.min(quizCount, sourcePool.length));
        selected = selected.sort(() => Math.random() - 0.5);
      }

      const qs: QuizQuestion[] = selected.map((target) => {
        const distractors = pickSmartDistractors(target, cards.length >= 4 ? cards : sourcePool, 3);
        const options = [target, ...distractors].sort(() => Math.random() - 0.5);
        return { target, options };
      });

      setQuizQuestions(qs);
      setQuizIdx(0);
      setQuizPickedId(null);
      setQuizCorrectCount(0);
      setQuizStreak(0);
      setQuizBestStreak(0);
      setQuizMissed([]);
      setQuizDone(false);
    },
    [filteredPool, queue.learningQueue, queue.reviewQueue, quizCount, cards],
  );

  useEffect(() => {
    if (tab === 'quiz' && !loading && filteredPool.length > 0) {
      startNewQuizRound();
    }
  }, [tab, loading, unitFilter, posFilter, quizCount, pillarId]);

  const currentQuestion = quizQuestions[quizIdx];

  const handleQuizPick = useCallback(
    (opt: AnkiVocabCard) => {
      if (!currentQuestion || quizPickedId !== null) return;
      setQuizPickedId(opt.id);
      const isRight = opt.id === currentQuestion.target.id;
      if (isRight) {
        setQuizCorrectCount((n) => n + 1);
        setQuizStreak((s) => {
          const next = s + 1;
          setQuizBestStreak((b) => Math.max(b, next));
          return next;
        });
        applyCardGrade(currentQuestion.target, Rating.Good, false);
      } else {
        setQuizStreak(0);
        setQuizMissed((prev) =>
          prev.some((x) => x.id === currentQuestion.target.id) ? prev : [...prev, currentQuestion.target],
        );
        applyCardGrade(currentQuestion.target, Rating.Again, false);
      }
    },
    [currentQuestion, quizPickedId, applyCardGrade],
  );

  const handleQuizNext = useCallback(() => {
    if (quizIdx + 1 >= quizQuestions.length) {
      setQuizDone(true);
    } else {
      setQuizIdx((i) => i + 1);
      setQuizPickedId(null);
    }
  }, [quizIdx, quizQuestions.length]);

  // ==================== KEYBOARD SHORTCUTS (ANKI ERGONOMICS) ====================
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (tab === 'review' && currentCard) {
        if (e.code === 'Space') {
          e.preventDefault();
          if (!flipped) setFlipped(true);
          else applyCardGrade(currentCard, Rating.Good);
        } else if (flipped && e.key === '1') {
          e.preventDefault();
          applyCardGrade(currentCard, Rating.Again);
        } else if (flipped && e.key === '2') {
          e.preventDefault();
          applyCardGrade(currentCard, Rating.Hard);
        } else if (flipped && e.key === '3') {
          e.preventDefault();
          applyCardGrade(currentCard, Rating.Good);
        } else if (flipped && e.key === '4') {
          e.preventDefault();
          applyCardGrade(currentCard, Rating.Easy);
        } else if (e.key === 'z' || e.key === 'Z') {
          if (undoStack.length > 0) {
            e.preventDefault();
            handleUndo();
          }
        } else if (e.key === 'b' || e.key === 'B') {
          e.preventDefault();
          handleBuryCurrent();
        }
      } else if (tab === 'quiz' && currentQuestion && !quizDone) {
        if (quizPickedId === null && ['1', '2', '3', '4'].includes(e.key)) {
          const idx = Number(e.key) - 1;
          const opt = currentQuestion.options[idx];
          if (opt) {
            e.preventDefault();
            handleQuizPick(opt);
          }
        } else if (quizPickedId !== null && (e.code === 'Space' || e.code === 'Enter')) {
          e.preventDefault();
          handleQuizNext();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    tab,
    currentCard,
    flipped,
    applyCardGrade,
    undoStack.length,
    handleUndo,
    handleBuryCurrent,
    currentQuestion,
    quizDone,
    quizPickedId,
    handleQuizPick,
    handleQuizNext,
  ]);

  // ==================== STATS & CARD BROWSER DATA ====================
  const statsBreakdown = useMemo(() => {
    const suspendedSet = new Set(store.suspended);
    let newCnt = 0;
    let learnCnt = 0;
    let youngCnt = 0;
    let matureCnt = 0;
    let lapsesCnt = 0;
    let totalStability = 0;
    let reviewedCardCount = 0;

    for (const c of cards) {
      if (suspendedSet.has(c.id)) continue;
      const raw = store.cards[c.id];
      if (!raw || raw.state === State.New) {
        newCnt += 1;
      } else if (raw.state === State.Learning || raw.state === State.Relearning) {
        learnCnt += 1;
        if (raw.lapses > 0) lapsesCnt += 1;
      } else if (raw.state === State.Review) {
        reviewedCardCount += 1;
        totalStability += raw.stability || 0;
        if (raw.lapses > 0) lapsesCnt += 1;
        if ((raw.scheduled_days || 0) >= 21) matureCnt += 1;
        else youngCnt += 1;
      }
    }

    // Last 14 days activity
    const days14: Array<{ key: string; label: string; count: number }> = [];
    for (let i = 13; i >= 0; i -= 1) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = getTodayKey(d);
      days14.push({
        key: k,
        label: `${d.getMonth() + 1}/${d.getDate()}`,
        count: store.dailyHistory[k]?.reviewed || 0,
      });
    }

    return {
      total: cards.length,
      newCnt,
      learnCnt,
      youngCnt,
      matureCnt,
      suspendedCnt: store.suspended.length,
      lapsesCnt,
      avgStability: reviewedCardCount > 0 ? totalStability / reviewedCardCount : 0,
      days14,
      maxDay: Math.max(1, ...days14.map((d) => d.count)),
    };
  }, [cards, store]);

  const browserCards = useMemo(() => {
    const q = browserQuery.trim().toLowerCase();
    const suspendedSet = new Set(store.suspended);
    const nowMs = Date.now();
    return cards
      .filter((c) => {
        const raw = store.cards[c.id];
        if (browserFilter === 'suspended') return suspendedSet.has(c.id);
        if (browserFilter === 'mature') return raw?.state === State.Review && (raw.scheduled_days || 0) >= 21;
        if (browserFilter === 'lapses') return (raw?.lapses || 0) > 0;
        if (browserFilter === 'due') {
          if (suspendedSet.has(c.id)) return false;
          return raw && raw.state !== State.New && Date.parse(raw.due) <= nowMs;
        }
        return true;
      })
      .filter((c) => {
        if (!q) return true;
        return (
          c.script.toLowerCase().includes(q) ||
          c.translit.toLowerCase().includes(q) ||
          c.glossZh.toLowerCase().includes(q) ||
          (c.glossEn || '').toLowerCase().includes(q) ||
          c.unitLabel.toLowerCase().includes(q)
        );
      })
      .slice(0, 120);
  }, [cards, store.cards, store.suspended, browserFilter, browserQuery]);

  const renderScriptBlock = (card: AnkiVocabCard, large: boolean = true) => {
    const sizeCls =
      pillarId === 'tangut'
        ? large
          ? 'text-[42px] sm:text-[52px]'
          : 'text-[24px]'
        : pillarId === 'zh_phon'
          ? large
            ? 'text-[34px] sm:text-[42px]'
            : 'text-[20px]'
          : large
            ? 'text-[36px] sm:text-[46px]'
            : 'text-[22px]';
    return (
      <div
        className={`${pillar.scriptClass} ${sizeCls} leading-snug tracking-wide`}
        style={{ color: 'var(--text-primary)' }}
        lang={pillar.scriptLang}
      >
        {card.script || card.translit}
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10 space-y-6 apple-enter">
      {/* Top Breadcrumb & 6-Language Deck Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
            style={{ color: 'var(--text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>首頁</span>
          </button>
          <span className="opacity-25 text-xs">·</span>
          <button
            type="button"
            onClick={() => onOpenPillarCourse(pillarId, unitFilter !== 'all' ? unitFilter : undefined)}
            className="text-[13px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 hover:underline"
            style={{ color: pillar.accentColor }}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>前往{pillar.shortNameZh}正課</span>
          </button>
        </div>

        {/* Quick Pillar Deck Switcher */}
        <div className="flex flex-wrap items-center gap-1">
          {ANKI_PILLAR_ORDER.map((pid) => {
            const p = ANKI_PILLARS[pid];
            const active = pid === pillarId;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onChangePillar(pid)}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? p.accentSoft : 'transparent',
                  color: active ? p.accentColor : 'var(--text-muted)',
                  border: `1px solid ${active ? p.accentColor : 'var(--border-hairline)'}`,
                }}
              >
                {p.shortNameZh}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Header + Anki Live Queue Counters */}
      <header
        className="paper-card rounded-[24px] p-6 sm:p-7 space-y-5"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className={`${pillar.scriptClass} text-[22px] leading-none`} style={{ color: pillar.accentColor }}>
                {pillar.scriptSample}
              </span>
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded-full"
                style={{
                  backgroundColor: pillar.accentSoft,
                  color: pillar.accentColor,
                }}
              >
                Anki FSRS-6 ({FSRSVersion})
              </span>
              {streakDays > 0 && (
                <span
                  className="text-[11.5px] font-medium inline-flex items-center gap-1 px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
                >
                  <Flame className="w-3 h-3" />
                  <span>連續 {streakDays} 天</span>
                </span>
              )}
            </div>
            <h1
              className="apple-display text-[24px] sm:text-[28px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              {pillar.nameZh} · 單詞卡抽卡測驗工作坊
            </h1>
            <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
              {pillar.subtitleZh} · 共收錄 <strong className="tabular-nums">{cards.length || pillar.estimatedVocabCount}</strong> 張詞卡，採用開源 <code>ts-fsrs</code>（Anki 新一代記憶曲線算法）自動排程。
            </p>
          </div>

          {/* Anki Classic 4-Bucket Live Counter */}
          <div className="grid grid-cols-4 gap-2 shrink-0">
            <div
              className="rounded-xl px-3 py-2 text-center"
              style={{ backgroundColor: 'rgba(96, 165, 250, 0.10)', border: '1px solid rgba(96, 165, 250, 0.24)' }}
            >
              <div className="text-[18px] font-semibold tabular-nums leading-tight" style={{ color: '#60a5fa' }}>
                {queue.newQueue.length}
              </div>
              <div className="text-[10.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                今日新卡
              </div>
            </div>
            <div
              className="rounded-xl px-3 py-2 text-center"
              style={{ backgroundColor: 'rgba(245, 158, 11, 0.10)', border: '1px solid rgba(245, 158, 11, 0.24)' }}
            >
              <div className="text-[18px] font-semibold tabular-nums leading-tight" style={{ color: '#f59e0b' }}>
                {queue.learningQueue.length}
              </div>
              <div className="text-[10.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                學習中
              </div>
            </div>
            <div
              className="rounded-xl px-3 py-2 text-center"
              style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)' }}
            >
              <div className="text-[18px] font-semibold tabular-nums leading-tight" style={{ color: 'var(--emerald)' }}>
                {queue.reviewQueue.length}
              </div>
              <div className="text-[10.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                待複習
              </div>
            </div>
            <div
              className="rounded-xl px-3 py-2 text-center"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="text-[18px] font-semibold tabular-nums leading-tight" style={{ color: 'var(--text-primary)' }}>
                {reviewedToday}
              </div>
              <div className="text-[10.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                今日已練
              </div>
            </div>
          </div>
        </div>

        {/* Mode Switcher + Scope Bar */}
        <div
          className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="apple-segmented inline-flex items-center p-1">
            <button
              type="button"
              onClick={() => setTab('review')}
              data-active={tab === 'review'}
              className="apple-segmented-item px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Anki 抽卡複習</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('quiz')}
              data-active={tab === 'quiz'}
              className="apple-segmented-item px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Target className="w-3.5 h-3.5" />
              <span>抽卡四選一測驗</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('stats')}
              data-active={tab === 'stats'}
              className="apple-segmented-item px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>記憶統計 & 匯出 Anki</span>
            </button>
          </div>

          {/* Scope selectors */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={unitFilter}
              onChange={(e) => {
                setUnitFilter(e.target.value);
                setFlipped(false);
              }}
              aria-label="選擇單元範圍"
              className="rounded-full px-3 py-1.5 text-[12px] font-medium outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <option value="all">全部單元（{cards.length} 詞）</option>
              {pillar.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.labelPrefix} · {u.titleZh.slice(0, 18)} ({unitCounts.get(u.id) || 0})
                </option>
              ))}
            </select>

            <select
              value={posFilter}
              onChange={(e) => {
                setPosFilter(e.target.value);
                setFlipped(false);
              }}
              aria-label="選擇詞類篩選"
              className="rounded-full px-3 py-1.5 text-[12px] font-medium outline-none cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <option value="all">全部詞類</option>
              {posCategories.map(([cat, cnt]) => (
                <option key={cat} value={cat}>
                  {cat} ({cnt})
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowSettings((v) => !v)}
              className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
              style={showSettings ? { borderColor: pillar.accentColor, color: pillar.accentColor } : undefined}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>FSRS 設定</span>
            </button>
          </div>
        </div>

        {/* Collapsible FSRS-6 Settings Drawer */}
        {showSettings && (
          <div
            className="step-reveal rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="space-y-1.5">
              <div className="text-[11.5px] font-medium flex items-center gap-1.5" style={{ color: 'var(--text-secondary)' }}>
                <Settings2 className="w-3.5 h-3.5" />
                <span>目標記憶保留率 (Desired Retention)</span>
              </div>
              <div className="flex items-center gap-1.5">
                {([0.85, 0.9, 0.95] as const).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => updateSettings({ requestRetention: r })}
                    className="px-2.5 py-1 rounded-lg text-[12px] font-mono cursor-pointer"
                    style={{
                      backgroundColor:
                        store.settings.requestRetention === r ? pillar.accentSoft : 'var(--bg-card)',
                      color:
                        store.settings.requestRetention === r ? pillar.accentColor : 'var(--text-secondary)',
                      border: `1px solid ${store.settings.requestRetention === r ? pillar.accentColor : 'var(--border-hairline)'}`,
                    }}
                  >
                    {Math.round(r * 100)}%{r === 0.9 ? ' 預設' : ''}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                每日新卡上限 (New Cards / Day)
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {([10, 20, 30, 50, 999] as const).map((lim) => (
                  <button
                    key={lim}
                    type="button"
                    onClick={() => updateSettings({ dailyNewLimit: lim })}
                    className="px-2.5 py-1 rounded-lg text-[12px] font-mono cursor-pointer"
                    style={{
                      backgroundColor:
                        store.settings.dailyNewLimit === lim ? pillar.accentSoft : 'var(--bg-card)',
                      color:
                        store.settings.dailyNewLimit === lim ? pillar.accentColor : 'var(--text-secondary)',
                      border: `1px solid ${store.settings.dailyNewLimit === lim ? pillar.accentColor : 'var(--border-hairline)'}`,
                    }}
                  >
                    {lim === 999 ? '不限' : lim}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                新卡抽取順序
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateSettings({ shuffleNew: false })}
                  className="px-2.5 py-1 rounded-lg text-[12px] cursor-pointer"
                  style={{
                    backgroundColor: !store.settings.shuffleNew ? pillar.accentSoft : 'var(--bg-card)',
                    color: !store.settings.shuffleNew ? pillar.accentColor : 'var(--text-secondary)',
                    border: `1px solid ${!store.settings.shuffleNew ? pillar.accentColor : 'var(--border-hairline)'}`,
                  }}
                >
                  依教材課次
                </button>
                <button
                  type="button"
                  onClick={() => updateSettings({ shuffleNew: true })}
                  className="px-2.5 py-1 rounded-lg text-[12px] inline-flex items-center gap-1 cursor-pointer"
                  style={{
                    backgroundColor: store.settings.shuffleNew ? pillar.accentSoft : 'var(--bg-card)',
                    color: store.settings.shuffleNew ? pillar.accentColor : 'var(--text-secondary)',
                    border: `1px solid ${store.settings.shuffleNew ? pillar.accentColor : 'var(--border-hairline)'}`,
                  }}
                >
                  <Shuffle className="w-3 h-3" />
                  <span>隨機抽卡</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {loading ? (
        <div className="paper-card rounded-[24px] p-12 text-center space-y-2">
          <div className="text-[14px] font-medium" style={{ color: 'var(--text-secondary)' }}>
            正在載入 {pillar.nameZh} 全單元教材詞卡庫…
          </div>
        </div>
      ) : tab === 'review' ? (
        /* ==================== TAB 1: ANKI FSRS-6 SPACED REPETITION REVIEW ==================== */
        <div className="space-y-4">
          {/* Card Direction & Quick Utility Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                卡片方向：
              </span>
              {(
                [
                  { id: 'front', label: '原字＋轉寫 → 釋義' },
                  { id: 'blind', label: '盲讀原字（隱轉寫）' },
                  { id: 'reverse', label: '看中文 → 回想原字' },
                ] as const
              ).map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setDirection(d.id);
                    setFlipped(false);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: direction === d.id ? pillar.accentSoft : 'var(--bg-subtle)',
                    color: direction === d.id ? pillar.accentColor : 'var(--text-secondary)',
                    border: `1px solid ${direction === d.id ? pillar.accentColor : 'var(--border-hairline)'}`,
                  }}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
              {undoStack.length > 0 && (
                <button
                  type="button"
                  onClick={handleUndo}
                  className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                  title="撤銷上一張評分 (快捷鍵 Z)"
                >
                  <Undo2 className="w-3 h-3" />
                  <span>撤銷 (Z)</span>
                </button>
              )}
              <span className="hidden sm:inline font-mono">
                快捷鍵：Space 翻面 · 1–4 評分 · B 擱置 · Z 撤銷
              </span>
            </div>
          </div>

          {!currentCard || !currentFsrsCard || !ratingPreviews ? (
            <div className="paper-card rounded-[24px] p-10 sm:p-12 text-center space-y-5">
              <div
                className="w-14 h-14 mx-auto rounded-2xl inline-flex items-center justify-center"
                style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
              >
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="apple-heading text-[21px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  本範圍今日 FSRS 排程已全部完成！
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  今日已複習 <strong>{reviewedToday}</strong> 張卡片（本次共練 {sessionReviewed} 張）。
                  {queue.totalNewRemaining > 0
                    ? ` 此範圍內還有 ${queue.totalNewRemaining} 張未學新卡，可立即追加新卡或進入四選一測驗鞏固。`
                    : ' 所有新卡都已進入長期記憶曲線！'}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {queue.totalNewRemaining > 0 && (
                  <button
                    type="button"
                    onClick={() => setExtraNewQuota((n) => n + 20)}
                    className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>再加抽 20 張新卡</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setTab('quiz')}
                  className="soft-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <Target className="w-4 h-4" style={{ color: pillar.accentColor }} />
                  <span>進入抽卡四選一測驗</span>
                </button>
              </div>
            </div>
          ) : (
            /* Main Anki Flashcard Stage */
            (() => {
              const stateBadge = getCardStateLabelZh(currentFsrsCard.state);
              const readerDocId = resolveReaderDocId(currentCard.source);
              return (
                <div
                  className="paper-card rounded-[26px] overflow-hidden"
                  style={{ borderColor: flipped ? pillar.accentColor : 'var(--border-hairline)' }}
                >
                  {/* Card Meta Header */}
                  <div
                    className="px-5 sm:px-7 py-3.5 flex flex-wrap items-center justify-between gap-2 border-b"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[12px]">
                      <span
                        className="px-2 py-0.5 rounded-md font-semibold"
                        style={{ backgroundColor: stateBadge.bg, color: stateBadge.color }}
                      >
                        {stateBadge.label}
                      </span>
                      <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                        {currentCard.unitLabel}
                      </span>
                      {currentCard.lessonGroup && currentCard.lessonGroup !== currentCard.unitLabel && (
                        <span style={{ color: 'var(--text-muted)' }}>· {currentCard.lessonGroup}</span>
                      )}
                      {currentCard.pos && (
                        <span
                          className="px-2 py-0.5 rounded-full text-[11px] font-mono"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {currentCard.pos}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {currentFsrsCard.reps > 0 && (
                        <span
                          className="hidden sm:inline-flex items-center gap-2 text-[11px] font-mono tabular-nums px-2.5 py-0.5 rounded-full"
                          style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                          title="FSRS-6 記憶狀態：穩定度 Stability (天)、難度 Difficulty (1-10)、提取率 Retrievability"
                        >
                          <span>S {currentFsrsCard.stability.toFixed(1)}d</span>
                          <span>·</span>
                          <span>D {currentFsrsCard.difficulty.toFixed(1)}</span>
                          {currentRetrievability !== null && (
                            <>
                              <span>·</span>
                              <span style={{ color: 'var(--emerald)' }}>R {currentRetrievability}%</span>
                            </>
                          )}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={handleBuryCurrent}
                        className="text-[11.5px] px-2 py-1 rounded-lg cursor-pointer bg-transparent border-0 hover:underline"
                        style={{ color: 'var(--text-muted)' }}
                        title="今日擱置此卡，明天再出現 (快捷鍵 B)"
                      >
                        擱置 (B)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleSuspend(currentCard.id)}
                        className="text-[11.5px] px-2 py-1 rounded-lg cursor-pointer bg-transparent border-0 hover:underline inline-flex items-center gap-1"
                        style={{ color: 'var(--text-muted)' }}
                        title="暫停此卡（不再排入複習，可在統計頁恢復）"
                      >
                        <PauseCircle className="w-3.5 h-3.5" />
                        <span>暫停</span>
                      </button>
                    </div>
                  </div>

                  {/* Interactive Flashcard Face */}
                  <div
                    onClick={() => {
                      if (!flipped) setFlipped(true);
                    }}
                    className={`px-6 sm:px-10 py-10 sm:py-12 min-h-[290px] flex flex-col items-center justify-center text-center space-y-5 ${
                      !flipped ? 'cursor-pointer' : ''
                    }`}
                  >
                    {/* FRONT SIDE */}
                    {direction === 'reverse' ? (
                      <div className="space-y-2.5 max-w-xl">
                        <div className="text-[11.5px] uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                          請回想{pillar.shortNameZh}原字與轉寫
                        </div>
                        <div
                          className="text-[24px] sm:text-[28px] font-semibold leading-snug"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {currentCard.glossZh}
                        </div>
                        {currentCard.glossEn && (
                          <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                            {currentCard.glossEn}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2.5 max-w-2xl">
                        {renderScriptBlock(currentCard, true)}
                        {direction === 'front' && currentCard.translit && currentCard.translit !== currentCard.script && (
                          <div className="iast-text text-[17px] sm:text-[19px]" style={{ color: pillar.accentColor }}>
                            {currentCard.translit}
                          </div>
                        )}
                        {direction === 'blind' && !flipped && (
                          <div className="text-[12px] inline-flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>盲讀模式：已隱藏轉寫，翻面核對</span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* BACK SIDE REVEAL */}
                    {flipped ? (
                      <div
                        className="w-full max-w-2xl pt-6 mt-2 border-t space-y-4 step-reveal"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        {direction === 'reverse' ? (
                          <div className="space-y-1.5">
                            {renderScriptBlock(currentCard, true)}
                            {currentCard.translit && currentCard.translit !== currentCard.script && (
                              <div className="iast-text text-[17px]" style={{ color: pillar.accentColor }}>
                                {currentCard.translit}
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="space-y-1.5">
                            {direction === 'blind' && currentCard.translit && (
                              <div className="iast-text text-[17px]" style={{ color: pillar.accentColor }}>
                                {currentCard.translit}
                              </div>
                            )}
                            <div
                              className="text-[21px] sm:text-[24px] font-semibold leading-snug"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {currentCard.glossZh}
                            </div>
                            {currentCard.glossEn && currentCard.glossEn !== currentCard.glossZh && (
                              <div className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                                {currentCard.glossEn}
                              </div>
                            )}
                          </div>
                        )}

                        {currentCard.notesZh && (
                          <div
                            className="rounded-xl px-4 py-3 text-[13px] leading-relaxed text-left"
                            style={{
                              backgroundColor: 'var(--bg-subtle)',
                              color: 'var(--text-secondary)',
                              border: '1px solid var(--border-hairline)',
                            }}
                          >
                            <span className="font-semibold mr-1.5" style={{ color: pillar.accentColor }}>
                              形態與原書註記：
                            </span>
                            {currentCard.notesZh}
                          </div>
                        )}

                        <div className="flex flex-wrap items-center justify-center gap-3 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                          <span>
                            出處：{getSourceShortLabel(currentCard.source)}
                            {currentCard.readerPage ? ` · p.${currentCard.readerPage}` : ''}
                          </span>
                          {onOpenReader && readerDocId && currentCard.readerPage && (
                            <button
                              type="button"
                              onClick={() => onOpenReader(readerDocId, currentCard.readerPage)}
                              className="bg-transparent border-0 p-0 cursor-pointer hover:underline font-medium"
                              style={{ color: pillar.accentColor }}
                            >
                              翻開原書 p.{currentCard.readerPage} ↗
                            </button>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="pt-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFlipped(true);
                          }}
                          className="primary-cta px-7 py-2.5 text-[14px] font-medium inline-flex items-center gap-2 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                          <span>顯示答案（Space）</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* ANKI 4-BUTTON FSRS RATING BAR */}
                  {flipped && (
                    <div
                      className="px-5 sm:px-7 py-4 border-t grid grid-cols-2 sm:grid-cols-4 gap-2.5 step-reveal"
                      style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                    >
                      {(
                        [
                          {
                            grade: Rating.Again as Grade,
                            keyHint: '1',
                            label: '重來',
                            sub: '忘了・立即重學',
                            color: '#f87171',
                            bg: 'rgba(248, 113, 113, 0.12)',
                            border: 'rgba(248, 113, 113, 0.32)',
                          },
                          {
                            grade: Rating.Hard as Grade,
                            keyHint: '2',
                            label: '困難',
                            sub: '勉強想起',
                            color: '#fbbf24',
                            bg: 'rgba(251, 191, 36, 0.12)',
                            border: 'rgba(251, 191, 36, 0.32)',
                          },
                          {
                            grade: Rating.Good as Grade,
                            keyHint: '3',
                            label: '良好',
                            sub: '記住了 (Space)',
                            color: 'var(--emerald)',
                            bg: 'var(--success-soft)',
                            border: 'var(--success-border)',
                          },
                          {
                            grade: Rating.Easy as Grade,
                            keyHint: '4',
                            label: '簡單',
                            sub: '瞬間反應',
                            color: '#60a5fa',
                            bg: 'rgba(96, 165, 250, 0.12)',
                            border: 'rgba(96, 165, 250, 0.32)',
                          },
                        ] as const
                      ).map((btn) => (
                        <button
                          key={btn.keyHint}
                          type="button"
                          onClick={() => applyCardGrade(currentCard, btn.grade)}
                          className="rounded-2xl px-3 py-3 text-center cursor-pointer transition-transform active:scale-[0.98]"
                          style={{
                            backgroundColor: btn.bg,
                            border: `1px solid ${btn.border}`,
                          }}
                        >
                          <div className="text-[11px] font-mono font-medium mb-0.5" style={{ color: btn.color }}>
                            {ratingPreviews[btn.grade].intervalLabel}
                          </div>
                          <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            <span className="opacity-55 font-mono text-[12px] mr-1">[{btn.keyHint}]</span>
                            {btn.label}
                          </div>
                          <div className="text-[10.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            {btn.sub}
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
      ) : tab === 'quiz' ? (
        /* ==================== TAB 2: FSRS-SYNCED 4-CHOICE DRAW QUIZ ==================== */
        <div className="space-y-4">
          {/* Quiz Controls Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                測驗題型：
              </span>
              {(
                [
                  { id: 'script_to_gloss', label: '原字 → 選釋義' },
                  { id: 'blind_to_gloss', label: '盲讀原字 → 選釋義' },
                  { id: 'gloss_to_script', label: '看釋義 → 選原字' },
                ] as const
              ).map((qd) => (
                <button
                  key={qd.id}
                  type="button"
                  onClick={() => setQuizDirection(qd.id)}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: quizDirection === qd.id ? pillar.accentSoft : 'var(--bg-subtle)',
                    color: quizDirection === qd.id ? pillar.accentColor : 'var(--text-secondary)',
                    border: `1px solid ${quizDirection === qd.id ? pillar.accentColor : 'var(--border-hairline)'}`,
                  }}
                >
                  {qd.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              {([10, 20, 30] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuizCount(cnt)}
                  className="px-2.5 py-1 rounded-lg text-[11.5px] font-mono cursor-pointer"
                  style={{
                    backgroundColor: quizCount === cnt ? pillar.accentSoft : 'var(--bg-subtle)',
                    color: quizCount === cnt ? pillar.accentColor : 'var(--text-secondary)',
                    border: `1px solid ${quizCount === cnt ? pillar.accentColor : 'var(--border-hairline)'}`,
                  }}
                >
                  {cnt} 題
                </button>
              ))}
              <button
                type="button"
                onClick={() => startNewQuizRound()}
                className="soft-cta px-3 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
              >
                <Shuffle className="w-3 h-3" />
                <span>重新抽題</span>
              </button>
            </div>
          </div>

          {quizQuestions.length === 0 ? (
            <div className="paper-card rounded-[24px] p-10 text-center text-[14px]" style={{ color: 'var(--text-muted)' }}>
              目前篩選範圍內詞卡不足以出題，請放寬單元或詞類篩選。
            </div>
          ) : quizDone ? (
            /* End-of-Round Scorecard */
            <div className="paper-card rounded-[24px] p-8 sm:p-10 space-y-6">
              <div className="text-center space-y-2">
                <div className="text-[12px] font-mono uppercase tracking-wider" style={{ color: pillar.accentColor }}>
                  FSRS-6 已自動同步本輪答題紀錄
                </div>
                <h2 className="apple-display text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  本輪抽卡測驗完成！正確率 {Math.round((quizCorrectCount / Math.max(1, quizQuestions.length)) * 100)}%
                </h2>
                <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                  答對 {quizCorrectCount} / {quizQuestions.length} 題 · 最高連勝 {quizBestStreak} 題 · 答錯詞卡已自動排入 FSRS 優先重學佇列。
                </p>
              </div>

              {quizMissed.length > 0 && (
                <div className="space-y-2">
                  <div className="text-[12.5px] font-semibold" style={{ color: '#f87171' }}>
                    本輪錯題複習清單（{quizMissed.length} 詞）：
                  </div>
                  <div
                    className="rounded-2xl divide-y overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    {quizMissed.map((m) => (
                      <div key={m.id} className="px-4 py-3 flex flex-wrap items-baseline justify-between gap-2">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className={`${pillar.scriptClass} text-[20px]`} style={{ color: 'var(--text-primary)' }}>
                            {m.script}
                          </span>
                          <span className="iast-text text-[13px]" style={{ color: pillar.accentColor }}>
                            {m.translit}
                          </span>
                          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                            {m.unitLabel}
                          </span>
                        </div>
                        <span className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                          {m.glossZh}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                {quizMissed.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startNewQuizRound(quizMissed)}
                    className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>只重測本輪錯題 ({quizMissed.length})</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startNewQuizRound()}
                  className="soft-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" />
                  <span>再抽新的一輪 ({quizCount} 題)</span>
                </button>
              </div>
            </div>
          ) : currentQuestion ? (
            /* Active Quiz Question Card */
            <div className="paper-card rounded-[26px] overflow-hidden">
              {/* Progress Bar */}
              <div className="h-[3px]" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                <div
                  className="h-full"
                  style={{
                    width: `${((quizIdx + (quizPickedId ? 1 : 0)) / quizQuestions.length) * 100}%`,
                    backgroundColor: pillar.accentColor,
                    transition: 'width 260ms var(--ease-out)',
                  }}
                />
              </div>

              {/* Quiz HUD */}
              <div
                className="px-6 py-3 flex items-center justify-between text-[12px] border-b"
                style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-mono font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    第 {quizIdx + 1} / {quizQuestions.length} 題
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>·</span>
                  <span style={{ color: 'var(--text-secondary)' }}>{currentQuestion.target.unitLabel}</span>
                  {currentQuestion.target.pos && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[11px] font-mono"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                    >
                      {currentQuestion.target.pos}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3 font-mono tabular-nums">
                  <span style={{ color: 'var(--emerald)' }}>答對 {quizCorrectCount}</span>
                  {quizStreak >= 2 && (
                    <span style={{ color: 'var(--accent)' }}>🔥 {quizStreak} 連勝</span>
                  )}
                </div>
              </div>

              {/* Prompt */}
              <div className="px-6 sm:px-10 py-8 space-y-7">
                <div className="text-center space-y-2">
                  {quizDirection === 'gloss_to_script' ? (
                    <>
                      <div className="text-[11.5px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        請選出對應的{pillar.shortNameZh}詞條
                      </div>
                      <div className="text-[24px] sm:text-[28px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {currentQuestion.target.glossZh}
                      </div>
                      {currentQuestion.target.glossEn && (
                        <div className="text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                          {currentQuestion.target.glossEn}
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {renderScriptBlock(currentQuestion.target, true)}
                      {quizDirection === 'script_to_gloss' &&
                        currentQuestion.target.translit &&
                        currentQuestion.target.translit !== currentQuestion.target.script && (
                          <div className="iast-text text-[17px]" style={{ color: pillar.accentColor }}>
                            {currentQuestion.target.translit}
                          </div>
                        )}
                    </>
                  )}
                </div>

                {/* 2x2 Choice Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
                  {currentQuestion.options.map((opt, idx) => {
                    const isPicked = quizPickedId === opt.id;
                    const isCorrect = opt.id === currentQuestion.target.id;
                    const answered = quizPickedId !== null;

                    let bg = 'var(--bg-subtle)';
                    let border = 'var(--border-hairline)';
                    if (answered) {
                      if (isCorrect) {
                        bg = 'var(--success-soft)';
                        border = 'var(--success-border)';
                      } else if (isPicked && !isCorrect) {
                        bg = 'rgba(248, 113, 113, 0.14)';
                        border = 'rgba(248, 113, 113, 0.45)';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => handleQuizPick(opt)}
                        className="rounded-2xl p-4 text-left transition-all cursor-pointer disabled:cursor-default flex items-start gap-3"
                        style={{ backgroundColor: bg, border: `1px solid ${border}` }}
                      >
                        <span
                          className="w-6 h-6 rounded-lg text-[11.5px] font-mono font-semibold shrink-0 inline-flex items-center justify-center mt-0.5"
                          style={{
                            backgroundColor: answered && isCorrect ? 'var(--emerald)' : 'var(--bg-card)',
                            color: answered && isCorrect ? '#fff' : 'var(--text-muted)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {answered && isCorrect ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : answered && isPicked ? (
                            <XCircle className="w-3.5 h-3.5 text-red-400" />
                          ) : (
                            idx + 1
                          )}
                        </span>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          {quizDirection === 'gloss_to_script' ? (
                            <>
                              <div className={`${pillar.scriptClass} text-[22px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                                {opt.script || opt.translit}
                              </div>
                              {opt.translit && opt.translit !== opt.script && (
                                <div className="iast-text text-[12.5px]" style={{ color: pillar.accentColor }}>
                                  {opt.translit}
                                </div>
                              )}
                            </>
                          ) : (
                            <>
                              <div className="text-[14.5px] font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                                {opt.glossZh}
                              </div>
                              {opt.glossEn && opt.glossEn !== opt.glossZh && (
                                <div className="text-[12px] truncate" style={{ color: 'var(--text-muted)' }}>
                                  {opt.glossEn}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Instant Philological Feedback & Next Button */}
                {quizPickedId !== null && (
                  <div
                    className="max-w-3xl mx-auto rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 step-reveal"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="space-y-1 text-[13px]">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="font-semibold"
                          style={{
                            color: quizPickedId === currentQuestion.target.id ? 'var(--emerald)' : '#f87171',
                          }}
                        >
                          {quizPickedId === currentQuestion.target.id
                            ? '✓ 答對！已標記為 FSRS「良好」'
                            : '✗ 答錯！已標記為 FSRS「重來」以強化記憶'}
                        </span>
                        {currentQuestion.target.translit && (
                          <span className="iast-text" style={{ color: pillar.accentColor }}>
                            {currentQuestion.target.translit}
                          </span>
                        )}
                      </div>
                      {currentQuestion.target.notesZh && (
                        <div style={{ color: 'var(--text-secondary)' }}>{currentQuestion.target.notesZh}</div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={handleQuizNext}
                      className="primary-cta px-5 py-2 text-[13px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <span>{quizIdx + 1 >= quizQuestions.length ? '查看本輪成績' : '下一題 (Space)'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        /* ==================== TAB 3: ANKI STATS, UNIT DECKS & TSV EXPORT ==================== */
        <div className="space-y-6">
          {/* Summary Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {[
              { label: '全部詞卡', value: statsBreakdown.total, color: 'var(--text-primary)' },
              { label: '尚未開始', value: statsBreakdown.newCnt, color: '#60a5fa' },
              { label: '學習／鞏固中', value: statsBreakdown.learnCnt + statsBreakdown.youngCnt, color: '#f59e0b' },
              { label: '長期已掌握 (≥21天)', value: statsBreakdown.matureCnt, color: 'var(--emerald)' },
              { label: '平均穩定度 S', value: `${statsBreakdown.avgStability.toFixed(1)} 天`, color: pillar.accentColor },
            ].map((s) => (
              <div key={s.label} className="paper-card rounded-2xl p-4 space-y-1">
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  {s.label}
                </div>
                <div className="text-[20px] font-semibold tabular-nums" style={{ color: s.color }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* 14-Day Activity Chart + Anki Export Card */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <div className="paper-card rounded-[22px] p-5 lg:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="apple-heading text-[15px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  近 14 日複習活動
                </h2>
                <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  今日 {reviewedToday} 次 · 連續 {streakDays} 天
                </span>
              </div>
              <div className="flex items-end gap-1.5 h-28 pt-2">
                {statsBreakdown.days14.map((d) => {
                  const pct = Math.round((d.count / statsBreakdown.maxDay) * 100);
                  return (
                    <div key={d.key} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                      <div
                        className="w-full rounded-t-md transition-all"
                        style={{
                          height: `${Math.max(d.count > 0 ? 12 : 4, pct)}%`,
                          backgroundColor: d.count > 0 ? pillar.accentColor : 'var(--bg-subtle)',
                          opacity: d.count > 0 ? 0.85 : 0.6,
                        }}
                        title={`${d.key}：複習 ${d.count} 張`}
                      />
                      <span className="text-[9.5px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {d.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="paper-card rounded-[22px] p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2 className="apple-heading text-[15px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  Anki Desktop 相容匯出
                </h2>
                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  一鍵匯出標準 Anki 23.10+ TSV 檔（含 <code>#separator:tab</code> 與課次標籤），可直接於 Anki 桌面版「檔案 → 匯入」同步學習。
                </p>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => exportDeckToAnkiTsv(filteredPool, pillar)}
                  className="primary-cta w-full px-4 py-2.5 text-[13px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    匯出{unitFilter === 'all' ? '全語言' : '當前單元'} Anki 牌組 ({filteredPool.length} 詞)
                  </span>
                </button>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="soft-cta w-full px-4 py-2 text-[12px] cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    重設本語言 FSRS 進度…
                  </button>
                ) : (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = createEmptyPillarStore();
                        writePillarStore(pillarId, fresh);
                        setStore(fresh);
                        setConfirmReset(false);
                      }}
                      className="flex-1 px-3 py-2 rounded-xl text-[12px] font-semibold cursor-pointer"
                      style={{
                        backgroundColor: 'rgba(248, 113, 113, 0.16)',
                        color: '#f87171',
                        border: '1px solid rgba(248, 113, 113, 0.4)',
                      }}
                    >
                      確認清空排程
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="soft-cta px-3 py-2 text-[12px] cursor-pointer"
                    >
                      取消
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Per-Unit Quick Jump Grid */}
          <div className="paper-card rounded-[22px] p-5 space-y-3">
            <h2 className="apple-heading text-[15px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              分課子牌組進度（點任一單元立即專練）
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {pillar.units.map((u) => {
                const uCards = cards.filter((c) => c.unitId === u.id);
                const studied = uCards.filter((c) => {
                  const r = store.cards[c.id];
                  return r && r.state !== State.New;
                }).length;
                const pct = uCards.length > 0 ? Math.round((studied / uCards.length) * 100) : 0;
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      setUnitFilter(u.id);
                      setTab('review');
                      setFlipped(false);
                    }}
                    className="rounded-xl p-3 text-left cursor-pointer transition-all space-y-1.5"
                    style={{
                      backgroundColor: unitFilter === u.id ? pillar.accentSoft : 'var(--bg-subtle)',
                      border: `1px solid ${unitFilter === u.id ? pillar.accentColor : 'var(--border-hairline)'}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 text-[12px]">
                      <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {u.labelPrefix}
                      </span>
                      <span className="font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                        {studied} / {uCards.length}
                      </span>
                    </div>
                    <div className="text-[12px] truncate" style={{ color: 'var(--text-secondary)' }}>
                      {u.titleZh}
                    </div>
                    <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-card)' }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, backgroundColor: pillar.accentColor }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Searchable Card Browser */}
          <div className="paper-card rounded-[22px] overflow-hidden">
            <div
              className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 border-b"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: '全部詞卡' },
                    { id: 'due', label: '目前到期' },
                    { id: 'mature', label: `已掌握 (${statsBreakdown.matureCnt})` },
                    { id: 'lapses', label: `易錯詞 (${statsBreakdown.lapsesCnt})` },
                    { id: 'suspended', label: `已暫停 (${statsBreakdown.suspendedCnt})` },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setBrowserFilter(f.id)}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: browserFilter === f.id ? pillar.accentSoft : 'var(--bg-card)',
                      color: browserFilter === f.id ? pillar.accentColor : 'var(--text-secondary)',
                      border: `1px solid ${browserFilter === f.id ? pillar.accentColor : 'var(--border-hairline)'}`,
                    }}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="relative min-w-[180px]">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
                <input
                  type="text"
                  value={browserQuery}
                  onChange={(e) => setBrowserQuery(e.target.value)}
                  placeholder="搜尋原字、轉寫或釋義…"
                  className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-hairline)',
                  }}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13px]">
                <thead>
                  <tr
                    className="text-[11px] uppercase tracking-wider border-b"
                    style={{ color: 'var(--text-muted)', borderColor: 'var(--border-hairline)' }}
                  >
                    <th className="py-2.5 px-4 font-medium">原字與轉寫</th>
                    <th className="py-2.5 px-4 font-medium">釋義</th>
                    <th className="py-2.5 px-4 font-medium">狀態 / 穩定度</th>
                    <th className="py-2.5 px-4 font-medium text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                  {browserCards.map((c) => {
                    const raw = store.cards[c.id];
                    const isSusp = store.suspended.includes(c.id);
                    const badge = getCardStateLabelZh((raw?.state ?? State.New) as State);
                    return (
                      <tr key={c.id}>
                        <td className="py-2.5 px-4 align-top">
                          <div className={`${pillar.scriptClass} text-[18px] leading-snug`} style={{ color: 'var(--text-primary)' }}>
                            {c.script}
                          </div>
                          <div className="iast-text text-[12px]" style={{ color: pillar.accentColor }}>
                            {c.translit} · <span style={{ color: 'var(--text-muted)' }}>{c.unitLabel}</span>
                          </div>
                        </td>
                        <td className="py-2.5 px-4 align-top" style={{ color: 'var(--text-secondary)' }}>
                          <div>{c.glossZh}</div>
                          {c.glossEn && <div className="text-[11.5px] opacity-70">{c.glossEn}</div>}
                        </td>
                        <td className="py-2.5 px-4 align-top whitespace-nowrap">
                          <span
                            className="inline-block px-2 py-0.5 rounded text-[11px] font-medium"
                            style={{ backgroundColor: badge.bg, color: badge.color }}
                          >
                            {isSusp ? '已暫停' : badge.label}
                          </span>
                          {raw && raw.reps > 0 && (
                            <div className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-muted)' }}>
                              S {raw.stability.toFixed(1)}d · 錯 {raw.lapses}
                            </div>
                          )}
                        </td>
                        <td className="py-2.5 px-4 align-top text-right whitespace-nowrap space-x-2">
                          <button
                            type="button"
                            onClick={() => handleToggleSuspend(c.id)}
                            className="text-[11.5px] bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                            style={{ color: isSusp ? 'var(--emerald)' : 'var(--text-muted)' }}
                          >
                            {isSusp ? <PlayCircle className="w-3.5 h-3.5" /> : <PauseCircle className="w-3.5 h-3.5" />}
                            <span>{isSusp ? '恢復' : '暫停'}</span>
                          </button>
                          {raw && (
                            <button
                              type="button"
                              onClick={() => handleForgetCard(c.id)}
                              className="text-[11.5px] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              重設
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {browserCards.length === 0 && (
                    <tr>
                      <td colSpan={4} className="py-8 text-center text-[13px]" style={{ color: 'var(--text-muted)' }}>
                        沒有符合條件的詞卡。
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
