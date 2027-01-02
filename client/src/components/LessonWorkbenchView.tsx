import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Circle,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  ListOrdered,
  Table2,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import { SOURCE_CATALOG } from '../data/textbook_excerpts';
import { TextbookProse } from './TextbookProse';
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
import { EXTRA_UNIT_SANDHI_RULES, UNIT_SANDHI_TOPICS } from '../data/sanskrit_sandhi_by_unit';
import { AcademicShadowPlayer, InlineAudioButton, YouTubeRecitationCard } from './AudioShadowPlayer';
import { ChandasLab } from './ChandasLab';
import { ALL_TREEBANK_ENTRIES, CorpusTreebankView } from './CorpusTreebankView';
import { GlossBlock } from './GlossBlock';
import type { LessonTabKey } from './HomePortalView';
import { InlineRichText } from './InlineRichText';
import { InteractiveSandhiLab } from './InteractiveSandhiLab';
import { ALL_SANSKRIT_LEXICON } from './MasterLexiconView';
import { SourceMappingPanel } from './SourceMappingPanel';
import { useUnitTextbookCorpus } from '../utils/textbookCorpusLoader';
import {
  getUnitLastStep,
  getUnitVisitedSteps,
  readLearningProgress,
  recordStudyCheckpoint,
} from '../utils/learningProgress';
import {
  InlineKnowledgeExamples,
  TextbookExamplesSection,
  TextbookExercisesSection,
  TextbookReadingsSection,
  TextbookVocabularySection,
} from './TextbookMatchedSections';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const ALL_RICH_UNITS = { ...RICH_SANSKRIT_UNITS, ...RICH_SANSKRIT_UNITS_ADVANCED };
const ALL_SANDHI_RULES = [...SANDHI_LAB_RULES, ...SANDHI_LAB_RULES_ADVANCED, ...EXTRA_UNIT_SANDHI_RULES];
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
  onOpenSandhiLab,
  onOpenChandas,
  onOpenCorpus,
  onOpenReader,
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
  onOpenSandhiLab?: () => void;
  onOpenChandas?: (verse?: string) => void;
  onOpenCorpus?: () => void;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [selectedUnitId, setSelectedUnitId] = useState(initialUnitId);
  const [activeTab, setActiveTab] = useState<LessonTabKey>(initialTab);
  const [visitedSteps, setVisitedSteps] = useState<Record<string, boolean>>(() => {
    const saved = getUnitVisitedSteps(readLearningProgress(), 'sanskrit', initialUnitId);
    return Object.fromEntries(saved.map((k) => [k, true]));
  });
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [openSpeijer, setOpenSpeijer] = useState<Record<number, boolean>>({});
  const [showFullExampleCorpus, setShowFullExampleCorpus] = useState(false);
  const [selectedCell, setSelectedCell] = useState<{ label: string; dev: string; iast: string; stem?: string; ending?: string } | null>(null);

  useEffect(() => {
    setSelectedUnitId(initialUnitId);
    const saved = getUnitVisitedSteps(readLearningProgress(), 'sanskrit', initialUnitId);
    setVisitedSteps(Object.fromEntries(saved.map((k) => [k, true])));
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

  const goToUnit = (uid: string, tab?: LessonTabKey) => {
    const progress = readLearningProgress();
    const savedStep = getUnitLastStep(progress, 'sanskrit', uid) as LessonTabKey | undefined;
    const resolvedTab = tab || savedStep || 'overview';
    setSelectedUnitId(uid);
    setActiveTab(resolvedTab);
    setVisitedSteps(Object.fromEntries(getUnitVisitedSteps(progress, 'sanskrit', uid).map((k) => [k, true])));
    setSelectedCell(null);
    setOpenSpeijer({});
    onSelectUnit?.(uid);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const richContent = ALL_RICH_UNITS[unit.id];
  const { bundle: textbookBundle } = useUnitTextbookCorpus(unit.id);
  const matchedExamples = textbookBundle.examples;
  const matchedReadings = textbookBundle.readings;
  const matchedExercises = textbookBundle.exercises;
  const matchedVocab = textbookBundle.vocab || [];

  const exerciseSourcesLabel = useMemo(() => {
    const counts = new Map<string, number>();
    for (const ex of matchedExercises) {
      counts.set(ex.source, (counts.get(ex.source) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 2)
      .map(([src]) => {
        const meta = SOURCE_CATALOG[src];
        return meta ? meta.shortName.split('《')[0].trim() : src;
      })
      .join(' · ');
  }, [matchedExercises]);

  useEffect(() => {
    setShowFullExampleCorpus(false);
  }, [unit.id]);
  const unitSandhi = useMemo(
    () => ALL_SANDHI_RULES.filter((r) => r.unitId === unit.id),
    [unit.id],
  );
  const unitSandhiTopic = UNIT_SANDHI_TOPICS[unit.id];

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
    const totalVocab = unitVocab.length + matchedVocab.length;
    const all: Array<{ key: LessonTabKey; label: string; icon: typeof Compass; count?: number }> = [
      { key: 'overview', label: '本課目標', icon: Compass },
      { key: 'phonetics', label: '語音連音', icon: Volume2, count: unitSandhi.length },
      { key: 'grammar', label: '語法詳解', icon: Layers, count: (unitParadigms.length || 0) + (matchedExamples.length > 0 ? matchedExamples.length : 0) || undefined },
      ...(totalVocab > 0
        ? [{ key: 'vocab' as LessonTabKey, label: '本課詞彙', icon: BookOpen, count: totalVocab }]
        : []),
      { key: 'readings', label: '原典精讀', icon: FileText, count: (richContent?.readings.length || 0) + matchedReadings.length },
      { key: 'drills', label: matchedExercises.length > 0 ? '原書練習與詳解' : '課後練習', icon: GraduationCap, count: (richContent?.drills.length || 0) + matchedExercises.length },
    ];
    return all;
  }, [unitSandhi.length, unitParadigms.length, unitVocab.length, matchedVocab.length, matchedExamples.length, richContent?.readings.length, richContent?.drills.length, matchedReadings.length, matchedExercises.length]);

  const activeStepIndex = useMemo(() => {
    const idx = tabs.findIndex((t) => t.key === activeTab);
    return idx >= 0 ? idx : 0;
  }, [tabs, activeTab]);

  const currentTab = tabs[activeStepIndex] || tabs[0];
  const prevStep = activeStepIndex > 0 ? tabs[activeStepIndex - 1] : null;
  const nextStep = activeStepIndex < tabs.length - 1 ? tabs[activeStepIndex + 1] : null;

  useEffect(() => {
    if (!unit) return;
    recordStudyCheckpoint({
      pillar: 'sanskrit',
      unitId: unit.id,
      step: currentTab?.key || activeTab,
      stepLabel: currentTab?.label,
      unitNumber: unit.unitNumber,
      unitTitle: unit.titleZh,
    });
  }, [unit?.id, unit?.unitNumber, unit?.titleZh, currentTab?.key, currentTab?.label, activeTab]);

  const switchStep = (key: LessonTabKey) => {
    setVisitedSteps((prev) => ({ ...prev, [currentTab.key]: true, [key]: true }));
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
        {/* Lesson Title Header + Apple Pill Stepper */}
        <div className="paper-card rounded-[22px] p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-[12px] tabular-nums">
              <span
                className="font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
              >
                第 {String(unit.unitNumber).padStart(2, '0')} 課
              </span>
              <span style={{ color: 'var(--text-muted)' }}>{stageLabel[unit.stage]}</span>
              <span style={{ color: 'var(--text-muted)' }}>·</span>
              <span style={{ color: 'var(--text-muted)' }}>約 {unit.estimatedHours} 小時</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {matchedExercises.length > 0 && currentTab.key !== 'drills' && (
                <button
                  type="button"
                  onClick={() => switchStep('drills')}
                  className="pressable px-3.5 py-1.5 rounded-full text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    border: '1px solid var(--border-accent)',
                  }}
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                  <span>
                    原書練習與詳解（{exerciseSourcesLabel ? `${exerciseSourcesLabel} · ` : ''}{matchedExercises.length} 題）→
                  </span>
                </button>
              )}
              {(unit.id === 'sa-u01' || unit.id === 'sa-u02') && (
                <button
                  type="button"
                  onClick={onOpenDevanagariLab}
                  className="soft-cta px-3.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>46 字母發音表</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onToggleComplete(unit.id)}
                className="pressable px-3.5 py-1.5 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--bg-subtle)',
                  color: isCompleted ? 'var(--emerald)' : 'var(--text-secondary)',
                  border: `1px solid ${isCompleted ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                }}
              >
                {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                <span>{isCompleted ? '已完成本課' : '標記已完成'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <h1
              className="apple-display text-[22px] sm:text-[28px] font-semibold m-0"
              style={{ color: 'var(--text-primary)' }}
            >
              {unit.titleZh}
            </h1>
            <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
              {unit.titleEn}
            </div>
            <p className="text-[14px] m-0 leading-relaxed prose-measure" style={{ color: 'var(--text-secondary)' }}>
              {unit.subtitleZh}
            </p>
          </div>

          {/* Apple Segmented Pill Stepper */}
          <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
              <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                步驟 <strong style={{ color: 'var(--text-primary)' }}>{activeStepIndex + 1} / {tabs.length}</strong> · {currentTab.label}
              </span>
              <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                看完每頁點底部「下一步」即可
              </span>
            </div>

            <div className="apple-segmented inline-flex items-center gap-0.5 max-w-full overflow-x-auto">
              {tabs.map((t, idx) => {
                const active = currentTab.key === t.key;
                const stepDone = Boolean(visitedSteps[t.key]) || idx < activeStepIndex;
                return (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => switchStep(t.key)}
                    data-active={active}
                    className="apple-segmented-item inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium cursor-pointer whitespace-nowrap"
                  >
                    <span
                      className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-semibold tabular-nums shrink-0"
                      style={{
                        backgroundColor: active
                          ? 'var(--primary-bg)'
                          : stepDone
                            ? 'var(--success-soft)'
                            : 'var(--bg-subtle)',
                        color: active
                          ? 'var(--primary-fg)'
                          : stepDone
                            ? 'var(--emerald)'
                            : 'var(--text-muted)',
                      }}
                    >
                      {stepDone && !active ? '✓' : idx + 1}
                    </span>
                    <span>{t.label}</span>
                    {typeof t.count === 'number' && t.count > 0 && (
                      <span className="text-[11px] tabular-nums opacity-60">{t.count}</span>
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

            <SourceMappingPanel
              unitId={unit.id}
              unitTitleZh={unit.titleZh}
              unitTitleEn={unit.titleEn}
              objectivesZh={unit.objectivesZh}
              objectivesEn={unit.objectivesEn}
              sourceMappings={unit.sourceMappings}
              onOpenReader={onOpenReader}
              rightAction={
                <button
                  type="button"
                  onClick={onOpenReferenceTables}
                  className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Table2 className="w-3.5 h-3.5" />
                  <span>查閱語法總表</span>
                </button>
              }
            />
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

            <InteractiveSandhiLab
              key={unit.id}
              rules={unitSandhi}
              mode="lesson"
              title={unitSandhiTopic?.titleZh || '本課連音規則練習（Sandhi）'}
              subtitle={unitSandhiTopic?.subtitleZh}
              onOpenFullLab={onOpenSandhiLab || onOpenReferenceTables}
            />
          </div>
        )}

        {/* TAB 3: Core Grammar, Flow Diagrams & Interactive Paradigms */}
        {currentTab.key === 'grammar' && (
          <div className="space-y-4">
            {richContent && richContent.grammarBlocks.length > 1 && (
              <div
                className="rounded-2xl px-4 py-3 space-y-2"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[11.5px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                  <ListOrdered className="w-3.5 h-3.5" />
                  <span>本課語法大綱（共 {richContent.grammarBlocks.length} 節 · 點擊直跳）</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {richContent.grammarBlocks.map((gb, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => document.getElementById(`sa-sec-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                      className="px-2.5 py-1 rounded-lg text-[12px] font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      {gb.titleZh}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {richContent && (
              <>
                {richContent.grammarBlocks.map((gb, i) => {
                  const blockExamples = matchedExamples.filter((ex) => ex.grammarBlockIndex === i);
                  return (
                    <section id={`sa-sec-${i}`} key={i} className="paper-card rounded-2xl p-5 sm:p-6 space-y-3.5 scroll-mt-24">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        <h3 className="text-[16px] font-semibold m-0">{gb.titleZh}</h3>
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                          {gb.badge}
                        </span>
                      </div>
                      <TextbookProse text={gb.bodyZh} />
                      {gb.formula && (
                        <div className="flex flex-wrap gap-2 pt-1">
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
                      {blockExamples.length > 0 && (
                        <InlineKnowledgeExamples
                          examples={blockExamples}
                          scriptMode={scriptMode}
                          onOpenReader={onOpenReader}
                        />
                      )}
                    </section>
                  );
                })}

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

            {matchedExamples.length > 0 && (() => {
              const inlineCount = (richContent?.grammarBlocks || []).reduce(
                (acc, _, idx) => acc + matchedExamples.filter((ex) => ex.grammarBlockIndex === idx).length,
                0,
              );
              return inlineCount > 0 && !showFullExampleCorpus ? (
                <div
                  className="rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                    本課原書例句已配對嵌入上方各語法節；如需瀏覽全部 <strong style={{ color: 'var(--text-primary)' }}>{matchedExamples.length} 條例句</strong>或按教材檢索，可展開完整例句庫。
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFullExampleCorpus(true)}
                    className="soft-cta px-3.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <span>展開完整例句庫（{matchedExamples.length} 句）</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  {inlineCount > 0 && (
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => setShowFullExampleCorpus(false)}
                        className="text-[12px] inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>收合完整例句庫</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <TextbookExamplesSection
                    unitId={unit.id}
                    examples={matchedExamples}
                    scriptMode={scriptMode}
                    scriptKind="sanskrit"
                    onOpenReader={onOpenReader}
                  />
                </div>
              );
            })()}
          </div>
        )}

        {/* TAB 4: Unit Vocabulary synced with Master Lexicon + Complete Textbook Unit Word Lists */}
        {currentTab.key === 'vocab' && (
          <div className="space-y-6">
            {matchedVocab.length > 0 && (
              <TextbookVocabularySection
                unitId={unit.id}
                vocab={matchedVocab}
                scriptMode={scriptMode}
                scriptKind="sanskrit"
                onOpenReader={onOpenReader}
              />
            )}

            {unitVocab.length > 0 ? (
              <div className="paper-card rounded-[20px] overflow-hidden">
                <div
                  className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    本課真人發音對照詞表（{unitVocab.length} 詞 · 附 MP3 與梵藏橋接）
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenMasterLexicon(unit.id)}
                    className="soft-cta px-3 py-1 text-[12px] font-medium cursor-pointer"
                  >
                    用全局 SRS 複習 →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                      {unitVocab.map((v) => (
                        <tr
                          key={v.id}
                          className="align-top transition-colors hover:bg-white/[0.02]"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <td className="py-3 pl-5 pr-3 min-w-[165px] sm:w-[32%]">
                            <div className="space-y-0.5">
                              {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                                <div className="devanagari-text text-[18px]" style={{ color: 'var(--text-primary)' }}>
                                  {v.devanagari}
                                </div>
                              )}
                              {(scriptMode === 'both' || scriptMode === 'iast') && (
                                <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                                  {v.iast}
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <div className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                              {v.glossZh || v.glossEn}
                              {v.glossZh && v.glossEn && (
                                <span className="ml-2 text-[12px] font-normal" style={{ color: 'var(--text-muted)' }}>
                                  {v.glossEn}
                                </span>
                              )}
                            </div>
                            {v.tibetanBridge && (
                              <div className="text-[12px] pt-0.5" style={{ color: 'var(--text-muted)' }}>
                                藏譯：<span className="tib-uchen text-[15px]">{v.tibetanBridge.tibetan}</span>{' '}
                                <span className="iast-text">({v.tibetanBridge.wylie})</span>
                              </div>
                            )}
                          </td>
                          <td className="py-3 pl-2 pr-5 text-right w-14">
                            {v.audio[0] && <InlineAudioButton src={v.audio[0].src} />}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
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

            {matchedReadings.length > 0 && (
              <TextbookReadingsSection
                unitId={unit.id}
                readings={matchedReadings}
                scriptMode={scriptMode}
                onOpenReader={onOpenReader}
              />
            )}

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

        {/* TAB 6: Textbook Exercises & Answer Key FIRST, followed by Quick Drills & Speijer */}
        {currentTab.key === 'drills' && (
          <div className="space-y-6">
            {matchedExercises.length > 0 && (
              <TextbookExercisesSection
                unitId={unit.id}
                exercises={matchedExercises}
                scriptMode={scriptMode}
                scriptKind="sanskrit"
                onOpenReader={onOpenReader}
              />
            )}

            {richContent?.drills && richContent.drills.length > 0 && (
              <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                <h2 className="text-[15.5px] font-semibold m-0">本課快速自測選擇題（{richContent.drills.length} 題）</h2>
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

        {/* Sticky 1-Click Floating Step Footer — Always Visible Without Scrolling */}
        <footer
          className="sticky bottom-3 z-20 paper-card rounded-[20px] px-4 py-3 sm:px-5 sm:py-3.5 space-y-2 shadow-lg backdrop-blur-md"
          style={{ borderColor: 'var(--border-accent)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Left: Previous Step or Back to Syllabus */}
            <div>
              {prevStep ? (
                <button
                  type="button"
                  onClick={() => switchStep(prevStep.key)}
                  className="soft-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>上一步：{prevStep.label}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBackToSyllabus}
                  className="soft-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>返回路線</span>
                </button>
              )}
            </div>

            {/* Center: Friendly progress cue */}
            <div className="text-[12px] text-center tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {nextStep ? (
                <span>
                  步驟 {activeStepIndex + 1} / {tabs.length}
                </span>
              ) : (
                <span>
                  {drillsTotal > 0
                    ? `已作答 ${drillsAnswered} / ${drillsTotal} 題`
                    : '本課最後一步'}
                </span>
              )}
            </div>

            {/* Right: ONE Unmistakable Apple Pill Primary Action */}
            <div>
              {nextStep ? (
                <button
                  type="button"
                  onClick={() => switchStep(nextStep.key)}
                  className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                >
                  <span>
                    下一步：{nextStep.label}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinishLesson}
                  className="pressable px-5 py-2.5 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                  style={{ backgroundColor: 'var(--emerald)', color: 'var(--success-fg)', border: '1px solid transparent' }}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {nextUnit
                      ? `完成本課，前往第 ${String(nextUnit.unitNumber).padStart(2, '0')} 課`
                      : '完成全部課程，返回路線'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Subtle Secondary Lesson Switcher */}
          {(prevUnit || (nextStep && nextUnit)) && (
            <div
              className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11.5px] tabular-nums"
              style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
            >
              <div>
                {prevUnit && (
                  <button
                    type="button"
                    onClick={() => goToUnit(prevUnit.id, 'overview')}
                    className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <ArrowLeft className="w-3 h-3" />
                    <span>上一課：第 {String(prevUnit.unitNumber).padStart(2, '0')} 課</span>
                  </button>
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
          )}
        </footer>
      </main>
    </div>
  );
}
