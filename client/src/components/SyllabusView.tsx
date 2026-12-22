import { useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Circle,
  Database,
  Feather,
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
    subtitleZh: '先學會聽、讀、寫天城體元音與輔音，再認識合字與基本元音連音',
    unitIds: ['sa-u01', 'sa-u02'],
  },
  {
    id: 'stage-2',
    titleZh: '第二階段 · 初級語法與基本句型',
    subtitleZh: '從第一個完整梵語句子出發，循序建立名詞八格、主要動詞變位、代詞與連音規則',
    unitIds: ['sa-u03', 'sa-u04', 'sa-u05', 'sa-u06', 'sa-u07', 'sa-u08'],
  },
  {
    id: 'stage-3',
    titleZh: '第三階段 · 中級詞法、分詞與複合詞',
    subtitleZh: '進階閱讀必備：被動態、獨立式、分詞系統、輔音詞幹、長複合詞拆解與無主題動詞',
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-7">
      {/* Header */}
      <header className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回 Prakriyā 首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="space-y-1">
            <div className="devanagari-text text-[20px]" style={{ color: 'var(--accent)' }} lang="sa">
              संस्कृतपाठ्यक्रमः
            </div>
            <h1
              className="text-2xl sm:text-[32px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              梵語系統課程目錄（第 1–16 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              從天城體語音與字母出發，循序完成名詞變格、動詞時態、連音規則、複合詞、詩律分析與 DCS / UD 原典樹庫精讀。
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDevanagari('matrix')}
              className="soft-cta px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>字母發音表</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenSanskritLesson(nextUnit.id, 'overview')}
              className="primary-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>{doneCount === 0 ? '從第 1 課開始' : `繼續第 ${nextUnit.unitNumber} 課`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sanskrit Progress & Tools Strip */}
        <div className="paper-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                梵語學習進度
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>
                已完成 <strong style={{ color: 'var(--accent)' }}>{doneCount} / {SANSKRIT_UNITS.length}</strong> 課（{progressPct}%）
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden max-w-md" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
              />
            </div>
            <div className="text-[12.5px] truncate" style={{ color: 'var(--text-muted)' }}>
              建議下一步：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDevanagari('translit')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              多文字轉寫
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('chandas')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              詩律分析 Chandas
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('corpus')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>DCS / UD 樹庫</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('paradigms')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <Table2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>語法總表</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenLexicon('all')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <BookMarked className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
              <span>詞彙與閃卡</span>
            </button>
          </div>
        </div>
      </header>

      {/* 4 Progressive Sanskrit Stages */}
      <div className="space-y-8">
        {SANSKRIT_STAGES.map((stage, stageIdx) => {
          const unitsInStage = stage.unitIds
            .map((id) => SANSKRIT_UNITS.find((u) => u.id === id))
            .filter((u): u is (typeof SANSKRIT_UNITS)[number] => Boolean(u));

          return (
            <section key={stage.id} className="space-y-3">
              <div>
                <h2
                  className="text-[17.5px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  {stage.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {stage.subtitleZh}
                </p>
              </div>

              {stageIdx === 0 && (
                <div
                  className="rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
                >
                  <div className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
                    <strong>新手建議：</strong>閱讀第 1–2 課時，先配合真人字母表反覆跟讀，再用卡片練習辨識天城體。
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenDevanagari('matrix')}
                      className="soft-cta px-2.5 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>46 字母發音表</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenDevanagari('quiz')}
                      className="ghost-btn px-2.5 py-1 text-[12px] font-medium cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                    >
                      盲測認字練習
                    </button>
                    <a
                      href="./docs/devanagari_writing_practice.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="ghost-btn px-2.5 py-1 text-[12px] font-medium no-underline"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                    >
                      手寫描紅帖 PDF
                    </a>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {unitsInStage.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const vocabCount = UNIT_VOCAB_COUNT[u.id] || 0;
                  const isScriptLesson = u.id === 'sa-u01' || u.id === 'sa-u02';

                  return (
                    <div
                      key={u.id}
                      className="syllabus-row rounded-xl px-4 py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(u.id)}
                          className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                          title={isDone ? '取消已完成標記' : '標記本課已完成'}
                          aria-label={isDone ? '取消已完成標記' : '標記本課已完成'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                          ) : (
                            <Circle className="w-5 h-5" style={{ color: 'var(--border-strong)' }} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'overview')}
                          className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                        >
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span
                              className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: isDone ? 'var(--success-soft)' : 'var(--bg-subtle)',
                                color: isDone ? 'var(--emerald)' : 'var(--accent)',
                              }}
                            >
                              第 {String(u.unitNumber).padStart(2, '0')} 課
                            </span>
                            <span
                              className="text-[14.5px] font-semibold group-hover:underline"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {u.titleZh}
                            </span>
                          </div>
                          <div className="text-[12px] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5" style={{ color: 'var(--text-muted)' }}>
                            <span className="iast-text">{u.titleEn}</span>
                            <span>·</span>
                            <span>約 {u.estimatedHours} 小時</span>
                          </div>
                        </button>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pl-8 md:pl-0 shrink-0">
                        {isScriptLesson && (
                          <button
                            type="button"
                            onClick={() => onOpenDevanagari(u.id === 'sa-u01' ? 'matrix' : 'cards')}
                            className="soft-cta px-2.5 py-1 text-[11.5px] font-medium cursor-pointer"
                          >
                            {u.id === 'sa-u01' ? '字母發音' : '合字卡片'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'grammar')}
                          className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          語法表
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'phonetics')}
                          className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          連音
                        </button>
                        {vocabCount > 0 && (
                          <button
                            type="button"
                            onClick={() => onOpenSanskritLesson(u.id, 'vocab')}
                            className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                            style={{ backgroundColor: 'var(--bg-subtle)' }}
                          >
                            詞彙 ({vocabCount})
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'readings')}
                          className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          精讀
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'drills')}
                          className="ghost-btn px-2.5 py-1 text-[11.5px] cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-subtle)' }}
                        >
                          練習
                        </button>
                      </div>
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-7">
      {/* Header */}
      <header className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回 Prakriyā 首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="space-y-1">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--tibetan)' }}>
              བོད་སྐད་སློབ་ཚན།
            </div>
            <h1
              className="text-2xl sm:text-[32px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              書面藏語系統課程目錄（書體工坊 ＋ 14 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              從三十字母與烏金／烏梅／丘伊多書體識讀起步，涵蓋古典藏語、古藏語文獻、梵藏對勘與四時動詞詞典。
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenTibetan('studio')}
              className="soft-cta px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Feather className="w-4 h-4" />
              <span>書體識讀工坊</span>
            </button>
            {nextUnit && (
              <button
                type="button"
                onClick={() => onOpenTibetan('lessons', nextTrack, nextUnit.id)}
                className="px-4 py-2 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
              >
                <span>{doneCount === 0 ? '從古典第 1 課開始' : `繼續第 ${nextUnit.unitNumber} 課`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Tibetan Progress & Tools Strip */}
        <div className="paper-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                藏語學習進度
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>
                已完成 <strong style={{ color: 'var(--tibetan)' }}>{doneCount} / {allTibUnits.length}</strong> 課（{progressPct}%）
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden max-w-md" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%`, backgroundColor: 'var(--tibetan)' }}
              />
            </div>
            {nextUnit && (
              <div className="text-[12.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                建議下一步：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenTibetan('studio')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <Feather className="w-3.5 h-3.5" style={{ color: 'var(--tibetan)' }} />
              <span>6 套藏文字體對照</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTibetan('verbinator', 'verbinator')}
              className="ghost-btn px-2.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>Verbinator 動詞庫 ({verbinatorData.total.toLocaleString()})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Stage 0: Script & Paleography Studio */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2
              className="text-[17.5px] font-semibold m-0"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              起步階段 · 藏文三十字母與多書體識讀（烏金・烏梅・丘伊）
            </h2>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              先掌握藏文音節結構、基字判定與烏金／烏梅／丘伊行草體對照，再進入古典與口語課堂
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTibetan('studio')}
            className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>開啟藏文書體工坊</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {TIBETAN_SCRIPT_UNITS.map((u) => (
            <button
              key={u.id}
              type="button"
              onClick={() => onOpenTibetan('studio')}
              className="syllabus-row rounded-xl px-4 py-3 text-left cursor-pointer space-y-1"
            >
              <div className="flex items-start gap-2">
                <span
                  className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded whitespace-nowrap shrink-0 mt-0.5"
                  style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                >
                  書體 0{u.unitNumber}
                </span>
                <span className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {u.titleZh}
                </span>
              </div>
              <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                {u.subtitleZh}
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 4 Core Tibetan Tracks */}
      {TIBETAN_TRACKS.map((tr) => {
        const trackId = tr.id as TibetanSubMode;
        return (
          <section key={tr.id} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2
                  className="text-[17.5px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  {tr.titleZh}
                </h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  {tr.descriptionZh}
                </p>
              </div>
              {tr.id === 'tibetan_classical' && (
                <button
                  type="button"
                  onClick={() => onOpenTibetan('verbinator', 'verbinator')}
                  className="ghost-btn px-2.5 py-1 text-[12px] font-medium cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  Verbinator 四時動詞庫 ({verbinatorData.total.toLocaleString()})
                </button>
              )}
            </div>

            <div className="space-y-2">
              {tr.units.map((u) => {
                const isDone = completedSet.has(u.id);
                return (
                  <div
                    key={u.id}
                    className="syllabus-row rounded-xl px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(u.id)}
                        className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                        title={isDone ? '取消已完成標記' : '標記本課已完成'}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                        ) : (
                          <Circle className="w-5 h-5" style={{ color: 'var(--border-strong)' }} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenTibetan('lessons', trackId, u.id)}
                        className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                      >
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span
                            className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: isDone ? 'var(--success-soft)' : 'var(--tibetan-soft)',
                              color: isDone ? 'var(--emerald)' : 'var(--tibetan)',
                            }}
                          >
                            第 {String(u.unitNumber).padStart(2, '0')} 課
                          </span>
                          <span
                            className="text-[14.5px] font-semibold group-hover:underline"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {u.titleZh}
                          </span>
                        </div>
                        <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          {u.subtitleZh}
                        </div>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenTibetan('lessons', trackId, u.id)}
                      className="ghost-btn px-3 py-1.5 text-[12px] font-medium shrink-0 cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-subtle)' }}
                    >
                      進入課程
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-9 space-y-7">
      <header className="space-y-4">
        <button
          type="button"
          onClick={onBackHome}
          className="text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer bg-transparent border-0 p-0 hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回 Prakriyā 首頁</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="space-y-1">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--emerald)' }}>
              ལྷ་སའི་ཁ་སྐད།
            </div>
            <h1
              className="text-2xl sm:text-[32px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              藏語口語課程目錄（現代拉薩話 · 5 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              依據 Tournadre &amp; Dorje 與現代拉薩語法體系：從聲調拼讀、示證繫詞、時體助動詞到日常敬語會話與口書對譯。
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenScriptStudio}
              className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <Feather className="w-4 h-4" style={{ color: 'var(--tibetan)' }} />
              <span>書體對照</span>
            </button>
            {nextUnit && (
              <button
                type="button"
                onClick={() => onOpenSpokenLesson(nextUnit.id)}
                className="px-4 py-2 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
              >
                <span>{doneCount === 0 ? '從口語第 1 課開始' : `繼續第 ${nextUnit.unitNumber} 課`}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Spoken Progress Bar */}
        <div className="paper-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5 flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px]">
              <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                藏語口語進度
              </span>
              <span style={{ color: 'var(--text-secondary)' }}>
                已完成 <strong style={{ color: 'var(--emerald)' }}>{doneCount} / {units.length}</strong> 課（{progressPct}%）
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden max-w-md" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%`, backgroundColor: 'var(--emerald)' }}
              />
            </div>
            {nextUnit && (
              <div className="text-[12.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                建議下一步：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </div>
            )}
          </div>
        </div>
      </header>

      <section className="space-y-2.5">
        {units.map((u) => {
          const isDone = completedSet.has(u.id);
          return (
            <div
              key={u.id}
              className="syllabus-row rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onToggleComplete(u.id)}
                  className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                  title={isDone ? '取消已完成標記' : '標記本課已完成'}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                  ) : (
                    <Circle className="w-5 h-5" style={{ color: 'var(--border-strong)' }} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson(u.id)}
                  className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                    >
                      口語第 {String(u.unitNumber).padStart(2, '0')} 課
                    </span>
                    <span
                      className="text-[14.5px] font-semibold group-hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {u.titleZh}
                    </span>
                  </div>
                  <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                    {u.subtitleZh}
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenSpokenLesson(u.id)}
                className="ghost-btn px-3 py-1.5 text-[12px] font-medium shrink-0 cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)' }}
              >
                進入課程
              </button>
            </div>
          );
        })}
      </section>
    </div>
  );
}

