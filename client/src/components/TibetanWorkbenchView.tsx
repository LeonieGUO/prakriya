import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Database,
  Feather,
  GraduationCap,
  Layers,
  ListOrdered,
  Sparkles,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import {
  TIBETAN_UNITS_CONTENT,
  type TibetanLessonGrammarBlock,
  type TibetanLessonTable,
} from '../data/tibetan_lessons_content';
import { SOURCE_CATALOG } from '../data/textbook_excerpts';
import type { MatchedKnowledgeExample, MatchedTextbookExercise } from '../data/textbook_matched_types';
import { TIBETAN_FONTS, type TibetanFontKey } from '../data/tibetan_script_studio';
import { SPOKEN_DIALOGUES, SPOKEN_VOCAB_ITEMS } from '../data/spoken_tibetan_studio';
import verbinatorData from '../data/tibetan_verbinator.json';
import { GlossBlock } from './GlossBlock';
import { InlineRichText } from './InlineRichText';
import { SourceMappingPanel } from './SourceMappingPanel';
import { SpokenDialogueCard, SpokenVocabAndFlashcards } from './SpokenTibetanStudioView';
import { TextbookProse } from './TextbookProse';
import { UnitLhasaAudioPanel } from './LhasaAudioCompanion';
import { TibetanVerbCenter } from './TibetanVerbCenter';
import { useUnitTextbookCorpus } from '../utils/textbookCorpusLoader';
import {
  getUnitLastStep,
  getUnitVisitedSteps,
  readLearningProgress,
  recordStudyCheckpoint,
  type ProgressPillarId,
} from '../utils/learningProgress';
import {
  InlineKnowledgeExamples,
  TextbookExamplesSection,
  TextbookExercisesSection,
  TextbookReadingsSection,
  TextbookVocabularySection,
} from './TextbookMatchedSections';

interface VerbinatorEntry {
  id: string;
  headWylie: string;
  headTib: string;
  presentWylie: string;
  presentTib: string;
  pastWylie: string;
  pastTib: string;
  futureWylie: string;
  futureTib: string;
  impWylie: string;
  impTib: string;
  volitionality: 'voluntary' | 'involuntary' | 'mixed' | 'unspecified';
  transitivity: 'transitive' | 'intransitive' | 'both' | 'unspecified';
  syntax: string;
  meaning: string;
}

const ALL_VERBS = verbinatorData.verbs as VerbinatorEntry[];

export type TibetanSubMode =
  | 'tibetan_classical'
  | 'tibetan_old'
  | 'tibetan_lhasa'
  | 'sa_bo_bridge'
  | 'verbinator';

export type TibetanStepKey = 'grammar' | 'dialogue' | 'vocab' | 'readings' | 'drills';

const TRACK_TABS: Array<{ id: TibetanSubMode; label: string; color: string; isTool?: boolean }> = [
  { id: 'tibetan_classical', label: '① 古典藏語 (8)', color: '#34d399' },
  { id: 'sa_bo_bridge', label: '② 梵藏對勘 (2)', color: '#f59e0b' },
  { id: 'tibetan_old', label: '古藏語 Bialek (20)', color: '#a78bfa' },
  { id: 'tibetan_lhasa', label: '拉薩口語 (15)', color: '#38bdf8' },
  { id: 'verbinator', label: `工具：動詞變位全表 (748+${ALL_VERBS.length})`, color: '#e7c98a', isTool: true },
];

const CLASSICAL_ORDER: TibetanSubMode[] = ['tibetan_classical', 'sa_bo_bridge'];

/**
 * Routes each corpus example to the single best-matching grammar block so every §-section
 * displays ONLY its own topic-matched examples without cross-section duplication.
 */
