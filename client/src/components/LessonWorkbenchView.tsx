import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import {
  PARADIGM_TABLES,
  RICH_SANSKRIT_UNITS,
  SANDHI_LAB_RULES,
  YOUTUBE_RECITATIONS,
} from '../data/sanskrit_lessons_content';
import {
  PARADIGM_TABLES_ADVANCED,
  RICH_SANSKRIT_UNITS_ADVANCED,
  SANDHI_LAB_RULES_ADVANCED,
  YOUTUBE_RECITATIONS_ADVANCED,
} from '../data/sanskrit_lessons_advanced';
import { AcademicShadowPlayer, InlineAudioButton, YouTubeRecitationCard } from './AudioShadowPlayer';
import { ChandasLab } from './ChandasLab';
import { ALL_TREEBANK_ENTRIES, CorpusTreebankView } from './CorpusTreebankView';
import { GlossBlock } from './GlossBlock';
import type { LessonTabKey } from './HomePortalView';
import { InlineRichText } from './InlineRichText';
import { ALL_SANSKRIT_LEXICON } from './MasterLexiconView';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const ALL_RICH_UNITS = { ...RICH_SANSKRIT_UNITS, ...RICH_SANSKRIT_UNITS_ADVANCED };
const ALL_SANDHI_RULES = [...SANDHI_LAB_RULES, ...SANDHI_LAB_RULES_ADVANCED];
const ALL_PARADIGM_TABLES = [...PARADIGM_TABLES, ...PARADIGM_TABLES_ADVANCED];
const ALL_YOUTUBE = [...YOUTUBE_RECITATIONS, ...YOUTUBE_RECITATIONS_ADVANCED];

const SIDEBAR_GROUPS: Array<{ label: string; stage: string }> = [
  { label: '一 · 聲音與文字入門', stage: 'foundation' },
  { label: '二 · 初級語法與句型', stage: 'elementary' },
  { label: '三 · 中級詞法與複合詞', stage: 'intermediate' },
  { label: '四 · 進階時態與原典', stage: 'advanced' },
];

