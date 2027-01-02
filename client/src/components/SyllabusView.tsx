import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  ChevronDown,
  ChevronRight,
  Compass,
  Database,
  Download,
  Feather,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import { BOOTCAMP_STAGES } from '../data/devanagari_bootcamp';
import lexiconData from '../data/sanskrit_lexicon.json';
import { SPOKEN_VOCAB_ITEMS, SPOKEN_VS_LITERARY_TRAPS } from '../data/spoken_tibetan_studio';
import tangutVerbData from '../data/tangut_verbs_curated.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import {
  readClearedBootcampStages,
  resolveSanskritNextAction,
  writeClearedBootcampStages,
} from '../utils/sanskritProgress';
import {
  LEARNING_PROGRESS_EVENT,
  getUnitVisitedSteps,
  readLearningProgress,
  resolvePillarResume,
  type LearningProgressState,
} from '../utils/learningProgress';
import type { AnkiPillarId } from '../utils/ankiFsrsEngine';
import type { DevanagariSubTab } from './DevanagariLabView';
import type { LessonTabKey } from './HomePortalView';
import type { ReferenceTabKey } from './RoadmapAndChartsView';
import type { TangutStepKey } from './TangutWorkbenchView';
import type { TibetanStepKey, TibetanSubMode } from './TibetanWorkbenchView';
import type { ZhPhonStepKey } from './ZhPhonWorkbenchView';

interface SyllabusStage {
  id: string;
  titleZh: string;
  subtitleZh: string;
  unitIds: string[];
}

const SANSKRIT_STAGES: SyllabusStage[] = [
  {
    id: 'stage-1',
    titleZh: '第一階段 · 聲音與文字入門',
    subtitleZh: '天城體元音與輔音發音、合字與基本元音連音',
    unitIds: ['sa-u01', 'sa-u02'],
  },
  {
    id: 'stage-2',
    titleZh: '第二階段 · 初級語法與基本句型',
    subtitleZh: '名詞八格、主要動詞變位、代詞與連音規則',
    unitIds: ['sa-u03', 'sa-u04', 'sa-u05', 'sa-u06', 'sa-u07', 'sa-u08'],
  },
  {
    id: 'stage-3',
    titleZh: '第三階段 · 中級詞法、分詞與複合詞',
    subtitleZh: '被動態、獨立式、分詞系統、輔音詞幹、長複合詞與無主題動詞',
    unitIds: ['sa-u09', 'sa-u10', 'sa-u11', 'sa-u12', 'sa-u13'],
  },
  {
    id: 'stage-4',
    titleZh: '第四階段 · 進階時態與原典精讀',
    subtitleZh: '完成時、不定過去時、派生動詞、古典格律與完整原典選讀',
    unitIds: ['sa-u14', 'sa-u15', 'sa-u16'],
  },
];

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const TIBETAN_SCRIPT_UNITS = roadmapData.tracks.find((t) => t.id === 'tibetan_scripts')?.units || [];
const TIBETAN_TRACKS = roadmapData.tracks.filter((t) =>
  ['tibetan_classical', 'sa_bo_bridge'].includes(t.id),
);
const OLD_TIBETAN_TRACK = roadmapData.tracks.find((t) => t.id === 'tibetan_old');
const SPOKEN_TIBETAN_TRACK = roadmapData.tracks.find((t) => t.id === 'tibetan_lhasa');

const UNIT_VOCAB_COUNT: Record<string, number> = {};
for (const entry of lexiconData.entries as Array<{ unitIds: string[] }>) {
  for (const uid of entry.unitIds) {
    UNIT_VOCAB_COUNT[uid] = (UNIT_VOCAB_COUNT[uid] || 0) + 1;
  }
}

function CompletionToggle({
  done,
  highlighted,
  accentColor,
  onClick,
}: {
  done: boolean;
  highlighted: boolean;
  accentColor: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className="pressable w-5 h-5 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer mt-0.5"
      style={{
        backgroundColor: done ? 'var(--emerald)' : 'transparent',
        border: `1.5px solid ${
          done ? 'var(--emerald)' : highlighted ? accentColor : 'var(--border-strong)'
        }`,
        color: 'var(--success-fg)',
      }}
      title={done ? '取消已完成標記' : '手動標記已完成'}
      aria-label={done ? '取消已完成標記' : '標記已完成'}
    >
      {done && <Check className="w-3 h-3 stroke-[3]" />}
    </button>
  );
}

