import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  GraduationCap,
  Sparkles,
  Table2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import { ZH_PHON_UNITS_CONTENT } from '../data/zh_phon_lessons_content';
import { InlineRichText } from './InlineRichText';
import { useUnitTextbookCorpus } from '../utils/textbookCorpusLoader';
import { getUnitLastStep, readLearningProgress, recordStudyCheckpoint } from '../utils/learningProgress';
import {
  TextbookExamplesSection,
  TextbookExercisesSection,
  TextbookVocabularySection,
} from './TextbookMatchedSections';

export type ZhPhonStepKey = 'lecture' | 'tables' | 'vocab' | 'examples' | 'drills';

export function ZhPhonWorkbenchView({
  initialUnitId = 'zh-phon-u01',
  initialStep,
  completedUnits = [],
  onToggleComplete,
  onSelectUnit,
  onBackToSyllabus,
  onOpenStudio,
}: {
  initialUnitId?: string;
  initialStep?: ZhPhonStepKey;
  completedUnits?: string[];
  onToggleComplete?: (unitId: string) => void;
  onSelectUnit?: (unitId: string) => void;
  onBackToSyllabus?: () => void;
  onOpenStudio: () => void;
}) {
  const [selectedUnitId, setSelectedUnitId] = useState<string>(initialUnitId);
  const [activeStep, setActiveStep] = useState<ZhPhonStepKey>(() => {
    if (initialStep) return initialStep;
    const saved = getUnitLastStep(readLearningProgress(), 'zh_phon', initialUnitId);
    if (saved === 'lecture' || saved === 'tables' || saved === 'vocab' || saved === 'examples' || saved === 'drills') {
      return saved;
    }
    return 'lecture';
  });
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const trackUnits = useMemo(
    () => roadmapData.tracks.find((t) => t.id === 'chinese_phonology')?.units || [],
    [],
  );

  const activeUnitIndex = useMemo(() => {
    const idx = trackUnits.findIndex((u) => u.id === selectedUnitId);
    return idx >= 0 ? idx : 0;
  }, [trackUnits, selectedUnitId]);

  const activeUnit = trackUnits[activeUnitIndex] || trackUnits[0];
  const prevUnit = activeUnitIndex > 0 ? trackUnits[activeUnitIndex - 1] : null;
  const nextUnit = activeUnitIndex < trackUnits.length - 1 ? trackUnits[activeUnitIndex + 1] : null;
  const unitContent = activeUnit ? ZH_PHON_UNITS_CONTENT[activeUnit.id] : undefined;
  const { bundle: textbookBundle } = useUnitTextbookCorpus(activeUnit?.id);
  const matchedExamples = textbookBundle.examples;
  const matchedExercises = textbookBundle.exercises;
  const matchedVocab = textbookBundle.vocab || [];
  const isCompleted = activeUnit ? completedSet.has(activeUnit.id) : false;

  const steps = useMemo(() => {
    const arr: Array<{ key: ZhPhonStepKey; label: string; count?: number }> = [
      { key: 'lecture', label: '核心講義', count: unitContent?.blocks.length },
    ];
    if (unitContent?.tables && unitContent.tables.length > 0) {
      arr.push({ key: 'tables', label: '音韻總表', count: unitContent.tables.length });
    }
    if (matchedVocab.length > 0) {
      arr.push({ key: 'vocab', label: '本課字例與術語表', count: matchedVocab.length });
    }
    const totalExamples = (unitContent?.examples?.length || 0) + matchedExamples.length;
    if (totalExamples > 0) {
      arr.push({ key: 'examples', label: '反切與教材例證', count: totalExamples });
    }
    const totalDrills = (unitContent?.drills?.length || 0) + matchedExercises.length;
    if (totalDrills > 0) {
      arr.push({ key: 'drills', label: '課後練習', count: totalDrills });
    }
    return arr;
  }, [unitContent, matchedVocab.length, matchedExamples.length, matchedExercises.length]);

  const activeStepIndex = useMemo(() => {
    const idx = steps.findIndex((s) => s.key === activeStep);
    return idx >= 0 ? idx : 0;
  }, [steps, activeStep]);

  const currentStep = steps[activeStepIndex] || steps[0];
  const prevStep = activeStepIndex > 0 ? steps[activeStepIndex - 1] : null;
  const nextStep = activeStepIndex < steps.length - 1 ? steps[activeStepIndex + 1] : null;

  useEffect(() => {
    if (!activeUnit) return;
    recordStudyCheckpoint({
      pillar: 'zh_phon',
      unitId: activeUnit.id,
      step: currentStep?.key || activeStep,
      stepLabel: currentStep?.label,
      unitNumber: activeUnit.unitNumber,
      unitTitle: activeUnit.titleZh,
    });
  }, [activeUnit?.id, activeUnit?.unitNumber, activeUnit?.titleZh, currentStep?.key, currentStep?.label, activeStep]);

  const selectUnit = (uid: string) => {
    const saved = getUnitLastStep(readLearningProgress(), 'zh_phon', uid);
    const stepKey: ZhPhonStepKey =
      saved === 'lecture' || saved === 'tables' || saved === 'vocab' || saved === 'examples' || saved === 'drills'
        ? saved
        : 'lecture';
    setSelectedUnitId(uid);
    setActiveStep(stepKey);
    onSelectUnit?.(uid);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishLesson = () => {
    if (activeUnit && onToggleComplete && !isCompleted) {
      onToggleComplete(activeUnit.id);
    }
    if (nextUnit) {
      selectUnit(nextUnit.id);
    } else if (onBackToSyllabus) {
      onBackToSyllabus();
    }
  };

  if (!activeUnit || !unitContent) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12 text-center" style={{ color: 'var(--text-muted)' }}>
        找不到漢語音韻學課程內容。
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-8 pt-7 pb-28 space-y-6">
      {/* Top Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {onBackToSyllabus && (
            <button
              type="button"
              onClick={onBackToSyllabus}
              className="ghost-btn px-3 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>漢語音韻學 12 課總覽</span>
            </button>
          )}
          <span className="text-[12px] font-medium" style={{ color: 'var(--phonology)' }}>
            {unitContent.chapterLabel}
          </span>
        </div>

        <button
          type="button"
          onClick={onOpenStudio}
          className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={{ color: 'var(--phonology)' }}
        >
          <Compass className="w-3.5 h-3.5" />
          <span>開啟音韻互動工坊（推演器・206 韻表）</span>
        </button>
      </div>

      {/* 12-Unit Quick Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {trackUnits.map((u) => {
          const active = u.id === activeUnit.id;
          const done = completedSet.has(u.id);
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => selectUnit(u.id)}
              className="pressable px-2.5 py-1.5 rounded-xl text-[12px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer shrink-0"
              style={{
                backgroundColor: active ? 'var(--phonology)' : done ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: active ? '#042f2e' : done ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${active ? 'var(--phonology)' : done ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
              title={u.titleZh}
            >
              <span className="font-mono">{String(u.unitNumber).padStart(2, '0')}</span>
              {done && !active && <CheckCircle2 className="w-3 h-3" />}
            </button>
          );
        })}
      </div>

      {/* Lesson Hero */}
      <header className="paper-card rounded-[24px] p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span
                className="font-mono font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--phonology-soft)', color: 'var(--phonology)' }}
              >
                第 {String(activeUnit.unitNumber).padStart(2, '0')} 課 / 12
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                預計 {activeUnit.estimatedHours} 小時 · {activeUnit.titleEn}
              </span>
            </div>
            <h1 className="apple-heading text-[22px] sm:text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              {activeUnit.titleZh}
            </h1>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {activeUnit.subtitleZh}
            </p>
          </div>

          {onToggleComplete && (
            <button
              type="button"
              onClick={() => onToggleComplete(activeUnit.id)}
              className="pressable px-3.5 py-2 rounded-xl text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              style={{
                backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--bg-subtle)',
                color: isCompleted ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${isCompleted ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              {isCompleted ? <CheckCircle2 className="w-4 h-4" /> : <Circle className="w-4 h-4" />}
              <span>{isCompleted ? '已完成本課' : '標記完成'}</span>
            </button>
          )}
        </div>

        {/* Step Navigation Pills */}
        <div className="flex flex-wrap gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          {steps.map((s, idx) => {
            const active = s.key === currentStep.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setActiveStep(s.key)}
                className="pressable px-3.5 py-1.5 rounded-full text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--phonology-soft)' : 'var(--bg-subtle)',
                  color: active ? 'var(--phonology)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--phonology)' : 'var(--border-hairline)'}`,
                }}
              >
                <span className="font-mono text-[11px] opacity-75">{idx + 1}.</span>
                <span>{s.label}</span>
                {typeof s.count === 'number' && (
                  <span className="text-[11px] opacity-70 tabular-nums">({s.count})</span>
                )}
              </button>
            );
          })}
        </div>
      </header>

      {/* STEP 1: LECTURE BLOCKS */}
      {currentStep.key === 'lecture' && (
        <div className="space-y-5">
          {unitContent.blocks.map((block, idx) => (
            <article key={idx} className="paper-card rounded-[22px] p-6 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {block.titleZh}
                </h2>
                {block.badge && (
                  <span
                    className="text-[11px] font-mono px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    {block.badge}
                  </span>
                )}
              </div>

              <div className="text-[14.5px] leading-[1.85] whitespace-pre-line" style={{ color: 'var(--text-secondary)' }}>
                <InlineRichText text={block.bodyZh} />
              </div>

              {block.pills && block.pills.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {block.pills.map((pill, pi) => (
                    <span
                      key={pi}
                      className="text-[12px] px-2.5 py-1 rounded-lg font-medium"
                      style={{
                        backgroundColor: 'var(--phonology-soft)',
                        color: 'var(--phonology)',
                      }}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      {/* STEP 2: TABLES */}
      {currentStep.key === 'tables' && unitContent.tables && (
        <div className="space-y-5">
          {unitContent.tables.map((tbl, idx) => (
            <section key={idx} className="paper-card rounded-[22px] p-5 sm:p-6 space-y-3.5 overflow-x-auto">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Table2 className="w-4 h-4" style={{ color: 'var(--phonology)' }} />
                  <h2 className="apple-heading text-[17px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                    {tbl.titleZh}
                  </h2>
                </div>
                {tbl.sourceRef && (
                  <span className="text-[11.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {tbl.sourceRef}
                  </span>
                )}
              </div>

              <table className="w-full border-collapse text-[13.5px]">
                <thead>
                  <tr style={{ borderBottom: '1.5px solid var(--border-subtle)' }}>
                    {tbl.headers.map((h, hi) => (
                      <th key={hi} className="text-left py-2.5 px-3 font-semibold" style={{ color: 'var(--phonology)' }}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tbl.rows.map((row, ri) => (
                    <tr
                      key={ri}
                      style={{
                        borderBottom: '1px solid var(--border-hairline)',
                        backgroundColor: ri % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                      }}
                    >
                      {row.map((cell, ci) => (
                        <td
                          key={ci}
                          className={`py-2.5 px-3 align-top leading-relaxed ${ci === 0 ? 'font-medium' : ''}`}
                          style={{ color: ci === 0 ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                        >
                          <InlineRichText text={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          ))}
        </div>
      )}

      {/* STEP 2B: VOCAB / CHARACTER GLOSSARY */}
      {currentStep.key === 'vocab' && matchedVocab.length > 0 && (
        <TextbookVocabularySection
          unitId={activeUnit.id}
          vocab={matchedVocab}
          scriptKind="zh_phon"
        />
      )}

      {/* STEP 3: EXAMPLES */}
      {currentStep.key === 'examples' && (Boolean(unitContent.examples?.length) || matchedExamples.length > 0) && (
        <div className="space-y-5">
          {unitContent.examples?.map((card) => (
            <section key={card.id} className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
              <h2 className="apple-heading text-[17px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                {card.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {card.items.map((it, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl p-4 space-y-1.5"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-[24px] font-bold" style={{ color: 'var(--text-primary)' }}>
                          {it.char}
                        </span>
                        {it.fanqie && (
                          <span className="font-mono text-[12.5px]" style={{ color: 'var(--phonology)' }}>
                            {it.fanqie}
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[14px] font-semibold" style={{ color: 'var(--emerald)' }}>
                        → {it.modern}
                      </span>
                    </div>
                    <div className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {it.mcStatus} · [{it.mcIpa}]
                    </div>
                    <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {it.noteZh}
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                style={{ backgroundColor: 'var(--phonology-soft)', color: 'var(--text-primary)' }}
              >
                <Sparkles className="w-3.5 h-3.5 inline mr-1.5" style={{ color: 'var(--phonology)' }} />
                {card.summaryZh}
              </div>
            </section>
          ))}
          {matchedExamples.length > 0 && (
            <TextbookExamplesSection
              unitId={activeUnit.id}
              examples={matchedExamples}
              scriptKind="zh_phon"
            />
          )}
        </div>
      )}

      {/* STEP 4: DRILLS */}
      {currentStep.key === 'drills' && (Boolean(unitContent.drills?.length) || matchedExercises.length > 0) && (
        <div className="space-y-4">
          {unitContent.drills?.map((d, idx) => {
            const picked = drillAnswers[d.id];
            const isCorrect = picked === d.answer;
            return (
              <section key={d.id} className="paper-card rounded-[22px] p-5 sm:p-6 space-y-3.5">
                <div className="flex items-start gap-2.5">
                  <GraduationCap className="w-4 h-4 mt-1 shrink-0" style={{ color: 'var(--phonology)' }} />
                  <div className="space-y-1.5 flex-1">
                    <div className="text-[15px] font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                      第 {idx + 1} 題：<InlineRichText text={d.promptZh} />
                    </div>
                    {d.stimulus && (
                      <div
                        className="inline-block font-mono text-[15px] font-semibold px-3.5 py-1.5 rounded-xl mt-1"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--phonology)' }}
                      >
                        {d.stimulus}
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  {d.options.map((opt) => {
                    const selected = picked === opt;
                    const rightOpt = opt === d.answer;
                    let bg = 'var(--bg-subtle)';
                    let bd = 'var(--border-hairline)';
                    if (picked) {
                      if (rightOpt) {
                        bg = 'var(--success-soft)';
                        bd = 'var(--success-border)';
                      } else if (selected) {
                        bg = 'var(--vermilion-soft)';
                        bd = 'var(--vermilion)';
                      }
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDrillAnswers((prev) => ({ ...prev, [d.id]: opt }))}
                        className="pressable rounded-xl px-4 py-3 text-left text-[13.5px] cursor-pointer transition-all"
                        style={{ backgroundColor: bg, border: `1px solid ${bd}`, color: 'var(--text-primary)' }}
                      >
                        <InlineRichText text={opt} />
                      </button>
                    );
                  })}
                </div>

                {picked && (
                  <div
                    className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                    style={{
                      backgroundColor: isCorrect ? 'var(--success-soft)' : 'var(--vermilion-soft)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <strong>{isCorrect ? '✓ 回答正確！' : '✕ 再想想：'}</strong>
                    <InlineRichText text={d.explanationZh} />
                  </div>
                )}
              </section>
            );
          })}
          {matchedExercises.length > 0 && (
            <TextbookExercisesSection
              unitId={activeUnit.id}
              exercises={matchedExercises}
              scriptKind="zh_phon"
            />
          )}
        </div>
      )}

      {/* Sticky Bottom 1-Click Progression Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 w-[min(94vw,52rem)]">
        <div
          className="chrome-surface rounded-2xl px-4 py-3 flex items-center justify-between gap-3"
          style={{
            border: '1px solid var(--border-subtle)',
            boxShadow: 'var(--shadow-float)',
          }}
        >
          <button
            type="button"
            onClick={() =>
              prevStep ? setActiveStep(prevStep.key) : prevUnit ? selectUnit(prevUnit.id) : onBackToSyllabus?.()
            }
            className="ghost-btn px-3 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>
              {prevStep ? prevStep.label : prevUnit ? `第 ${prevUnit.unitNumber} 課` : '返回目錄'}
            </span>
          </button>

          <span className="hidden sm:inline text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
            第 {activeUnit.unitNumber} 課 · {currentStep.label}
          </span>

          {nextStep ? (
            <button
              type="button"
              onClick={() => {
                setActiveStep(nextStep.key);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="primary-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>下一步：{nextStep.label}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishLesson}
              className="primary-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>
                {nextUnit
                  ? `完成本課 → 第 ${String(nextUnit.unitNumber).padStart(2, '0')} 課`
                  : '完成全部 12 課漢語音韻學'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
