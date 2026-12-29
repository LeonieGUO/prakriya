import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Flame,
  Grid3X3,
  Layers,
  RotateCcw,
  Sparkles,
  Volume2,
  Wand2,
  XCircle,
} from 'lucide-react';
import type { SandhiRuleItem } from '../data/sanskrit_lessons_content';
import { VOWEL_GRADATION_TABLE } from '../data/sanskrit_lessons_content';
import {
  COMBINER_LEFT_OPTIONS,
  COMBINER_RIGHT_OPTIONS,
  computeCombinerOutcome,
  RULE_VISUAL_ANATOMY,
  SANDHI_CATEGORY_META,
  SANDHI_QUIZ_BANK,
  VOWEL_MATRIX,
  VOWEL_MATRIX_COLS,
  VOWEL_MATRIX_ROWS,
  VOWEL_MECH_META,
  type ColKey,
  type CombinerLeftKey,
  type CombinerRightKey,
  type RowKey,
  type SandhiCategoryKey,
  type VowelMechType,
} from '../data/sandhi_interactive';
import { playSanskritPronunciation } from '../utils/sanskritAudio';

interface InteractiveSandhiLabProps {
  rules: SandhiRuleItem[];
  /** 'full' = Grammar Reference full 4-mode interactive lab; 'lesson' = compact lesson tab view */
  mode?: 'full' | 'lesson';
  /** Optional handler to jump from Lesson tab to the full Grammar Reference Sandhi Lab */
  onOpenFullLab?: () => void;
  title?: string;
  subtitle?: string;
}

type LabTab = 'matrix' | 'cards' | 'quiz' | 'ladder';
type MatrixSubMode = 'vowel' | 'visarga_cons';
type QuizDirection = 'merge' | 'split';

/** Renders an IAST word with the boundary collision substring highlighted in a semantic color pill */
const HighlightedWord: React.FC<{
  parts: [string, string] | [string, string, string];
  role: 'left' | 'right' | 'merge';
  size?: 'sm' | 'md' | 'lg';
}> = ({ parts, role, size = 'md' }) => {
  const colorVar =
    role === 'left' ? 'var(--sandhi-left)' : role === 'right' ? 'var(--sandhi-right)' : 'var(--sandhi-merge)';
  const bgVar =
    role === 'left'
      ? 'var(--sandhi-left-bg)'
      : role === 'right'
        ? 'var(--sandhi-right-bg)'
        : 'var(--sandhi-merge-bg)';
  const textCls = size === 'lg' ? 'text-[17px]' : size === 'sm' ? 'text-[13px]' : 'text-[14.5px]';

  if (parts.length === 2) {
    const [a, b] = parts;
    return (
      <span className={`iast-text font-medium ${textCls}`} style={{ color: 'var(--text-primary)' }}>
        {role === 'left' ? (
          <>
            <span>{a}</span>
            <span
              className="font-bold px-1 py-0.5 rounded mx-[1px]"
              style={{ backgroundColor: bgVar, color: colorVar }}
            >
              {b}
            </span>
          </>
        ) : (
          <>
            <span
              className="font-bold px-1 py-0.5 rounded mx-[1px]"
              style={{ backgroundColor: bgVar, color: colorVar }}
            >
              {a}
            </span>
            <span>{b}</span>
          </>
        )}
      </span>
    );
  }

  const [prefix, merged, suffix] = parts;
  return (
    <span className={`iast-text font-semibold ${textCls}`} style={{ color: 'var(--text-primary)' }}>
      <span>{prefix}</span>
      <span
        className="font-bold px-1.5 py-0.5 rounded mx-[1px]"
        style={{ backgroundColor: bgVar, color: colorVar }}
      >
        {merged}
      </span>
      <span>{suffix}</span>
    </span>
  );
};

