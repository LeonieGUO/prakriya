import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Database,
  Download,
  Feather,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Languages,
  Layers,
  MessageCircle,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import { PHILOLOGY_RESOURCES } from '../data/philology_resources';
import lexiconData from '../data/sanskrit_lexicon.json';
import tangutVerbData from '../data/tangut_verbs_curated.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import vrddhiData from '../data/devanagari_cards.json';
import { readClearedBootcampStages, resolveSanskritNextAction } from '../utils/sanskritProgress';
import { getPillarBadgeSummary, type AnkiPillarId } from '../utils/ankiFsrsEngine';
import {
  LEARNING_PROGRESS_EVENT,
  PILLAR_META,
  formatRelativeTimeZh,
  readLearningProgress,
  resolvePillarResume,
  type LearningProgressState,
  type ProgressPillarId,
} from '../utils/learningProgress';
import type { DevanagariSubTab } from './DevanagariLabView';
import type { ReferenceTabKey } from './RoadmapAndChartsView';
import type { TangutStepKey } from './TangutWorkbenchView';
import type { TibetanStepKey, TibetanSubMode } from './TibetanWorkbenchView';
import type { ZhPhonStepKey } from './ZhPhonWorkbenchView';

export type AppView =
  | 'home'
  | 'reader'
  | 'resources'
  | 'anki_deck'
  | 'quick_ref'
  | 'tibetan_verb_drill'
  | 'sa_syllabus'
  | 'devanagari'
  | 'lessons'
  | 'lexicon'
  | 'tables'
  | 'bo_syllabus'
  | 'tibetan'
  | 'bo_ot_syllabus'
  | 'tibetan_old'
  | 'bo_spoken_syllabus'
  | 'bo_spoken_studio'
  | 'tibetan_spoken'
  | 'txg_syllabus'
  | 'tangut'
  | 'tangut_studio'
  | 'zh_phon_syllabus'
  | 'zh_phon'
  | 'zh_phon_studio';

export type LessonTabKey = 'overview' | 'phonetics' | 'grammar' | 'vocab' | 'readings' | 'drills';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const CLASSICAL_TIBETAN_TRACKS = roadmapData.tracks.filter((t) =>
  ['tibetan_classical', 'sa_bo_bridge'].includes(t.id),
);
const CLASSICAL_TIBETAN_UNITS = CLASSICAL_TIBETAN_TRACKS.flatMap((t) => t.units);
const OLD_TIBETAN_UNITS = roadmapData.tracks.find((t) => t.id === 'tibetan_old')?.units || [];
const SPOKEN_TIBETAN_UNITS = roadmapData.tracks.find((t) => t.id === 'tibetan_lhasa')?.units || [];
const TANGUT_UNITS = roadmapData.tracks.find((t) => t.id === 'tangut_core')?.units || [];
const ZH_PHON_UNITS = roadmapData.tracks.find((t) => t.id === 'chinese_phonology')?.units || [];

