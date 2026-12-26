import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  Check,
  ChevronDown,
  ChevronRight,
  Database,
  Download,
  Feather,
  GitBranch,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import lexiconData from '../data/sanskrit_lexicon.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import type { DevanagariSubTab } from './DevanagariLabView';
import type { LessonTabKey } from './HomePortalView';
import type { ReferenceTabKey } from './RoadmapAndChartsView';
import type { TibetanSubMode } from './TibetanWorkbenchView';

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
  ['tibetan_classical', 'tibetan_old', 'sa_bo_bridge'].includes(t.id),
);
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
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: DevanagariSubTab) => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
}) {
  const [showTools, setShowTools] = useState(false);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const doneCount = useMemo(
    () => SANSKRIT_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextUnit = useMemo(
    () => SANSKRIT_UNITS.find((u) => !completedSet.has(u.id)) || SANSKRIT_UNITS[0],
    [completedSet],
  );
  const progressPct = Math.round((doneCount / Math.max(1, SANSKRIT_UNITS.length)) * 100);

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
              梵語學習路線
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              由上往下依序完成 16 課；每課內建分步引導，只要點「下一步」就能學完。
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              doneCount === 0
                ? onOpenDevanagari('bootcamp')
                : onOpenSanskritLesson(nextUnit.id, 'overview')
            }
            className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>
              {doneCount === 0
                ? '開始第 0 步：天城體入門'
                : `繼續第 ${nextUnit.unitNumber} 課`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Hairline Progress Summary */}
        <div className="space-y-2 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
            <span className="tabular-nums font-medium" style={{ color: 'var(--text-secondary)' }}>
              已完成 {doneCount} / {SANSKRIT_UNITS.length} 課（{progressPct}%）
            </span>
            <span style={{ color: 'var(--text-muted)' }}>
              接下來：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
            </span>
          </div>
          <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.max(progressPct, doneCount > 0 ? 4 : 0)}%`,
                backgroundColor: 'var(--accent)',
                transition: 'width 320ms var(--ease-out)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Step 0: Alphabet Pre-Flight Card */}
      <section className="space-y-3">
        <div className="px-1 flex items-baseline justify-between gap-2">
          <h2 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            入門準備 · 第 0 步
          </h2>
          <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
            初學者建議先完成此 7 個基礎單元
          </span>
        </div>

        <div className="apple-group-list">
          <div
            onClick={() => onOpenDevanagari('bootcamp')}
            className="apple-list-row px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
          >
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                <Volume2 className="w-4 h-4" />
              </div>
              <div className="space-y-0.5 min-w-0">
                <div className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  天城體文字與語音系統入門（字母、附標、易混辨析與合體字）
                </div>
                <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                  分單元聽讀 46 個基本字母、練習元音附標組合與四項合體字規律，並拆解 धर्म、बुद्ध、प्रज्ञा、निर्वाण 等 12 個常見詞彙。
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onOpenDevanagari('bootcamp');
              }}
              className={`${doneCount === 0 ? 'primary-cta' : 'soft-cta'} px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0`}
            >
              <span>開始文字與語音入門</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Progressive Stages — Apple Grouped List Cards */}
      <div className="space-y-8">
        {SANSKRIT_STAGES.map((stage) => {
          const unitsInStage = stage.unitIds
            .map((id) => SANSKRIT_UNITS.find((u) => u.id === id))
            .filter((u): u is (typeof SANSKRIT_UNITS)[number] => Boolean(u));

          return (
            <section key={stage.id} className="space-y-2.5">
              <div className="px-1">
                <h2 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {stage.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {stage.subtitleZh}
                </p>
              </div>

              <div className="apple-group-list">
                {unitsInStage.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = u.id === nextUnit.id;
                  const vocabCount = UNIT_VOCAB_COUNT[u.id] || 0;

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
                                  color: 'var(--accent)',
                                  border: '1px solid var(--border-accent)',
                                }}
                              >
                                接下來學這課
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

                      {isRecommended ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenSanskritLesson(u.id, 'overview');
                          }}
                          className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>開始學習</span>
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
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenTibetan: (section: 'studio' | 'lessons' | 'verbinator', track?: TibetanSubMode, unitId?: string) => void;
}) {
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const allTibUnits = useMemo(() => TIBETAN_TRACKS.flatMap((t) => t.units), []);
  const doneCount = useMemo(
    () => allTibUnits.filter((u) => completedSet.has(u.id)).length,
    [completedSet, allTibUnits],
  );
  const nextUnit = useMemo(
    () => allTibUnits.find((u) => !completedSet.has(u.id)) || allTibUnits[0],
    [completedSet, allTibUnits],
  );
  const nextTrack = useMemo(
    () => (TIBETAN_TRACKS.find((t) => t.units.some((u) => u.id === nextUnit?.id))?.id || 'tibetan_classical') as TibetanSubMode,
    [nextUnit],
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
              བོད་སྐད་སློབ་ཚན།
            </div>
            <h1
              className="apple-display text-[28px] sm:text-[34px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              書面藏語學習路線
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              先從「第 0 步：字母與書體」認字，再依序完成古典藏語、古藏語與梵藏對勘共 14 課。
            </p>
          </div>

          {nextUnit && (
            <button
              type="button"
              onClick={() =>
                doneCount === 0
                  ? onOpenTibetan('studio')
                  : onOpenTibetan('lessons', nextTrack, nextUnit.id)
              }
              className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>
                {doneCount === 0 ? '開始第 0 步：藏文字母' : `繼續第 ${nextUnit.unitNumber} 課`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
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
              className={`${doneCount === 0 ? 'primary-cta' : 'soft-cta'} px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0`}
            >
              <span>進入字母教室</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3 Grouped Literary Tibetan Stages */}
      <div className="space-y-8">
        {TIBETAN_TRACKS.map((tr, trackIdx) => {
          const trackId = tr.id as TibetanSubMode;
          const stageLabels = ['第一階段', '第二階段', '第三階段'];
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
                            {isRecommended && (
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

                      {isRecommended ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenTibetan('lessons', trackId, u.id);
                          }}
                          className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                        >
                          <span>開始學習</span>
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

export function SpokenTibetanSyllabusView({
  completedUnits,
  onToggleComplete,
  onBackHome,
  onOpenSpokenLesson,
  onOpenScriptStudio,
}: {
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onBackHome: () => void;
  onOpenSpokenLesson: (unitId: string) => void;
  onOpenScriptStudio: () => void;
}) {
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const units = SPOKEN_TIBETAN_TRACK?.units || [];
  const doneCount = useMemo(
    () => units.filter((u) => completedSet.has(u.id)).length,
    [completedSet, units],
  );
  const nextUnit = useMemo(
    () => units.find((u) => !completedSet.has(u.id)) || units[0],
    [completedSet, units],
  );
  const progressPct = Math.round((doneCount / Math.max(1, units.length)) * 100);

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
              藏語口語學習路線
            </h1>
            <p className="text-[14px] m-0 prose-measure" style={{ color: 'var(--text-secondary)' }}>
              現代拉薩話共 5 課：從聲調拼讀、示證繫詞到日常敬語與口書轉譯。
            </p>
          </div>

          {nextUnit && (
            <button
              type="button"
              onClick={() => onOpenSpokenLesson(nextUnit.id)}
              className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span>{doneCount === 0 ? '從口語第 1 課開始' : `繼續第 ${nextUnit.unitNumber} 課`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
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

      <div className="apple-group-list">
        {units.map((u) => {
          const isDone = completedSet.has(u.id);
          const isRecommended = nextUnit?.id === u.id;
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

              {isRecommended ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSpokenLesson(u.id);
                  }}
                  className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 shrink-0 cursor-pointer"
                >
                  <span>開始學習</span>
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
