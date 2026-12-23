import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Database,
  Download,
  Feather,
  Sparkles,
  Table2,
  Volume2,
  Wrench,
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
    subtitleZh: '先聽天城體元音與輔音發音，再認識合字與基本元音連音',
    unitIds: ['sa-u01', 'sa-u02'],
  },
  {
    id: 'stage-2',
    titleZh: '第二階段 · 初級語法與基本句型',
    subtitleZh: '從第一個完整梵語句子出發，依序學名詞八格、主要動詞變位、代詞與連音規則',
    unitIds: ['sa-u03', 'sa-u04', 'sa-u05', 'sa-u06', 'sa-u07', 'sa-u08'],
  },
  {
    id: 'stage-3',
    titleZh: '第三階段 · 中級詞法、分詞與複合詞',
    subtitleZh: '閱讀必備：被動態、獨立式、分詞系統、輔音詞幹、長複合詞拆解與無主題動詞',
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

        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <div className="devanagari-text text-[20px]" style={{ color: 'var(--accent)' }} lang="sa">
              संस्कृतपाठ्यक्रमः
            </div>
            <h1
              className="text-2xl sm:text-[30px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              梵語學習路線（共 16 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              從上往下依序點亮每一課就好；每節課裡面都會有「下一步」按鈕引導你完成。
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              doneCount === 0
                ? onOpenDevanagari('matrix')
                : onOpenSanskritLesson(nextUnit.id, 'overview')
            }
            className="primary-cta px-5 py-2.5 text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shrink-0"
          >
            <span>
              {doneCount === 0
                ? '開始第 0 步：先聽字母發音'
                : `繼續學習：第 ${nextUnit.unitNumber} 課`}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Simple Progress Card */}
        <div className="paper-card rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              目前學習進度：{doneCount} / {SANSKRIT_UNITS.length} 課（{progressPct}%）
            </span>
            <span className="text-[12.5px]" style={{ color: 'var(--accent)' }}>
              建議接下來學：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
            </span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
            />
          </div>
        </div>
      </header>

      {/* Step 0: Alphabet Pre-Flight Card (Highlighted clearly for absolute beginners) */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[11px] font-bold px-2 py-0.5 rounded"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            課前熱身
          </span>
          <h2
            className="text-[17px] font-semibold m-0"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            第 0 步 · 認識天城體 46 個字母與發音
          </h2>
        </div>

        <div
          className="paper-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: doneCount === 0 ? 'var(--border-accent)' : 'var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              零基礎必先看：點讀 46 字母發音 → 看合字卡片 → 做認字測驗
            </div>
            <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              學會聽和認基本元音、輔音後，進入第 1 課會非常輕鬆。（若已認識天城體，可直接往下進入第 1 課）
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenDevanagari('matrix')}
              className={`${doneCount === 0 ? 'primary-cta' : 'soft-cta'} px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer`}
            >
              <Volume2 className="w-4 h-4" />
              <span>進入字母發音教室</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4 Progressive Sanskrit Stages — ONE Clean Button per Lesson Row */}
      <div className="space-y-8">
        {SANSKRIT_STAGES.map((stage) => {
          const unitsInStage = stage.unitIds
            .map((id) => SANSKRIT_UNITS.find((u) => u.id === id))
            .filter((u): u is (typeof SANSKRIT_UNITS)[number] => Boolean(u));

          return (
            <section key={stage.id} className="space-y-2.5">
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

              <div className="space-y-2">
                {unitsInStage.map((u) => {
                  const isDone = completedSet.has(u.id);
                  const isRecommended = u.id === nextUnit.id;
                  const vocabCount = UNIT_VOCAB_COUNT[u.id] || 0;

                  return (
                    <div
                      key={u.id}
                      className="syllabus-row rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
                      style={
                        isRecommended
                          ? {
                              borderColor: 'var(--accent)',
                              backgroundColor: 'var(--accent-soft)',
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <button
                          type="button"
                          onClick={() => onToggleComplete(u.id)}
                          className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                          title={isDone ? '取消已完成標記' : '手動標記本課已完成'}
                          aria-label={isDone ? '取消已完成標記' : '標記本課已完成'}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                          ) : (
                            <Circle className="w-5 h-5" style={{ color: isRecommended ? 'var(--accent)' : 'var(--border-strong)' }} />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => onOpenSanskritLesson(u.id, 'overview')}
                          className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                        >
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: isDone
                                  ? 'var(--success-soft)'
                                  : isRecommended
                                    ? 'var(--accent)'
                                    : 'var(--bg-subtle)',
                                color: isDone
                                  ? 'var(--emerald)'
                                  : isRecommended
                                    ? '#14120e'
                                    : 'var(--accent)',
                              }}
                            >
                              第 {String(u.unitNumber).padStart(2, '0')} 課
                            </span>
                            <span
                              className="text-[15px] font-semibold group-hover:underline"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {u.titleZh}
                            </span>
                            {isRecommended && (
                              <span
                                className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                                style={{ backgroundColor: 'var(--bg-card)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                              >
                                <Sparkles className="w-3 h-3" />
                                <span>接下來學這課</span>
                              </span>
                            )}
                          </div>
                          <div
                            className="text-[12px] mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            <span>{u.subtitleZh}</span>
                            {vocabCount > 0 && (
                              <>
                                <span>·</span>
                                <span>含 {vocabCount} 個詞彙</span>
                              </>
                            )}
                          </div>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenSanskritLesson(u.id, 'overview')}
                        className={`${
                          isRecommended ? 'primary-cta' : 'ghost-btn'
                        } px-3.5 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer`}
                        style={
                          isRecommended
                            ? undefined
                            : { backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }
                        }
                      >
                        <span>{isRecommended ? '開始學習' : isDone ? '複習本課' : '進入本課'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Collapsible Auxiliary Reference Toolbox */}
      <div className="paper-card rounded-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowTools((v) => !v)}
          className="w-full px-4 py-3 flex items-center justify-between gap-2 text-left cursor-pointer bg-transparent border-0"
        >
          <div className="flex items-center gap-2 text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
            <Wrench className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
            <span>梵語輔助工具箱（詞彙表、變化表、轉寫、詩律、手寫帖）</span>
          </div>
          <span className="inline-flex items-center gap-1 text-[12px]" style={{ color: 'var(--accent)' }}>
            <span>{showTools ? '收合' : '展開'}</span>
            {showTools ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </span>
        </button>

        {showTools && (
          <div
            className="px-4 pb-4 pt-3 border-t flex flex-wrap items-center gap-2"
            style={{ borderColor: 'var(--border-hairline)' }}
          >
            <button
              type="button"
              onClick={() => onOpenLexicon('all')}
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <BookMarked className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
              <span>詞彙表與 SRS 閃卡</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('paradigms')}
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Table2 className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>名詞動詞變化表</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenDevanagari('translit')}
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              文字轉寫工具
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('chandas')}
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              詩律分析（Chandas）
            </button>
            <button
              type="button"
              onClick={() => onOpenTables('corpus')}
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Database className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
              <span>DCS / UD 語料樹庫</span>
            </button>
            <a
              href="./docs/devanagari_writing_practice.pdf"
              target="_blank"
              rel="noreferrer"
              className="ghost-btn px-3 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 no-underline"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Download className="w-3.5 h-3.5" />
              <span>天城體手寫練習帖 PDF</span>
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

        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--tibetan)' }}>
              བོད་སྐད་སློབ་ཚན།
            </div>
            <h1
              className="text-2xl sm:text-[30px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              書面藏語學習路線（共 14 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              先從「第 0 步：字母與書體」認字，再由上而下依序完成古典藏語、古藏語與梵藏對勘。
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
              className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
            >
              <span>
                {doneCount === 0 ? '開始第 0 步：先學藏文字母' : `繼續學習：第 ${nextUnit.unitNumber} 課`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Simple Progress Card */}
        <div className="paper-card rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              目前學習進度：{doneCount} / {allTibUnits.length} 課（{progressPct}%）
            </span>
            {nextUnit && (
              <span className="text-[12.5px]" style={{ color: 'var(--tibetan)' }}>
                建議接下來學：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: 'var(--tibetan)' }}
            />
          </div>
        </div>
      </header>

      {/* Step 0: Script & Paleography Studio */}
      <section className="space-y-2.5">
        <div className="flex items-center gap-2">
          <span
            className="font-mono text-[11px] font-bold px-2 py-0.5 rounded"
            style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
          >
            課前熱身
          </span>
          <h2
            className="text-[17px] font-semibold m-0"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            第 0 步 · 認識三十字母與六種藏文書體
          </h2>
        </div>

        <div
          className="paper-card rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ borderColor: doneCount === 0 ? 'rgba(103, 178, 214, 0.45)' : 'var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              零基礎必先看：30 字母表 → 音節基字結構 → 書體認字測驗
            </div>
            <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              涵蓋 {TIBETAN_SCRIPT_UNITS.length} 個書體單元（烏金、烏梅、丘伊行草與敦煌古體），學會後再看下方古典第 1 課。
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTibetan('studio')}
            className="px-4 py-2 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 transition-opacity hover:opacity-90"
            style={
              doneCount === 0
                ? { backgroundColor: 'var(--tibetan)', color: '#0b141a' }
                : { backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)', border: '1px solid rgba(103, 178, 214, 0.30)' }
            }
          >
            <Feather className="w-4 h-4" />
            <span>進入字母與書體教室</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* 3 Core Literary Tibetan Tracks */}
      {TIBETAN_TRACKS.map((tr, trackIdx) => {
        const trackId = tr.id as TibetanSubMode;
        const stageLabels = ['第一階段', '第二階段', '第三階段'];
        return (
          <section key={tr.id} className="space-y-2.5">
            <div>
              <h2
                className="text-[17.5px] font-semibold m-0"
                style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
              >
                {stageLabels[trackIdx]} · {tr.titleZh}
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                {tr.descriptionZh}
              </p>
            </div>

            <div className="space-y-2">
              {tr.units.map((u) => {
                const isDone = completedSet.has(u.id);
                const isRecommended = nextUnit?.id === u.id;
                return (
                  <div
                    key={u.id}
                    className="syllabus-row rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
                    style={
                      isRecommended
                        ? {
                            borderColor: 'var(--tibetan)',
                            backgroundColor: 'var(--tibetan-soft)',
                          }
                        : undefined
                    }
                  >
                    <div className="flex items-start gap-3 min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(u.id)}
                        className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                        title={isDone ? '取消已完成標記' : '手動標記本課已完成'}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                        ) : (
                          <Circle className="w-5 h-5" style={{ color: isRecommended ? 'var(--tibetan)' : 'var(--border-strong)' }} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenTibetan('lessons', trackId, u.id)}
                        className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: isDone
                                ? 'var(--success-soft)'
                                : isRecommended
                                  ? 'var(--tibetan)'
                                  : 'var(--tibetan-soft)',
                              color: isDone
                                ? 'var(--emerald)'
                                : isRecommended
                                  ? '#0b141a'
                                  : 'var(--tibetan)',
                            }}
                          >
                            第 {String(u.unitNumber).padStart(2, '0')} 課
                          </span>
                          <span
                            className="text-[15px] font-semibold group-hover:underline"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {u.titleZh}
                          </span>
                          {isRecommended && (
                            <span
                              className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: 'var(--bg-card)', color: 'var(--tibetan)', border: '1px solid rgba(103, 178, 214, 0.35)' }}
                            >
                              <Sparkles className="w-3 h-3" />
                              <span>接下來學這課</span>
                            </span>
                          )}
                        </div>
                        <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                          {u.subtitleZh}
                        </div>
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenTibetan('lessons', trackId, u.id)}
                      className="px-3.5 py-2 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-opacity hover:opacity-90"
                      style={
                        isRecommended
                          ? { backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }
                          : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' }
                      }
                    >
                      <span>{isRecommended ? '開始學習' : isDone ? '複習本課' : '進入本課'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* Reference Tool Footer Card */}
      <div className="paper-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Database className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <div>
            <div className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              輔助查詢：Verbinator 2000 古典藏語動詞表（{verbinatorData.total.toLocaleString()} 個動詞）
            </div>
            <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
              閱讀佛典遇到動詞四時變化（現在・過去・未來・祈使）時，隨時來這裡查表。
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onOpenTibetan('verbinator', 'verbinator')}
          className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer shrink-0"
        >
          開啟動詞查詢表 →
        </button>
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

        <div
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="space-y-1">
            <div className="tib-ume-betsu text-[22px]" style={{ color: 'var(--emerald)' }}>
              ལྷ་སའི་ཁ་སྐད།
            </div>
            <h1
              className="text-2xl sm:text-[30px] font-semibold m-0 leading-tight"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              藏語口語學習路線（現代拉薩話 · 5 課）
            </h1>
            <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
              照順序從第 1 課學到第 5 課，每課都包含清晰講解與隨堂測驗。
            </p>
          </div>

          {nextUnit && (
            <button
              type="button"
              onClick={() => onOpenSpokenLesson(nextUnit.id)}
              className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90 shrink-0"
              style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
            >
              <span>{doneCount === 0 ? '從口語第 1 課開始' : `繼續學習：第 ${nextUnit.unitNumber} 課`}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Simple Progress Card */}
        <div className="paper-card rounded-xl p-4 sm:p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[13px]">
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>
              目前學習進度：{doneCount} / {units.length} 課（{progressPct}%）
            </span>
            {nextUnit && (
              <span className="text-[12.5px]" style={{ color: 'var(--emerald)' }}>
                建議接下來學：第 {String(nextUnit.unitNumber).padStart(2, '0')} 課 · {nextUnit.titleZh}
              </span>
            )}
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%`, backgroundColor: 'var(--emerald)' }}
            />
          </div>
        </div>
      </header>

      <section className="space-y-2.5">
        {units.map((u) => {
          const isDone = completedSet.has(u.id);
          const isRecommended = nextUnit?.id === u.id;
          return (
            <div
              key={u.id}
              className="syllabus-row rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
              style={
                isRecommended
                  ? {
                      borderColor: 'var(--emerald)',
                      backgroundColor: 'var(--success-soft)',
                    }
                  : undefined
              }
            >
              <div className="flex items-start gap-3 min-w-0 flex-1">
                <button
                  type="button"
                  onClick={() => onToggleComplete(u.id)}
                  className="mt-0.5 p-0.5 rounded-full cursor-pointer shrink-0 bg-transparent border-0"
                  title={isDone ? '取消已完成標記' : '手動標記本課已完成'}
                >
                  {isDone ? (
                    <CheckCircle2 className="w-5 h-5" style={{ color: 'var(--emerald)' }} />
                  ) : (
                    <Circle className="w-5 h-5" style={{ color: isRecommended ? 'var(--emerald)' : 'var(--border-strong)' }} />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson(u.id)}
                  className="text-left min-w-0 flex-1 cursor-pointer bg-transparent border-0 p-0 group"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-mono text-[11.5px] font-semibold px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: isRecommended ? 'var(--emerald)' : 'var(--success-soft)',
                        color: isRecommended ? '#071a12' : 'var(--emerald)',
                      }}
                    >
                      第 {String(u.unitNumber).padStart(2, '0')} 課
                    </span>
                    <span
                      className="text-[15px] font-semibold group-hover:underline"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {u.titleZh}
                    </span>
                    {isRecommended && (
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--bg-card)', color: 'var(--emerald)', border: '1px solid var(--success-border)' }}
                      >
                        <Sparkles className="w-3 h-3" />
                        <span>接下來學這課</span>
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                    {u.subtitleZh}
                  </div>
                </button>
              </div>

              <button
                type="button"
                onClick={() => onOpenSpokenLesson(u.id)}
                className="px-3.5 py-2 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition-opacity hover:opacity-90"
                style={
                  isRecommended
                    ? { backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }
                    : { backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)', border: '1px solid var(--border-hairline)' }
                }
              >
                <span>{isRecommended ? '開始學習' : isDone ? '複習本課' : '進入本課'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </section>

      {/* Optional Script Helper */}
      <div className="paper-card rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Feather className="w-4 h-4 shrink-0" style={{ color: 'var(--tibetan)' }} />
          <div>
            <div className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              不熟悉藏文字母？可隨時開啟藏文字母與書體教室
            </div>
            <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
              對照 30 個字母的拉薩高低調讀音與烏金、烏梅書體。
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenScriptStudio}
          className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer shrink-0"
        >
          查看藏文字母表 →
        </button>
      </div>
    </div>
  );
}