export function SanskritSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenSanskritLesson,
  onOpenDevanagari,
  onOpenLexicon,
  onOpenTables,
  onOpenAnkiDeck,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: DevanagariSubTab, stageIndex?: number) => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [showTools, setShowTools] = useState(false);
  const [clearedBootcamp, setClearedBootcamp] = useState<string[]>(readClearedBootcampStages);

  useEffect(() => {
    const sync = () => setClearedBootcamp(readClearedBootcampStages());
    window.addEventListener('prakriya-bootcamp-progress', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('prakriya-bootcamp-progress', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const clearedBootcampSet = useMemo(() => new Set(clearedBootcamp), [clearedBootcamp]);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const nextAction = useMemo(
    () => resolveSanskritNextAction(completedUnits, clearedBootcamp),
    [completedUnits, clearedBootcamp],
  );

  const toggleBootcampStage = (stageId: string) => {
    const next = clearedBootcampSet.has(stageId)
      ? clearedBootcamp.filter((id) => id !== stageId)
      : [...clearedBootcamp, stageId];
    setClearedBootcamp(next);
    writeClearedBootcampStages(next);
  };

  const launchNextAction = () => {
    if (nextAction.kind === 'bootcamp') {
      onOpenDevanagari('bootcamp', nextAction.bootcampStageIndex);
    } else {
      onOpenSanskritLesson(nextAction.lessonUnitId || 'sa-u01', 'overview');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      {/* Clean Apple Header */}
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="devanagari-text text-[20px]" style={{ color: 'var(--accent)' }} lang="sa">
              संस्कृतपाठ्यक्रमः
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              梵語學習路線（共 23 步，單線直達）
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              不用猜要先點哪裡：先依序走完「第 1–7 步：天城體字母與發音」，再接著學「第 8–23 步：16 課正課」。點下方任意一步即可直達。
            </p>
          </div>
        </div>

        {/* ONE Single Unmistakable "Continue Right Here" Action Card */}
        <div
          className="paper-card rounded-[22px] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: 'var(--border-accent)', backgroundColor: 'var(--accent-soft)' }}
        >
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <span>現在應該學這一步 · 第 {nextAction.stepNumber} / {nextAction.totalSteps} 步</span>
            </div>
            <div className="text-[18px] sm:text-[20px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {nextAction.kind === 'bootcamp'
                ? `① 字母與發音入門 · 第 ${nextAction.stepNumber} 單元：${nextAction.bootcampStageTitle}`
                : `② 梵語正課 · 第 ${String(nextAction.lessonUnitNumber).padStart(2, '0')} 課：${nextAction.lessonTitleZh}`}
            </div>
            <div className="text-[12.5px] tabular-nums" style={{ color: 'var(--text-secondary)' }}>
              總進度：{nextAction.overallDoneCount} / {nextAction.totalSteps} 步（{nextAction.overallPct}%）·
              字母入門 {nextAction.bootcampDoneCount}/{nextAction.bootcampTotal} ·
              正課 {nextAction.lessonDoneCount}/{nextAction.lessonTotal}
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0">
            <button
              type="button"
              onClick={launchNextAction}
              className="primary-cta px-6 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>{nextAction.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {onOpenAnkiDeck && (
              <button
                type="button"
                onClick={() => onOpenAnkiDeck('sanskrit')}
                className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>單詞卡抽卡測驗 (Anki)</span>
              </button>
            )}
            {onOpenQuickRef && (
              <button
                type="button"
                onClick={() => onOpenQuickRef('sanskrit', 'grammar')}
                className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>整體語法・詞彙速查表</span>
              </button>
            )}
          </div>
        </div>

        {/* Hairline Progress Track */}
        <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${Math.max(nextAction.overallPct, nextAction.overallDoneCount > 0 ? 4 : 0)}%`,
              backgroundColor: 'var(--accent)',
              transition: 'width 320ms var(--ease-out)',
            }}
          />
        </div>
      </header>

      {/* PART ①: Direct 1-Click 7-Unit Devanāgarī Bootcamp Spine (Steps 1–7) */}
      <section className="space-y-3">
        <div className="px-1 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="apple-heading text-[16.5px] font-semibold m-0 inline-flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
              <Volume2 className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>第一部分 · 字母、附標與合體字發音（第 1–7 步）</span>
            </h2>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              從零開始先學這 7 步；直接點任何一步就立刻進入該單元，不需多層跳轉
            </p>
          </div>
          <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
            已完成 {nextAction.bootcampDoneCount} / {nextAction.bootcampTotal}
          </span>
        </div>

        <div className="apple-group-list">
          {BOOTCAMP_STAGES.map((st, idx) => {
            const isDone = clearedBootcampSet.has(st.id);
            const isCurrent = nextAction.kind === 'bootcamp' && nextAction.bootcampStageIndex === idx;
            return (
              <div
                key={st.id}
                onClick={() => onOpenDevanagari('bootcamp', idx)}
                className="apple-list-row px-5 py-3.5 flex items-center justify-between gap-4 cursor-pointer"
                style={isCurrent ? { backgroundColor: 'var(--accent-soft)' } : undefined}
              >
                <div className="flex items-start gap-3.5 min-w-0 flex-1">
                  <CompletionToggle
                    done={isDone}
                    highlighted={isCurrent}
                    accentColor="var(--accent)"
                    onClick={() => toggleBootcampStage(st.id)}
                  />
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[12px] font-semibold tabular-nums"
                        style={{ color: isCurrent ? 'var(--accent)' : 'var(--text-muted)' }}
                      >
                        第 {st.num} 步
                      </span>
                      <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                        {st.shortTitle}
                      </span>
                      {isCurrent && (
                        <span
                          className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--accent)',
                            border: '1px solid var(--border-accent)',
                          }}
                        >
                          目前推薦這一步
                        </span>
                      )}
                    </div>
                    <div className="text-[12.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                      {st.titleZh.replace(/^第 \d+ 單元 · /, '')} · 約 {st.estimatedMin} 分鐘
                    </div>
                  </div>
                </div>

                <span
                  className="inline-flex items-center gap-1 text-[12.5px] font-medium shrink-0"
                  style={{ color: isCurrent ? 'var(--accent)' : isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                >
                  <span>{isCurrent ? '立即開始' : isDone ? '複習' : '直達'}</span>
                  <ChevronRight className="w-4 h-4 opacity-70" />
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* PART ②: 16 Core Grammar & Reading Lessons (Steps 8–23) */}
      <div className="space-y-8">
        <div className="px-1 pt-2 border-t flex flex-wrap items-baseline justify-between gap-2" style={{ borderColor: 'var(--border-hairline)' }}>
          <div>
            <h2 className="apple-heading text-[16.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              第二部分 · 梵語核心正課（第 8–23 步 · 共 16 課）
            </h2>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {nextAction.kind === 'bootcamp'
                ? '建議先走完上方第 1–7 步字母發音，再接著學這裡（若已會天城體，也可隨時直接點進任何一課）'
                : '點選下一課或直接點擊頂部「繼續正課」即可無縫接續'}
            </p>
          </div>
          <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
            已完成 {nextAction.lessonDoneCount} / {nextAction.lessonTotal}
          </span>
        </div>

        {SANSKRIT_STAGES.map((stage) => {
          const unitsInStage = stage.unitIds
            .map((id) => SANSKRIT_UNITS.find((u) => u.id === id))
            .filter((u): u is (typeof SANSKRIT_UNITS)[number] => Boolean(u));

          return (
            <section key={stage.id} className="space-y-2.5">
              <div className="px-1">
                <h3 className="apple-heading text-[15px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {stage.titleZh}
                </h3>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {stage.subtitleZh}
                </p>
              </div>

              <div className="apple-group-list">
                {unitsInStage.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextAction.kind === 'lesson' && nextAction.lessonUnitId === u.id;
                  const vocabCount = UNIT_VOCAB_COUNT[u.id] || 0;
                  const globalStep = BOOTCAMP_STAGES.length + u.unitNumber;

                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenSanskritLesson(u.id, 'overview')}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'var(--accent-soft)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="var(--accent)"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? 'var(--accent)' : 'var(--text-muted)' }}
                            >
                              第 {globalStep} 步 · L{String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh}
                            </span>
                            {isRecommended && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--accent)',
                                  border: '1px solid var(--border-accent)',
                                }}
                              >
                                目前推薦這一步
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px] flex flex-wrap items-center gap-x-2" style={{ color: 'var(--text-muted)' }}>
                            <span>{u.subtitleZh}</span>
                            {vocabCount > 0 && (
                              <>
                                <span>·</span>
                                <span className="tabular-nums">{vocabCount} 詞彙</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenSanskritLesson(u.id, 'drills');
                          }}
                          className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--accent)',
                            border: '1px solid var(--border-accent)',
                          }}
                          title="直接開啟 Maurer / Goldman 等原書課後練習與詳解"
                        >
                          Maurer/Goldman 習題
                        </button>
                        <span
                          className="inline-flex items-center gap-1 text-[12.5px] font-medium"
                          style={{ color: isRecommended ? 'var(--accent)' : isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                        >
                          <span>{isRecommended ? '立即開始' : isDone ? '複習' : '進入'}</span>
                          <ChevronRight className="w-4 h-4 opacity-60" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Collapsible Auxiliary Toolbox */}
      <div className="apple-group-list">
        <button
          type="button"
          onClick={() => setShowTools((v) => !v)}
          className="w-full px-5 py-3.5 flex items-center justify-between gap-2 text-left cursor-pointer bg-transparent border-0 pressable"
        >
          <span className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
            輔助參考工具（詞彙閃卡、變化表、印歐比較、轉寫、詩律、手寫帖）
          </span>
          <ChevronDown
            className="w-4 h-4 shrink-0"
            style={{
              color: 'var(--text-muted)',
              transform: showTools ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 200ms var(--ease-out)',
            }}
          />
        </button>

        {showTools && (
          <div
            className="step-reveal px-5 pb-4 pt-3 border-t flex flex-wrap items-center gap-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              type="button"
              onClick={() => onOpenLexicon('all')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <BookMarked className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
              <span>詞彙與 SRS 閃卡</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('paradigms')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Table2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>變化表</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDevanagari('translit')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer"
            >
              文字轉寫
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('chandas')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer"
            >
              詩律分析
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('corpus')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>語料樹庫</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('ie_comparative')}
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <GitBranch className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
              <span>印歐歷史比較 (IE-CoR)</span>
            </button>
            <a
              href="./docs/devanagari_writing_practice.pdf"
              target="_blank"
              rel="noreferrer"
              className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 no-underline"
            >
              <Download className="w-3.5 h-3.5" />
              <span>手寫練習帖 PDF</span>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

export function TibetanSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenTibetan,
  onOpenAnkiDeck,
  onOpenTibetanVerbDrill,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenTibetan: (
    section: 'studio' | 'lessons' | 'verbinator',
    track?: TibetanSubMode,
    unitId?: string,
    step?: TibetanStepKey,
  ) => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenTibetanVerbDrill?: () => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [lp, setLp] = useState<LearningProgressState>(readLearningProgress);
  useEffect(() => {
    const sync = () => setLp(readLearningProgress());
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const allTibUnits = useMemo(() => TIBETAN_TRACKS.flatMap((t) => t.units), []);
  const doneCount = useMemo(
    () => allTibUnits.filter((u) => completedSet.has(u.id)).length,
    [completedSet, allTibUnits],
  );
  const resume = useMemo(
    () => resolvePillarResume('classical_tibetan', completedUnits, lp),
    [completedUnits, lp],
  );
  const nextUnit = useMemo(
    () => allTibUnits.find((u) => u.id === resume.unitId) || allTibUnits[0],
    [allTibUnits, resume.unitId],
  );
  const nextTrack = useMemo(
    () => (resume.track || 'tibetan_classical') as TibetanSubMode,
    [resume.track],
  );
  const progressPct = Math.round((doneCount / Math.max(1, allTibUnits.length)) * 100);

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--tibetan)' }}>
              བོད་ཡིག་གསར་བཅད།
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              古典藏語書面語學習路線
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              專攻九世紀釐定新語後的標準古典藏語與佛典翻譯語法：先從「第 0 步：字母與書體」認字，再依序完成古典藏語 (8) 與梵藏對勘 (2) 共 10 課（吐蕃古藏語已獨立為 Bialek 2026 專屬板塊）。
            </p>
          </div>

          {nextUnit && (
            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  resume.shouldOpenStudio
                    ? onOpenTibetan('studio')
                    : onOpenTibetan('lessons', nextTrack, resume.unitId, resume.step as TibetanStepKey | undefined)
                }
                className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{resume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenAnkiDeck && (
                <button
                  type="button"
                  onClick={() => onOpenAnkiDeck('classical_tibetan')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: 'var(--tibetan)' }} />
                  <span>單詞卡抽卡測驗 (Anki)</span>
                </button>
              )}
              {onOpenTibetanVerbDrill && (
                <button
                  type="button"
                  onClick={onOpenTibetanVerbDrill}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Feather className="w-3.5 h-3.5" style={{ color: 'var(--tibetan)' }} />
                  <span>動詞全維度抽卡器 (7 維)</span>
                </button>
              )}
              {onOpenQuickRef && (
                <button
                  type="button"
                  onClick={() => onOpenQuickRef('classical_tibetan', 'grammar')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: 'var(--tibetan)' }} />
                  <span>整體語法・詞彙速查表</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {allTibUnits.length} 課（{progressPct}%）
            </span>
            {nextUnit && (
              <span style={{ color: 'var(--text-muted)' }}>
                接下來：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: 'var(--tibetan)',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Step 0: Tibetan Script Studio */}
      <section className="space-y-3">
        <div className="px-1 flex items-baseline justify-between gap-2">
          <h2 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            入門準備 · 第 0 步
          </h2>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            涵蓋 {TIBETAN_SCRIPT_UNITS.length} 個書體單元
          </span>
        </div>

        <div className="apple-group-list">
          <div
            onClick={() => onOpenTibetan('studio')}
            className="apple-list-row px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
              >
                <Feather className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  三十字母、音節結構與六種藏文書體
                </div>
                <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                  認識烏金、烏梅、丘伊行草與敦煌古體，做完認字測驗再開始古典第 1 課。
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenTibetan('studio');
              }}
              className={`${resume.shouldOpenStudio ? 'primary-cta' : 'soft-cta'} px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0`}
            >
              <span>{resume.shouldOpenStudio ? '進入字母教室' : '複習字母教室'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 2 Grouped Classical Literary Tibetan Stages */}
      <div className="space-y-8">
        {TIBETAN_TRACKS.map((tr, trackIdx) => {
          const trackId = tr.id as TibetanSubMode;
          const stageLabels = ['第一階段', '第二階段'];
          return (
            <section key={tr.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {stageLabels[trackIdx]} · {tr.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {tr.descriptionZh}
                </p>
              </div>

              <div className="apple-group-list">
                {tr.units.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextUnit?.id === u.id;
                  const visitedCount = getUnitVisitedSteps(lp, 'classical_tibetan', u.id).length;
                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenTibetan('lessons', trackId, u.id)}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'var(--tibetan-soft)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="var(--tibetan)"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? 'var(--tibetan)' : 'var(--text-muted)' }}
                            >
                              {String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh}
                            </span>
                            {!isDone && visitedCount > 0 && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--tibetan)',
                                  border: '1px solid var(--border-hairline)',
                                }}
                              >
                                {resume.unitId === u.id && resume.hasInProgressResume
                                  ? `上次學到 · 已讀 ${visitedCount} 步`
                                  : `進行中 · 已讀 ${visitedCount} 步`}
                              </span>
                            )}
                            {isRecommended && !(visitedCount > 0 && !isDone) && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--tibetan)',
                                  border: '1px solid rgba(108, 194, 234, 0.30)',
                                }}
                              >
                                接下來學這課
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                            {u.subtitleZh}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTibetan('lessons', trackId, u.id, 'drills');
                          }}
                          className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--tibetan)',
                            border: '1px solid var(--border-hairline)',
                          }}
                          title="直接開啟 Hahn / Bialek 等原書課後練習與詳解"
                        >
                          Hahn/Bialek 習題
                        </button>
                        {isRecommended ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenTibetan('lessons', trackId, u.id);
                            }}
                            className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <span>{visitedCount > 0 ? '接續學習' : '開始學習'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 text-[12.5px] shrink-0"
                            style={{ color: isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                          >
                            <span>{isDone ? '複習' : '進入'}</span>
                            <ChevronRight className="w-4 h-4 opacity-60" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Verbinator Reference Strip */}
      <div className="apple-group-list">
        <div
          onClick={() => onOpenTibetan('verbinator', 'verbinator')}
          className="apple-list-row px-5 py-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Database className="w-4 h-4 shrink-0" style={{ color: 'var(--tibetan)' }} />
            <div>
              <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                Verbinator 2000 動詞表（{verbinatorData.total.toLocaleString()} 個動詞）
              </div>
              <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                閱讀原典需要查四時詞幹與格框架時，隨時開啟。
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            <span>開啟查詢</span>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function OldTibetanSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenOldTibetanLesson,
  onOpenScriptStudio,
  onOpenReader,
  onOpenAnkiDeck,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenOldTibetanLesson: (unitId: string, step?: TibetanStepKey) => void;
  onOpenScriptStudio: () => void;
  onOpenReader: (docId?: string, page?: number) => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [lp, setLp] = useState<LearningProgressState>(readLearningProgress);
  useEffect(() => {
    const sync = () => setLp(readLearningProgress());
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const units = OLD_TIBETAN_TRACK?.units || [];
  const doneCount = useMemo(
    () => units.filter((u) => completedSet.has(u.id)).length,
    [completedSet, units],
  );
  const resume = useMemo(
    () => resolvePillarResume('old_tibetan', completedUnits, lp),
    [completedUnits, lp],
  );
  const nextUnit = useMemo(
    () => units.find((u) => u.id === resume.unitId) || units[0],
    [units, resume.unitId],
  );
  const progressPct = Math.round((doneCount / Math.max(1, units.length)) * 100);

  const bialekParts = [
    {
      id: 'ot-part-1',
      titleZh: 'Part 1（Ch. 1–2）· 吐蕃寫本文獻學與《大事紀年》形態標注',
      subtitleZh: 'OTA-I / II / III 四大敦煌寫本譜系、條目結構、斷代、語素邊界符號（: + = ~ _）與原典精讀',
      range: [1, 2] as const,
    },
    {
      id: 'ot-part-2a',
      titleZh: 'Part 2A（Ch. 3–6）· 文本語法導論、字母音值、正字法與音韻',
      subtitleZh: 'Text Grammar 方法論、晚期笈多藍本與 820s 字母排序考、Table 68 古今正字 13 項對照與外來詞對音',
      range: [3, 6] as const,
    },
    {
      id: 'ot-part-2b',
      titleZh: 'Part 2B（Ch. 7–11）· 詞類附著、形態音位、派生構詞與動詞四幹屈折',
      subtitleZh: '十大詞類與敬語類詞、響音 vs. 阻音同化律、非音節前/後/環綴（s—s）、複合借詞與零分析式 v1–v4 屈折',
      range: [7, 11] as const,
    },
    {
      id: 'ot-part-2c',
      titleZh: 'Part 2C（Ch. 12–16）· 名動短語、簡單句配價與語法關係映射',
      subtitleZh: '十格體系與事件名詞化、輕動詞與真複合動詞、七大簡單句與否定疑祈、五大配價改變及語義角色映射層級',
      range: [12, 16] as const,
    },
    {
      id: 'ot-part-2d',
      titleZh: 'Part 2D（Ch. 17–20）· 複句小句鏈、篇章信息流、語用與吐蕃詞彙職官',
      subtitleZh: '七大複句聯結、主語兼話題顯著與主語轉換、敬謙語用與紅/素木牘、固定搭配、族稱地名、職官與附錄 1–2',
      range: [17, 20] as const,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="tib-dunhuang text-[24px]" style={{ color: '#a78bfa' }}>
              བོད་ཡིག་རྙིང་པ།
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              古藏語學習路線（Bialek 2026 全 20 章）
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              獨立於古典藏語書面語的吐蕃古藏語（Old Literary Tibetan）專修學程：每一課嚴格對應 Joanna Bialek《Old Literary Tibetan》（Brill, 2026, 1,100 頁）第 1 至第 20 章，預設以敦煌古寫本字體呈現。
            </p>
          </div>

          {nextUnit && (
            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenOldTibetanLesson(resume.unitId, resume.step as TibetanStepKey | undefined)}
                className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{resume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenAnkiDeck && (
                <button
                  type="button"
                  onClick={() => onOpenAnkiDeck('old_tibetan')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: '#a78bfa' }} />
                  <span>單詞卡抽卡測驗 (Anki)</span>
                </button>
              )}
              {onOpenQuickRef && (
                <button
                  type="button"
                  onClick={() => onOpenQuickRef('old_tibetan', 'grammar')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: '#a78bfa' }} />
                  <span>整體語法・詞彙速查表</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {units.length} 章（{progressPct}%）
            </span>
            {nextUnit && (
              <span style={{ color: 'var(--text-muted)' }}>
                接下來：{nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: '#a78bfa',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Quick Open Bialek 2026 Original PDF */}
      <div
        onClick={() => onOpenReader('book-bo-bialek-2026-old', 61)}
        className="paper-card rounded-[22px] p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-all"
        style={{ borderColor: 'rgba(167, 139, 250, 0.35)', backgroundColor: 'rgba(167, 139, 250, 0.08)' }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <BookMarked className="w-5 h-5 shrink-0 mt-0.5" style={{ color: '#a78bfa' }} />
          <div className="space-y-1">
            <div className="text-[15.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              直接開啟 Joanna Bialek《Old Literary Tibetan》(Brill, 2026) 原書 PDF
            </div>
            <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
              1,100 頁完整參考語法與 OTA 四大寫本逐詞標注；各章課堂內亦附精準頁碼一鍵深跳轉。
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 text-[13px] font-semibold shrink-0"
          style={{ color: '#a78bfa' }}
        >
          <span>閱讀原書</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>

      {/* 5 Structural Parts of Bialek 2026 (Ch. 1–20) */}
      <div className="space-y-8">
        {bialekParts.map((pt) => {
          const partUnits = units.filter((u) => u.unitNumber >= pt.range[0] && u.unitNumber <= pt.range[1]);
          return (
            <section key={pt.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {pt.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {pt.subtitleZh}
                </p>
              </div>

              <div className="apple-group-list">
                {partUnits.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextUnit?.id === u.id;
                  const visitedCount = getUnitVisitedSteps(lp, 'old_tibetan', u.id).length;
                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenOldTibetanLesson(u.id)}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'rgba(167, 139, 250, 0.10)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="#a78bfa"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? '#a78bfa' : 'var(--text-muted)' }}
                            >
                              Ch.{String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh.replace(/^第 \d+ 章 · /, '')}
                            </span>
                            {isRecommended && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: '#a78bfa',
                                  border: '1px solid rgba(167, 139, 250, 0.35)',
                                }}
                              >
                                接下來學這章
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                            {u.subtitleZh}
                          </div>
                        </div>
                      </div>

                      {isRecommended ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenOldTibetanLesson(u.id);
                          }}
                          className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>{visitedCount > 0 ? '接續研讀' : '開始研讀'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 text-[12.5px] shrink-0"
                          style={{ color: isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                        >
                          <span>{isDone ? '複習' : '進入'}</span>
                          <ChevronRight className="w-4 h-4 opacity-60" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Dunhuang & Six-Script Paleography Helper */}
      <div className="apple-group-list">
        <div
          onClick={onOpenScriptStudio}
          className="apple-list-row px-5 py-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Feather className="w-4 h-4 shrink-0" style={{ color: '#a78bfa' }} />
            <div>
              <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                敦煌古寫本字體與六種藏文書體對照
              </div>
              <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                檢視珠穆朗瑪敦煌體、烏金、烏梅與古寫本異體字形。
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            <span>開啟書體對照</span>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function SpokenTibetanSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenSpokenLesson,
  onOpenSpokenStudio,
  onOpenScriptStudio,
  onOpenAnkiDeck,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenSpokenLesson: (unitId: string, step?: TibetanStepKey) => void;
  onOpenSpokenStudio: () => void;
  onOpenScriptStudio: () => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [lp, setLp] = useState<LearningProgressState>(readLearningProgress);
  useEffect(() => {
    const sync = () => setLp(readLearningProgress());
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const units = SPOKEN_TIBETAN_TRACK?.units || [];
  const doneCount = useMemo(
    () => units.filter((u) => completedSet.has(u.id)).length,
    [completedSet, units],
  );
  const resume = useMemo(
    () => resolvePillarResume('spoken_tibetan', completedUnits, lp),
    [completedUnits, lp],
  );
  const nextUnit = useMemo(
    () => units.find((u) => u.id === resume.unitId) || units[0],
    [units, resume.unitId],
  );
  const progressPct = Math.round((doneCount / Math.max(1, units.length)) * 100);

  const spokenStages = [
    {
      id: 'sp-stage-1',
      titleZh: '第一階段（U1–U5）· 拼讀發音、日常問候與示證繫詞基礎',
      subtitleZh: 'Samuels Units 1–5 ＋ Tournadre L1–L6：發音與聲調、判斷繫詞 yin/red、存在繫詞 yod/ʼdug/yod red、方位與賓館會話',
      range: [1, 5] as const,
    },
    {
      id: 'sp-stage-2',
      titleZh: '第二階段（U6–U10）· 動詞時體、茶館交際、時間、飲食與購物',
      subtitleZh: 'Samuels Units 6–10 ＋ Tournadre L7–L15：現在進行與習慣、過去時四示證助動詞（pa yin/song/byung/bzhag）、鐘點數詞、餐廳點菜與殺價',
      range: [6, 10] as const,
    },
    {
      id: 'sp-stage-3',
      titleZh: '第三階段（U11–U15）· 健康旅行、間接引語、敬語系統與口書對譯',
      subtitleZh: 'Samuels Units 11–15 ＋ Tournadre L16–L35 & App. 1：生病看診、長途旅行、轉述示證 za/lo、完整敬語 zhe sa、古典書面 vs. 現代口語辨異',
      range: [11, 15] as const,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--emerald)' }}>
              ལྷ་སའི་ཁ་སྐད།
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              藏語口語學習路線（Samuels 全 15 課）
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              嚴格依 Jonathan Samuels《Colloquial Tibetan》全 15 課順序編纂，完整補充 Nicolas Tournadre《Manual of Standard Tibetan》示證、敬語與口書語域辨異；每課均附情景對話表與純口語翻轉詞卡。
            </p>
          </div>

          {nextUnit && (
            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSpokenLesson(resume.unitId, resume.step as TibetanStepKey | undefined)}
                className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{resume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenAnkiDeck && (
                <button
                  type="button"
                  onClick={() => onOpenAnkiDeck('spoken_tibetan')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                  <span>單詞卡抽卡測驗 (Anki)</span>
                </button>
              )}
              {onOpenQuickRef && (
                <button
                  type="button"
                  onClick={() => onOpenQuickRef('spoken_tibetan', 'grammar')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                  <span>整體語法・詞彙速查表</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {units.length} 課（{progressPct}%）
            </span>
            {nextUnit && (
              <span style={{ color: 'var(--text-muted)' }}>
                接下來：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: 'var(--emerald)',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Spoken Vocab, Flashcards, 15-Unit Dialogues & Spoken-vs-Literary Traps Studio Card */}
      <div
        onClick={onOpenSpokenStudio}
        className="paper-card rounded-[22px] p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-all"
        style={{ borderColor: 'var(--success-border)', backgroundColor: 'var(--success-soft)' }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <BookMarked className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
          <div className="space-y-1">
            <div className="text-[15.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              藏語口語詞彙表・翻轉詞卡・15 課情景對話・⚠️ 口書避坑對照
            </div>
            <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
              收錄 {SPOKEN_VOCAB_ITEMS.length} 個精選純口語與敬語詞卡（自動記錄掌握度）、Samuels U1–U15 完整情景對話（可遮中文/藏文演練）及 {SPOKEN_VS_LITERARY_TRAPS.length} 組古典書面語避坑警示。
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 text-[13px] font-semibold shrink-0"
          style={{ color: 'var(--emerald)' }}
        >
          <span>開啟口語工坊</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>

      {/* 3-Stage Samuels 15-Unit List */}
      <div className="space-y-8">
        {spokenStages.map((st) => {
          const stageUnits = units.filter((u) => u.unitNumber >= st.range[0] && u.unitNumber <= st.range[1]);
          return (
            <section key={st.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {st.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {st.subtitleZh}
                </p>
              </div>
              <div className="apple-group-list">
                {stageUnits.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextUnit?.id === u.id;
                  const visitedCount = getUnitVisitedSteps(lp, 'spoken_tibetan', u.id).length;
                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenSpokenLesson(u.id)}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'var(--success-soft)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="var(--emerald)"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? 'var(--emerald)' : 'var(--text-muted)' }}
                            >
                              {String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh}
                            </span>
                            {isRecommended && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--emerald)',
                                  border: '1px solid var(--success-border)',
                                }}
                              >
                                接下來學這課
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                            {u.subtitleZh}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenSpokenLesson(u.id, 'drills');
                          }}
                          className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--emerald)',
                            border: '1px solid var(--success-border)',
                          }}
                          title="直接開啟 Samuels / Tournadre 原書課後練習與詳解"
                        >
                          原書習題與詳解
                        </button>
                        {isRecommended ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenSpokenLesson(u.id);
                            }}
                            className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                          >
                            <span>{visitedCount > 0 ? '接續學習' : '開始學習'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        ) : (
                          <span
                            className="inline-flex items-center gap-1 text-[12.5px] shrink-0"
                            style={{ color: isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                          >
                            <span>{isDone ? '複習' : '進入'}</span>
                            <ChevronRight className="w-4 h-4 opacity-60" />
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Optional Script Helper */}
      <div className="apple-group-list">
        <div
          onClick={onOpenScriptStudio}
          className="apple-list-row px-5 py-4 flex flex-wrap items-center justify-between gap-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <Feather className="w-4 h-4 shrink-0" style={{ color: 'var(--tibetan)' }} />
            <div>
              <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                藏文字母與書體對照表
              </div>
              <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                不熟悉三十字母讀音時，可隨時切換查看。
              </div>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            <span>查看字母表</span>
            <ChevronRight className="w-4 h-4 opacity-60" />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 5. Tangut Philology & Grammar Syllabus (12 Chapters in 3 Parts)
 * ============================================================================ */
export function TangutSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenTangutLesson,
  onOpenTangutStudio,
  onOpenAnkiDeck,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenTangutLesson: (unitId?: string, step?: TangutStepKey) => void;
  onOpenTangutStudio: () => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [lp, setLp] = useState<LearningProgressState>(readLearningProgress);
  useEffect(() => {
    const sync = () => setLp(readLearningProgress());
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const units = useMemo(
    () => roadmapData.tracks.find((t) => t.id === 'tangut_core')?.units || [],
    [],
  );

  const doneCount = useMemo(
    () => units.filter((u) => completedSet.has(u.id)).length,
    [units, completedSet],
  );
  const resume = useMemo(
    () => resolvePillarResume('tangut', completedUnits, lp),
    [completedUnits, lp],
  );
  const nextUnit = useMemo(
    () => units.find((u) => u.id === resume.unitId) || units[0],
    [units, resume.unitId],
  );
  const progressPct = Math.round((doneCount / Math.max(1, units.length)) * 100);

  const tangutParts = [
    {
      id: 'txg-part-1',
      titleZh: '第一部（第 1–2 章）· 導論與文字系統',
      subtitleZh: '西夏語百年學術史與西嘉絨語支親屬定位（Lai et al. 2020）、1036 年創制史、《文海》八位構字公式與四角號碼檢索',
      range: [1, 2] as const,
    },
    {
      id: 'txg-part-2',
      titleZh: '第二部（第 3–8 章）· 系統語法（音韻・詞彙・名動形態・句法・複句）',
      subtitleZh: '聲調 HL/M 與四循環韻系（龔勳 2025）、黑頭／紅面雙語體、群屈折與五大名物化、十四槽位動詞模板與 A/B 幹交替（Jacques 2014 / Beaudoin 2024）、索羅寧十一大虛詞與特指問詞 𘄢（姬越 2023）',
      range: [3, 8] as const,
    },
    {
      id: 'txg-part-3',
      titleZh: '第三部（第 9–12 章）· 分體原典文選（本土辭書・漢譯佛典・世俗漢籍・藏譯密教）',
      subtitleZh: '《掌中珠》《文海》《五音切韻》 → 《金光明經》薩埵飼虎與禪宗公案 → 《類林》《十二國》《論語全解》 → 〈毗盧遮那赴印求法〉與藏夏梵漢四語對勘',
      range: [9, 12] as const,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="tangut-text text-[26px] leading-none" style={{ color: 'var(--tangut)' }}>
              𗼇𗟲 · 𗼇𘝞
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              西夏語學習路線（三部全 12 章）
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              依「導論與文字 → 音韻・詞彙・形態・句法・複句 → 四大文類原典文選」12 章體系循序編纂，全面融匯索羅寧（2026）、Beaudoin（2024）、Jacques（2011/2014）、Lai et al.（2020）、龔勳（2025）、姬越（2023）、西田龍雄（1989）等專著論文之知識點與現代漢語精譯例句。
            </p>
          </div>

          {nextUnit && (
            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenTangutLesson(resume.unitId, resume.step as TangutStepKey | undefined)}
                className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{resume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenAnkiDeck && (
                <button
                  type="button"
                  onClick={() => onOpenAnkiDeck('tangut')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: 'var(--tangut)' }} />
                  <span>單詞卡抽卡測驗 (Anki)</span>
                </button>
              )}
              {onOpenQuickRef && (
                <button
                  type="button"
                  onClick={() => onOpenQuickRef('tangut', 'grammar')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: 'var(--tangut)' }} />
                  <span>整體語法・詞彙速查表</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {units.length} 章（{progressPct}%）
            </span>
            {nextUnit && (
              <span style={{ color: 'var(--text-muted)' }}>
                接下來：第 {String(nextUnit.unitNumber).padStart(2, '0')} 章 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: 'var(--tangut)',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Interactive Tangut Verb Template & Script Studio Banner */}
      <div
        onClick={onOpenTangutStudio}
        className="paper-card rounded-[22px] p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-all"
        style={{ borderColor: 'var(--tangut)', backgroundColor: 'var(--tangut-soft)' }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <Layers className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--tangut)' }} />
          <div className="space-y-1">
            <div className="text-[15.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              西夏文與動詞工坊 · 十四槽位模板・人稱一致模擬器・{tangutVerbData.total} 精校動詞辭典
            </div>
            <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
              互動拆解 -6 至 +7 動詞槽位、即時模擬 1/2/3 人稱 A/B 幹交替、檢索全部 {tangutVerbData.alternatingCount} 個詞幹交替動詞及《文海》八位構字／四角號碼速記卡。
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 text-[13px] font-semibold shrink-0"
          style={{ color: 'var(--tangut)' }}
        >
          <span>開啟西夏工坊</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>

      {/* 3-Part 12-Chapter List */}
      <div className="space-y-8">
        {tangutParts.map((part) => {
          const partUnits = units.filter((u) => u.unitNumber >= part.range[0] && u.unitNumber <= part.range[1]);
          return (
            <section key={part.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {part.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {part.subtitleZh}
                </p>
              </div>
              <div className="apple-group-list">
                {partUnits.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextUnit?.id === u.id;
                  const visitedCount = getUnitVisitedSteps(lp, 'tangut', u.id).length;
                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenTangutLesson(u.id)}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'var(--tangut-soft)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="var(--tangut)"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? 'var(--tangut)' : 'var(--text-muted)' }}
                            >
                              Ch.{String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh}
                            </span>
                            {isRecommended && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--tangut)',
                                  border: '1px solid var(--tangut)',
                                }}
                              >
                                接下來學這章
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                            {u.subtitleZh}
                          </div>
                        </div>
                      </div>

                      {isRecommended ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTangutLesson(u.id);
                          }}
                          className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>{visitedCount > 0 ? '接續學習' : '開始學習'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 text-[12.5px] shrink-0"
                          style={{ color: isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                        >
                          <span>{isDone ? '複習' : '進入'}</span>
                          <ChevronRight className="w-4 h-4 opacity-60" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. Chinese Historical Phonology Syllabus (12 Units: 緒論 → Ch.1 → Ch.5)
 * ============================================================================ */
export function ZhPhonSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenZhPhonLesson,
  onOpenZhPhonStudio,
  onOpenAnkiDeck,
  onOpenQuickRef,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenZhPhonLesson: (unitId?: string, step?: ZhPhonStepKey) => void;
  onOpenZhPhonStudio: () => void;
  onOpenAnkiDeck?: (pillar: AnkiPillarId, unitId?: string) => void;
  onOpenQuickRef?: (pillar: AnkiPillarId, tab?: 'grammar' | 'vocab') => void;
}) {
  const [lp, setLp] = useState<LearningProgressState>(readLearningProgress);
  useEffect(() => {
    const sync = () => setLp(readLearningProgress());
    window.addEventListener(LEARNING_PROGRESS_EVENT, sync);
    return () => window.removeEventListener(LEARNING_PROGRESS_EVENT, sync);
  }, []);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const units = useMemo(
    () => roadmapData.tracks.find((t) => t.id === 'chinese_phonology')?.units || [],
    [],
  );

  const doneCount = useMemo(
    () => units.filter((u) => completedSet.has(u.id)).length,
    [units, completedSet],
  );
  const resume = useMemo(
    () => resolvePillarResume('zh_phon', completedUnits, lp),
    [completedUnits, lp],
  );
  const nextUnit = useMemo(
    () => units.find((u) => u.id === resume.unitId) || units[0],
    [units, resume.unitId],
  );
  const progressPct = Math.round((doneCount / Math.max(1, units.length)) * 100);

  const sections = [
    {
      id: 'zhp-s1',
      titleZh: '緒論 & 第一章（第 01–03 課）· 音韻學基礎知識',
      subtitleZh: '音韻史分期與演變證據、反切與四聲、《廣韻》206 韻獨用同用、三十六字母與《韻鏡》《七音略》等韻圖',
      range: [1, 3] as const,
    },
    {
      id: 'zhp-s2',
      titleZh: '第二章（第 04–05 課）· 《廣韻》音系（中古音樞紐）',
      subtitleZh: '《切韻序》音系性質、反切系聯法、三十七聲母擬音、61 韻系四等鐵律、重紐 A/B 類音值與唐代調值',
      range: [4, 5] as const,
    },
    {
      id: 'zhp-s3',
      titleZh: '第三章（第 06–08 課）· 《廣韻》音系與普通話音系的比較',
      subtitleZh: '濁音清化（平送仄不送）、輕唇化、尖團合流、十六攝韻母演變與文白異讀、平分陰陽・濁上變去・入派四聲',
      range: [6, 8] as const,
    },
    {
      id: 'zhp-s4',
      titleZh: '第四章（第 09–10 課）· 上古音概要',
      subtitleZh: '清代古韻學十部→三十部、甲乙丙陰陽入對轉、上古聲調 *-s/*-ʔ 生調、古無輕唇舌上與 *Cl-/*sC- 複聲母',
      range: [9, 10] as const,
    },
    {
      id: 'zhp-s5',
      titleZh: '第五章（第 11–12 課）· 近代音概要與明清音韻史',
      subtitleZh: '《中原音韻》二十聲母與十九韻部、支思與車遮韻誕生、入聲變陰聲、入派三聲對比與明清音韻文化轉型',
      range: [11, 12] as const,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-9 sm:py-12 space-y-10 apple-enter">
      <header className="space-y-5">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-[22px] font-semibold tracking-wider" style={{ color: 'var(--phonology)' }}>
              切韻 · 廣韻 · 韻鏡
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              漢語音韻學學習路線（全 12 課）
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              嚴格依「緒論 → 音韻基礎 → 《廣韻》音系 → 古今音變比較 → 上古音三十部 → 近代《中原音韻》」六大階段循序展開，融合中古重紐專論、《廣韻》206 韻獨用同用全表與明清音韻文化史視野。
            </p>
          </div>

          {nextUnit && (
            <div className="flex flex-col gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenZhPhonLesson(resume.unitId, resume.step as ZhPhonStepKey | undefined)}
                className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <span>{resume.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              {onOpenAnkiDeck && (
                <button
                  type="button"
                  onClick={() => onOpenAnkiDeck('zh_phon')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Layers className="w-3.5 h-3.5" style={{ color: 'var(--phonology)' }} />
                  <span>單詞卡抽卡測驗 (Anki)</span>
                </button>
              )}
              {onOpenQuickRef && (
                <button
                  type="button"
                  onClick={() => onOpenQuickRef('zh_phon', 'grammar')}
                  className="soft-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" style={{ color: 'var(--phonology)' }} />
                  <span>整體語法・術語速查表</span>
                </button>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {units.length} 課（{progressPct}%）
            </span>
            {nextUnit && (
              <span style={{ color: 'var(--text-muted)' }}>
                接下來：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: 'var(--phonology)',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Interactive Phonology Studio Banner */}
      <div
        onClick={onOpenZhPhonStudio}
        className="paper-card rounded-[22px] p-5 flex flex-wrap items-center justify-between gap-4 cursor-pointer transition-all"
        style={{ borderColor: 'var(--phonology)', backgroundColor: 'var(--phonology-soft)' }}
      >
        <div className="flex items-start gap-3.5 min-w-0">
          <Compass className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--phonology)' }} />
          <div className="space-y-1">
            <div className="text-[15.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              漢語音韻互動工坊 · 中古→普通話音變推演器・《廣韻》206 韻獨用同用全表・上古三十部
            </div>
            <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
              即時演練 37 聲母 × 開合四等 × 四聲演變規則，查檢 61 韻系獨用同用表與反切實戰避坑卡片。
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1 text-[13px] font-semibold shrink-0"
          style={{ color: 'var(--phonology)' }}
        >
          <span>開啟音韻工坊</span>
          <ArrowRight className="w-4 h-4" />
        </span>
      </div>

      {/* 5-Section 12-Unit List */}
      <div className="space-y-8">
        {sections.map((sec) => {
          const secUnits = units.filter((u) => u.unitNumber >= sec.range[0] && u.unitNumber <= sec.range[1]);
          return (
            <section key={sec.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[15.5px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {sec.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {sec.subtitleZh}
                </p>
              </div>
              <div className="apple-group-list">
                {secUnits.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = nextUnit?.id === u.id;
                  const visitedCount = getUnitVisitedSteps(lp, 'zh_phon', u.id).length;
                  return (
                    <div
                      key={u.id}
                      onClick={() => onOpenZhPhonLesson(u.id)}
                      className="apple-list-row px-5 py-4 flex items-center justify-between gap-4 cursor-pointer"
                      style={isRecommended ? { backgroundColor: 'var(--phonology-soft)' } : undefined}
                    >
                      <div className="flex items-start gap-3.5 min-w-0 flex-1">
                        <CompletionToggle
                          done={isDone}
                          highlighted={isRecommended}
                          accentColor="var(--phonology)"
                          onClick={() => onToggleComplete(u.id)}
                        />

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="text-[12px] font-medium tabular-nums"
                              style={{ color: isRecommended ? 'var(--phonology)' : 'var(--text-muted)' }}
                            >
                              {String(u.unitNumber).padStart(2, '0')}
                            </span>
                            <span className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {u.titleZh}
                            </span>
                            {isRecommended && (
                              <span
                                className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                                style={{
                                  backgroundColor: 'var(--bg-elevated)',
                                  color: 'var(--phonology)',
                                  border: '1px solid var(--phonology)',
                                }}
                              >
                                接下來學這課
                              </span>
                            )}
                          </div>
                          <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                            {u.subtitleZh}
                          </div>
                        </div>
                      </div>

                      {isRecommended ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenZhPhonLesson(u.id);
                          }}
                          className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>{visitedCount > 0 ? '接續學習' : '開始學習'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 text-[12.5px] shrink-0"
                          style={{ color: isDone ? 'var(--emerald)' : 'var(--text-muted)' }}
                        >
                          <span>{isDone ? '複習' : '進入'}</span>
                          <ChevronRight className="w-4 h-4 opacity-60" />
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
