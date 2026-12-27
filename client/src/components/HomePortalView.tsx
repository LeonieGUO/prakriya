import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpenText,
  Check,
  ChevronDown,
  ChevronRight,
  Database,
  Download,
  Feather,
  GitBranch,
  Globe,
  Languages,
  MessageCircle,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import lexiconData from '../data/sanskrit_lexicon.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import vrddhiData from '../data/devanagari_cards.json';
import { readClearedBootcampStages, resolveSanskritNextAction } from '../utils/sanskritProgress';
import type { DevanagariSubTab } from './DevanagariLabView';
import type { ReferenceTabKey } from './RoadmapAndChartsView';
import type { TibetanSubMode } from './TibetanWorkbenchView';

export type AppView =
  | 'home'
  | 'reader'
  | 'sa_syllabus'
  | 'devanagari'
  | 'lessons'
  | 'lexicon'
  | 'tables'
  | 'bo_syllabus'
  | 'tibetan'
  | 'bo_spoken_syllabus'
  | 'bo_spoken_studio'
  | 'tibetan_spoken';

export type LessonTabKey = 'overview' | 'phonetics' | 'grammar' | 'vocab' | 'readings' | 'drills';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const LITERARY_TIBETAN_TRACKS = roadmapData.tracks.filter((t) =>
  ['tibetan_classical', 'tibetan_old', 'sa_bo_bridge'].includes(t.id),
);
const LITERARY_TIBETAN_UNITS = LITERARY_TIBETAN_TRACKS.flatMap((t) => t.units);
const SPOKEN_TIBETAN_UNITS = roadmapData.tracks.find((t) => t.id === 'tibetan_lhasa')?.units || [];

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

