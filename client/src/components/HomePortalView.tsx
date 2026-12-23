import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Database,
  Download,
  Feather,
  Languages,
  ListOrdered,
  MessageCircle,
  Sparkles,
  Table2,
  Volume2,
  Wrench,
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

function MiniRoadmap({
  steps,
  accentColor,
}: {
  steps: Array<{ num: string; text: string; done?: boolean; current?: boolean }>;
  accentColor: string;
}) {
  return (
    <div className="space-y-1.5 pt-1">
      <div className="text-[11px] font-semibold tracking-wide" style={{ color: 'var(--text-muted)' }}>
        學習順序（照著走就好）
      </div>
      <ol className="m-0 p-0 list-none space-y-1.5">
        {steps.map((s, idx) => (
          <li key={idx} className="flex items-center gap-2 text-[12.5px]">
            <span
              className="w-5 h-5 rounded-full inline-flex items-center justify-center font-mono text-[10.5px] font-bold shrink-0"
              style={{
                backgroundColor: s.done
                  ? 'var(--success-soft)'
                  : s.current
                    ? accentColor
                    : 'var(--bg-subtle)',
                color: s.done
                  ? 'var(--emerald)'
                  : s.current
                    ? '#111114'
                    : 'var(--text-muted)',
                border: s.done
                  ? '1px solid var(--success-border)'
                  : s.current
                    ? '1px solid transparent'
                    : '1px solid var(--border-hairline)',
              }}
            >
              {s.done ? <CheckCircle2 className="w-3 h-3" /> : s.num}
            </span>
            <span
              style={{
                color: s.current ? 'var(--text-primary)' : 'var(--text-secondary)',
                fontWeight: s.current ? 600 : 400,
              }}
            >
              {s.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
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
  const [toolsOpen, setToolsOpen] = useState(false);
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 min-h-[calc(100vh-3.5rem)] flex flex-col justify-between gap-8">
      <div className="space-y-7 sm:space-y-8">
        {/* Clean Centered Course Home Header + Foolproof 1-Line Instruction */}
        <header className="text-center max-w-3xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-3 text-[19px] sm:text-[21px]">
            <span className="devanagari-text" style={{ color: 'var(--accent)' }} lang="sa">
              स्वागतं भवद्भ्यः ।
            </span>
            <span className="opacity-30 text-sm">·</span>
            <span className="tib-ume-betsu" style={{ color: 'var(--tibetan)' }}>
              བཀྲ་ཤིས་བདེ་ལེགས།
            </span>
          </div>

          <h1
            className="text-2xl sm:text-[32px] font-semibold m-0 leading-snug tracking-tight"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            Prakriyā — 梵語與藏語零基礎互動教室
          </h1>

          {/* Crystal-Clear Beginner Instruction Banner */}
          <div
            className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-full text-[13px]"
            style={{
              backgroundColor: 'var(--accent-soft)',
              border: '1px solid var(--border-accent)',
              color: 'var(--text-primary)',
            }}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
            <span>
              <strong>怎麼開始？</strong>選一門想學的課程，點下方最大顆的「開始學習」按鈕，接著每頁只要點「下一步」即可。
            </span>
          </div>
        </header>

        {/* Three Clean, Uncluttered Course Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {/* ===================== PILLAR 1: SANSKRIT ===================== */}
          <section
            className="paper-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--border-accent)' }}
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="devanagari-text text-[22px] leading-none" style={{ color: 'var(--accent)' }} lang="sa">
                    संस्कृतम्
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    共 16 課
                  </span>
                </div>
                <h2
                  className="text-[21px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  梵語課程（Sanskrit）
                </h2>
                <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  從 46 個天城體字母真人發音開始，手把手學會名詞八格、動詞變化與古典原典閱讀。
                </p>
              </div>

              {/* Guided 1 -> 2 -> 3 Sequence */}
              <MiniRoadmap
                accentColor="var(--accent)"
                steps={[
                  { num: '1', text: '聽 46 個天城體字母發音與認字', done: sanskritDoneCount > 0, current: sanskritDoneCount === 0 },
                  {
                    num: '2',
                    text: sanskritDoneCount === 0
                      ? '依序完成第 1–16 課（導讀→語法→測驗）'
                      : `進行中：第 ${nextSanskritUnit.unitNumber} 課 · ${nextSanskritUnit.titleZh}`,
                    done: sanskritDoneCount === SANSKRIT_UNITS.length,
                    current: sanskritDoneCount > 0 && sanskritDoneCount < SANSKRIT_UNITS.length,
                  },
                  { num: '3', text: '用詞彙閃卡與變化表隨時複習', done: sanskritDoneCount === SANSKRIT_UNITS.length },
                ]}
              />

              {/* Progress Strip */}
              <div
                className="rounded-xl p-3 space-y-1.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: 'var(--text-secondary)' }}>目前進度</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                    {sanskritDoneCount} / {SANSKRIT_UNITS.length} 課 ({sanskritPct}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${sanskritPct}%`, backgroundColor: 'var(--accent)' }}
                  />
                </div>
              </div>
            </div>

            {/* ONE Clear Primary Action + ONE Secondary Syllabus Button */}
            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  sanskritDoneCount === 0
                    ? onOpenDevanagari('matrix')
                    : onOpenSanskritLesson(nextSanskritUnit.id, 'overview')
                }
                className="primary-cta w-full px-4 py-3 text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {sanskritDoneCount === 0
                    ? '第 1 步：從天城體字母開始'
                    : `繼續學習：第 ${nextSanskritUnit.unitNumber} 課`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenSanskritSyllabus}
                  className="soft-cta px-3 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>查看 16 課目錄</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenSanskritLesson('sa-u01', 'overview')}
                  className="ghost-btn px-3 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>直接看第 1 課</span>
                </button>
              </div>
            </div>
          </section>

          {/* ===================== PILLAR 2: LITERARY TIBETAN ===================== */}
          <section
            className="paper-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'rgba(103, 178, 214, 0.30)' }}
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--tibetan)' }}>
                    བོད་ཡིག
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}
                  >
                    共 14 課
                  </span>
                </div>
                <h2
                  className="text-[21px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  書面藏語（古典・古藏語）
                </h2>
                <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  先認 30 個藏文字母與烏金／烏梅書體，再循序讀懂佛典古典藏語、敦煌古藏語與梵藏對勘。
                </p>
              </div>

              <MiniRoadmap
                accentColor="var(--tibetan)"
                steps={[
                  { num: '1', text: '先認 30 個藏文字母與 6 種書體', done: literaryDoneCount > 0, current: literaryDoneCount === 0 },
                  {
                    num: '2',
                    text: literaryDoneCount === 0
                      ? '依序學完古典 (8) → 古藏 (4) → 對勘 (2)'
                      : `進行中：第 ${nextLiteraryUnit.unitNumber} 課 · ${nextLiteraryUnit.titleZh}`,
                    done: literaryDoneCount === LITERARY_TIBETAN_UNITS.length,
                    current: literaryDoneCount > 0 && literaryDoneCount < LITERARY_TIBETAN_UNITS.length,
                  },
                  { num: '3', text: '查 Verbinator 四時動詞表輔助閱讀', done: literaryDoneCount === LITERARY_TIBETAN_UNITS.length },
                ]}
              />

              <div
                className="rounded-xl p-3 space-y-1.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: 'var(--text-secondary)' }}>目前進度</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--tibetan)' }}>
                    {literaryDoneCount} / {LITERARY_TIBETAN_UNITS.length} 課 ({literaryPct}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${literaryPct}%`, backgroundColor: 'var(--tibetan)' }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() =>
                  literaryDoneCount === 0
                    ? onOpenTibetan('studio')
                    : onOpenTibetan('lessons', nextLiteraryTrack, nextLiteraryUnit?.id)
                }
                className="w-full px-4 py-3 rounded-lg text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--tibetan)', color: '#0b141a', border: '1px solid transparent' }}
              >
                <span>
                  {literaryDoneCount === 0
                    ? '第 1 步：從藏文字母與書體開始'
                    : `繼續學習：第 ${nextLiteraryUnit?.unitNumber} 課`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenTibetanSyllabus}
                  className="px-3 py-2 rounded-lg text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: 'var(--tibetan-soft)',
                    color: 'var(--tibetan)',
                    border: '1px solid rgba(103, 178, 214, 0.30)',
                  }}
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>查看 14 課目錄</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTibetan('lessons', 'tibetan_classical', 'bo-cl-u01')}
                  className="ghost-btn px-3 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>直接看第 1 課</span>
                </button>
              </div>
            </div>
          </section>

          {/* ===================== PILLAR 3: SPOKEN LHASA TIBETAN ===================== */}
          <section
            className="paper-card rounded-2xl p-6 flex flex-col justify-between gap-5"
            style={{ borderColor: 'var(--success-border)' }}
          >
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="tib-ume-betsu text-[24px] leading-none" style={{ color: 'var(--emerald)' }}>
                    ཁ་སྐད།
                  </span>
                  <span
                    className="font-mono text-[11px] px-2 py-0.5 rounded whitespace-nowrap"
                    style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                  >
                    共 5 課
                  </span>
                </div>
                <h2
                  className="text-[21px] font-semibold m-0"
                  style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
                >
                  藏語口語（現代拉薩話）
                </h2>
                <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  想開口說現代藏語？從拉薩高低聲調、核心繫詞與日常敬語會話循序掌握。
                </p>
              </div>

              <MiniRoadmap
                accentColor="var(--emerald)"
                steps={[
                  { num: '1', text: '第 1 課學拉薩聲調與拼讀規則', done: completedSet.has('bo-lh-u01'), current: !completedSet.has('bo-lh-u01') },
                  {
                    num: '2',
                    text: spokenDoneCount === 0
                      ? '第 2–4 課學示證繫詞、助動詞與敬語'
                      : `進行中：第 ${nextSpokenUnit.unitNumber} 課 · ${nextSpokenUnit.titleZh}`,
                    done: spokenDoneCount >= 4,
                    current: completedSet.has('bo-lh-u01') && spokenDoneCount < SPOKEN_TIBETAN_UNITS.length,
                  },
                  { num: '3', text: '第 5 課完成口語 ↔ 書面語轉譯', done: completedSet.has('bo-lh-u05') },
                ]}
              />

              <div
                className="rounded-xl p-3 space-y-1.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: 'var(--text-secondary)' }}>目前進度</span>
                  <span className="font-mono font-semibold" style={{ color: 'var(--emerald)' }}>
                    {spokenDoneCount} / {SPOKEN_TIBETAN_UNITS.length} 課 ({spokenPct}%)
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${spokenPct}%`, backgroundColor: 'var(--emerald)' }}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={() => onOpenSpokenLesson(nextSpokenUnit?.id || 'bo-lh-u01')}
                className="w-full px-4 py-3 rounded-lg text-[14px] font-semibold inline-flex items-center justify-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
              >
                <span>
                  {spokenDoneCount === 0
                    ? '第 1 步：從口語第 1 課開始'
                    : `繼續學習：口語第 ${nextSpokenUnit?.unitNumber} 課`}
                </span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenSpokenSyllabus}
                  className="px-3 py-2 rounded-lg text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  style={{
                    backgroundColor: 'var(--success-soft)',
                    color: 'var(--emerald)',
                    border: '1px solid var(--success-border)',
                  }}
                >
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>查看 5 課目錄</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenTibetan('studio')}
                  className="ghost-btn px-3 py-2 text-[12.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <Feather className="w-3.5 h-3.5" />
                  <span>看藏文字母表</span>
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Collapsible Secondary Reference Toolbox (Keeps Landing Page Super Clean!) */}
        <div className="paper-card rounded-2xl overflow-hidden">
          <button
            type="button"
            onClick={() => setToolsOpen((v) => !v)}
            className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer bg-transparent border-0"
          >
            <div className="flex flex-wrap items-center gap-2">
              <Wrench className="w-4 h-4" style={{ color: 'var(--text-muted)' }} />
              <span className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                常用查詢工具箱（詞典、動詞表、轉寫、詩律、手寫帖）
              </span>
              <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                — 新手可先忽略，上課需要查資料時再點開
              </span>
            </div>
            <span className="inline-flex items-center gap-1 text-[12px] shrink-0" style={{ color: 'var(--accent)' }}>
              <span>{toolsOpen ? '收合' : '展開工具'}</span>
              {toolsOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </span>
          </button>

          {toolsOpen && (
            <div
              className="px-5 pb-5 pt-3 border-t grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <button
                type="button"
                onClick={() => onOpenDevanagari('matrix')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Volume2 className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>梵語 46 字母發音表</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>元音・輔音真人點讀</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenDevanagari('cards')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Languages className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                  <span>合字卡片與文字轉寫</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{vrddhiData.total} 張合字卡 + IAST 互轉</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenLexicon('all')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <BookMarked className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>梵語詞彙表與 SRS 閃卡</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {lexiconData.total.toLocaleString()} 詞 · {lexiconData.withAudioCount} 條 MP3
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
                  <span>梵語語法參考與詩律</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>變化表、連音、詩律、DCS 樹庫</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTibetan('studio')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Feather className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>藏文六體書法對照</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>烏金・烏梅・丘伊・敦煌體</div>
              </button>

              <button
                type="button"
                onClick={() => onOpenTibetan('verbinator', 'verbinator')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <Database className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--tibetan)' }} />
                  <span>Verbinator 2000 動詞庫</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {verbinatorData.total.toLocaleString()} 個古典藏語動詞查詢
                </div>
              </button>

              <button
                type="button"
                onClick={() => onOpenSpokenLesson('bo-lh-u01')}
                className="ghost-btn px-3 py-2.5 text-left cursor-pointer space-y-0.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[12.5px] font-medium inline-flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
                  <MessageCircle className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                  <span>拉薩口語聲調速查</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>高低調、示證繫詞與敬語</div>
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
                  <span>天城體手寫練習帖</span>
                </div>
                <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>下載列印 PDF 筆順描紅</div>
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Subtle Minimal Footer */}
      <footer
        className="flex flex-wrap items-center justify-between gap-2 pt-4 border-t text-[12px]"
        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
      >
        <span>Prakriyā · 本地離線運行，學習進度自動保存</span>
        <span className="font-mono text-[11px]">
          UBC 46 字母發音 · {lexiconData.withAudioCount} 條詞彙 MP3 · Qomolangma 6 套藏文字體
        </span>
      </footer>
    </div>
  );
}