function GuidedSteps({
  steps,
  accentColor,
}: {
  steps: Array<{ num: string; text: string; done?: boolean; current?: boolean }>;
  accentColor: string;
}) {
  return (
    <ol className="m-0 p-0 list-none space-y-2.5 pt-2">
      {steps.map((s, idx) => (
        <li key={idx} className="flex items-center gap-2.5 text-[13px] leading-snug">
          <span
            className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[10.5px] font-semibold tabular-nums shrink-0"
            style={{
              backgroundColor: s.done
                ? 'var(--success-soft)'
                : s.current
                  ? 'var(--bg-selected)'
                  : 'var(--bg-subtle)',
              color: s.done
                ? 'var(--emerald)'
                : s.current
                  ? accentColor
                  : 'var(--text-muted)',
              border: `1px solid ${s.done ? 'var(--success-border)' : 'var(--border-hairline)'}`,
            }}
          >
            {s.done ? <Check className="w-3 h-3 stroke-[2.5]" /> : s.num}
          </span>
          <span
            className="truncate"
            style={{
              color: s.current ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontWeight: s.current ? 500 : 400,
            }}
          >
            {s.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

function AnkiDeckButton({
  pillarId,
  accentColor,
  onClick,
}: {
  pillarId: AnkiPillarId;
  accentColor: string;
  onClick: () => void;
}) {
  const summary = useMemo(() => getPillarBadgeSummary(pillarId), [pillarId]);
  return (
    <button
      type="button"
      onClick={onClick}
      className="soft-cta w-full px-4 py-2.5 text-[13px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
    >
      <span className="inline-flex items-center gap-2">
        <Layers className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
        <span>單詞卡抽卡測驗（Anki FSRS）</span>
      </span>
      <span
        className="text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-full shrink-0"
        style={{
          backgroundColor: summary.dueCount > 0 ? 'var(--success-soft)' : 'var(--bg-subtle)',
          color: summary.dueCount > 0 ? 'var(--emerald)' : 'var(--text-muted)',
        }}
      >
        {summary.dueCount > 0
          ? `待複習 ${summary.dueCount}`
          : `${summary.totalEstimate.toLocaleString()} 詞`}
      </span>
    </button>
  );
}

export function HomePortalView({
  completedUnits,
  onOpenSanskritSyllabus,
  onOpenSanskritLesson,
  onOpenDevanagari,
  onOpenLexicon,
  onOpenTables,
  onOpenTibetanSyllabus,
  onOpenTibetan,
  onOpenOldTibetanSyllabus,
  onOpenOldTibetanLesson,
  onOpenSpokenSyllabus,
  onOpenSpokenLesson,
  onOpenSpokenStudio,
  onOpenTangutSyllabus,
  onOpenTangutLesson,
  onOpenTangutStudio,
  onOpenZhPhonSyllabus,
  onOpenZhPhonLesson,
  onOpenZhPhonStudio,
  onOpenAnkiDeck,
  onOpenQuickRef,
  onOpenTibetanVerbDrill,
  onOpenReader,
  onOpenResources,
}: {
  completedUnits: string[];
  onOpenSanskritSyllabus: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: DevanagariSubTab, stageIndex?: number) => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
  onOpenTibetanSyllabus: () => void;
  onOpenTibetan: (
    section: 'studio' | 'lessons' | 'verbinator',
    track?: TibetanSubMode,
    unitId?: string,
    step?: TibetanStepKey,
  ) => void;
  onOpenOldTibetanSyllabus: () => void;
  onOpenOldTibetanLesson: (unitId?: string, step?: TibetanStepKey) => void;
  onOpenSpokenSyllabus: () => void;
  onOpenSpokenLesson: (unitId?: string, step?: TibetanStepKey) => void;
  onOpenSpokenStudio?: () => void;
  onOpenTangutSyllabus: () => void;
  onOpenTangutLesson: (unitId?: string, step?: TangutStepKey) => void;
  onOpenTangutStudio: () => void;
  onOpenZhPhonSyllabus: () => void;
  onOpenZhPhonLesson: (unitId?: string, step?: ZhPhonStepKey) => void;
  onOpenZhPhonStudio: () => void;
  onOpenAnkiDeck: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
  onOpenTibetanVerbDrill: () => void;
  onOpenReader: (docId?: string) => void;
  onOpenResources: () => void;
}) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [clearedBootcamp, setClearedBootcamp] = useState<string[]>(readClearedBootcampStages);
  const [learningProgress, setLearningProgress] = useState<LearningProgressState>(readLearningProgress);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  useEffect(() => {
    const syncBoot = () => setClearedBootcamp(readClearedBootcampStages());
    const syncLp = () => setLearningProgress(readLearningProgress());
    window.addEventListener('prakriya-bootcamp-progress', syncBoot);
    window.addEventListener(LEARNING_PROGRESS_EVENT, syncLp);
    window.addEventListener('storage', syncBoot);
    window.addEventListener('storage', syncLp);
    return () => {
      window.removeEventListener('prakriya-bootcamp-progress', syncBoot);
      window.removeEventListener(LEARNING_PROGRESS_EVENT, syncLp);
      window.removeEventListener('storage', syncBoot);
      window.removeEventListener('storage', syncLp);
    };
  }, []);

  // 1. Unified Sanskrit Progress (7 Devanāgarī Bootcamp + 16 Core Lessons + exact last step)
  const sanskritAction = useMemo(
    () => resolveSanskritNextAction(completedUnits, clearedBootcamp),
    [completedUnits, clearedBootcamp],
  );
  const sanskritResume = useMemo(
    () => resolvePillarResume('sanskrit', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const sanskritDoneCount = sanskritAction.lessonDoneCount;
  const sanskritPct = sanskritAction.overallPct;

  // 2. Classical Literary Tibetan Progress (Classical 8 + Bridge 2 = 10)
  const classicalDoneCount = useMemo(
    () => CLASSICAL_TIBETAN_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const classicalResume = useMemo(
    () => resolvePillarResume('classical_tibetan', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const classicalPct = Math.round((classicalDoneCount / Math.max(1, CLASSICAL_TIBETAN_UNITS.length)) * 100);

  // 3. Old Literary Tibetan Progress (Bialek 2026 — 20 Chapters)
  const oldTibetanDoneCount = useMemo(
    () => OLD_TIBETAN_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const oldTibetanResume = useMemo(
    () => resolvePillarResume('old_tibetan', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const oldTibetanPct = Math.round((oldTibetanDoneCount / Math.max(1, OLD_TIBETAN_UNITS.length)) * 100);

  // 4. Spoken Lhasa Tibetan Progress (Samuels 15 units)
  const spokenDoneCount = useMemo(
    () => SPOKEN_TIBETAN_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const spokenResume = useMemo(
    () => resolvePillarResume('spoken_tibetan', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const spokenPct = Math.round((spokenDoneCount / Math.max(1, SPOKEN_TIBETAN_UNITS.length)) * 100);

  // 5. Tangut Progress (12 Chapters in 3 Parts)
  const tangutDoneCount = useMemo(
    () => TANGUT_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const tangutResume = useMemo(
    () => resolvePillarResume('tangut', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const tangutPct = Math.round((tangutDoneCount / Math.max(1, TANGUT_UNITS.length)) * 100);

  // 6. Chinese Historical Phonology Progress (12 Units)
  const zhPhonDoneCount = useMemo(
    () => ZH_PHON_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const zhPhonResume = useMemo(
    () => resolvePillarResume('zh_phon', completedUnits, learningProgress),
    [completedUnits, learningProgress],
  );
  const zhPhonPct = Math.round((zhPhonDoneCount / Math.max(1, ZH_PHON_UNITS.length)) * 100);

  // Last-studied cross-pillar quick resume banner
  const recentPillarResume = useMemo(() => {
    const pid = learningProgress.lastPillar;
    if (!pid) return null;
    const rec = learningProgress.pillars[pid];
    if (!rec?.lastUnitId) return null;
    return {
      pillar: pid,
      meta: PILLAR_META[pid],
      target: resolvePillarResume(pid, completedUnits, learningProgress),
      timeAgo: formatRelativeTimeZh(rec.updatedAt),
    };
  }, [learningProgress, completedUnits]);

  const launchPillarResume = (pid: ProgressPillarId) => {
    if (pid === 'sanskrit') {
      const t = sanskritResume;
      onOpenSanskritLesson(t.unitId, (t.step as LessonTabKey) || 'overview');
    } else if (pid === 'classical_tibetan') {
      const t = classicalResume;
      if (t.shouldOpenStudio) onOpenTibetan('studio');
      else onOpenTibetan('lessons', (t.track as TibetanSubMode) || 'tibetan_classical', t.unitId, t.step as TibetanStepKey | undefined);
    } else if (pid === 'old_tibetan') {
      onOpenOldTibetanLesson(oldTibetanResume.unitId, oldTibetanResume.step as TibetanStepKey | undefined);
    } else if (pid === 'spoken_tibetan') {
      onOpenSpokenLesson(spokenResume.unitId, spokenResume.step as TibetanStepKey | undefined);
    } else if (pid === 'tangut') {
      onOpenTangutLesson(tangutResume.unitId, tangutResume.step as TangutStepKey | undefined);
    } else if (pid === 'zh_phon') {
      onOpenZhPhonLesson(zhPhonResume.unitId, zhPhonResume.step as ZhPhonStepKey | undefined);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 min-h-[calc(100vh-3.5rem)] flex flex-col justify-between gap-14">
      <div className="space-y-12">
        {/* Serene Apple-Style Centered Hero */}
        <header className="apple-enter text-center max-w-2xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[18px] sm:text-[20px]">
            <span className="devanagari-text" style={{ color: 'var(--accent)' }} lang="sa">
              स्वागतं भवद्भ्यः ।
            </span>
            <span className="opacity-25 text-xs">·</span>
            <span className="tib-ume-betsu" style={{ color: 'var(--tibetan)' }}>
              བཀྲ་ཤིས་བདེ་ལེགས།
            </span>
            <span className="opacity-25 text-xs">·</span>
            <span className="tangut-text text-[22px]" style={{ color: 'var(--tangut)' }}>
              𗼇𗟲
            </span>
            <span className="opacity-25 text-xs">·</span>
            <span className="font-semibold tracking-wider text-[17px]" style={{ color: 'var(--phonology)' }}>
              切韻音韻
            </span>
          </div>

          <h1
            className="apple-display text-[28px] sm:text-[40px] font-semibold m-0"
            style={{ color: 'var(--text-primary)' }}
          >
            梵、藏、西夏與漢語音韻，從零開始。
          </h1>

          <p
            className="text-[15px] sm:text-[16px] m-0 leading-relaxed mx-auto prose-measure"
            style={{ color: 'var(--text-secondary)' }}
          >
            選一門想學的課程，點擊下方按鈕開始，之後每頁只要照著「下一步」就能完整學完。
          </p>

          {recentPillarResume && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => launchPillarResume(recentPillarResume.pillar)}
                className="paper-card inline-flex flex-wrap items-center justify-center gap-2.5 px-4 py-2.5 rounded-full text-[13px] cursor-pointer transition-all hover:opacity-95"
                style={{ borderColor: recentPillarResume.meta.accentColor }}
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: recentPillarResume.meta.accentColor }}
                />
                <span style={{ color: 'var(--text-muted)' }}>上次學到</span>
                <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {recentPillarResume.meta.shortZh} · {recentPillarResume.target.ctaLabel}
                </span>
                {recentPillarResume.timeAgo && (
                  <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                    ({recentPillarResume.timeAgo})
                  </span>
                )}
                <span
                  className="inline-flex items-center gap-0.5 font-semibold"
                  style={{ color: recentPillarResume.meta.accentColor }}
                >
                  <span>立即接續</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          )}
        </header>

        {/* Four Calm, High-Craft Monolithic Course Cards (2x2 Balanced Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* ===================== CARD 1: SANSKRIT ===================== */}
          <section className="apple-pillar-card apple-stagger-1 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="devanagari-text text-[22px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
                    संस्कृतम्
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {sanskritAction.overallDoneCount} / {sanskritAction.totalSteps} 步
                  </span>
                </div>

                {/* Hairline Progress Bar */}
                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(sanskritPct, sanskritAction.overallDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--accent)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  梵語
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  一條單線到底：先花 7 步聽熟天城體與合體字發音，再依序學完第 1–16 課語法與原典。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序（點下方按鈕自動接續）
                </div>
                <GuidedSteps
                  accentColor="var(--accent)"
                  steps={[
                    {
                      num: '1',
                      text:
                        sanskritAction.kind === 'bootcamp'
                          ? `先學字母與發音（進度 ${sanskritAction.bootcampDoneCount}/7 · 下一站：${sanskritAction.bootcampStageTitle}）`
                          : `字母與發音入門 7 單元（已完成 ${sanskritAction.bootcampDoneCount}/7）`,
                      done: sanskritAction.bootcampDoneCount === sanskritAction.bootcampTotal,
                      current: sanskritAction.kind === 'bootcamp',
                    },
                    {
                      num: '2',
                      text:
                        sanskritAction.kind === 'lesson'
                          ? `正課第 ${sanskritAction.lessonUnitNumber} 課 · ${sanskritAction.lessonTitleZh}`
                          : '依序完成正課第 1–16 課與原典精讀',
                      done: sanskritDoneCount === SANSKRIT_UNITS.length,
                      current: sanskritAction.kind === 'lesson',
                    },
                    { num: '3', text: '詞彙閃卡、語法變化表與印歐比較', done: sanskritDoneCount === SANSKRIT_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  sanskritResume.hasInProgressResume && !completedSet.has(sanskritResume.unitId)
                    ? onOpenSanskritLesson(sanskritResume.unitId, (sanskritResume.step as LessonTabKey) || 'overview')
                    : sanskritAction.kind === 'bootcamp'
                      ? onOpenDevanagari('bootcamp', sanskritAction.bootcampStageIndex)
                      : onOpenSanskritLesson(sanskritAction.lessonUnitId || 'sa-u01', 'overview')
                }
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {sanskritResume.hasInProgressResume && !completedSet.has(sanskritResume.unitId)
                    ? sanskritResume.ctaLabel
                    : sanskritAction.ctaLabel}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="sanskrit"
                accentColor="var(--accent)"
                onClick={() => onOpenAnkiDeck('sanskrit')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('sanskrit')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>梵語整體語法・詞彙速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  6總表·4,265詞
                </span>
              </button>

              <div className="flex items-center justify-center gap-4 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenSanskritSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看完整 23 步路線圖</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
              </div>
            </div>
          </section>

          {/* ===================== CARD 2: CLASSICAL LITERARY TIBETAN ===================== */}
          <section className="apple-pillar-card apple-stagger-2 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--tibetan)' }}>
                    བོད་ཡིག་གསར་བཅད།
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {classicalDoneCount} / {CLASSICAL_TIBETAN_UNITS.length} 課
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(classicalPct, classicalDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--tibetan)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  古典藏語書面語
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  專攻釐定新語後的標準古典書面與佛典藏語：30 字母六體、古典語法 (8) 與梵藏對勘 (2)，獨立於古藏語。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序
                </div>
                <GuidedSteps
                  accentColor="var(--tibetan)"
                  steps={[
                    {
                      num: '1',
                      text: '認識 30 個字母、拼讀與六種書體',
                      done: classicalDoneCount > 0 || Boolean(learningProgress.pillars.classical_tibetan?.studioDone),
                      current: classicalDoneCount === 0 && !learningProgress.pillars.classical_tibetan?.studioDone,
                    },
                    {
                      num: '2',
                      text:
                        classicalResume.resumeSubLabel ||
                        (classicalDoneCount === 0
                          ? '古典藏語 (8 課) → 梵藏對勘 (2 課)'
                          : `繼續第 ${classicalResume.unitNumber} 課 · ${classicalResume.unitTitle}`),
                      done: classicalDoneCount === CLASSICAL_TIBETAN_UNITS.length,
                      current:
                        classicalDoneCount < CLASSICAL_TIBETAN_UNITS.length &&
                        (classicalDoneCount > 0 || Boolean(learningProgress.pillars.classical_tibetan?.studioDone)),
                    },
                    { num: '3', text: '748 變化動詞 + Verbinator 與詞族工坊', done: classicalDoneCount === CLASSICAL_TIBETAN_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchPillarResume('classical_tibetan')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{classicalResume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="classical_tibetan"
                accentColor="var(--tibetan)"
                onClick={() => onOpenAnkiDeck('classical_tibetan')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('classical_tibetan')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>古典藏語整體語法・詞彙速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  4總表·3,371詞
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenTibetanVerbDrill}
                className="soft-cta w-full px-4 py-2.5 text-[13px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <Feather className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>藏語動詞全維度抽卡器（7 維度全考）</span>
                </span>
                <span
                  className="text-[11px] font-mono tabular-nums px-2 py-0.5 rounded-full shrink-0"
                  style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                >
                  36 核心 + 擴充
                </span>
              </button>

              <div className="flex items-center justify-center gap-4 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenTibetanSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 10 課目錄</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                {classicalResume.shouldOpenStudio && (
                  <>
                    <span className="opacity-25">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
                      className="bg-transparent border-0 p-0 cursor-pointer hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      直接看古典第 1 課
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>

          {/* ===================== CARD 3: OLD LITERARY TIBETAN (BIALEK 2026) ===================== */}
          <section className="apple-pillar-card apple-stagger-2 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-dunhuang text-[25px] leading-none" style={{ color: '#a78bfa' }}>
                    བོད་ཡིག་རྙིང་པ།
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {oldTibetanDoneCount} / {OLD_TIBETAN_UNITS.length} 章
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(oldTibetanPct, oldTibetanDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: '#a78bfa',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  古藏語專區（Bialek 2026）
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  與古典藏語徹底獨立！嚴格依 Joanna Bialek《Old Literary Tibetan》(Brill, 2026) 全 20 章編纂，預設敦煌古體，精研吐蕃《大事紀年》與原生語法。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序（Bialek 2026 Ch. 1–20）
                </div>
                <GuidedSteps
                  accentColor="#a78bfa"
                  steps={[
                    { num: '1', text: 'Part 1（Ch.1–2）：《大事紀年》寫本與標注', done: completedSet.has('bo-ot-u02'), current: oldTibetanDoneCount < 2 },
                    {
                      num: '2',
                      text:
                        oldTibetanResume.resumeSubLabel ||
                        (oldTibetanDoneCount === 0
                          ? 'Ch.3–11：音韻、正字 Table 68、派生與動詞四幹'
                          : `繼續第 ${oldTibetanResume.unitNumber} 章 · ${oldTibetanResume.unitTitle}`),
                      done: oldTibetanDoneCount >= 11,
                      current: oldTibetanDoneCount >= 2 && oldTibetanDoneCount < 11,
                    },
                    { num: '3', text: 'Ch.12–20：十格、配價、複句篇章、語用與職官', done: completedSet.has('bo-ot-u20'), current: oldTibetanDoneCount >= 11 && oldTibetanDoneCount < OLD_TIBETAN_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchPillarResume('old_tibetan')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{oldTibetanResume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="old_tibetan"
                accentColor="#a78bfa"
                onClick={() => onOpenAnkiDeck('old_tibetan')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('old_tibetan')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: '#a78bfa' }} />
                  <span>古藏語整體語法・詞彙速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  20章·683詞
                </span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenOldTibetanSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 20 章目錄</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                <span className="opacity-25">·</span>
                <button
                  type="button"
                  onClick={() => onOpenReader('book-bo-bialek-2026-old')}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline font-medium"
                  style={{ color: '#a78bfa' }}
                >
                  開啟 Bialek 原書 PDF
                </button>
              </div>
            </div>
          </section>

          {/* ===================== CARD 3: SPOKEN LHASA TIBETAN ===================== */}
          <section className="apple-pillar-card apple-stagger-3 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--emerald)' }}>
                    ཁ་སྐད།
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {spokenDoneCount} / {SPOKEN_TIBETAN_UNITS.length} 課
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(spokenPct, spokenDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--emerald)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  藏語口語
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  嚴格依 Samuels《Colloquial Tibetan》全 15 課編纂，補充 Tournadre《Manual of Standard Tibetan》示證、敬語與口書避坑知識點。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序（Samuels U1–U15）
                </div>
                <GuidedSteps
                  accentColor="var(--emerald)"
                  steps={[
                    { num: '1', text: '第 1–5 課：拉薩發音、問候與示證繫詞', done: completedSet.has('bo-lh-u05'), current: spokenDoneCount < 5 },
                    {
                      num: '2',
                      text:
                        spokenResume.resumeSubLabel ||
                        (spokenDoneCount === 0
                          ? '第 6–12 課：時體、飲食購物與旅行對話'
                          : `繼續第 ${spokenResume.unitNumber} 課 · ${spokenResume.unitTitle}`),
                      done: spokenDoneCount >= 12,
                      current: spokenDoneCount >= 5 && spokenDoneCount < 12,
                    },
                    { num: '3', text: '第 13–15 課：轉述、敬語與口書對譯＋詞卡', done: completedSet.has('bo-lh-u15'), current: spokenDoneCount >= 12 && spokenDoneCount < SPOKEN_TIBETAN_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchPillarResume('spoken_tibetan')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{spokenResume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="spoken_tibetan"
                accentColor="var(--emerald)"
                onClick={() => onOpenAnkiDeck('spoken_tibetan')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('spoken_tibetan')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>拉薩口語整體語法・詞彙速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  聲調/據素/敬語·1,115詞
                </span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenSpokenSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 15 課目錄</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                {onOpenSpokenStudio && (
                  <>
                    <span className="opacity-25">·</span>
                    <button
                      type="button"
                      onClick={onOpenSpokenStudio}
                      className="bg-transparent border-0 p-0 cursor-pointer hover:underline font-medium"
                      style={{ color: 'var(--emerald)' }}
                    >
                      詞卡・對話・避坑
                    </button>
                  </>
                )}
                <span className="opacity-25">·</span>
                <button
                  type="button"
                  onClick={() => onOpenTibetan('studio')}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-muted)' }}
                >
                  字母表
                </button>
              </div>
            </div>
          </section>

          {/* ===================== CARD 5: TANGUT (西夏語) ===================== */}
          <section className="apple-pillar-card apple-stagger-3 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tangut-text text-[26px] leading-none" style={{ color: 'var(--tangut)' }}>
                    𗼇𗟲
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {tangutDoneCount} / {TANGUT_UNITS.length} 章
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(tangutPct, tangutDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--tangut)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  西夏語（12 章）
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  三部十二章系統課程：從西嘉絨譜系、六書構形、HL/M 聲調與十四槽位動詞模板，一路精讀四大文類原典萊比錫對譯。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  三部十二章學習順序
                </div>
                <GuidedSteps
                  accentColor="var(--tangut)"
                  steps={[
                    {
                      num: '1',
                      text: 'Ch.1–2：西嘉絨譜系、六書構形與八位公式',
                      done: completedSet.has('txg-u02'),
                      current: tangutDoneCount < 2,
                    },
                    {
                      num: '2',
                      text:
                        tangutResume.resumeSubLabel ||
                        (tangutDoneCount === 0
                          ? 'Ch.3–8：音韻四循環、十四槽位動詞模板與句法'
                          : `繼續第 ${tangutResume.unitNumber} 章 · ${tangutResume.unitTitle}`),
                      done: tangutDoneCount >= 8,
                      current: tangutDoneCount >= 2 && tangutDoneCount < 8,
                    },
                    {
                      num: '3',
                      text: `Ch.9–12：原典文選精讀 ＋ ${tangutVerbData.total} 精校動詞工坊`,
                      done: completedSet.has('txg-u12'),
                      current: tangutDoneCount >= 8 && tangutDoneCount < TANGUT_UNITS.length,
                    },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchPillarResume('tangut')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{tangutResume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="tangut"
                accentColor="var(--tangut)"
                onClick={() => onOpenAnkiDeck('tangut')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('tangut')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tangut)' }} />
                  <span>西夏語整體語法・詞彙速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  14槽位/格/音韻·491詞
                </span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenTangutSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 12 章總覽</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                <span className="opacity-25">·</span>
                <button
                  type="button"
                  onClick={onOpenTangutStudio}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline font-medium"
                  style={{ color: 'var(--tangut)' }}
                >
                  動詞模板工坊
                </button>
              </div>
            </div>
          </section>

          {/* ===================== CARD 6: CHINESE HISTORICAL PHONOLOGY (漢語音韻學) ===================== */}
          <section className="apple-pillar-card apple-stagger-3 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[22px] font-semibold tracking-wider leading-none" style={{ color: 'var(--phonology)' }}>
                    切韻・廣韻
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {zhPhonDoneCount} / {ZH_PHON_UNITS.length} 課
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(zhPhonPct, zhPhonDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--phonology)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  漢語音韻學（12 課）
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  從反切、三十六字母與《韻鏡》出發，貫通《廣韻》37 聲母與 206 韻重紐、古今音變律、上古三十部至近代《中原音韻》。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序（緒論 → 第五章）
                </div>
                <GuidedSteps
                  accentColor="var(--phonology)"
                  steps={[
                    {
                      num: '1',
                      text: '第 1–5 課：反切・韻圖・《廣韻》37 聲母與重紐',
                      done: completedSet.has('zh-phon-u05'),
                      current: zhPhonDoneCount < 5,
                    },
                    {
                      num: '2',
                      text:
                        zhPhonResume.resumeSubLabel ||
                        (zhPhonDoneCount === 0
                          ? '第 6–8 課：《廣韻》至普通話聲韻調演變規律'
                          : `繼續第 ${zhPhonResume.unitNumber} 課 · ${zhPhonResume.unitTitle}`),
                      done: zhPhonDoneCount >= 8,
                      current: zhPhonDoneCount >= 5 && zhPhonDoneCount < 8,
                    },
                    {
                      num: '3',
                      text: '第 9–12 課：上古三十部複聲母・近代《中原音韻》',
                      done: completedSet.has('zh-phon-u12'),
                      current: zhPhonDoneCount >= 8 && zhPhonDoneCount < ZH_PHON_UNITS.length,
                    },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              <button
                type="button"
                onClick={() => launchPillarResume('zh_phon')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{zhPhonResume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <AnkiDeckButton
                pillarId="zh_phon"
                accentColor="var(--phonology)"
                onClick={() => onOpenAnkiDeck('zh_phon')}
              />

              <button
                type="button"
                onClick={() => onOpenQuickRef('zh_phon')}
                className="soft-cta w-full px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-between gap-2 cursor-pointer"
              >
                <span className="inline-flex items-center gap-2">
                  <FileSpreadsheet className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--phonology)' }} />
                  <span>漢語音韻整體定律・術語速查表</span>
                </span>
                <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  37聲母/9律/上古·454條
                </span>
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px] pt-0.5">
                <button
                  type="button"
                  onClick={onOpenZhPhonSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 12 課總覽</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                <span className="opacity-25">·</span>
                <button
                  type="button"
                  onClick={onOpenZhPhonStudio}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline font-medium"
                  style={{ color: 'var(--phonology)' }}
                >
                  音變推演器 & 206 韻表
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Prominent Vyutpatti-Powered Textbook & Online Resources Reader Card */}
        <section
          className="paper-card rounded-[24px] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{ border: '1px solid var(--border-accent)' }}
        >
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <BookOpenText className="w-3.5 h-3.5" />
                <span>雲端教材知識庫 · NotebookLM 雙語精讀與 AI 工作室</span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                全書雙語對照 · 跨教材引文問答 · 播客語音總覽 · 心智圖與測驗閃卡
              </span>
            </div>
            <h2
              className="apple-heading text-[20px] sm:text-[22px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              雲端教材知識庫
            </h2>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Google NotebookLM 風格的三欄學術知識庫：全量補齊 20 部梵藏原典 PDF 教材與線上課程的完整雙語文本，支援自由勾選來源進行跨書目引文問答、點擊引文直達原書雙語段落與 PDF 頁碼，並在 Studio 工作室一鍵生成雙人播客語音總覽、學習指南、互動心智圖與測驗閃卡。
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenReader('online-columbia-sanskrit')}
                className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-3 h-3" style={{ color: 'var(--emerald)' }} />
                <span>哥倫比亞梵語 43 課</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenReader('online-ubc-sanskrit')}
                className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-3 h-3" style={{ color: 'var(--emerald)' }} />
                <span>UBC 梵語 18 課</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenReader('online-tibetan-philology-hub')}
                className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Globe className="w-3 h-3" style={{ color: 'var(--tibetan)' }} />
                <span>藏語線上語料與辭書</span>
              </button>
              <button
                type="button"
                onClick={onOpenResources}
                className="soft-cta px-3 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer font-medium"
                style={{ color: 'var(--accent)', borderColor: 'var(--border-accent)' }}
              >
                <Compass className="w-3.5 h-3.5" />
                <span>梵藏佛學資源導航 ({PHILOLOGY_RESOURCES.length} 站)</span>
              </button>
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onOpenReader()}
              className="primary-cta px-6 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BookOpenText className="w-4 h-4" />
              <span>開啟雲端教材知識庫</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenResources}
              className="soft-cta px-5 py-2.5 text-[13px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Compass className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>梵藏佛學資源導航</span>
            </button>
          </div>
        </section>

        {/* Quiet, Refined Collapsible Reference Drawer */}
        <div className="apple-group-list">
          <button
            type="button"
            onClick={() => setToolsOpen((v) => !v)}
            className="w-full px-6 py-4 flex items-center justify-between gap-3 text-left cursor-pointer bg-transparent border-0 pressable"
          >
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                詞典與參考工具箱
              </span>
              <span className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                詞彙閃卡、語法變化表、印歐歷史比較（IE-CoR）、轉寫、詩律與 Verbinator 動詞庫
              </span>
            </div>
            <ChevronDown
              className="w-4 h-4 shrink-0"
              style={{
                color: 'var(--text-muted)',
                transform: toolsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 200ms var(--ease-out)',
              }}
            />
          </button>

          {toolsOpen && (
            <div
              className="step-reveal px-6 pb-6 pt-4 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={() => onOpenDevanagari('matrix')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>46 字母發音表</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>天城體真人點讀</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenDevanagari('cards')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>合字與文字轉寫</span>
                </div>
                <div className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {vrddhiData.total} 張字卡 · IAST 互轉
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenLexicon('all')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <BookMarked className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>梵語詞彙與閃卡</span>
                </div>
                <div className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {lexiconData.total.toLocaleString()} 詞 · {lexiconData.withAudioCount} 音檔
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTables('paradigms')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Table2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>語法參考與詩律</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>變化表、詩律、樹庫</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTables('ie_comparative')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <GitBranch className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>印歐歷史比較 (IE-CoR)</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>167 吠陀同源詞 · PIE 音變律</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTibetan('studio')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Feather className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>藏文六體書法</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>烏金、烏梅、丘伊、敦煌</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTibetan('verbinator', 'verbinator')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Database className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>Verbinator 動詞庫</span>
                </div>
                <div className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {verbinatorData.total.toLocaleString()} 個古典藏語動詞
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenSpokenLesson('bo-lh-u01')}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>拉薩聲調與示證</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>高低調、繫詞與敬語</div>
              </button>

              <button
                type="button"
                onClick={onOpenTangutStudio}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Layers className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tangut)' }} />
                  <span>西夏文與動詞工坊</span>
                </div>
                <div className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  14 槽位模板 · {tangutVerbData.total} 精校動詞
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenResources}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>梵藏佛學資源導航</span>
                </div>
                <div className="text-[11.5px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  8 大類 {PHILOLOGY_RESOURCES.length} 站辭典・語料・寫本
                </div>
              </button>

              <button
                type="button"
                onClick={onOpenZhPhonStudio}
                className="pressable rounded-2xl px-4 py-3 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Compass className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--phonology)' }} />
                  <span>漢語音韻工坊</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  音變推演器 · 206 韻表 · 上古三十部
                </div>
              </button>

              <a
                href="./docs/devanagari_writing_practice.pdf"
                target="_blank"
                rel="noreferrer"
                className="pressable rounded-2xl px-4 py-3 text-left no-underline space-y-0.5 block"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[13px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Download className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                  <span>手寫練習帖 PDF</span>
                </div>
                <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>天城體筆順描紅</div>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Ultra-Minimal Footer */}
      <footer
        className="flex flex-wrap items-center justify-between gap-2 pt-5 border-t text-[12px]"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
      >
        <span>Prakriyā · 本機離線運行，進度自動保存</span>
        <span className="tabular-nums text-[11.5px]">
          46 字母發音 · {lexiconData.withAudioCount} 條詞彙音檔 · 6 套 Qomolangma 藏文字體 · Tangut N4694 西夏字體
        </span>
      </footer>
    </div>
  );
}