export const InteractiveSandhiLab: React.FC<InteractiveSandhiLabProps> = ({
  rules,
  mode = 'full',
  onOpenFullLab,
  title,
  subtitle,
}) => {
  // Full-lab mode tabs
  const [labTab, setLabTab] = useState<LabTab>('matrix');
  const [matrixSubMode, setMatrixSubMode] = useState<MatrixSubMode>('vowel');

  // 2D Vowel Matrix selection & mechanism filter highlight
  const [selRow, setSelRow] = useState<RowKey>('a');
  const [selCol, setSelCol] = useState<ColKey>('i');
  const [highlightMech, setHighlightMech] = useState<VowelMechType | null>(null);

  // Visarga & Consonant Live Combiner state
  const [combLeft, setCombLeft] = useState<CombinerLeftKey>('ah');
  const [combRight, setCombRight] = useState<CombinerRightKey>('short_a');

  // Cards view state
  const [catFilter, setCatFilter] = useState<'all' | SandhiCategoryKey>('all');
  const [selfTestMask, setSelfTestMask] = useState<boolean>(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  // Audio playback indicator
  const [playingKey, setPlayingKey] = useState<string | null>(null);

  // Bidirectional Quiz state
  const [quizDir, setQuizDir] = useState<QuizDirection>('merge');
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState<number>(0);
  const [quizTotal, setQuizTotal] = useState<number>(0);
  const [quizStreak, setQuizStreak] = useState<number>(0);

  const speak = (dev: string, key: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPlayingKey(key);
    playSanskritPronunciation(dev, {
      onEnd: () => setPlayingKey((cur) => (cur === key ? null : cur)),
    });
  };

  const activeCell = VOWEL_MATRIX[selRow][selCol];
  const activeCellMech = VOWEL_MECH_META[activeCell.mech];
  const combinerResult = useMemo(() => computeCombinerOutcome(combLeft, combRight), [combLeft, combRight]);
  const combinerCatMeta = SANDHI_CATEGORY_META[combinerResult.category];

  const filteredRules = useMemo(
    () => (catFilter === 'all' ? rules : rules.filter((r) => r.category === catFilter)),
    [rules, catFilter],
  );

  // Deterministic shuffled choices for current quiz item
  const currentQuiz = SANDHI_QUIZ_BANK[quizIdx % SANDHI_QUIZ_BANK.length];
  const quizChoices = useMemo(() => {
    const q = currentQuiz;
    const raw =
      quizDir === 'merge'
        ? [
            { labelDev: q.resultDev, labelIast: q.resultIast, isCorrect: true },
            ...q.mergeDistractors.map((d) => ({ labelDev: d.dev, labelIast: d.iast, isCorrect: false })),
          ]
        : [
            {
              labelDev: `${q.leftDev} + ${q.rightDev}`,
              labelIast: `${q.leftIast} + ${q.rightIast}`,
              isCorrect: true,
            },
            ...q.splitDistractors.map((d) => ({
              labelDev: `${d.leftDev} + ${d.rightDev}`,
              labelIast: `${d.leftIast} + ${d.rightIast}`,
              isCorrect: false,
            })),
          ];
    // Deterministic permutation based on quizIdx + quizDir so answer position varies evenly
    const shift = (quizIdx * 3 + (quizDir === 'split' ? 2 : 1)) % raw.length;
    return [...raw.slice(shift), ...raw.slice(0, shift)];
  }, [currentQuiz, quizDir, quizIdx]);

  const handleChooseQuiz = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    setQuizTotal((t) => t + 1);
    if (quizChoices[idx].isCorrect) {
      setQuizCorrect((c) => c + 1);
      setQuizStreak((s) => s + 1);
    } else {
      setQuizStreak(0);
    }
  };

  const nextQuiz = () => {
    setSelectedChoice(null);
    setQuizIdx((i) => (i + 1) % SANDHI_QUIZ_BANK.length);
  };

  const toggleMaskReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  /* ── Shared Color Legend Strip ── */
  const renderColorLegend = () => (
    <div
      className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl text-[12px]"
      style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
    >
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
          顏色圖例：
        </span>
        <span
          className="px-2 py-0.5 rounded font-semibold"
          style={{ backgroundColor: 'var(--sandhi-left-bg)', color: 'var(--sandhi-left)' }}
        >
          前詞尾音
        </span>
        <span style={{ color: 'var(--text-muted)' }}>+</span>
        <span
          className="px-2 py-0.5 rounded font-semibold"
          style={{ backgroundColor: 'var(--sandhi-right-bg)', color: 'var(--sandhi-right)' }}
        >
          後詞首音
        </span>
        <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
        <span
          className="px-2 py-0.5 rounded font-semibold"
          style={{ backgroundColor: 'var(--sandhi-merge-bg)', color: 'var(--sandhi-merge)' }}
        >
          融合新音
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {(['vowel', 'visarga', 'retroflexion', 'consonant'] as SandhiCategoryKey[]).map((k) => {
          const m = SANDHI_CATEGORY_META[k];
          return (
            <span
              key={k}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium"
              style={{ backgroundColor: m.bgVar, color: m.colorVar, border: `1px solid ${m.borderVar}` }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: m.colorVar }} />
              {m.labelZh}
            </span>
          );
        })}
      </div>
    </div>
  );

  /* ── Shared Color-Coded Rule Cards Grid ── */
  const renderRuleCards = (list: SandhiRuleItem[], singleCol = false) => (
    <div className={singleCol ? 'space-y-3' : 'grid grid-cols-1 md:grid-cols-2 gap-3.5'}>
      {list.map((rule) => {
        const meta = SANDHI_CATEGORY_META[rule.category];
        const anatomy = RULE_VISUAL_ANATOMY[rule.id];
        const isHidden = selfTestMask && !revealedIds[rule.id];
        const isExpanded = mode === 'full' || Boolean(expandedIds[rule.id]);

        return (
          <div
            key={rule.id}
            onClick={() => (selfTestMask ? toggleMaskReveal(rule.id) : toggleExpand(rule.id))}
            className="rounded-xl p-4 space-y-2.5 cursor-pointer transition-all"
            style={{
              backgroundColor: 'var(--bg-subtle)',
              border: `1px solid ${meta.borderVar}`,
              borderLeftWidth: '4px',
              borderLeftColor: meta.colorVar,
            }}
          >
            {/* Top Meta Row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: meta.bgVar, color: meta.colorVar }}
                >
                  {meta.labelZh}
                </span>
                <span
                  className="font-mono text-[11.5px] font-semibold px-2 py-0.5 rounded"
                  style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                >
                  {rule.formula}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => speak(rule.resultDev, `card-${rule.id}`, e)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11.5px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: playingKey === `card-${rule.id}` ? meta.bgVar : 'var(--bg-elevated)',
                  color: playingKey === `card-${rule.id}` ? meta.colorVar : 'var(--text-secondary)',
                  border: `1px solid ${playingKey === `card-${rule.id}` ? meta.borderVar : 'var(--border-hairline)'}`,
                }}
                title="聆聽連音結果發音"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>朗讀</span>
              </button>
            </div>

            {/* Title */}
            <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
              {rule.titleZh}
            </div>

            {/* Color-Highlighted Collision Visual Box */}
            <div
              className="rounded-lg px-3 py-2.5 flex flex-wrap items-center gap-2.5"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="flex items-center gap-1.5">
                <span className="script-safe text-[17px]">{rule.leftDev}</span>
                {anatomy ? (
                  <HighlightedWord parts={anatomy.leftParts} role="left" size="sm" />
                ) : (
                  <span className="iast-text text-[13px]" style={{ color: 'var(--sandhi-left)' }}>
                    {rule.leftIast}
                  </span>
                )}
              </div>

              <span className="font-bold text-[14px]" style={{ color: 'var(--text-muted)' }}>
                +
              </span>

              <div className="flex items-center gap-1.5">
                <span className="script-safe text-[17px]">{rule.rightDev}</span>
                {anatomy ? (
                  <HighlightedWord parts={anatomy.rightParts} role="right" size="sm" />
                ) : (
                  <span className="iast-text text-[13px]" style={{ color: 'var(--sandhi-right)' }}>
                    {rule.rightIast}
                  </span>
                )}
              </div>

              <ArrowRight className="w-4 h-4 shrink-0" style={{ color: meta.colorVar }} />

              {isHidden ? (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-semibold"
                  style={{
                    backgroundColor: meta.bgVar,
                    color: meta.colorVar,
                    border: `1px dashed ${meta.borderVar}`,
                  }}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>點擊揭曉連音結果</span>
                </span>
              ) : (
                <div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg"
                  style={{ backgroundColor: meta.bgVar, border: `1px solid ${meta.borderVar}` }}
                >
                  <span className="script-safe text-[17px] font-semibold" style={{ color: meta.colorVar }}>
                    {rule.resultDev}
                  </span>
                  {anatomy ? (
                    <HighlightedWord parts={anatomy.resParts} role="merge" size="sm" />
                  ) : (
                    <span className="iast-text text-[13px] font-semibold" style={{ color: meta.colorVar }}>
                      {rule.resultIast}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* 1-Line Memory Hook (口訣) */}
            {anatomy && !isHidden && (
              <div
                className="flex items-start gap-1.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium"
                style={{ backgroundColor: meta.bgVar, color: meta.colorVar }}
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>口訣：{anatomy.mnemonicZh}</span>
              </div>
            )}

            {/* Detailed Note */}
            {isExpanded && !isHidden && (
              <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                {rule.noteZh}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );

  /* =========================================================================
     LESSON MODE (Compact focused lab inside LessonWorkbenchView)
     ========================================================================= */
  if (mode === 'lesson') {
    return (
      <div className="paper-card rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div>
            <h2 className="text-[16px] font-semibold m-0">{title || '本課連音規則練習（Sandhi）'}</h2>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {subtitle || '用三色直接看懂「哪兩個音相撞 → 變成什麼新音」，可開啟自測遮罩記憶'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setSelfTestMask((v) => !v);
                setRevealedIds({});
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: selfTestMask ? 'var(--sandhi-vowel-bg)' : 'var(--bg-subtle)',
                color: selfTestMask ? 'var(--sandhi-vowel)' : 'var(--text-secondary)',
                border: `1px solid ${selfTestMask ? 'var(--sandhi-vowel-bd)' : 'var(--border-hairline)'}`,
              }}
            >
              {selfTestMask ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{selfTestMask ? '關閉自測遮罩' : '自測遮罩模式'}</span>
            </button>
            {onOpenFullLab && (
              <button
                type="button"
                onClick={onOpenFullLab}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--cta-bg)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-accent)',
                }}
              >
                <Grid3X3 className="w-3.5 h-3.5" />
                <span>打開彩色連音矩陣與測驗 →</span>
              </button>
            )}
          </div>
        </div>

        {renderColorLegend()}
        {renderRuleCards(rules, true)}
      </div>
    );
  }

  /* =========================================================================
     FULL INTERACTIVE LAB MODE (Grammar Reference -> Sandhi Tab)
     ========================================================================= */
  return (
    <div className="space-y-5">
      {/* Header + 4 Interactive Mode Switcher */}
      <div className="paper-card rounded-xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-[17px] font-semibold m-0">互動彩色連音實驗室（Sandhi Lab）</h2>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              用顏色區塊秒懂 5 大元音連音規律、即時模擬止聲／輔音碰撞、再用雙向測驗（合併＋拆詞）鞏固記憶
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'matrix', label: '互動碰撞矩陣', icon: Grid3X3 },
                { key: 'cards', label: `彩色口訣卡 (${rules.length})`, icon: Sparkles },
                { key: 'quiz', label: '雙向闖關測驗', icon: Wand2 },
                { key: 'ladder', label: '元音音階階梯', icon: Layers },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = labTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setLabTab(item.key)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? 'var(--primary-bg)' : 'var(--bg-subtle)',
                    color: active ? 'var(--primary-fg)' : 'var(--text-secondary)',
                    border: `1px solid ${active ? 'var(--primary-bg)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {renderColorLegend()}
      </div>

      {/* ─────────────────────────────────────────────────────────────────
          MODE 1: INTERACTIVE COLLISION MATRIX & LIVE COMBINER
         ───────────────────────────────────────────────────────────────── */}
      {labTab === 'matrix' && (
        <div className="space-y-5">
          {/* Sub-toggle: Vowel Matrix vs Visarga/Consonant Live Combiner */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setMatrixSubMode('vowel')}
              className="px-3.5 py-2 rounded-xl text-[13px] font-semibold cursor-pointer transition-all"
              style={{
                backgroundColor: matrixSubMode === 'vowel' ? 'var(--sandhi-vowel-bg)' : 'var(--bg-card)',
                color: matrixSubMode === 'vowel' ? 'var(--sandhi-vowel)' : 'var(--text-secondary)',
                border: `1px solid ${matrixSubMode === 'vowel' ? 'var(--sandhi-vowel-bd)' : 'var(--border-hairline)'}`,
              }}
            >
              ① 元音連音 5 色速查矩陣（Svara）
            </button>
            <button
              type="button"
              onClick={() => setMatrixSubMode('visarga_cons')}
              className="px-3.5 py-2 rounded-xl text-[13px] font-semibold cursor-pointer transition-all"
              style={{
                backgroundColor: matrixSubMode === 'visarga_cons' ? 'var(--sandhi-visarga-bg)' : 'var(--bg-card)',
                color: matrixSubMode === 'visarga_cons' ? 'var(--sandhi-visarga)' : 'var(--text-secondary)',
                border: `1px solid ${matrixSubMode === 'visarga_cons' ? 'var(--sandhi-visarga-bd)' : 'var(--border-hairline)'}`,
              }}
            >
              ② 止聲（-ḥ）與輔音（-t/-m/-k）即時碰撞器
            </button>
          </div>

          {matrixSubMode === 'vowel' && (
            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-5">
              {/* 5 Color Mechanism Filter Pills (Hover or click to spotlight the visual pattern!) */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    不用死背 56 格！先看這 5 大色塊規律（點擊色塊可單獨亮顯）：
                  </div>
                  {highlightMech && (
                    <button
                      type="button"
                      onClick={() => setHighlightMech(null)}
                      className="text-[12px] px-2 py-0.5 rounded cursor-pointer"
                      style={{ color: 'var(--accent)', backgroundColor: 'var(--accent-soft)' }}
                    >
                      顯示全部 5 色
                    </button>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(Object.keys(VOWEL_MECH_META) as VowelMechType[]).map((mk) => {
                    const m = VOWEL_MECH_META[mk];
                    const isActive = highlightMech === mk;
                    return (
                      <button
                        key={mk}
                        type="button"
                        onClick={() => setHighlightMech((cur) => (cur === mk ? null : mk))}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
                        style={{
                          backgroundColor: m.bgVar,
                          color: m.colorVar,
                          border: `1.5px solid ${isActive ? m.colorVar : 'transparent'}`,
                          opacity: highlightMech && !isActive ? 0.45 : 1,
                        }}
                      >
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: m.colorVar }} />
                        <span>{m.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
                {highlightMech && (
                  <div
                    className="px-3 py-2 rounded-lg text-[12.5px] font-medium"
                    style={{
                      backgroundColor: VOWEL_MECH_META[highlightMech].bgVar,
                      color: VOWEL_MECH_META[highlightMech].colorVar,
                    }}
                  >
                    💡 {VOWEL_MECH_META[highlightMech].mnemonicZh}
                  </div>
                )}
              </div>

              {/* Live Collision Stage (Selected Cell Breakdown) */}
              <div
                className="rounded-xl p-4 sm:p-5 space-y-3"
                style={{
                  backgroundColor: activeCellMech.bgVar,
                  border: `1.5px solid ${activeCellMech.colorVar}`,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[12px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--bg-elevated)', color: activeCellMech.colorVar }}
                  >
                    {activeCellMech.labelZh}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => speak(activeCell.resultDev, `matrix-${selRow}-${selCol}`, e)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: activeCellMech.colorVar,
                      border: `1px solid ${activeCellMech.colorVar}`,
                    }}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>聽連音發音：{activeCell.resultDev}</span>
                  </button>
                </div>

                {/* Big Visual Equation */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="px-3 py-2 rounded-xl flex items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="script-safe text-[20px]">{activeCell.leftDev}</span>
                    <HighlightedWord parts={activeCell.leftParts} role="left" size="md" />
                  </div>
                  <span className="text-[18px] font-bold" style={{ color: 'var(--text-muted)' }}>
                    +
                  </span>
                  <div
                    className="px-3 py-2 rounded-xl flex items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="script-safe text-[20px]">{activeCell.rightDev}</span>
                    <HighlightedWord parts={activeCell.rightParts} role="right" size="md" />
                  </div>
                  <ArrowRight className="w-5 h-5" style={{ color: activeCellMech.colorVar }} />
                  <div
                    className="px-3.5 py-2 rounded-xl flex items-center gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: `1.5px solid ${activeCellMech.colorVar}`,
                    }}
                  >
                    <span className="script-safe text-[22px] font-bold" style={{ color: activeCellMech.colorVar }}>
                      {activeCell.resultDev}
                    </span>
                    <HighlightedWord parts={activeCell.resParts} role="merge" size="lg" />
                  </div>
                  <span className="text-[13px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                    「{activeCell.glossZh}」
                  </span>
                </div>

                <div className="text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  💡 {activeCell.tipZh}
                </div>
              </div>

              {/* 8 × 7 Color-Clustered Matrix Table */}
              <div className="overflow-x-auto">
                <table className="w-full border-collapse min-w-[640px] text-center">
                  <thead>
                    <tr>
                      <th
                        className="p-2 text-[11.5px] font-semibold text-left rounded-tl-lg"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                      >
                        前詞尾 ↓ ＋ 後詞首 →
                      </th>
                      {VOWEL_MATRIX_COLS.map((c) => (
                        <th
                          key={c.key}
                          className="p-2 text-[12px] font-bold"
                          style={{
                            backgroundColor: selCol === c.key ? 'var(--sandhi-right-bg)' : 'var(--bg-subtle)',
                            color: selCol === c.key ? 'var(--sandhi-right)' : 'var(--text-secondary)',
                          }}
                        >
                          <div className="iast-text">{c.label}</div>
                          <div className="script-safe text-[11px] font-normal opacity-75">{c.dev}</div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {VOWEL_MATRIX_ROWS.map((r) => (
                      <tr key={r.key}>
                        <th
                          className="p-2 text-left text-[12px] font-bold whitespace-nowrap"
                          style={{
                            backgroundColor: selRow === r.key ? 'var(--sandhi-left-bg)' : 'var(--bg-subtle)',
                            color: selRow === r.key ? 'var(--sandhi-left)' : 'var(--text-secondary)',
                            borderTop: '1px solid var(--border-hairline)',
                          }}
                        >
                          <span className="iast-text">{r.label}</span>
                          <span className="script-safe text-[11px] font-normal opacity-70 ml-1.5">{r.dev}</span>
                        </th>
                        {VOWEL_MATRIX_COLS.map((c) => {
                          const cell = VOWEL_MATRIX[r.key][c.key];
                          const m = VOWEL_MECH_META[cell.mech];
                          const isSelected = selRow === r.key && selCol === c.key;
                          const isDimmed = highlightMech !== null && highlightMech !== cell.mech;

                          return (
                            <td
                              key={c.key}
                              className="p-1"
                              style={{ borderTop: '1px solid var(--border-hairline)' }}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelRow(r.key);
                                  setSelCol(c.key);
                                }}
                                className="w-full py-2 px-1.5 rounded-lg cursor-pointer transition-all font-mono text-[13.5px] font-bold"
                                style={{
                                  backgroundColor: m.bgVar,
                                  color: m.colorVar,
                                  border: isSelected ? `2px solid ${m.colorVar}` : '1px solid transparent',
                                  transform: isSelected ? 'scale(1.05)' : undefined,
                                  opacity: isDimmed ? 0.22 : 1,
                                  boxShadow: isSelected ? `0 0 0 2px ${m.bgVar}` : undefined,
                                }}
                                title={`${r.label} + ${c.label} → ${cell.result} (${cell.leftDev} + ${cell.rightDev} → ${cell.resultDev})`}
                              >
                                {cell.result}
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ── Interactive Visarga (-ḥ) & Consonant (-t / -m / -k) Live Combiner ── */}
          {matrixSubMode === 'visarga_cons' && (
            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-5">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {/* Step 1: Pick Left Ending */}
                <div className="space-y-2">
                  <div className="text-[12.5px] font-bold flex items-center gap-1.5" style={{ color: 'var(--sandhi-left)' }}>
                    <span
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px]"
                      style={{ backgroundColor: 'var(--sandhi-left-bg)' }}
                    >
                      1
                    </span>
                    <span>點選前詞結尾（止聲或輔音）</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {COMBINER_LEFT_OPTIONS.map((opt) => {
                      const active = combLeft === opt.key;
                      const cm = SANDHI_CATEGORY_META[opt.category];
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setCombLeft(opt.key)}
                          className="p-2.5 rounded-xl text-left cursor-pointer transition-all"
                          style={{
                            backgroundColor: active ? cm.bgVar : 'var(--bg-subtle)',
                            border: `1.5px solid ${active ? cm.colorVar : 'var(--border-hairline)'}`,
                          }}
                        >
                          <div
                            className="font-mono text-[13.5px] font-bold"
                            style={{ color: active ? cm.colorVar : 'var(--text-primary)' }}
                          >
                            {opt.label}
                          </div>
                          <div className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Pick Right Sound */}
                <div className="space-y-2">
                  <div className="text-[12.5px] font-bold flex items-center gap-1.5" style={{ color: 'var(--sandhi-right)' }}>
                    <span
                      className="w-5 h-5 rounded-full inline-flex items-center justify-center text-[11px]"
                      style={{ backgroundColor: 'var(--sandhi-right-bg)' }}
                    >
                      2
                    </span>
                    <span>點選後詞開頭的音類</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {COMBINER_RIGHT_OPTIONS.map((opt) => {
                      const active = combRight === opt.key;
                      const groupColor =
                        opt.group === 'vowel'
                          ? 'var(--sandhi-vowel)'
                          : opt.group === 'voiced'
                            ? 'var(--sandhi-visarga)'
                            : 'var(--sandhi-retro)';
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setCombRight(opt.key)}
                          className="p-2 rounded-xl text-left cursor-pointer transition-all"
                          style={{
                            backgroundColor: active ? 'var(--sandhi-right-bg)' : 'var(--bg-subtle)',
                            border: `1.5px solid ${active ? 'var(--sandhi-right)' : 'var(--border-hairline)'}`,
                          }}
                        >
                          <div className="flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: groupColor }} />
                            <span
                              className="text-[12.5px] font-bold truncate"
                              style={{ color: active ? 'var(--sandhi-right)' : 'var(--text-primary)' }}
                            >
                              {opt.label}
                            </span>
                          </div>
                          <div className="text-[10.5px] font-mono mt-0.5 truncate" style={{ color: 'var(--text-muted)' }}>
                            {opt.sub}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live 3-Step Transformation Stage */}
              <div
                className="rounded-xl p-5 space-y-3.5"
                style={{
                  backgroundColor: combinerCatMeta.bgVar,
                  border: `1.5px solid ${combinerCatMeta.colorVar}`,
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: combinerCatMeta.colorVar }}
                    >
                      {combinerCatMeta.labelZh}
                    </span>
                    <span
                      className="font-mono text-[13px] font-bold px-2.5 py-0.5 rounded-lg"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                    >
                      {combinerResult.formula}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => speak(combinerResult.resultDev, `comb-${combLeft}-${combRight}`, e)}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[12px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      color: combinerCatMeta.colorVar,
                      border: `1px solid ${combinerCatMeta.colorVar}`,
                    }}
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>朗讀：{combinerResult.resultDev}</span>
                  </button>
                </div>

                {/* Animated-style 3-box visual pipeline */}
                <div className="flex flex-wrap items-center gap-3">
                  <div
                    className="px-3.5 py-2.5 rounded-xl flex items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="script-safe text-[20px]">{combinerResult.leftDev}</span>
                    <HighlightedWord parts={combinerResult.leftParts} role="left" size="md" />
                  </div>
                  <span className="text-[18px] font-bold" style={{ color: 'var(--text-muted)' }}>
                    +
                  </span>
                  <div
                    className="px-3.5 py-2.5 rounded-xl flex items-center gap-2"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="script-safe text-[20px]">{combinerResult.rightDev}</span>
                    <HighlightedWord parts={combinerResult.rightParts} role="right" size="md" />
                  </div>
                  <ArrowRight className="w-5 h-5" style={{ color: combinerCatMeta.colorVar }} />
                  <div
                    className="px-4 py-2.5 rounded-xl flex items-center gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      border: `1.5px solid ${combinerCatMeta.colorVar}`,
                    }}
                  >
                    <span className="script-safe text-[22px] font-bold" style={{ color: combinerCatMeta.colorVar }}>
                      {combinerResult.resultDev}
                    </span>
                    <HighlightedWord parts={combinerResult.resParts} role="merge" size="lg" />
                  </div>
                </div>

                <div className="space-y-1.5 text-[13px]">
                  <div style={{ color: 'var(--text-primary)' }}>
                    <span className="font-semibold">音變機制：</span>
                    {combinerResult.stepZh}
                  </div>
                  <div className="font-semibold" style={{ color: combinerCatMeta.colorVar }}>
                    💡 記憶口訣：{combinerResult.mnemonicZh}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────
          MODE 2: COLOR-CODED RULE CARDS + SELF-TEST MASK
         ───────────────────────────────────────────────────────────────── */}
      {labTab === 'cards' && (
        <div className="paper-card rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setCatFilter('all')}
                className="px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: catFilter === 'all' ? 'var(--primary-bg)' : 'var(--bg-subtle)',
                  color: catFilter === 'all' ? 'var(--primary-fg)' : 'var(--text-secondary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                全部 ({rules.length})
              </button>
              {(['vowel', 'visarga', 'retroflexion', 'consonant'] as SandhiCategoryKey[]).map((k) => {
                const m = SANDHI_CATEGORY_META[k];
                const cnt = rules.filter((r) => r.category === k).length;
                const active = catFilter === k;
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setCatFilter(k)}
                    className="px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer transition-all"
                    style={{
                      backgroundColor: active ? m.bgVar : 'var(--bg-subtle)',
                      color: active ? m.colorVar : 'var(--text-secondary)',
                      border: `1.5px solid ${active ? m.colorVar : 'var(--border-hairline)'}`,
                    }}
                  >
                    {m.labelZh} ({cnt})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelfTestMask((v) => !v);
                setRevealedIds({});
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-semibold cursor-pointer"
              style={{
                backgroundColor: selfTestMask ? 'var(--sandhi-vowel-bg)' : 'var(--bg-subtle)',
                color: selfTestMask ? 'var(--sandhi-vowel)' : 'var(--text-secondary)',
                border: `1px solid ${selfTestMask ? 'var(--sandhi-vowel-bd)' : 'var(--border-hairline)'}`,
              }}
            >
              {selfTestMask ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{selfTestMask ? '自測遮罩開啟中（點卡片揭曉）' : '開啟自測遮罩模式'}</span>
            </button>
          </div>

          {catFilter !== 'all' && (
            <div
              className="px-3.5 py-2 rounded-xl text-[12.5px] font-medium"
              style={{
                backgroundColor: SANDHI_CATEGORY_META[catFilter].bgVar,
                color: SANDHI_CATEGORY_META[catFilter].colorVar,
              }}
            >
              {SANDHI_CATEGORY_META[catFilter].sanskritLabel}：{SANDHI_CATEGORY_META[catFilter].taglineZh}
            </div>
          )}

          {renderRuleCards(filteredRules)}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────
          MODE 3: BIDIRECTIONAL QUIZ (FORWARD MERGE + REVERSE PADACCHEDA)
         ───────────────────────────────────────────────────────────────── */}
      {labTab === 'quiz' && (
        <div className="paper-card rounded-xl p-5 sm:p-6 space-y-5">
          {/* Quiz Controls & Score Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setQuizDir('merge');
                  setSelectedChoice(null);
                }}
                className="px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: quizDir === 'merge' ? 'var(--sandhi-vowel-bg)' : 'var(--bg-subtle)',
                  color: quizDir === 'merge' ? 'var(--sandhi-vowel)' : 'var(--text-secondary)',
                  border: `1.5px solid ${quizDir === 'merge' ? 'var(--sandhi-vowel)' : 'var(--border-hairline)'}`,
                }}
              >
                正向合併（A + B → ?）
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuizDir('split');
                  setSelectedChoice(null);
                }}
                className="px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: quizDir === 'split' ? 'var(--sandhi-visarga-bg)' : 'var(--bg-subtle)',
                  color: quizDir === 'split' ? 'var(--sandhi-visarga)' : 'var(--text-secondary)',
                  border: `1.5px solid ${quizDir === 'split' ? 'var(--sandhi-visarga)' : 'var(--border-hairline)'}`,
                }}
              >
                反向拆詞 Padaccheda（合詞 → ? + ?）
              </button>
            </div>

            <div className="flex items-center gap-3 text-[12.5px] font-mono">
              <span style={{ color: 'var(--text-secondary)' }}>
                答對 {quizCorrect} / {quizTotal}
              </span>
              {quizStreak >= 2 && (
                <span
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-bold"
                  style={{ backgroundColor: 'var(--sandhi-vowel-bg)', color: 'var(--sandhi-vowel)' }}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>{quizStreak} 連勝</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => {
                  setQuizIdx(0);
                  setSelectedChoice(null);
                  setQuizCorrect(0);
                  setQuizTotal(0);
                  setQuizStreak(0);
                }}
                className="p-1.5 rounded-lg cursor-pointer"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                title="重置測驗計分"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Question Prompt Box */}
          {(() => {
            const qCat = SANDHI_CATEGORY_META[currentQuiz.category];
            return (
              <div
                className="rounded-2xl p-5 sm:p-6 text-center space-y-3"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: `1.5px solid ${qCat.borderVar}`,
                }}
              >
                <div className="flex items-center justify-center gap-2">
                  <span
                    className="text-[11.5px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{ backgroundColor: qCat.bgVar, color: qCat.colorVar }}
                  >
                    {qCat.labelZh} · 第 {(quizIdx % SANDHI_QUIZ_BANK.length) + 1} / {SANDHI_QUIZ_BANK.length} 題
                  </span>
                  <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                    {quizDir === 'merge' ? '請選出正確連音結果' : '請還原連音前的兩個原始詞（Padaccheda）'}
                  </span>
                </div>

                {quizDir === 'merge' ? (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <span
                      className="px-3.5 py-2 rounded-xl script-safe text-[24px] font-semibold"
                      style={{ backgroundColor: 'var(--sandhi-left-bg)', color: 'var(--sandhi-left)' }}
                    >
                      {currentQuiz.leftDev}
                      <span className="iast-text text-[14px] ml-2 font-normal opacity-85">{currentQuiz.leftIast}</span>
                    </span>
                    <span className="text-[22px] font-bold" style={{ color: 'var(--text-muted)' }}>
                      +
                    </span>
                    <span
                      className="px-3.5 py-2 rounded-xl script-safe text-[24px] font-semibold"
                      style={{ backgroundColor: 'var(--sandhi-right-bg)', color: 'var(--sandhi-right)' }}
                    >
                      {currentQuiz.rightDev}
                      <span className="iast-text text-[14px] ml-2 font-normal opacity-85">{currentQuiz.rightIast}</span>
                    </span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <span
                      className="px-5 py-2.5 rounded-xl script-safe text-[28px] font-bold"
                      style={{ backgroundColor: 'var(--sandhi-merge-bg)', color: 'var(--sandhi-merge)' }}
                    >
                      {currentQuiz.resultDev}
                      <span className="iast-text text-[16px] ml-2.5 font-medium opacity-90">{currentQuiz.resultIast}</span>
                    </span>
                    <button
                      type="button"
                      onClick={(e) => speak(currentQuiz.resultDev, `quiz-q-${currentQuiz.id}`, e)}
                      className="p-2.5 rounded-xl cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent)', border: '1px solid var(--border-subtle)' }}
                      title="聽合詞發音"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* 4 Choices */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {quizChoices.map((ch, idx) => {
              const picked = selectedChoice === idx;
              const showStatus = selectedChoice !== null;
              let borderColor = 'var(--border-hairline)';
              let bgColor = 'var(--bg-subtle)';
              if (showStatus && ch.isCorrect) {
                borderColor = 'var(--sandhi-visarga)';
                bgColor = 'var(--sandhi-visarga-bg)';
              } else if (showStatus && picked && !ch.isCorrect) {
                borderColor = 'var(--sandhi-retro)';
                bgColor = 'var(--sandhi-retro-bg)';
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={showStatus}
                  onClick={() => handleChooseQuiz(idx)}
                  className="p-4 rounded-xl text-left cursor-pointer transition-all flex items-center justify-between gap-2 disabled:cursor-default"
                  style={{ backgroundColor: bgColor, border: `1.5px solid ${borderColor}` }}
                >
                  <div>
                    <div className="script-safe text-[19px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {ch.labelDev}
                    </div>
                    <div className="iast-text text-[13.5px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {ch.labelIast}
                    </div>
                  </div>
                  {showStatus && ch.isCorrect && (
                    <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: 'var(--sandhi-visarga)' }} />
                  )}
                  {showStatus && picked && !ch.isCorrect && (
                    <XCircle className="w-5 h-5 shrink-0" style={{ color: 'var(--sandhi-retro)' }} />
                  )}
                </button>
              );
            })}
          </div>

          {/* Instant Feedback & Next Button */}
          {selectedChoice !== null && (
            <div
              className="rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
              style={{
                backgroundColor: quizChoices[selectedChoice].isCorrect
                  ? 'var(--sandhi-visarga-bg)'
                  : 'var(--sandhi-retro-bg)',
                border: `1px solid ${
                  quizChoices[selectedChoice].isCorrect ? 'var(--sandhi-visarga-bd)' : 'var(--sandhi-retro-bd)'
                }`,
              }}
            >
              <div className="space-y-1">
                <div
                  className="text-[13.5px] font-bold"
                  style={{
                    color: quizChoices[selectedChoice].isCorrect
                      ? 'var(--sandhi-visarga)'
                      : 'var(--sandhi-retro)',
                  }}
                >
                  {quizChoices[selectedChoice].isCorrect ? '✓ 正確！' : '✕ 再記一下這條口訣：'}
                </div>
                <div className="text-[13px]" style={{ color: 'var(--text-primary)' }}>
                  {currentQuiz.explanationZh}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => speak(currentQuiz.resultDev, `quiz-ans-${currentQuiz.id}`, e)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-medium cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)' }}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>聽發音</span>
                </button>
                <button
                  type="button"
                  onClick={nextQuiz}
                  className="primary-cta px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>下一題</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─────────────────────────────────────────────────────────────────
          MODE 4: VISUAL COLOR-STEPPED VOWEL GRADATION LADDER
         ───────────────────────────────────────────────────────────────── */}
      {labTab === 'ladder' && (
        <div className="paper-card rounded-xl p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-[16px] font-semibold m-0">元音強化階梯（Simple → Guṇa → Vṛddhi → Yaṇ）</h3>
            <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
              把元音想像成「加一層 a 就升一級」的樓梯：i → (+a) e → (+a) ai；u → (+a) o → (+a) au；點擊音符即可聽發音
            </p>
          </div>

          <div className="space-y-2.5">
            {VOWEL_GRADATION_TABLE.map((row) => {
              const firstSimpleDev = row.simple.split(' ')[0];
              const firstGunaDev = row.guna.split(' ')[0];
              const firstVrddhiDev = row.vrddhi.split(' ')[0];
              return (
                <div
                  key={row.series}
                  className="rounded-xl p-3.5 grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="md:col-span-2 font-bold text-[13.5px]" style={{ color: 'var(--text-primary)' }}>
                    {row.series}
                  </div>

                  {/* Step 0: Simple */}
                  <button
                    type="button"
                    onClick={() => speak(firstSimpleDev, `lad-s-${row.series}`)}
                    className="md:col-span-2 px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-wide" style={{ color: 'var(--text-muted)' }}>
                      基底 Simple
                    </div>
                    <div className="script-safe text-[15px] font-semibold mt-0.5">{row.simple}</div>
                  </button>

                  {/* Step 1: Guna */}
                  <button
                    type="button"
                    onClick={() => speak(firstGunaDev, `lad-g-${row.series}`)}
                    className="md:col-span-2 px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{
                      backgroundColor: 'var(--sandhi-guna-bg)',
                      border: '1px solid var(--sandhi-guna)',
                    }}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wide" style={{ color: 'var(--sandhi-guna)' }}>
                      +a → Guṇa
                    </div>
                    <div className="script-safe text-[15px] font-bold mt-0.5" style={{ color: 'var(--sandhi-guna)' }}>
                      {row.guna}
                    </div>
                  </button>

                  {/* Step 2: Vrddhi */}
                  <button
                    type="button"
                    onClick={() => speak(firstVrddhiDev, `lad-v-${row.series}`)}
                    className="md:col-span-2 px-3 py-2 rounded-lg text-left cursor-pointer"
                    style={{
                      backgroundColor: 'var(--sandhi-vrddhi-bg)',
                      border: '1px solid var(--sandhi-vrddhi)',
                    }}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wide" style={{ color: 'var(--sandhi-vrddhi)' }}>
                      +a → Vṛddhi
                    </div>
                    <div className="script-safe text-[15px] font-bold mt-0.5" style={{ color: 'var(--sandhi-vrddhi)' }}>
                      {row.vrddhi}
                    </div>
                  </button>

                  {/* Semivowel (Yan) */}
                  <div
                    className="md:col-span-2 px-3 py-2 rounded-lg"
                    style={{ backgroundColor: 'var(--sandhi-yan-bg)', border: '1px solid var(--sandhi-yan)' }}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wide" style={{ color: 'var(--sandhi-yan)' }}>
                      半元音 Yaṇ
                    </div>
                    <div className="script-safe text-[15px] font-bold mt-0.5" style={{ color: 'var(--sandhi-yan)' }}>
                      {row.semivowel}
                    </div>
                  </div>

                  {/* Example */}
                  <div className="md:col-span-2 iast-text text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                    {row.example}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