export function HomePortalView({
  completedUnits,
  onOpenSanskritSyllabus,
  onOpenSanskritLesson,
  onOpenDevanagari,
  onOpenLexicon,
  onOpenTables,
  onOpenTibetanSyllabus,
  onOpenTibetan,
  onOpenSpokenSyllabus,
  onOpenSpokenLesson,
  onOpenSpokenStudio,
  onOpenReader,
}: {
  completedUnits: string[];
  onOpenSanskritSyllabus: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: DevanagariSubTab, stageIndex?: number) => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
  onOpenTibetanSyllabus: () => void;
  onOpenTibetan: (section: 'studio' | 'lessons' | 'verbinator', track?: TibetanSubMode, unitId?: string) => void;
  onOpenSpokenSyllabus: () => void;
  onOpenSpokenLesson: (unitId?: string) => void;
  onOpenSpokenStudio?: () => void;
  onOpenReader: (docId?: string) => void;
}) {
  const [toolsOpen, setToolsOpen] = useState(false);
  const [clearedBootcamp, setClearedBootcamp] = useState<string[]>(readClearedBootcampStages);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  useEffect(() => {
    const sync = () => setClearedBootcamp(readClearedBootcampStages());
    window.addEventListener('prakriya-bootcamp-progress', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('prakriya-bootcamp-progress', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  // 1. Unified Sanskrit Progress (7 Devanāgarī Bootcamp + 16 Core Lessons = 23 linear steps)
  const sanskritAction = useMemo(
    () => resolveSanskritNextAction(completedUnits, clearedBootcamp),
    [completedUnits, clearedBootcamp],
  );
  const sanskritDoneCount = sanskritAction.lessonDoneCount;
  const sanskritPct = sanskritAction.overallPct;

  // 2. Literary Tibetan Progress (Classical 8 + Old 4 + Bridge 2 = 14)
  const literaryDoneCount = useMemo(
    () => LITERARY_TIBETAN_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextLiteraryUnit = useMemo(
    () => LITERARY_TIBETAN_UNITS.find((u) => !completedSet.has(u.id)) || LITERARY_TIBETAN_UNITS[0],
    [completedSet],
  );
  const nextLiteraryTrack = useMemo(
    () =>
      (LITERARY_TIBETAN_TRACKS.find((t) => t.units.some((u) => u.id === nextLiteraryUnit?.id))?.id ||
        'tibetan_classical') as TibetanSubMode,
    [nextLiteraryUnit],
  );
  const literaryPct = Math.round((literaryDoneCount / Math.max(1, LITERARY_TIBETAN_UNITS.length)) * 100);

  // 3. Spoken Lhasa Tibetan Progress (5 units)
  const spokenDoneCount = useMemo(
    () => SPOKEN_TIBETAN_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextSpokenUnit = useMemo(
    () => SPOKEN_TIBETAN_UNITS.find((u) => !completedSet.has(u.id)) || SPOKEN_TIBETAN_UNITS[0],
    [completedSet],
  );
  const spokenPct = Math.round((spokenDoneCount / Math.max(1, SPOKEN_TIBETAN_UNITS.length)) * 100);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-16 min-h-[calc(100vh-3.5rem)] flex flex-col justify-between gap-14">
      <div className="space-y-12">
        {/* Serene Apple-Style Centered Hero */}
        <header className="apple-enter text-center max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-center gap-3 text-[18px] sm:text-[20px]">
            <span className="devanagari-text" style={{ color: 'var(--accent)' }} lang="sa">
              स्वागतं भवद्भ्यः ।
            </span>
            <span className="opacity-25 text-xs">·</span>
            <span className="tib-ume-betsu" style={{ color: 'var(--tibetan)' }}>
              བཀྲ་ཤིས་བདེ་ལེགས།
            </span>
          </div>

          <h1
            className="apple-display text-[30px] sm:text-[42px] font-semibold m-0"
            style={{ color: 'var(--text-primary)' }}
          >
            梵語與藏語，從零開始。
          </h1>

          <p
            className="text-[15px] sm:text-[16px] m-0 leading-relaxed mx-auto prose-measure"
            style={{ color: 'var(--text-secondary)' }}
          >
            選一門想學的課程，點擊下方按鈕開始，之後每頁只要照著「下一步」就能完整學完。
          </p>
        </header>

        {/* Three Calm, High-Craft Monolithic Course Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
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

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  sanskritAction.kind === 'bootcamp'
                    ? onOpenDevanagari('bootcamp', sanskritAction.bootcampStageIndex)
                    : onOpenSanskritLesson(sanskritAction.lessonUnitId || 'sa-u01', 'overview')
                }
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{sanskritAction.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[12.5px]">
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

          {/* ===================== CARD 2: LITERARY TIBETAN ===================== */}
          <section className="apple-pillar-card apple-stagger-2 rounded-[24px] p-7 sm:p-8 flex flex-col justify-between gap-7">
            <div className="space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--tibetan)' }}>
                    བོད་ཡིག
                  </span>
                  <span
                    className="text-[12px] font-medium tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {literaryDoneCount} / {LITERARY_TIBETAN_UNITS.length} 課
                  </span>
                </div>

                <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.max(literaryPct, literaryDoneCount > 0 ? 4 : 0)}%`,
                      backgroundColor: 'var(--tibetan)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                </div>

                <h2
                  className="apple-heading text-[22px] font-semibold m-0 pt-1"
                  style={{ color: 'var(--text-primary)' }}
                >
                  書面藏語
                </h2>
                <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  從 30 個字母與六體書法起步，循序讀懂古典佛典藏語、敦煌古藏語與梵藏對勘。
                </p>
              </div>

              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="text-[11px] font-medium tracking-wide uppercase" style={{ color: 'var(--text-muted)' }}>
                  學習順序
                </div>
                <GuidedSteps
                  accentColor="var(--tibetan)"
                  steps={[
                    { num: '1', text: '認識 30 個字母與六種書體', done: literaryDoneCount > 0, current: literaryDoneCount === 0 },
                    {
                      num: '2',
                      text:
                        literaryDoneCount === 0
                          ? '古典 (8) → 古藏 (4) → 梵藏對勘 (2)'
                          : `繼續第 ${nextLiteraryUnit.unitNumber} 課 · ${nextLiteraryUnit.titleZh}`,
                      done: literaryDoneCount === LITERARY_TIBETAN_UNITS.length,
                      current: literaryDoneCount > 0 && literaryDoneCount < LITERARY_TIBETAN_UNITS.length,
                    },
                    { num: '3', text: '搭配 Verbinator 動詞表讀原典', done: literaryDoneCount === LITERARY_TIBETAN_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  literaryDoneCount === 0
                    ? onOpenTibetan('studio')
                    : onOpenTibetan('lessons', nextLiteraryTrack, nextLiteraryUnit?.id)
                }
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {literaryDoneCount === 0
                    ? '從字母與書體開始'
                    : `繼續第 ${nextLiteraryUnit?.unitNumber} 課`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex items-center justify-center gap-4 text-[12.5px]">
                <button
                  type="button"
                  onClick={onOpenTibetanSyllabus}
                  className="bg-transparent border-0 p-0 inline-flex items-center gap-0.5 cursor-pointer hover:underline"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span>查看 14 課目錄</span>
                  <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                </button>
                {literaryDoneCount === 0 && (
                  <>
                    <span className="opacity-25">·</span>
                    <button
                      type="button"
                      onClick={() => onOpenTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
                      className="bg-transparent border-0 p-0 cursor-pointer hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      直接看第 1 課
                    </button>
                  </>
                )}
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
                        spokenDoneCount === 0
                          ? '第 6–12 課：時體、飲食購物與旅行對話'
                          : `繼續第 ${nextSpokenUnit.unitNumber} 課 · ${nextSpokenUnit.titleZh}`,
                      done: spokenDoneCount >= 12,
                      current: spokenDoneCount >= 5 && spokenDoneCount < 12,
                    },
                    { num: '3', text: '第 13–15 課：轉述、敬語與口書對譯＋詞卡', done: completedSet.has('bo-lh-u15'), current: spokenDoneCount >= 12 && spokenDoneCount < SPOKEN_TIBETAN_UNITS.length },
                  ]}
                />
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenSpokenLesson(nextSpokenUnit?.id || 'bo-lh-u01')}
                className="primary-cta w-full px-5 py-3 text-[14px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {spokenDoneCount === 0
                    ? '從口語第 1 課開始'
                    : `繼續口語第 ${nextSpokenUnit?.unitNumber} 課`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px]">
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
                <span>教材閱讀器 · Vyutpatti 雙語精讀引擎</span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                原書 PDF 雙欄對照 · 多層目錄樹 · 連動腳註 · 全書庫 ⌘K 搜尋
              </span>
            </div>
            <h2
              className="apple-heading text-[20px] sm:text-[22px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              雲端原典教材與哥倫比亞／UBC 線上課程，一站精讀
            </h2>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              直接翻閱完整梵語與藏語原版 PDF 教材（Goldman、Maurer、Speijer、Bialek、Hahn、Tournadre、周季文等），並內嵌哥倫比亞大學 Introductory Sanskrit、UBC Sanskrit 與 LearnSanskrit 線上課程，支援段落筆記與書籤。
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
            </div>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2.5">
            <button
              type="button"
              onClick={() => onOpenReader()}
              className="primary-cta px-6 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BookOpenText className="w-4 h-4" />
              <span>開啟教材閱讀器</span>
              <ArrowRight className="w-4 h-4" />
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
          46 字母發音 · {lexiconData.withAudioCount} 條詞彙音檔 · 6 套 Qomolangma 藏文字體
        </span>
      </footer>
    </div>
  );
}