function routeExamplesToBlocks(
  blocks: TibetanLessonGrammarBlock[],
  examples: MatchedKnowledgeExample[],
): MatchedKnowledgeExample[][] {
  const buckets: MatchedKnowledgeExample[][] = blocks.map(() => []);
  if (blocks.length === 0 || examples.length === 0) return buckets;

  const hasKeywordRouting = blocks.some((b) => Array.isArray(b.exampleKeywords) && b.exampleKeywords.length > 0);
  if (!hasKeywordRouting) {
    for (const ex of examples) {
      const idx = ex.grammarBlockIndex;
      if (typeof idx === 'number' && idx >= 0 && idx < blocks.length) {
        buckets[idx].push(ex);
      }
    }
    return buckets;
  }

  for (const ex of examples) {
    const haystack = `${ex.sourceRef || ''} ${ex.lessonGroup || ''} ${ex.script || ''} ${ex.translit || ''} ${ex.translationZh || ''} ${ex.analysisZh || ''}`.toLowerCase();
    let bestIdx = -1;
    let bestScore = 0;

    blocks.forEach((b, bi) => {
      if (!b.exampleKeywords || b.exampleKeywords.length === 0) return;
      let score = 0;
      for (const kw of b.exampleKeywords) {
        if (kw && haystack.includes(kw.toLowerCase())) {
          score += kw.length >= 4 ? 3 : 2;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestIdx = bi;
      }
    });

    if (bestIdx === -1) {
      // Fallback: match by corpusBlockIndex or direct index
      const byCorpus = blocks.findIndex((b) => b.corpusBlockIndex === ex.grammarBlockIndex);
      if (byCorpus >= 0) bestIdx = byCorpus;
      else if (typeof ex.grammarBlockIndex === 'number' && ex.grammarBlockIndex >= 0 && ex.grammarBlockIndex < blocks.length) {
        bestIdx = ex.grammarBlockIndex;
      } else {
        bestIdx = 0;
      }
    }
    buckets[bestIdx].push(ex);
  }

  return buckets;
}

function summarizeExerciseSources(exercises: MatchedTextbookExercise[]): string {
  const counts = new Map<string, number>();
  for (const ex of exercises) {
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
}

function renderGrammarTable(tbl: TibetanLessonTable, fontCssClass: string, key: string | number) {
  return (
    <div
      key={key}
      className="rounded-xl p-4 space-y-2.5 overflow-x-auto"
      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
          {tbl.titleZh}
        </h3>
        <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
          {tbl.sourceRef}
        </span>
      </div>
      <table className="w-full border-collapse min-w-[540px] text-[13px]">
        <thead>
          <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
            {tbl.headers.map((h) => (
              <th key={h} className="text-left py-2 px-2.5 font-semibold">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {tbl.rows.map((row, ri) => (
            <tr
              key={ri}
              className="border-b last:border-b-0"
              style={{
                borderColor: 'var(--border-hairline)',
                backgroundColor: ri % 2 === 1 ? 'rgba(255,255,255,0.015)' : 'transparent',
              }}
            >
              {row.map((cell, ci) => (
                <td
                  key={ci}
                  className={`py-2 px-2.5 align-top ${/[\u0F00-\u0FFF]/.test(cell) ? fontCssClass : 'script-safe'}`}
                  style={{
                    fontSize: /[\u0F00-\u0FFF]/.test(cell) ? '15.5px' : '13px',
                    color: ci === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                    fontWeight: ci === 0 ? 500 : 400,
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function TibetanWorkbenchView({
  initialTrack = 'tibetan_classical',
  initialUnitId,
  initialStep,
  scope = 'all',
  completedUnits = [],
  onToggleComplete,
  onUnitChange,
  onBackToSyllabus,
  onOpenScriptStudio,
  onOpenSpokenStudio,
  onOpenReader,
}: {
  initialTrack?: TibetanSubMode;
  initialUnitId?: string;
  initialStep?: TibetanStepKey;
  scope?: 'classical' | 'literary' | 'old' | 'spoken' | 'all';
  completedUnits?: string[];
  onToggleComplete?: (unitId: string) => void;
  onUnitChange?: (unitId: string, track: TibetanSubMode, step?: TibetanStepKey) => void;
  onBackToSyllabus?: () => void;
  onOpenScriptStudio: () => void;
  onOpenSpokenStudio?: () => void;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const pillarId: ProgressPillarId =
    scope === 'spoken' ? 'spoken_tibetan' : scope === 'old' ? 'old_tibetan' : 'classical_tibetan';

  const [subMode, setSubMode] = useState<TibetanSubMode>(
    scope === 'spoken' ? 'tibetan_lhasa' : scope === 'old' ? 'tibetan_old' : initialTrack,
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId || (scope === 'spoken' ? 'bo-lh-u01' : scope === 'old' ? 'bo-ot-u01' : 'bo-cl-u01'),
  );
  const [activeStep, setActiveStep] = useState<TibetanStepKey>(() => {
    if (initialStep) return initialStep;
    const saved = getUnitLastStep(
      readLearningProgress(),
      pillarId,
      initialUnitId || (scope === 'spoken' ? 'bo-lh-u01' : scope === 'old' ? 'bo-ot-u01' : 'bo-cl-u01'),
    );
    if (saved === 'grammar' || saved === 'dialogue' || saved === 'vocab' || saved === 'readings' || saved === 'drills') {
      return saved;
    }
    return 'grammar';
  });
  const [visitedSteps, setVisitedSteps] = useState<Record<string, boolean>>(() => {
    const uid = initialUnitId || (scope === 'spoken' ? 'bo-lh-u01' : scope === 'old' ? 'bo-ot-u01' : 'bo-cl-u01');
    const saved = getUnitVisitedSteps(readLearningProgress(), pillarId, uid);
    return Object.fromEntries(saved.map((k) => [k, true]));
  });
  const [readingFont, setReadingFont] = useState<TibetanFontKey>(() => {
    const savedFont = readLearningProgress().pillars[pillarId]?.lastFont as TibetanFontKey | undefined;
    if (savedFont && TIBETAN_FONTS.some((f) => f.key === savedFont)) return savedFont;
    return scope === 'old' || initialTrack === 'tibetan_old' ? 'dunhuang' : 'uchen';
  });
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [showFullExampleCorpus, setShowFullExampleCorpus] = useState(false);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const visibleTrackTabs = useMemo(() => {
    if (scope === 'spoken') return TRACK_TABS.filter((t) => t.id === 'tibetan_lhasa');
    if (scope === 'old') return TRACK_TABS.filter((t) => t.id === 'tibetan_old');
    if (scope === 'classical' || scope === 'literary') {
      return TRACK_TABS.filter((t) => t.id === 'tibetan_classical' || t.id === 'sa_bo_bridge' || t.id === 'verbinator');
    }
    return TRACK_TABS;
  }, [scope]);

  const fontSpec = TIBETAN_FONTS.find((f) => f.key === readingFont) || TIBETAN_FONTS[0];

  const activeTrackData = useMemo(
    () => roadmapData.tracks.find((t) => t.id === subMode),
    [subMode],
  );

  const trackUnits = activeTrackData?.units || [];
  const activeUnitIndex = useMemo(() => {
    const idx = trackUnits.findIndex((u) => u.id === selectedUnitId);
    return idx >= 0 ? idx : 0;
  }, [trackUnits, selectedUnitId]);
  const activeUnit = trackUnits[activeUnitIndex] || trackUnits[0];
  const prevUnit = activeUnitIndex > 0 ? trackUnits[activeUnitIndex - 1] : null;

  // Next unit within current track, or seamlessly advance to the next literary track
  const nextTarget = useMemo<{ track: TibetanSubMode; unitId: string; label: string } | null>(() => {
    if (activeUnitIndex < trackUnits.length - 1) {
      const next = trackUnits[activeUnitIndex + 1];
      return {
        track: subMode,
        unitId: next.id,
        label: `第 ${String(next.unitNumber).padStart(2, '0')} 課`,
      };
    }
    if (scope === 'classical' || scope === 'literary') {
      const curIdx = CLASSICAL_ORDER.indexOf(subMode);
      if (curIdx >= 0 && curIdx < CLASSICAL_ORDER.length - 1) {
        const nextTrackId = CLASSICAL_ORDER[curIdx + 1];
        const nextTrack = roadmapData.tracks.find((t) => t.id === nextTrackId);
        const firstUnit = nextTrack?.units[0];
        if (firstUnit) {
          return {
            track: nextTrackId,
            unitId: firstUnit.id,
            label: `${nextTrack.titleZh.split('（')[0]}第 01 課`,
          };
        }
      }
    }
    return null;
  }, [activeUnitIndex, trackUnits, subMode, scope]);

  const unitContent = activeUnit ? TIBETAN_UNITS_CONTENT[activeUnit.id] : undefined;
  const { bundle: textbookBundle } = useUnitTextbookCorpus(activeUnit?.id);
  const matchedExamples = textbookBundle.examples;
  const matchedReadings = textbookBundle.readings;
  const matchedExercises = textbookBundle.exercises;
  const matchedVocab = textbookBundle.vocab || [];

  const routedExamplesByBlock = useMemo(
    () => routeExamplesToBlocks(unitContent?.grammarBlocks || [], matchedExamples),
    [unitContent?.grammarBlocks, matchedExamples],
  );
  const exerciseSourcesLabel = useMemo(
    () => summarizeExerciseSources(matchedExercises),
    [matchedExercises],
  );

  useEffect(() => {
    setShowFullExampleCorpus(false);
  }, [activeUnit?.id]);

  const hasSpokenDialogue = useMemo(
    () => Boolean(activeUnit && SPOKEN_DIALOGUES.some((d) => d.unitId === activeUnit.id)),
    [activeUnit],
  );
  const spokenVocabCount = useMemo(
    () => (activeUnit ? SPOKEN_VOCAB_ITEMS.filter((v) => v.unitId === activeUnit.id).length : 0),
    [activeUnit],
  );

  const steps = useMemo(() => {
    const totalReadings = (unitContent?.readings?.length || 0) + matchedReadings.length;
    const totalDrills = (unitContent?.drills?.length || 0) + matchedExercises.length;
    const totalVocab = (scope === 'spoken' ? spokenVocabCount : 0) + matchedVocab.length;
    const arr: Array<{ key: TibetanStepKey; label: string; count?: number }> = [
      { key: 'grammar', label: '語法與例句', count: (unitContent?.grammarBlocks.length || 0) + matchedExamples.length },
    ];
    if (scope === 'spoken' && hasSpokenDialogue) {
      arr.push({ key: 'dialogue', label: '課文對話・原音', count: 1 });
    }
    if (totalVocab > 0) {
      arr.push({ key: 'vocab', label: scope === 'spoken' ? '本課詞彙・詞卡' : '本課單詞表', count: totalVocab });
    }
    if (totalReadings > 0) {
      arr.push({ key: 'readings', label: scope === 'spoken' ? '教材例讀' : '原典精讀', count: totalReadings });
    }
    if (totalDrills > 0) {
      arr.push({ key: 'drills', label: matchedExercises.length > 0 ? '原書練習與詳解' : '課後練習', count: totalDrills });
    }
    return arr;
  }, [unitContent, matchedExamples.length, matchedReadings.length, matchedExercises.length, matchedVocab.length, scope, hasSpokenDialogue, spokenVocabCount]);

  const activeStepIndex = useMemo(() => {
    const idx = steps.findIndex((s) => s.key === activeStep);
    return idx >= 0 ? idx : 0;
  }, [steps, activeStep]);

  const currentStep = steps[activeStepIndex] || steps[0];
  const prevStep = activeStepIndex > 0 ? steps[activeStepIndex - 1] : null;
  const nextStep = activeStepIndex < steps.length - 1 ? steps[activeStepIndex + 1] : null;

  const isCompleted = activeUnit ? completedSet.has(activeUnit.id) : false;

  const drillsTotal = unitContent?.drills?.length || 0;
  const drillsAnswered = useMemo(
    () => (unitContent?.drills || []).filter((d) => Boolean(drillAnswers[d.id])).length,
    [unitContent?.drills, drillAnswers],
  );

  const accentVar =
    scope === 'spoken' ? 'var(--emerald)' : scope === 'old' ? '#a78bfa' : 'var(--tibetan)';
  const accentSoftVar =
    scope === 'spoken'
      ? 'var(--success-soft)'
      : scope === 'old'
        ? 'rgba(167, 139, 250, 0.14)'
        : 'var(--tibetan-soft)';

  // Auto-persist exact Tibetan study position (unit, track, step, font) to localStorage + disk
  useEffect(() => {
    if (subMode === 'verbinator' || !activeUnit) return;
    recordStudyCheckpoint({
      pillar: pillarId,
      unitId: activeUnit.id,
      track: subMode,
      step: currentStep?.key || activeStep,
      stepLabel: currentStep?.label,
      unitNumber: activeUnit.unitNumber,
      unitTitle: activeUnit.titleZh,
      font: readingFont,
    });
  }, [pillarId, subMode, activeUnit?.id, activeUnit?.unitNumber, activeUnit?.titleZh, currentStep?.key, currentStep?.label, activeStep, readingFont]);

  const selectUnit = (uid: string, nextTrack?: TibetanSubMode) => {
    const resolvedTrack = nextTrack || subMode;
    if (nextTrack && nextTrack !== subMode) {
      setSubMode(nextTrack);
      if (nextTrack === 'tibetan_old') setReadingFont('dunhuang');
      else if (readingFont === 'dunhuang') setReadingFont('uchen');
    }
    const progress = readLearningProgress();
    const savedStep = getUnitLastStep(progress, pillarId, uid);
    const nextStepKey: TibetanStepKey =
      savedStep === 'grammar' || savedStep === 'dialogue' || savedStep === 'vocab' || savedStep === 'readings' || savedStep === 'drills'
        ? savedStep
        : 'grammar';
    const savedVisited = getUnitVisitedSteps(progress, pillarId, uid);
    setSelectedUnitId(uid);
    setActiveStep(nextStepKey);
    setVisitedSteps(Object.fromEntries(savedVisited.map((k) => [k, true])));
    onUnitChange?.(uid, resolvedTrack, nextStepKey);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchStep = (key: TibetanStepKey) => {
    if (currentStep) {
      setVisitedSteps((prev) => ({ ...prev, [currentStep.key]: true, [key]: true }));
    }
    setActiveStep(key);
    if (activeUnit) {
      onUnitChange?.(activeUnit.id, subMode, key);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishLesson = () => {
    if (activeUnit && onToggleComplete && !isCompleted) {
      onToggleComplete(activeUnit.id);
    }
    if (nextTarget) {
      selectUnit(nextTarget.unitId, nextTarget.track);
    } else if (onBackToSyllabus) {
      onBackToSyllabus();
    }
  };

  const handleTrackSwitch = (next: TibetanSubMode) => {
    setSubMode(next);
    if (next !== 'verbinator') {
      const tr = roadmapData.tracks.find((t) => t.id === next);
      const firstUid = tr?.units[0]?.id;
      if (firstUid) {
        const progress = readLearningProgress();
        const savedStep = getUnitLastStep(progress, pillarId, firstUid);
        const stepKey: TibetanStepKey =
          savedStep === 'grammar' || savedStep === 'dialogue' || savedStep === 'vocab' || savedStep === 'readings' || savedStep === 'drills'
            ? savedStep
            : 'grammar';
        setSelectedUnitId(firstUid);
        setActiveStep(stepKey);
        setVisitedSteps(Object.fromEntries(getUnitVisitedSteps(progress, pillarId, firstUid).map((k) => [k, true])));
        onUnitChange?.(firstUid, next, stepKey);
      }
      if (next === 'tibetan_old') setReadingFont('dunhuang');
      else if (readingFont === 'dunhuang') setReadingFont('uchen');
    } else {
      setActiveStep('grammar');
      setVisitedSteps({});
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* Compact Top Control Bar */}
      <div
        className="rounded-2xl p-3.5 sm:p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {scope === 'spoken' ? (
            <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--emerald)' }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
              <span>現代拉薩口語課堂（Samuels 全 15 課 ＋ Tournadre 補充）</span>
            </div>
          ) : scope === 'old' ? (
            <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: '#a78bfa' }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#a78bfa' }} />
              <span>古藏語專區（Joanna Bialek 2026《Old Literary Tibetan》全 20 章）</span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleTrackTabs.map((tab) => {
                const active = subMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleTrackSwitch(tab.id)}
                    className="px-3 py-1.5 rounded-lg text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                      color: active ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tab.color }} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-1.5">
            {scope === 'old' && onOpenReader && (
              <button
                type="button"
                onClick={() => onOpenReader('book-bo-bialek-2026-old', 61)}
                className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{ color: '#a78bfa', borderColor: 'rgba(167, 139, 250, 0.35)' }}
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>開啟 Bialek 2026 原書 PDF</span>
              </button>
            )}
            {scope === 'spoken' && onOpenSpokenStudio && (
              <button
                type="button"
                onClick={onOpenSpokenStudio}
                className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{ color: 'var(--emerald)', borderColor: 'var(--success-border)' }}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>全部口語詞卡・對話・避坑表</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenScriptStudio}
              className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Feather className="w-3.5 h-3.5" />
              <span>查看藏文字母與書體</span>
            </button>
          </div>
        </div>

        {/* Clean Compact Calligraphic Font Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-[11.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span style={{ color: 'var(--text-muted)' }}>字體切換（新手用預設「烏金體」即可）：</span>
          {TIBETAN_FONTS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setReadingFont(f.key)}
              className="px-2.5 py-0.5 rounded-md cursor-pointer transition-colors"
              style={{
                backgroundColor: readingFont === f.key ? 'var(--accent-soft)' : 'transparent',
                color: readingFont === f.key ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${readingFont === f.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              {f.nameZh.split('（')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* MODE A: TIBETAN VERB CENTER (748 Inflected + 7-Class Rules + Verbinator 2000) */}
      {subMode === 'verbinator' && (
        <TibetanVerbCenter
          fontCssClass={fontSpec.cssClass}
          onBackToSyllabus={onBackToSyllabus}
        />
      )}

      {/* MODE B: GUIDED STEP-BY-STEP LESSON WORKBENCH */}
      {subMode !== 'verbinator' && activeUnit && (
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Unit Sidebar */}
          <aside
            className="w-full lg:w-72 shrink-0 rounded-2xl p-3 space-y-2 self-start lg:sticky lg:top-20"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            {onBackToSyllabus && (
              <div className="px-2 pt-1 pb-2 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={onBackToSyllabus}
                  className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 hover:underline"
                  style={{ color: accentVar }}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回課程目錄</span>
                </button>
                <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {trackUnits.filter((u) => completedSet.has(u.id)).length}/{trackUnits.length}
                </span>
              </div>
            )}

            <div className="px-2.5 py-1 text-[11.5px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {activeTrackData?.titleZh.split('（')[0]}（共 {trackUnits.length} 課）
            </div>

            <div className="space-y-0.5">
              {trackUnits.map((u) => {
                const active = u.id === activeUnit.id;
                const done = completedSet.has(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => selectUnit(u.id)}
                    data-active={active}
                    className="nav-row w-full text-left px-2.5 py-2.5 flex items-start gap-2.5 cursor-pointer"
                  >
                    <span className="mt-0.5 shrink-0">
                      {done ? (
                        <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                      ) : (
                        <span
                          className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded inline-block"
                          style={{
                            backgroundColor: active ? accentSoftVar : 'var(--bg-subtle)',
                            color: active ? accentVar : 'var(--text-muted)',
                          }}
                        >
                          {String(u.unitNumber).padStart(2, '0')}
                        </span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="text-[12.5px] leading-snug"
                        style={{ color: active ? accentVar : 'var(--text-secondary)', fontWeight: active ? 600 : 400 }}
                      >
                        {u.titleZh}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Guided Lesson Column */}
          <main className="flex-1 min-w-0 space-y-5">
            {/* Unit Header + Apple Pill Stepper */}
            <div className="paper-card rounded-[22px] p-5 sm:p-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="text-[12px] font-semibold px-2.5 py-0.5 rounded-full tabular-nums"
                  style={{ backgroundColor: accentSoftVar, color: accentVar }}
                >
                  {activeTrackData?.titleZh.split('（')[0]} · 第 {String(activeUnit.unitNumber).padStart(2, '0')} 課
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {matchedExercises.length > 0 && currentStep?.key !== 'drills' && (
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
                  {activeUnit.id === 'bo-cl-u03' && (
                    <button
                      type="button"
                      onClick={() => setSubMode('verbinator')}
                      className="soft-cta px-3.5 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Database className="w-3.5 h-3.5" />
                      <span>Verbinator 動詞庫</span>
                    </button>
                  )}
                  {onToggleComplete && (
                    <button
                      type="button"
                      onClick={() => onToggleComplete(activeUnit.id)}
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
                  )}
                </div>
              </div>

              <div className="space-y-1.5">
                <h1 className="apple-display text-[22px] sm:text-[28px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {activeUnit.titleZh}
                </h1>
                <div className="iast-text text-[13.5px]" style={{ color: accentVar }}>
                  {activeUnit.titleEn}
                </div>
                <p className="text-[14px] m-0 leading-relaxed prose-measure" style={{ color: 'var(--text-secondary)' }}>
                  {activeUnit.subtitleZh}
                </p>
              </div>

              {/* Apple Segmented Pill Stepper */}
              {steps.length > 1 && (
                <div className="pt-4 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
                      步驟 <strong style={{ color: 'var(--text-primary)' }}>{activeStepIndex + 1} / {steps.length}</strong> · {currentStep?.label}
                    </span>
                    <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                      看完每頁點底部「下一步」即可
                    </span>
                  </div>

                  <div className="apple-segmented inline-flex items-center gap-0.5 max-w-full overflow-x-auto">
                    {steps.map((s, idx) => {
                      const active = currentStep?.key === s.key;
                      const stepDone = Boolean(visitedSteps[s.key]) || idx < activeStepIndex;
                      return (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => switchStep(s.key)}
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
                          <span>{s.label}</span>
                          {typeof s.count === 'number' && s.count > 0 && (
                            <span className="text-[11px] tabular-nums opacity-60">{s.count}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* STEP 1: Grammar Blocks & Reference Tables (Textbook Chapter Layout) */}
            {currentStep?.key === 'grammar' && (
              <div className="space-y-4">
                {/* Chapter Section Outline TOC for instant visual orientation */}
                {unitContent && unitContent.grammarBlocks.length > 1 && (
                  <div
                    className="rounded-2xl px-4 py-3 space-y-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="text-[11.5px] font-semibold inline-flex items-center gap-1.5" style={{ color: accentVar }}>
                      <ListOrdered className="w-3.5 h-3.5" />
                      <span>本課語法大綱（共 {unitContent.grammarBlocks.length} 節 · 點擊直跳對應專題與列表）</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {unitContent.grammarBlocks.map((gb, i) => {
                        const secExCount = routedExamplesByBlock[i]?.length || 0;
                        const secTblCount = gb.tables?.length || 0;
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => document.getElementById(`tib-sec-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
                            className="px-2.5 py-1 rounded-lg text-[12px] font-medium cursor-pointer transition-colors"
                            style={{
                              backgroundColor: 'var(--bg-card)',
                              color: 'var(--text-primary)',
                              border: '1px solid var(--border-hairline)',
                            }}
                          >
                            <span>{gb.titleZh}</span>
                            {(secTblCount > 0 || secExCount > 0) && (
                              <span className="ml-1.5 text-[10.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                                {secTblCount > 0 ? `${secTblCount}表` : ''}{secTblCount > 0 && secExCount > 0 ? '·' : ''}{secExCount > 0 ? `${secExCount}例` : ''}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {unitContent?.grammarBlocks.map((gb, i) => {
                  const blockExamples = routedExamplesByBlock[i] || [];
                  return (
                    <section
                      id={`tib-sec-${i}`}
                      key={i}
                      className="rounded-2xl p-5 sm:p-6 space-y-4 scroll-mt-24"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        <h2 className="text-[16px] font-semibold m-0 inline-flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                          <Layers className="w-4 h-4 shrink-0" style={{ color: accentVar }} />
                          <span>{gb.titleZh}</span>
                        </h2>
                        <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                          {gb.badge}
                        </span>
                      </div>

                      <TextbookProse text={gb.bodyZh} accentColor={accentVar} />

                      {gb.pills && (
                        <div className="flex flex-wrap gap-1.5">
                          {gb.pills.map((p, pi) => (
                            <span
                              key={pi}
                              className="text-[12px] px-2.5 py-1 rounded-lg script-safe"
                              style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Inline Section Tables placed directly inside the exact grammar point */}
                      {gb.tables && gb.tables.length > 0 && (
                        <div className="space-y-3 pt-1">
                          {gb.tables.map((tbl, ti) => renderGrammarTable(tbl, fontSpec.cssClass, `${i}-tbl-${ti}`))}
                        </div>
                      )}

                      {/* Exact Topic-Matched Textbook Examples for this section */}
                      {blockExamples.length > 0 && (
                        <InlineKnowledgeExamples
                          examples={blockExamples}
                          isTibetan
                          tibetanClass={fontSpec.cssClass}
                          onOpenReader={onOpenReader}
                        />
                      )}
                    </section>
                  );
                })}

                {unitContent?.tables && unitContent.tables.length > 0 && (
                  <div className="space-y-4">
                    {unitContent.tables.map((tbl, ti) => (
                      <div
                        key={ti}
                        className="rounded-2xl p-5 space-y-3 overflow-x-auto"
                        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                      >
                        {renderGrammarTable(tbl, fontSpec.cssClass, `unit-tbl-${ti}`)}
                      </div>
                    ))}
                  </div>
                )}

                {/* Collapsible Full-Corpus Example Browser (prevents double-dumping 50+ examples on the grammar page) */}
                {matchedExamples.length > 0 && (() => {
                  const inlineAssigned = routedExamplesByBlock.reduce((acc, arr) => acc + arr.length, 0);
                  const shouldCollapse = inlineAssigned > 0 && !showFullExampleCorpus;
                  return shouldCollapse ? (
                    <div
                      className="rounded-2xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-3"
                      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                        本課全部 <strong style={{ color: 'var(--text-primary)' }}>{matchedExamples.length} 條原書例句</strong>已按專題歸入上方各節；如需按教材課次全局檢索或開啟雙語速覽表，可展開完整例句庫。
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
                      {inlineAssigned > 0 && (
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
                        unitId={activeUnit.id}
                        examples={matchedExamples}
                        isTibetan
                        scriptKind="tibetan"
                        tibetanClass={fontSpec.cssClass}
                        onOpenReader={onOpenReader}
                      />
                    </div>
                  );
                })()}

                {activeUnit.sourceMappings && activeUnit.sourceMappings.length > 0 && (
                  <SourceMappingPanel
                    unitId={activeUnit.id}
                    unitTitleZh={activeUnit.titleZh}
                    unitTitleEn={activeUnit.titleEn}
                    objectivesZh={activeUnit.objectivesZh}
                    objectivesEn={activeUnit.objectivesEn}
                    sourceMappings={activeUnit.sourceMappings}
                    onOpenReader={onOpenReader}
                  />
                )}
              </div>
            )}

            {/* SPOKEN STEP: Unit Situational Dialogue + Official MST & Samuels Companion Audio */}
            {currentStep?.key === 'dialogue' && scope === 'spoken' && (
              <div className="space-y-5">
                <SpokenDialogueCard unitId={activeUnit.id} fontCssClass={fontSpec.cssClass} />
                <UnitLhasaAudioPanel
                  unitId={activeUnit.id}
                  fontCssClass={fontSpec.cssClass}
                  onOpenReader={onOpenReader}
                />
              </div>
            )}

            {/* UNIT VOCABULARY: Spoken Flashcards + Complete Textbook Unit Word Lists */}
            {currentStep?.key === 'vocab' && (
              <div className="space-y-6">
                {scope === 'spoken' && spokenVocabCount > 0 && (
                  <SpokenVocabAndFlashcards unitId={activeUnit.id} fontCssClass={fontSpec.cssClass} />
                )}
                {matchedVocab.length > 0 && (
                  <TextbookVocabularySection
                    unitId={activeUnit.id}
                    vocab={matchedVocab}
                    isTibetan
                    scriptKind="tibetan"
                    tibetanClass={fontSpec.cssClass}
                    onOpenReader={onOpenReader}
                  />
                )}
              </div>
            )}

            {/* STEP 2 (optional): Annotated Readings */}
            {currentStep?.key === 'readings' && (Boolean(unitContent?.readings?.length) || matchedReadings.length > 0) && (
              <div className="space-y-4">
                {unitContent?.readings && unitContent.readings.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                      <BookOpen className="w-4 h-4" style={{ color: accentVar }} />
                      <span>原典精讀與逐詞標注（上方可隨時切換 6 種書體）</span>
                    </h2>
                    {unitContent.readings.map((r) => (
                      <div key={r.id} className="space-y-2.5">
                        <div className="text-[13.5px] font-semibold">{r.title}</div>
                        <GlossBlock raw={r.rawGloss} scriptMode="both" tibetanClass={fontSpec.cssClass} />
                        {r.noteZh && (
                          <div className="rounded-xl px-4 py-2.5 text-[12.5px]" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                            <strong style={{ color: 'var(--accent)' }}>語法解讀：</strong>
                            <InlineRichText text={r.noteZh} />
                          </div>
                        )}
                        {r.sanskritParallel && (
                          <div className="rounded-xl px-4 py-3 space-y-1" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>
                            <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
                              梵語平行原典（Sanskrit Parallel）
                            </div>
                            <div className="devanagari-text text-[18px]">{r.sanskritParallel.dev}</div>
                            <div className="iast-text text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                              {r.sanskritParallel.iast}
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {matchedReadings.length > 0 && (
                  <TextbookReadingsSection
                    unitId={activeUnit.id}
                    readings={matchedReadings}
                    isTibetan
                    tibetanClass={fontSpec.cssClass}
                    onOpenReader={onOpenReader}
                  />
                )}
              </div>
            )}

            {/* FINAL STEP: Textbook Exercises & Answer Key FIRST, followed by Quick Self-Check Drills */}
            {currentStep?.key === 'drills' && (
              <div className="space-y-6">
                {matchedExercises.length > 0 && (
                  <TextbookExercisesSection
                    unitId={activeUnit.id}
                    exercises={matchedExercises}
                    isTibetan
                    tibetanClass={fontSpec.cssClass}
                    onOpenReader={onOpenReader}
                  />
                )}

                {unitContent?.drills && unitContent.drills.length > 0 && (
                  <div className="space-y-3 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                    <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" style={{ color: accentVar }} />
                      <span>本課快速自測選擇題（{unitContent.drills.length} 題）</span>
                    </h2>
                    {unitContent.drills.map((d, di) => {
                      const picked = drillAnswers[d.id];
                      const isCorrect = picked === d.answer;
                      return (
                        <div
                          key={d.id}
                          className="rounded-2xl p-5 space-y-3"
                          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                        >
                          <div className="text-[14px] font-medium">
                            <span className="font-mono mr-2" style={{ color: accentVar }}>
                              Q{di + 1}.
                            </span>
                            <InlineRichText text={d.promptZh} />
                          </div>
                          {d.stimulusTib && (
                            <div className={`${fontSpec.cssClass} text-[28px] px-3.5 py-2 rounded-lg inline-block`} style={{ backgroundColor: 'var(--bg-subtle)' }}>
                              {d.stimulusTib}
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
                                  className="text-left rounded-xl px-3.5 py-2.5 text-[13.5px] script-safe cursor-pointer transition-all"
                                  style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {picked && (
                            <div className="rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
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

                {/* Objectives Check Card */}
                <div className="rounded-2xl p-4 space-y-2" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div className="text-[12px] font-semibold inline-flex items-center gap-1.5" style={{ color: accentVar }}>
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>本課達成檢核</span>
                  </div>
                  {activeUnit.objectivesZh.map((o, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
                      <span>{o}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Foolproof Guided Step Footer */}
            <footer className="paper-card rounded-[20px] p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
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
                  ) : onBackToSyllabus ? (
                    <button
                      type="button"
                      onClick={onBackToSyllabus}
                      className="soft-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>返回路線</span>
                    </button>
                  ) : null}
                </div>

                <div className="text-[12px] text-center tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {nextStep ? (
                    <span>
                      步驟 {activeStepIndex + 1} / {steps.length}
                    </span>
                  ) : (
                    <span>
                      {drillsTotal > 0
                        ? `已作答 ${drillsAnswered} / ${drillsTotal} 題`
                        : '本課最後一步'}
                    </span>
                  )}
                </div>

                <div>
                  {nextStep ? (
                    <button
                      type="button"
                      onClick={() => switchStep(nextStep.key)}
                      className="primary-cta px-5 py-2.5 text-[13.5px] font-medium inline-flex items-center gap-2 cursor-pointer"
                    >
                      <span>下一步：{nextStep.label}</span>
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
                        {nextTarget
                          ? `完成本課，前往 ${nextTarget.label}`
                          : '完成本階段課程，返回路線'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Subtle Secondary Lesson Switcher */}
              {(prevUnit || (nextStep && nextTarget)) && (
                <div
                  className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11.5px] tabular-nums"
                  style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                >
                  <div>
                    {prevUnit && (
                      <button
                        type="button"
                        onClick={() => selectUnit(prevUnit.id)}
                        className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <ArrowLeft className="w-3 h-3" />
                        <span>上一課：第 {String(prevUnit.unitNumber).padStart(2, '0')} 課</span>
                      </button>
                    )}
                  </div>
                  <div>
                    {nextStep && nextTarget && (
                      <button
                        type="button"
                        onClick={() => selectUnit(nextTarget.unitId, nextTarget.track)}
                        className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <span>直接跳到 {nextTarget.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}
