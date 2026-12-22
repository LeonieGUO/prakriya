import { useMemo } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Database,
  Download,
  Feather,
  Languages,
  ListOrdered,
  MessageCircle,
  ScrollText,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import lexiconData from '../data/sanskrit_lexicon.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import vrddhiData from '../data/devanagari_cards.json';
import type { DevanagariSubTab } from './DevanagariLabView';
import type { ReferenceTabKey } from './RoadmapAndChartsView';
import type { TibetanSubMode } from './TibetanWorkbenchView';

export type AppView =
  | 'home'
  | 'sa_syllabus'
  | 'devanagari'
  | 'lessons'
  | 'lexicon'
  | 'tables'
  | 'bo_syllabus'
  | 'tibetan'
  | 'bo_spoken_syllabus'
  | 'tibetan_spoken';

export type LessonTabKey = 'overview' | 'phonetics' | 'grammar' | 'vocab' | 'readings' | 'drills';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const LITERARY_TIBETAN_TRACKS = roadmapData.tracks.filter((t) =>
  ['tibetan_classical', 'tibetan_old', 'sa_bo_bridge'].includes(t.id),
);
const LITERARY_TIBETAN_UNITS = LITERARY_TIBETAN_TRACKS.flatMap((t) => t.units);
const SPOKEN_TIBETAN_UNITS = roadmapData.tracks.find((t) => t.id === 'tibetan_lhasa')?.units || [];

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
}: {
  completedUnits: string[];
  onOpenSanskritSyllabus: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: DevanagariSubTab) => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
  onOpenTibetanSyllabus: () => void;
  onOpenTibetan: (section: 'studio' | 'lessons' | 'verbinator', track?: TibetanSubMode, unitId?: string) => void;
  onOpenSpokenSyllabus: () => void;
  onOpenSpokenLesson: (unitId?: string) => void;
}) {
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  // 1. Sanskrit Progress
  const sanskritDoneCount = useMemo(
    () => SANSKRIT_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextSanskritUnit = useMemo(
    () => SANSKRIT_UNITS.find((u) => !completedSet.has(u.id)) || SANSKRIT_UNITS[0],
    [completedSet],
  );
  const sanskritPct = Math.round((sanskritDoneCount / Math.max(1, SANSKRIT_UNITS.length)) * 100);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-11 min-h-[calc(100vh-3.5rem)] flex flex-col justify-between gap-10">
      <div className="space-y-8 sm:space-y-10">
        {/* Clean Centered Course Home Header */}
        <header className="text-center max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-3 text-[20px] sm:text-[22px]">
            <span className="devanagari-text" style={{ color: 'var(--accent)' }} lang="sa">
              स्वागतं भवद्भ्यः ।
            </span>
            <span className="opacity-30 text-sm">·</span>
            <span className="tib-ume-betsu" style={{ color: 'var(--tibetan)' }}>
              བཀྲ་ཤིས་བདེ་ལེགས།
            </span>
          </div>

          <h1
            className="text-2xl sm:text-[34px] font-semibold m-0 leading-snug tracking-tight"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            Prakriyā — Interactive Sanskrit &amp; Tibetan Philological Learning Platform for beginners
          </h1>
        </header>

        {/* Three Separated Pillars: Sanskrit | Literary Tibetan | Spoken Lhasa Tibetan */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* ===================== COLUMN 1: SANSKRIT ===================== */}
          <section
            className="paper-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            <div className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 h-8">
                  <span className="devanagari-text text-[21px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
                    संस्कृतम्
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Sanskrit · 16 課
                  </span>
                </div>
                <h2
                  className="text-[20px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  梵語系統課程
                </h2>
                <p className="text-[12.5px] m-0 leading-relaxed min-h-[40px]" style={{ color: 'var(--text-secondary)' }}>
                  從 46 個天城體真人發音起步，循序掌握名詞八格、動詞時態、連音、複合詞與古典原典精讀。
                </p>
              </div>

              <div className="space-y-3.5">
                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      梵語學習進度
                    </span>
                    <span className="font-mono" style={{ color: 'var(--accent)' }}>
                      {sanskritDoneCount} / {SANSKRIT_UNITS.length} 課 ({sanskritPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${sanskritPct}%`, backgroundColor: 'var(--accent)' }}
                    />
                  </div>
                  <div className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                    下一步：第 {String(nextSanskritUnit.unitNumber).padStart(2, '0')} 課 · {nextSanskritUnit.titleZh}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenSanskritLesson(nextSanskritUnit.id, 'overview')}
                    className="primary-cta px-3.5 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {sanskritDoneCount === 0 ? '從第 1 課開始' : `繼續第 ${nextSanskritUnit.unitNumber} 課`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSanskritSyllabus}
                    className="soft-cta px-3.5 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ListOrdered className="w-3.5 h-3.5" />
                    <span>課程目錄</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                梵語常用入口
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenDevanagari('matrix')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>字母發音表</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>46 個真人音檔</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDevanagari('cards')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>合字與轉寫 ({vrddhiData.total})</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>認字、盲測、多文字轉寫</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSanskritLesson(nextSanskritUnit.id, 'overview')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>梵語課堂</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>16 課精讀與練習</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLexicon('all')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookMarked className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>詞彙與閃卡</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    {lexiconData.total.toLocaleString()} 詞 · {lexiconData.withAudioCount} 音檔
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTables('paradigms')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Table2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>語法・詩律・語料</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>變化表、Chandas、DCS/UD</div>
                </button>

                <a
                  href="./docs/devanagari_writing_practice.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-btn px-2.5 py-2 text-left no-underline space-y-0.5 block"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Download className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                    <span>手寫描紅帖</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>天城體 PDF 練習</div>
                </a>
              </div>
            </div>
          </section>

          {/* ===================== COLUMN 2: LITERARY TIBETAN ===================== */}
          <section
            className="paper-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'rgba(103, 178, 214, 0.28)' }}
          >
            <div className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 h-8">
                  <span className="tib-ume-betsu text-[23px] leading-none" style={{ color: 'var(--tibetan)' }}>
                    བོད་ཡིག
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                  >
                    Literary · 書體＋14 課
                  </span>
                </div>
                <h2
                  className="text-[20px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  書面藏語課程
                </h2>
                <p className="text-[12.5px] m-0 leading-relaxed min-h-[40px]" style={{ color: 'var(--text-secondary)' }}>
                  三十字母與烏金／烏梅／丘伊六體識讀、古典佛典藏語、古藏語文獻、梵藏對勘與動詞詞典。
                </p>
              </div>

              <div className="space-y-3.5">
                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      書面藏語進度
                    </span>
                    <span className="font-mono" style={{ color: 'var(--tibetan)' }}>
                      {literaryDoneCount} / {LITERARY_TIBETAN_UNITS.length} 課 ({literaryPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${literaryPct}%`, backgroundColor: 'var(--tibetan)' }}
                    />
                  </div>
                  {nextLiteraryUnit && (
                    <div className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                      下一步：第 {String(nextLiteraryUnit.unitNumber).padStart(2, '0')} 課 · {nextLiteraryUnit.titleZh}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      literaryDoneCount === 0
                        ? onOpenTibetan('studio')
                        : onOpenTibetan('lessons', nextLiteraryTrack, nextLiteraryUnit?.id)
                    }
                    className="px-3.5 py-2 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
                  >
                    <span>
                      {literaryDoneCount === 0 ? '從字母與書體開始' : `繼續第 ${nextLiteraryUnit?.unitNumber} 課`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenTibetanSyllabus}
                    className="px-3.5 py-2 rounded-lg text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--tibetan-soft)',
                      color: 'var(--tibetan)',
                      border: '1px solid rgba(103, 178, 214, 0.30)',
                    }}
                  >
                    <ListOrdered className="w-3.5 h-3.5" />
                    <span>課程目錄</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                書面藏語入口
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTibetan('studio')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Feather className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                    <span>字母與書體</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>烏金・烏梅・丘伊</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <ScrollText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>古典藏語 (8)</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>佛典書面語法</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_old', 'bo-ot-u01')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <ScrollText className="w-3.5 h-3.5 shrink-0" style={{ color: '#a78bfa' }} />
                    <span>古藏語 (4)</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>敦煌寫本與古正字</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'sa_bo_bridge', 'bridge-u01')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--amber)' }} />
                    <span>梵藏對勘 (2)</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>譯經語法轉換律</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('verbinator', 'verbinator')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5 col-span-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Database className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>Verbinator 2000 藏語四時動詞詞典</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    收錄 {verbinatorData.total.toLocaleString()} 個古典藏語動詞 · 四時詞幹與格框架檢索
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* ===================== COLUMN 3: SPOKEN LHASA TIBETAN ===================== */}
          <section
            className="paper-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--success-border)' }}
          >
            <div className="flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 h-8">
                  <span className="tib-ume-betsu text-[23px] leading-none" style={{ color: 'var(--emerald)' }}>
                    ཁ་སྐད།
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                  >
                    Spoken Lhasa · 5 課
                  </span>
                </div>
                <h2
                  className="text-[20px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  藏語口語課程
                </h2>
                <p className="text-[12.5px] m-0 leading-relaxed min-h-[40px]" style={{ color: 'var(--text-secondary)' }}>
                  現代拉薩口語與示證系統專線：聲調拼讀、核心繫詞、時體助動詞、敬語會話與口書雙軌轉譯。
                </p>
              </div>

              <div className="space-y-3.5">
                <div
                  className="rounded-xl p-3.5 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      藏語口語進度
                    </span>
                    <span className="font-mono" style={{ color: 'var(--emerald)' }}>
                      {spokenDoneCount} / {SPOKEN_TIBETAN_UNITS.length} 課 ({spokenPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${spokenPct}%`, backgroundColor: 'var(--emerald)' }}
                    />
                  </div>
                  {nextSpokenUnit && (
                    <div className="text-[11.5px] truncate" style={{ color: 'var(--text-muted)' }}>
                      下一步：第 {String(nextSpokenUnit.unitNumber).padStart(2, '0')} 課 · {nextSpokenUnit.titleZh}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenSpokenLesson(nextSpokenUnit?.id || 'bo-lh-u01')}
                    className="px-3.5 py-2 rounded-lg text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
                  >
                    <span>
                      {spokenDoneCount === 0 ? '從口語第 1 課開始' : `繼續第 ${nextSpokenUnit?.unitNumber} 課`}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSpokenSyllabus}
                    className="px-3.5 py-2 rounded-lg text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--success-soft)',
                      color: 'var(--emerald)',
                      border: '1px solid var(--success-border)',
                    }}
                  >
                    <ListOrdered className="w-3.5 h-3.5" />
                    <span>口語目錄</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                拉薩口語五課直達
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson('bo-lh-u01')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>01 拼讀與聲調</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>高低調與送氣規則</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson('bo-lh-u02')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>02 繫詞與示證</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>yin / red / yod / ʼdug</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson('bo-lh-u03')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>03 時體助動詞</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>song / byung / bzhag</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson('bo-lh-u04')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>04 敬語與會話</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>zhe sa 實境對話</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSpokenLesson('bo-lh-u05')}
                  className="ghost-btn px-2.5 py-2 text-left cursor-pointer space-y-0.5 col-span-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>05 拉薩口語 ↔ 古典書面藏語雙軌轉譯</span>
                  </div>
                  <div className="text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                    銜接口語表達與書面文獻閱讀（Tournadre &amp; Dorje 體系）
                  </div>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Subtle Minimal Footer */}
      <footer
        className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t text-[12px]"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
      >
        <span>Prakriyā · 本地離線運行，進度自動保存</span>
        <span className="font-mono text-[11px]">
          UBC 46 字母發音 · {lexiconData.withAudioCount} 條詞彙 MP3 · Qomolangma 6 套藏文字體
        </span>
      </footer>
    </div>
  );
}
