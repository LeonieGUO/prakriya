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
  ScrollText,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import lexiconData from '../data/sanskrit_lexicon.json';
import verbinatorData from '../data/tibetan_verbinator.json';
import vrddhiData from '../data/devanagari_cards.json';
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
  | 'tibetan';

export type LessonTabKey = 'overview' | 'phonetics' | 'grammar' | 'vocab' | 'readings' | 'drills';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const TIBETAN_TRACKS = roadmapData.tracks.filter((t) =>
  ['tibetan_classical', 'tibetan_old', 'tibetan_lhasa', 'sa_bo_bridge'].includes(t.id),
);
const TIBETAN_ALL_UNITS = TIBETAN_TRACKS.flatMap((t) => t.units);

export function HomePortalView({
  completedUnits,
  onOpenSanskritSyllabus,
  onOpenSanskritLesson,
  onOpenDevanagari,
  onOpenLexicon,
  onOpenTables,
  onOpenTibetanSyllabus,
  onOpenTibetan,
}: {
  completedUnits: string[];
  onOpenSanskritSyllabus: () => void;
  onOpenSanskritLesson: (unitId: string, tab?: LessonTabKey) => void;
  onOpenDevanagari: (subTab?: 'matrix' | 'cards' | 'quiz') => void;
  onOpenLexicon: (unitId?: string) => void;
  onOpenTables: (subTab?: ReferenceTabKey) => void;
  onOpenTibetanSyllabus: () => void;
  onOpenTibetan: (section: 'studio' | 'lessons' | 'verbinator', track?: TibetanSubMode, unitId?: string) => void;
}) {
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const sanskritDoneCount = useMemo(
    () => SANSKRIT_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextSanskritUnit = useMemo(
    () => SANSKRIT_UNITS.find((u) => !completedSet.has(u.id)) || SANSKRIT_UNITS[0],
    [completedSet],
  );
  const sanskritPct = Math.round((sanskritDoneCount / Math.max(1, SANSKRIT_UNITS.length)) * 100);

  const tibetanDoneCount = useMemo(
    () => TIBETAN_ALL_UNITS.filter((u) => completedSet.has(u.id)).length,
    [completedSet],
  );
  const nextTibetanUnit = useMemo(
    () => TIBETAN_ALL_UNITS.find((u) => !completedSet.has(u.id)) || TIBETAN_ALL_UNITS[0],
    [completedSet],
  );
  const nextTibetanTrack = useMemo(
    () =>
      (TIBETAN_TRACKS.find((t) => t.units.some((u) => u.id === nextTibetanUnit?.id))?.id ||
        'tibetan_classical') as TibetanSubMode,
    [nextTibetanUnit],
  );
  const tibetanPct = Math.round((tibetanDoneCount / Math.max(1, TIBETAN_ALL_UNITS.length)) * 100);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 min-h-[calc(100vh-3.5rem)] flex flex-col justify-between gap-10">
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
            className="text-3xl sm:text-[40px] font-semibold m-0 leading-tight tracking-tight"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            Prakriyā · 梵語與藏語系統自學課程
          </h1>

          <p className="text-[14px] sm:text-[14.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            按課編排的循序學習路徑：從字母發音與文字起步，逐課掌握語法、連音、詞彙與原典閱讀。
          </p>
        </header>

        {/* Two Completely Separated Language Spaces: Sanskrit (Left) & Tibetan (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* ===================== SANSKRIT PORTAL ===================== */}
          <section
            className="paper-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            <div className="flex-1 flex flex-col justify-between gap-5">
              {/* Language Identity */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 h-8">
                  <span className="devanagari-text text-[22px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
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
                  className="text-[22px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  梵語系統課程
                </h2>
                <p className="text-[13px] m-0 leading-relaxed min-h-[42px]" style={{ color: 'var(--text-secondary)' }}>
                  從 46 個天城體真人發音起步，循序掌握名詞八格、動詞時態、連音、複合詞與古典原典精讀。
                </p>
              </div>

              <div className="space-y-4">
                {/* Sanskrit-Only Progress Box */}
                <div
                  className="rounded-xl p-4 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between text-[12.5px]">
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
                  <div className="text-[12px] truncate" style={{ color: 'var(--text-muted)' }}>
                    建議下一步：第 {String(nextSanskritUnit.unitNumber).padStart(2, '0')} 課 · {nextSanskritUnit.titleZh}
                  </div>
                </div>

                {/* Primary Sanskrit Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenSanskritLesson(nextSanskritUnit.id, 'overview')}
                    className="primary-cta px-4 py-2.5 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>
                      {sanskritDoneCount === 0
                        ? '從第 1 課開始'
                        : `繼續第 ${nextSanskritUnit.unitNumber} 課`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSanskritSyllabus}
                    className="soft-cta px-4 py-2.5 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ListOrdered className="w-4 h-4" />
                    <span>梵語課程目錄（第 1–16 課）</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Sanskrit Direct Study Modules */}
            <div className="space-y-2.5 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-muted)' }}>
                梵語常用學習入口
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenDevanagari('matrix')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>字母發音表</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>46 個真人音檔</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenDevanagari('cards')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>合字卡片 ({vrddhiData.total})</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>認字與盲測練習</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenSanskritLesson(nextSanskritUnit.id, 'overview')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>梵語課堂</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>精讀、連音與練習</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenLexicon('all')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookMarked className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>詞彙與閃卡</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {lexiconData.total.toLocaleString()} 詞 · {lexiconData.withAudioCount} 音檔
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTables('paradigms')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Table2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>語法總表</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>變化表、連音與掛圖</div>
                </button>

                <a
                  href="./docs/devanagari_writing_practice.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="ghost-btn px-3 py-2.5 text-left no-underline space-y-0.5 block"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Download className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                    <span>手寫描紅帖</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>天城體 PDF 練習</div>
                </a>
              </div>
            </div>
          </section>

          {/* ===================== TIBETAN PORTAL ===================== */}
          <section
            className="paper-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
            style={{ borderColor: 'rgba(103, 178, 214, 0.28)' }}
          >
            <div className="flex-1 flex flex-col justify-between gap-5">
              {/* Language Identity */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5 h-8">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--tibetan)' }}>
                    བོད་སྐད།
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                  >
                    Tibetan · 書體 ＋ 19 課
                  </span>
                </div>
                <h2
                  className="text-[22px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  藏語系統課程
                </h2>
                <p className="text-[13px] m-0 leading-relaxed min-h-[42px]" style={{ color: 'var(--text-secondary)' }}>
                  從三十字母與烏金／烏梅／丘伊六體識讀起步，分軌學習古典藏語、古藏語文獻、拉薩口語與梵藏對勘。
                </p>
              </div>

              <div className="space-y-4">
                {/* Tibetan-Only Progress Box */}
                <div
                  className="rounded-xl p-4 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-center justify-between text-[12.5px]">
                    <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                      藏語學習進度
                    </span>
                    <span className="font-mono" style={{ color: 'var(--tibetan)' }}>
                      {tibetanDoneCount} / {TIBETAN_ALL_UNITS.length} 課 ({tibetanPct}%)
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${tibetanPct}%`, backgroundColor: 'var(--tibetan)' }}
                    />
                  </div>
                  {nextTibetanUnit && (
                    <div className="text-[12px] truncate" style={{ color: 'var(--text-muted)' }}>
                      建議下一步：第 {String(nextTibetanUnit.unitNumber).padStart(2, '0')} 課 · {nextTibetanUnit.titleZh}
                    </div>
                  )}
                </div>

                {/* Primary Tibetan Actions */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      tibetanDoneCount === 0
                        ? onOpenTibetan('studio')
                        : onOpenTibetan('lessons', nextTibetanTrack, nextTibetanUnit?.id)
                    }
                    className="px-4 py-2.5 rounded-lg text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-opacity hover:opacity-90"
                    style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
                  >
                    <span>
                      {tibetanDoneCount === 0
                        ? '從藏文字母與書體開始'
                        : `繼續第 ${nextTibetanUnit?.unitNumber} 課`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onOpenTibetanSyllabus}
                    className="px-4 py-2.5 rounded-lg text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                    style={{
                      backgroundColor: 'var(--tibetan-soft)',
                      color: 'var(--tibetan)',
                      border: '1px solid rgba(103, 178, 214, 0.30)',
                    }}
                  >
                    <ListOrdered className="w-4 h-4" />
                    <span>藏語課程目錄（書體 ＋ 19 課）</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Tibetan Direct Study Modules */}
            <div className="space-y-2.5 pt-4 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[11.5px] font-medium" style={{ color: 'var(--text-muted)' }}>
                藏語常用學習入口
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => onOpenTibetan('studio')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Feather className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                    <span>字母與書體</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>烏金・烏梅・丘伊</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <ScrollText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                    <span>古典藏語 (8)</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>佛典書面語法</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_old', 'bo-ot-u01')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <ScrollText className="w-3.5 h-3.5 shrink-0" style={{ color: '#a78bfa' }} />
                    <span>古藏語 (4)</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>敦煌寫本與古正字</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_lhasa', 'bo-lh-u01')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                    <span>拉薩口語 (5)</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>聲調與示證體系</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'sa_bo_bridge', 'bridge-u01')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--amber)' }} />
                    <span>梵藏對勘 (2)</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>譯經語法轉換律</div>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenTibetan('verbinator', 'verbinator')}
                  className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                    <Database className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    <span>動詞詞典</span>
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    Verbinator {verbinatorData.total.toLocaleString()} 條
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
        <span>Prakriyā · 梵語與藏語互動自學平台（本地離線運行，進度自動保存）</span>
        <span className="font-mono text-[11px]">
          UBC 46 字母發音 · {lexiconData.withAudioCount} 條詞彙 MP3 · Qomolangma 6 套藏文字體
        </span>
      </footer>
    </div>
  );
}