export function LessonWorkbenchView({
  scriptMode,
  initialUnitId = 'sa-u01',
  initialTab = 'overview',
  completedUnits,
  onToggleComplete,
  onSelectUnit,
  onBackToSyllabus,
  onOpenDevanagariLab,
  onOpenMasterLexicon,
  onOpenReferenceTables,
  onOpenChandas,
  onOpenCorpus,
}: {
  scriptMode: 'devanagari' | 'iast' | 'both';
  initialUnitId?: string;
  initialTab?: LessonTabKey;
  completedUnits: string[];
  onToggleComplete: (unitId: string) => void;
  onSelectUnit?: (unitId: string) => void;
  onBackToSyllabus: () => void;
  onOpenDevanagariLab: () => void;
  onOpenMasterLexicon: (unitId: string) => void;
  onOpenReferenceTables: () => void;
  onOpenChandas?: (verse?: string) => void;
  onOpenCorpus?: () => void;
}) {
  const [selectedUnitId, setSelectedUnitId] = useState(initialUnitId);
  const [activeTab, setActiveTab] = useState<LessonTabKey>(initialTab);
  const [visitedSteps, setVisitedSteps] = useState<Record<string, boolean>>({});
  const [revealedSandhi, setRevealedSandhi] = useState<Record<string, boolean>>({});
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [openSpeijer, setOpenSpeijer] = useState<Record<number, boolean>>({});
  const [selectedCell, setSelectedCell] = useState<{ label: string; dev: string; iast: string; stem?: string; ending?: string } | null>(null);

  useEffect(() => {
    setSelectedUnitId(initialUnitId);
    setVisitedSteps({});
  }, [initialUnitId]);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const unitIndex = useMemo(() => {
    const idx = SANSKRIT_UNITS.findIndex((u) => u.id === selectedUnitId);
    return idx >= 0 ? idx : 0;
  }, [selectedUnitId]);

  const unit = SANSKRIT_UNITS[unitIndex] || SANSKRIT_UNITS[0];
  const prevUnit = unitIndex > 0 ? SANSKRIT_UNITS[unitIndex - 1] : null;
  const nextUnit = unitIndex < SANSKRIT_UNITS.length - 1 ? SANSKRIT_UNITS[unitIndex + 1] : null;
  const isCompleted = completedSet.has(unit.id);

  const goToUnit = (uid: string, tab: LessonTabKey = 'overview') => {
    setSelectedUnitId(uid);
    setActiveTab(tab);
    setVisitedSteps({});
    setSelectedCell(null);
    setOpenSpeijer({});
    onSelectUnit?.(uid);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const richContent = ALL_RICH_UNITS[unit.id];
  const unitSandhi = useMemo(() => {
    const exact = ALL_SANDHI_RULES.filter((r) => r.unitId === unit.id);
    return exact.length > 0 ? exact : ALL_SANDHI_RULES.slice(0, 6);
  }, [unit.id]);

  const unitParadigms = useMemo(
    () => ALL_PARADIGM_TABLES.filter((p) => p.unitId === unit.id),
    [unit.id],
  );

  const unitVocab = useMemo(
    () => ALL_SANSKRIT_LEXICON.filter((v) => v.unitIds.includes(unit.id)),
    [unit.id],
  );

  const featuredAudioEntry = useMemo(
    () => unitVocab.find((v) => v.audio.length > 0) || ALL_SANSKRIT_LEXICON.find((v) => v.audio.length > 0),
    [unitVocab],
  );

  const unitYouTube = useMemo(() => {
    const exact = ALL_YOUTUBE.filter((y) => y.unitId === unit.id);
    return exact.length > 0 ? exact : ALL_YOUTUBE;
  }, [unit.id]);

  const tabs = useMemo(() => {
    const all: Array<{ key: LessonTabKey; label: string; icon: typeof Compass; count?: number }> = [
      { key: 'overview', label: '本課目標', icon: Compass },
      { key: 'phonetics', label: '語音連音', icon: Volume2, count: unitSandhi.length },
      { key: 'grammar', label: '語法詳解', icon: Layers, count: unitParadigms.length || undefined },
      ...(unitVocab.length > 0
        ? [{ key: 'vocab' as LessonTabKey, label: '本課詞彙', icon: BookOpen, count: unitVocab.length }]
        : []),
      { key: 'readings', label: '原典精讀', icon: FileText, count: richContent?.readings.length },
      { key: 'drills', label: '課後測驗', icon: GraduationCap, count: richContent?.drills.length },
    ];
    return all;
  }, [unitSandhi.length, unitParadigms.length, unitVocab.length, richContent?.readings.length, richContent?.drills.length]);

  const activeStepIndex = useMemo(() => {
    const idx = tabs.findIndex((t) => t.key === activeTab);
    return idx >= 0 ? idx : 0;
  }, [tabs, activeTab]);

  const currentTab = tabs[activeStepIndex] || tabs[0];
  const prevStep = activeStepIndex > 0 ? tabs[activeStepIndex - 1] : null;
  const nextStep = activeStepIndex < tabs.length - 1 ? tabs[activeStepIndex + 1] : null;

  const switchStep = (key: LessonTabKey) => {
    setVisitedSteps((prev) => ({ ...prev, [currentTab.key]: true }));
    setActiveTab(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishLesson = () => {
    if (!isCompleted) {
      onToggleComplete(unit.id);
    }
    if (nextUnit) {
      goToUnit(nextUnit.id, 'overview');
    } else {
      onBackToSyllabus();
    }
  };

  const drillsTotal = richContent?.drills.length || 0;
  const drillsAnswered = useMemo(
    () => (richContent?.drills || []).filter((d) => Boolean(drillAnswers[d.id])).length,
    [richContent?.drills, drillAnswers],
  );

  const stageLabel: Record<string, string> = {
    foundation: '基礎入門',
    elementary: '初級語法',
    intermediate: '中級詞法',
    advanced: '進階原典',
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 flex flex-col lg:flex-row gap-6">
      {/* Left Course Sidebar: Clean Textbook Chapter List */}
      <aside className="paper-card w-full lg:w-72 shrink-0 rounded-xl p-3 space-y-3 self-start lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto">
        <div className="px-2 pt-1 pb-2 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
          <button
            type="button"
            onClick={onBackToSyllabus}
            className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 hover:underline"
            style={{ color: 'var(--accent)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>返回課程目錄</span>
          </button>
          <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
            {SANSKRIT_UNITS.filter((u) => completedSet.has(u.id)).length}/{SANSKRIT_UNITS.length}
          </span>
        </div>

        <div className="space-y-3">
          {SIDEBAR_GROUPS.map((group) => {
            const items = SANSKRIT_UNITS.filter((u) => u.stage === group.stage);
            return (
              <div key={group.stage} className="space-y-0.5">
                <div className="px-2 py-1 text-[11px] font-semibold tracking-wide" style={{ color: 'var(--text-muted)' }}>
                  {group.label}
                </div>
                {items.map((u) => {
                  const isSelected = u.id === unit.id;
                  const done = completedSet.has(u.id);
                  return (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => goToUnit(u.id, 'overview')}
                      data-active={isSelected}
                      className="nav-row w-full text-left px-2 py-2 flex items-start gap-2 cursor-pointer"
                    >
                      <span className="mt-0.5 shrink-0">
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                        ) : (
                          <span
                            className="font-mono text-[10.5px] font-semibold inline-block w-5 text-center rounded"
                            style={{
                              backgroundColor: isSelected ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                              color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                            }}
                          >
                            {String(u.unitNumber).padStart(2, '0')}
                          </span>
                        )}
                      </span>
                      <span
                        className="text-[12.5px] leading-snug line-clamp-2 flex-1"
                        style={{
                          color: isSelected ? 'var(--accent)' : 'var(--text-secondary)',
                          fontWeight: isSelected ? 600 : 400,
                        }}
                      >
                        {u.titleZh}
                      </span>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Lesson Reading & Study Column */}
      <main className="flex-1 min-w-0 space-y-5">
        {/* Lesson Title Header + Underline Tab Bar */}
        <div className="paper-card rounded-xl px-5 sm:px-6 pt-5 pb-0 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-[12px]">
              <span
                className="font-mono font-semibold px-2 py-0.5 rounded"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                第 {String(unit.unitNumber).padStart(2, '0')} 課
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{stageLabel[unit.stage]}</span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span style={{ color: 'var(--text-muted)' }}>建議學習 {unit.estimatedHours} 小時</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(unit.id === 'sa-u01' || unit.id === 'sa-u02') && (
                <button
                  type="button"
                  onClick={onOpenDevanagariLab}
                  className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>開啟 46 字母發音表</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleComplete(unit.id)}
                className="px-3 py-1.5 rounded-lg text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors"
                style={{
                  backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: isCompleted ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${isCompleted ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                <span>{isCompleted ? '已完成本課' : '標記本課已完成'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <h1
              className="text-xl sm:text-[26px] font-semibold m-0 leading-snug"
              style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
            >
              {unit.titleZh}
            </h1>
            <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
              {unit.titleEn}
            </div>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {unit.subtitleZh}
            </p>
          </div>

          {/* Guided Numbered Stepper Bar */}
          <div className="pt-3 pb-3 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span style={{ color: 'var(--text-secondary)' }}>
                本課步驟：<strong style={{ color: 'var(--accent)' }}>第 {activeStepIndex + 1} / {tabs.length} 步</strong>（{currentTab.label}）
              </span>
              <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                依序從 1 走到 {tabs.length}，看完每頁點底部「下一步」即可
              </span>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {tabs.map((t, idx) => {
                const active = currentTab.key === t.key;
                const stepDone = Boolean(visitedSteps[t.key]) || idx < activeStepIndex;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => switchStep(t.key)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-medium cursor-pointer whitespace-nowrap transition-all"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-soft)'
                        : stepDone
                          ? 'var(--success-soft)'
                          : 'var(--bg-subtle)',
                      color: active
                        ? 'var(--accent)'
                        : stepDone
                          ? 'var(--emerald)'
                          : 'var(--text-secondary)',
                      border: `1px solid ${
                        active
                          ? 'var(--accent)'
                          : stepDone
                            ? 'var(--success-border)'
                            : 'var(--border-hairline)'
                      }`,
                    }}
                  >
                    <span
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-bold shrink-0"
                      style={{
                        backgroundColor: active
                          ? 'var(--accent)'
                          : stepDone
                            ? 'var(--emerald)'
                            : 'var(--bg-card)',
                        color: active || stepDone ? '#14120e' : 'var(--text-muted)',
                      }}
                    >
                      {stepDone && !active ? '✓' : idx + 1}
                    </span>
                    <span>{t.label}</span>
                    {typeof t.count === 'number' && t.count > 0 && (
                      <span className="font-mono text-[11px] opacity-75">({t.count})</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* TAB 1: Overview & Multi-Textbook Cross-Reference */}
        {currentTab.key === 'overview' && (
          <div className="space-y-4">
            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[16px] font-semibold m-0">本課學習目標</h2>
                {nextStep && (
                  <button
                    type="button"
                    onClick={() => switchStep(nextStep.key)}
                    className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>直接開始第 2 步：{nextStep.label}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <ul className="space-y-2.5 m-0 pl-0 list-none">
                {unit.objectivesZh.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[14px] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-1" style={{ color: 'var(--emerald)' }} />
                    <div>
                      <div style={{ color: 'var(--text-primary)' }}>{obj}</div>
                      {unit.objectivesEn[idx] && (
                        <div className="text-[12.5px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          {unit.objectivesEn[idx]}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[15.5px] font-semibold m-0">對應經典教材章節</h2>
                  <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    方便你搭配手邊的紙本教材（Maurer、Goldman、北塔般燈、雅言拾級等）同步查閱：
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenReferenceTables}
                  className="ghost-btn px-2.5 py-1 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>查閱語法總表</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {unit.sourceMappings.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                      {m.source}
                    </span>
                    <span className="text-[12.5px] text-right" style={{ color: 'var(--text-primary)' }}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Phonetics & Sandhi Lab */}
        {currentTab.key === 'phonetics' && (
          <div className="space-y-4">
            {(unit.id === 'sa-u01' || unit.id === 'sa-u02') && (
              <div
                className="rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3"
                style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
              >
                <div className="space-y-0.5">
                  <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    配合 46 個天城體真人發音表練習（UBC Sanskrit 錄音）
                  </div>
                  <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    包含 13 個元音、33 個輔音發音表，以及 471 張合字與附標卡片和認字測驗。
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenDevanagariLab}
                  className="primary-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>前往字母發音表</span>
                </button>
              </div>
            )}

            {featuredAudioEntry && featuredAudioEntry.audio[0] && (
              <AcademicShadowPlayer
                title={`本課詞彙跟讀示範：${featuredAudioEntry.devanagari} · ${featuredAudioEntry.iast}`}
                subtitle={`${featuredAudioEntry.glossZh || featuredAudioEntry.glossEn}（支援 0.5x–1.25x 調速與單詞循環）`}
                src={featuredAudioEntry.audio[0].src}
              />
            )}

            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[15.5px] font-semibold m-0">本課連音規則練習（Sandhi）</h2>
                  <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    點擊任一條規則展開詳細音變條件與例詞解析
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenReferenceTables}
                  className="ghost-btn px-2.5 py-1 text-[12px] cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  查看全部連音總表 →
                </button>
              </div>

              <div className="space-y-2.5">
                {unitSandhi.map((rule) => {
                  const isOpen = Boolean(revealedSandhi[rule.id]);
                  return (
                    <div
                      key={rule.id}
                      onClick={() => setRevealedSandhi((prev) => ({ ...prev, [rule.id]: !prev[rule.id] }))}
                      className="rounded-xl p-4 cursor-pointer transition-all space-y-2"
                      style={{
                        backgroundColor: isOpen ? 'var(--bg-hover)' : 'var(--bg-subtle)',
                        border: `1px solid ${isOpen ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[12px] font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                            {rule.formula}
                          </span>
                          <span className="text-[13.5px] font-medium">{rule.titleZh}</span>
                        </div>
                        <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          {rule.sourceRef}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[16px]">
                        <span className="script-safe">
                          {rule.leftDev} <span className="opacity-45">+</span> {rule.rightDev}
                        </span>
                        <span className="iast-text text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                          ({rule.leftIast} + {rule.rightIast})
                        </span>
                        <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                        <span
                          className="script-safe font-semibold px-2.5 py-0.5 rounded-lg"
                          style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--accent)' }}
                        >
                          {rule.resultDev} · {rule.resultIast}
                        </span>
                      </div>

                      {isOpen && (
                        <div className="text-[13px] leading-relaxed pt-2 border-t" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                          {rule.noteZh}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Core Grammar, Flow Diagrams & Interactive Paradigms */}
        {currentTab.key === 'grammar' && (
          <div className="space-y-4">
            {richContent && (
              <>
                {richContent.grammarBlocks.map((gb, i) => (
                  <div key={i} className="paper-card rounded-xl p-5 sm:p-6 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[16px] font-semibold m-0">{gb.titleZh}</h3>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                        {gb.badge}
                      </span>
                    </div>
                    <p className="text-[14px] leading-7 whitespace-pre-line m-0" style={{ color: 'var(--text-secondary)' }}>
                      <InlineRichText text={gb.bodyZh} />
                    </p>
                    {gb.formula && (
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {gb.formula.map((f, fi) => (
                          <span
                            key={fi}
                            className="script-safe text-[13px] px-3 py-1 rounded-lg"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Pāṇinian Step-by-Step Derivation Flows */}
                {richContent.paninianFlows?.map((flow, fi) => (
                  <div
                    key={fi}
                    className="paper-card rounded-xl p-5 sm:p-6 space-y-4"
                    style={{ borderColor: 'var(--border-accent)' }}
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      構詞推導步驟（Prakriyā Flow）
                    </div>
                    <h3 className="text-[15.5px] font-semibold m-0">{flow.titleZh}</h3>
                    <div className="flex flex-wrap items-center gap-2">
                      {flow.steps.map((st, si) => (
                        <div key={si} className="flex items-center gap-2">
                          <div
                            className="rounded-lg px-3.5 py-2 text-center"
                            style={{
                              backgroundColor: st.accent ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                              border: `1px solid ${st.accent ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                            }}
                          >
                            <div className="script-safe text-[14.5px] font-semibold" style={{ color: st.accent ? 'var(--accent)' : 'var(--text-primary)' }}>
                              {st.label}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {st.sub}
                            </div>
                          </div>
                          {si < flow.steps.length - 1 && <ArrowRight className="w-4 h-4 opacity-50" />}
                        </div>
                      ))}
                    </div>
                    <div className="rounded-lg px-4 py-2.5 text-[14.5px] font-semibold script-safe" style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}>
                      ⇒ {flow.result}
                    </div>
                    <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                      <InlineRichText text={flow.captionZh} />
                    </p>
                  </div>
                ))}
              </>
            )}

            {/* Clickable Paradigm Tables */}
            {unitParadigms.map((tbl) => (
              <div key={tbl.id} className="paper-card rounded-xl p-5 sm:p-6 space-y-3 overflow-x-auto">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] font-semibold m-0 script-safe">{tbl.titleZh}</h3>
                    <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {tbl.sourceRef} · 點擊任一詞形檢視詞幹與詞尾拆解
                    </div>
                  </div>
                  {selectedCell && (
                    <div className="px-3 py-1 rounded-lg text-[12.5px] flex items-center gap-2" style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{selectedCell.label}:</span>
                      <span className="devanagari-text text-[16px]">{selectedCell.dev}</span>
                      <span className="iast-text">
                        <span style={{ color: 'var(--text-primary)' }}>{selectedCell.stem}</span>
                        <span className="font-bold" style={{ color: 'var(--accent)' }}>{selectedCell.ending}</span>
                      </span>
                    </div>
                  )}
                </div>

                <table className="w-full border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b text-[12px]" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                      <th className="text-left p-2.5 font-semibold">格位 / 人稱</th>
                      {tbl.columns.map((c) => (
                        <th key={c} className="text-left p-2.5 font-semibold">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((r) => (
                      <tr key={r.labelZh} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        <td className="p-2.5">
                          <div className="text-[13px] font-medium">{r.labelZh}</div>
                          <div className="iast-text text-[11px]" style={{ color: 'var(--text-muted)' }}>{r.labelEn}</div>
                        </td>
                        {r.cells.map((cell, ci) => (
                          <td key={ci} className="p-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedCell({ label: `${r.labelZh} · ${tbl.columns[ci]}`, ...cell })}
                              className="w-full text-left rounded-lg px-2.5 py-2 cursor-pointer transition-colors"
                              style={{
                                backgroundColor: selectedCell?.iast === cell.iast ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                                border: `1px solid ${selectedCell?.iast === cell.iast ? 'var(--border-accent)' : 'transparent'}`,
                              }}
                            >
                              {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                                <div className="devanagari-text text-[16px]" style={{ color: 'var(--text-primary)' }}>
                                  {cell.dev}
                                </div>
                              )}
                              {(scriptMode === 'both' || scriptMode === 'iast') && (
                                <div className="iast-text text-[13px]">
                                  <span style={{ color: 'var(--text-secondary)' }}>{cell.stem || cell.iast}</span>
                                  {cell.ending && (
                                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                                      {cell.ending}
                                    </span>
                                  )}
                                </div>
                              )}
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Unit Vocabulary synced with Master Lexicon */}
        {currentTab.key === 'vocab' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                本課收錄 <strong style={{ color: 'var(--accent)' }}>{unitVocab.length}</strong> 條詞彙（含真人發音 MP3 與中英釋義）
              </div>
              {unitVocab.length > 0 && (
                <button
                  type="button"
                  onClick={() => onOpenMasterLexicon(unit.id)}
                  className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer"
                >
                  用 SRS 閃卡複習本課詞彙 →
                </button>
              )}
            </div>

            {unitVocab.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {unitVocab.slice(0, 60).map((v) => (
                  <div
                    key={v.id}
                    className="paper-card rounded-xl p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                          <span className="devanagari-text text-[18px]">{v.devanagari}</span>
                        )}
                        {(scriptMode === 'both' || scriptMode === 'iast') && (
                          <span className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                            {v.iast}
                          </span>
                        )}
                      </div>
                      <div className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
                        {v.glossZh || v.glossEn}
                      </div>
                      {v.glossZh && v.glossEn && (
                        <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                          {v.glossEn}
                        </div>
                      )}
                      {v.tibetanBridge && (
                        <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                          藏譯：<span className="tib-uchen text-[14px]">{v.tibetanBridge.tibetan}</span> ({v.tibetanBridge.wylie})
                        </div>
                      )}
                    </div>
                    {v.audio[0] && <InlineAudioButton src={v.audio[0].src} />}
                  </div>
                ))}
              </div>
            ) : (
              <div className="paper-card rounded-xl p-6 text-center space-y-3">
                <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  本課聚焦於天城體語音、字形與連音規則，正式分課詞彙從第 3 課起導入。
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={onOpenDevanagariLab}
                    className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium cursor-pointer"
                  >
                    練習 46 字母發音與 471 張字形卡
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenMasterLexicon('all')}
                    className="ghost-btn px-3.5 py-1.5 text-[12.5px] cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    瀏覽全局詞彙庫
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Annotated Readings & Recitations */}
        {currentTab.key === 'readings' && (
          <div className="space-y-4">
            {richContent?.readings.map((r) => (
              <div key={r.id} className="space-y-2.5">
                <div className="text-[14px] font-semibold">{r.title}</div>
                <GlossBlock raw={r.rawGloss} scriptMode={scriptMode} />
                {r.sandhiNoteZh && (
                  <div
                    className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>連音與詞法註記：</strong>
                    <InlineRichText text={r.sandhiNoteZh} />
                  </div>
                )}
                {r.tibetanParallel && (
                  <div className="paper-card rounded-xl px-4 py-3 space-y-1">
                    <div className="text-[11px] font-mono" style={{ color: 'var(--tibetan)' }}>
                      梵藏平行對照（Classical Tibetan Parallel）
                    </div>
                    <div className="tib-uchen text-[18px]">{r.tibetanParallel.tibetan}</div>
                    <div className="iast-text text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      {r.tibetanParallel.wylie}
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Unit-matched DCS & Universal Dependencies Treebank Sentences */}
            {ALL_TREEBANK_ENTRIES.some((e) => e.unitId === unit.id) && (
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] font-semibold m-0">
                      本課語料與句法標註（DCS / UD）
                    </h3>
                    <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      來源：OliverHellwig/sanskrit (DCS)、UD_Sanskrit-UFAL《五卷書》與 UD_Sanskrit-Vedic —— 點擊詞彙檢視詞根、連音還原與句法依存關係
                    </p>
                  </div>
                  {onOpenCorpus && (
                    <button
                      type="button"
                      onClick={onOpenCorpus}
                      className="soft-cta px-3 py-1.5 text-[12px] font-medium cursor-pointer"
                    >
                      檢視全部語料 →
                    </button>
                  )}
                </div>
                <CorpusTreebankView
                  unitId={unit.id}
                  scriptMode={scriptMode}
                  compact
                  onSendToChandas={onOpenChandas}
                />
              </div>
            )}

            {/* Embedded Interactive Chandas Meter Lab inside Lesson 16 (Classical Meter & Readings) */}
            {unit.id === 'sa-u16' && (
              <div className="pt-2 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15.5px] font-semibold m-0">
                    詩律分析練習（Chandas）
                  </h3>
                  {onOpenChandas && (
                    <button
                      type="button"
                      onClick={() => onOpenChandas()}
                      className="soft-cta px-3 py-1.5 text-[12px] font-medium cursor-pointer"
                    >
                      檢視完整格律表 →
                    </button>
                  )}
                </div>
                <ChandasLab compact />
              </div>
            )}

            <div className="pt-2 space-y-3">
              <h3 className="text-[15px] font-semibold m-0">原典朗讀與格律範例</h3>
              {unitYouTube.map((yt) => (
                <YouTubeRecitationCard key={yt.id} item={yt} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Interactive Drills & Optional Speijer Reference */}
        {currentTab.key === 'drills' && (
          <div className="space-y-5">
            {richContent?.drills && richContent.drills.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-[16px] font-semibold m-0">課後練習</h2>
                {richContent.drills.map((d, di) => {
                  const picked = drillAnswers[d.id];
                  const isCorrect = picked === d.answer;
                  return (
                    <div key={d.id} className="paper-card rounded-xl p-5 space-y-3">
                      <div className="text-[14.5px] font-medium">
                        <span className="font-mono mr-2" style={{ color: 'var(--accent)' }}>
                          Q{di + 1}.
                        </span>
                        <InlineRichText text={d.promptZh} />
                      </div>
                      {d.stimulus && (
                        <div className="devanagari-text text-[26px] px-3.5 py-1.5 rounded-lg inline-block" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          {d.stimulus}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {d.options.map((opt) => {
                          let bg = 'var(--bg-subtle)';
                          let border = 'var(--border-hairline)';
                          if (picked) {
                            if (opt === d.answer) {
                              bg = 'var(--success-soft)';
                              border = 'var(--success-border)';
                            } else if (opt === picked) {
                              bg = 'var(--vermilion-soft)';
                              border = 'var(--vermilion)';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setDrillAnswers((prev) => ({ ...prev, [d.id]: opt }))}
                              className="text-left rounded-lg px-3.5 py-2.5 text-[13.5px] script-safe cursor-pointer transition-all"
                              style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {picked && (
                        <div
                          className="rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                        >
                          <strong style={{ color: isCorrect ? 'var(--emerald)' : 'var(--vermilion)' }}>
                            {isCorrect ? '✓ 正確！' : `✗ 正解為：${d.answer}`}
                          </strong>{' '}
                          — <InlineRichText text={d.explanationZh} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Optional Collapsible Speijer Syntax Reference (Collapsed by default for clean focus) */}
            {richContent?.speijerCards && richContent.speijerCards.length > 0 && (
              <div className="space-y-2.5 pt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[11px]" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                    選讀參考
                  </span>
                  <h2 className="text-[15px] font-semibold m-0">進階古典句法補充（J. S. Speijer 1886）</h2>
                </div>
                {richContent.speijerCards.map((card, idx) => {
                  const expanded = Boolean(openSpeijer[idx]);
                  return (
                    <div key={idx} className="paper-card rounded-xl overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenSpeijer((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer bg-transparent border-0"
                      >
                        <div>
                          <div className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                            {card.sections}
                          </div>
                          <div className="text-[14px] font-semibold mt-0.5" style={{ color: 'var(--text-primary)' }}>
                            {card.titleZh}
                          </div>
                        </div>
                        {expanded ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                      </button>

                      {expanded && (
                        <div className="px-5 pb-5 pt-1 space-y-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                          <p className="text-[13.5px] leading-relaxed m-0 pt-2" style={{ color: 'var(--text-secondary)' }}>
                            <InlineRichText text={card.summaryZh} />
                          </p>
                          {card.examples.map((ex, ei) => (
                            <div
                              key={ei}
                              className="rounded-lg p-3.5 space-y-1"
                              style={{ backgroundColor: 'var(--bg-subtle)' }}
                            >
                              <div className="devanagari-text text-[17px]">{ex.dev}</div>
                              <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
                                {ex.iast}
                              </div>
                              <div className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
                                {ex.zh}
                              </div>
                              <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                                出處：{ex.source}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Foolproof Guided Step Footer: Always tells the student the exact next click */}
        <footer
          className="paper-card rounded-xl p-4 sm:p-5 space-y-3"
          style={{ borderColor: nextStep ? 'var(--border-accent)' : 'var(--success-border)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Previous Step or Back to Syllabus */}
            <div>
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => switchStep(prevStep.key)}
                  className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>上一步：{prevStep.label}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToSyllabus}
                  className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>返回課程目錄</span>
                </button>
              )}
            </div>

            {/* Center: Friendly progress cue */}
            <div className="text-[12px] text-center" style={{ color: 'var(--text-muted)' }}>
              {nextStep ? (
                <span>
                  第 {activeStepIndex + 1} / {tabs.length} 步 · 看完這頁就點右邊「下一步」
                </span>
              ) : (
                <span>
                  {drillsTotal > 0
                    ? `本課最後一步（已作答 ${drillsAnswered} / ${drillsTotal} 題）`
                    : '已是本課最後一步'}
                </span>
              )}
            </div>

            {/* Right: ONE Unmistakable Primary Action */}
            <div>
              {nextStep ? (
                <button
                  type="button"
                  onClick={() => switchStep(nextStep.key)}
                  className="primary-cta px-5 py-2.5 text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    下一步（{activeStepIndex + 2}/{tabs.length}）：{nextStep.label}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishLesson}
                  className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                  style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {nextUnit
                      ? `完成本課，前往第 ${String(nextUnit.unitNumber).padStart(2, '0')} 課`
                      : '完成全部梵語課程，返回目錄'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Subtle Secondary Lesson Switcher (Does not steal focus from the step flow) */}
          <div
            className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
          >
            <div>
              {prevUnit ? (
                <button
                  type="button"
                  onClick={() => goToUnit(prevUnit.id, 'overview')}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>跳轉上一課：第 {String(prevUnit.unitNumber).padStart(2, '0')} 課</span>
                </button>
              ) : (
                <span>目前為第 01 課</span>
              )}
            </div>
            <div>
              {nextStep && nextUnit && (
                <button
                  type="button"
                  onClick={() => goToUnit(nextUnit.id, 'overview')}
                  className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <span>直接跳到第 {String(nextUnit.unitNumber).padStart(2, '0')} 課</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
