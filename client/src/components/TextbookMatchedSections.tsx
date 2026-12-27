import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Layers,
  Sparkles,
} from 'lucide-react';
import { SOURCE_CATALOG } from '../data/textbook_excerpts';
import {
  resolveReaderDocId,
  type ExerciseKind,
  type MatchedKnowledgeExample,
  type MatchedTextbookExercise,
  type MatchedTextbookReading,
} from '../data/textbook_matched_types';
import { GlossBlock } from './GlossBlock';
import { InlineRichText } from './InlineRichText';

const EXERCISE_KIND_LABELS: Record<ExerciseKind, string> = {
  mcq: '選擇測驗',
  translate_to_zh: '原典譯漢',
  translate_to_target: '漢譯外文',
  transform: '形態變換',
  sandhi: '連音／斷詞',
  parse: '詞法剖析',
};

function getSourceShortLabel(source: string): string {
  const meta = SOURCE_CATALOG[source];
  if (!meta) return source;
  // Compact readable tag for filter pills
  return meta.shortName.split('《')[0].trim() || meta.shortName;
}

/**
 * 1. Inline Knowledge-Point Examples
 * Embedded directly inside each grammarBlock card so learners see authentic matched textbook
 * examples + grammatical breakdown right beside the rule they just read.
 */
export function InlineKnowledgeExamples({
  examples,
  scriptMode = 'both',
  isTibetan = false,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  examples: MatchedKnowledgeExample[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [collapsed, setCollapsed] = useState(false);

  const sources = useMemo(
    () => Array.from(new Set(examples.map((e) => e.source))),
    [examples],
  );

  useEffect(() => {
    setSourceFilter('all');
  }, [examples]);

  if (examples.length === 0) return null;

  const visible =
    sourceFilter === 'all' ? examples : examples.filter((e) => e.source === sourceFilter);

  return (
    <div
      className="mt-3 pt-3.5 border-t space-y-2.5"
      style={{ borderColor: 'var(--border-hairline)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setCollapsed((v) => !v)}
          className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-transparent border-0 p-0 cursor-pointer"
          style={{ color: 'var(--accent)' }}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>配合本知識點的教材例句與拆解（{examples.length} 條）</span>
          {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {!collapsed && sources.length > 1 && (
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-2 py-0.5 rounded-full text-[11px] font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              全部 ({examples.length})
            </button>
            {sources.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium cursor-pointer transition-colors"
                style={{
                  backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === src ? 'var(--accent)' : 'var(--text-muted)',
                  border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {getSourceShortLabel(src)}
              </button>
            ))}
          </div>
        )}
      </div>

      {!collapsed && (
        <div className="space-y-2.5">
          {visible.map((ex) => {
            const docId = resolveReaderDocId(ex.source, ex.readerDocId);
            return (
              <div
                key={ex.id}
                className="rounded-xl p-3.5 space-y-2"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                {/* Source tag + 1-click reader jump */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span
                    className="font-mono font-semibold px-2 py-0.5 rounded-md inline-flex items-center gap-1"
                    style={{ backgroundColor: 'var(--bg-card)', color: 'var(--accent)' }}
                  >
                    <BookOpen className="w-3 h-3" />
                    <span>{ex.sourceRef}</span>
                  </span>
                  {onOpenReader && docId && (
                    <button
                      type="button"
                      onClick={() => onOpenReader(docId, ex.readerPage)}
                      className="inline-flex items-center gap-1 text-[11px] font-medium bg-transparent border-0 p-0 cursor-pointer hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <BookOpenText className="w-3 h-3" />
                      <span>{ex.readerPage ? `查看原書第 ${ex.readerPage} 頁` : '開啟原教材'}</span>
                    </button>
                  )}
                </div>

                {/* Script + Transliteration */}
                <div className="space-y-0.5">
                  {isTibetan ? (
                    <>
                      <div
                        className={`${tibetanClass} text-[19px] leading-relaxed`}
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {ex.script}
                      </div>
                      <div className="iast-text text-[12.5px]" style={{ color: 'var(--accent)' }}>
                        {ex.translit}
                      </div>
                    </>
                  ) : (
                    <>
                      {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                        <div
                          className="devanagari-text text-[17.5px] leading-relaxed"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {ex.script}
                        </div>
                      )}
                      {(scriptMode === 'both' || scriptMode === 'iast') && (
                        <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                          {ex.translit}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Chinese translation */}
                <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  譯文：{ex.translationZh}
                </div>

                {/* Knowledge-point integrated grammatical breakdown */}
                <div
                  className="text-[12.5px] leading-relaxed rounded-lg px-3 py-2"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-secondary)',
                    borderLeft: '2.5px solid var(--accent)',
                  }}
                >
                  <strong style={{ color: 'var(--accent)' }}>知識點拆解：</strong>
                  <InlineRichText text={ex.analysisZh} />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * 2. Textbook-Matched Readings Section
 * Filterable by textbook source, showing linked knowledge-point pills, Leipzig GlossBlock,
 * step-by-step commentary, and 1-click reader page jump.
 */
export function TextbookReadingsSection({
  unitId,
  readings,
  scriptMode = 'both',
  isTibetan = false,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  readings: MatchedTextbookReading[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [sourceFilter, setSourceFilter] = useState<string>('all');

  useEffect(() => {
    setSourceFilter('all');
  }, [unitId]);

  const sources = useMemo(
    () => Array.from(new Set(readings.map((r) => r.source))),
    [readings],
  );

  if (readings.length === 0) return null;

  const visible =
    sourceFilter === 'all' ? readings : readings.filter((r) => r.source === sourceFilter);

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
            <FileText className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>各教材對應課文精讀（{readings.length} 篇）</span>
          </h3>
          <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            依本課知識點從各經典教材匹配之課文段落，附萊比錫逐詞標註、知識點串講與原書跳轉。
          </p>
        </div>

        {sources.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              全部教材 ({readings.length})
            </button>
            {sources.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {getSourceShortLabel(src)}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-4">
        {visible.map((r) => {
          const docId = resolveReaderDocId(r.source, r.readerDocId);
          return (
            <div
              key={r.id}
              className="paper-card rounded-2xl p-4 sm:p-5 space-y-3"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              {/* Reading Header */}
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                    <span
                      className="font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {r.sourceRef}
                    </span>
                    {r.linkedTopics.map((topic, ti) => (
                      <span
                        key={ti}
                        className="px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                      >
                        <Layers className="w-2.5 h-2.5 opacity-70" />
                        <span>{topic}</span>
                      </span>
                    ))}
                  </div>
                  <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {r.titleZh}
                  </div>
                </div>

                {onOpenReader && docId && (
                  <button
                    type="button"
                    onClick={() => onOpenReader(docId, r.readerPage)}
                    className="soft-cta px-3 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <BookOpenText className="w-3.5 h-3.5" />
                    <span>{r.readerPage ? `原教材第 ${r.readerPage} 頁` : '在閱讀器開啟'}</span>
                  </button>
                )}
              </div>

              {/* Leipzig Gloss Block */}
              <GlossBlock
                raw={r.rawGloss}
                scriptMode={isTibetan ? 'both' : scriptMode}
                tibetanClass={tibetanClass}
              />

              {/* Integrated Knowledge-Point Walkthrough */}
              <div
                className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-secondary)',
                  borderLeft: '3px solid var(--accent)',
                }}
              >
                <strong style={{ color: 'var(--accent)' }}>配合本課知識點講解：</strong>
                <InlineRichText text={r.walkthroughZh} />
              </div>

              {/* Optional Parallel Text */}
              {r.parallelText && (
                <div
                  className="rounded-xl px-4 py-3 space-y-1"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <div className="text-[11px] font-mono" style={{ color: 'var(--tibetan)' }}>
                    {r.parallelText.label}
                  </div>
                  <div
                    className={r.parallelText.isTibetan ? `${tibetanClass} text-[18px]` : 'devanagari-text text-[17px]'}
                  >
                    {r.parallelText.script}
                  </div>
                  <div className="iast-text text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                    {r.parallelText.translit}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * 3. Textbook-Matched Exercises Section
 * Supports both auto-graded MCQs and interactive active-recall open exercises
 * (Translation, Sandhi, Declension/Conjugation Transform, Parsing) with step-by-step solutions.
 */
export function TextbookExercisesSection({
  unitId,
  exercises,
  isTibetan = false,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  exercises: MatchedTextbookExercise[];
  isTibetan?: boolean;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [kindFilter, setKindFilter] = useState<'all' | 'mcq' | 'open'>('all');
  const [mcqPicked, setMcqPicked] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setSourceFilter('all');
    setKindFilter('all');
  }, [unitId]);

  const sources = useMemo(
    () => Array.from(new Set(exercises.map((e) => e.source))),
    [exercises],
  );

  if (exercises.length === 0) return null;

  const visible = exercises.filter((e) => {
    if (sourceFilter !== 'all' && e.source !== sourceFilter) return false;
    if (kindFilter === 'mcq' && e.kind !== 'mcq') return false;
    if (kindFilter === 'open' && e.kind === 'mcq') return false;
    return true;
  });

  const doneCount = exercises.filter((e) =>
    e.kind === 'mcq' ? Boolean(mcqPicked[e.id]) : Boolean(mastered[e.id]),
  ).length;

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
            <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>各教材原題練習庫（{exercises.length} 題 · 已完成 {doneCount}/{exercises.length}）</span>
          </h3>
          <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            依章節知識點匯整各教材選擇、翻譯、連音與變形原題；開放題支援自寫作答後一鍵對照詳解。
          </p>
        </div>

        {/* Kind Filter */}
        <div className="flex items-center gap-1">
          {(
            [
              { id: 'all', label: '全部題型' },
              { id: 'mcq', label: '選擇測驗' },
              { id: 'open', label: '翻譯／變形原題' },
            ] as const
          ).map((k) => (
            <button
              key={k.id}
              type="button"
              onClick={() => setKindFilter(k.id)}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: kindFilter === k.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: kindFilter === k.id ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${kindFilter === k.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              {k.label}
            </button>
          ))}
        </div>
      </div>

      {/* Textbook Source Filter Pills */}
      {sources.length > 1 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSourceFilter('all')}
            className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
            style={{
              backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
              color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
              border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
            }}
          >
            全部教材 ({exercises.length})
          </button>
          {sources.map((src) => (
            <button
              key={src}
              type="button"
              onClick={() => setSourceFilter(src)}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              {getSourceShortLabel(src)}
            </button>
          ))}
        </div>
      )}

      {/* Exercise Cards */}
      <div className="space-y-3">
        {visible.map((ex, idx) => {
          const docId = resolveReaderDocId(ex.source, ex.readerDocId);
          const isMcq = ex.kind === 'mcq' && Array.isArray(ex.options) && ex.options.length > 0;
          const picked = mcqPicked[ex.id];
          const isCorrect = picked === ex.answer;
          const isRevealed = Boolean(revealed[ex.id]);
          const isMastered = Boolean(mastered[ex.id]);

          return (
            <div key={ex.id} className="paper-card rounded-2xl p-4 sm:p-5 space-y-3">
              {/* Top Meta Row */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className="font-mono font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {ex.sourceRef}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {EXERCISE_KIND_LABELS[ex.kind]}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                  >
                    <Layers className="w-2.5 h-2.5" />
                    <span>{ex.linkedTopicZh}</span>
                  </span>
                </div>

                {onOpenReader && docId && (
                  <button
                    type="button"
                    onClick={() => onOpenReader(docId, ex.readerPage)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium bg-transparent border-0 p-0 cursor-pointer hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <BookOpenText className="w-3 h-3" />
                    <span>{ex.readerPage ? `原書 p.${ex.readerPage}` : '原教材'}</span>
                  </button>
                )}
              </div>

              {/* Prompt */}
              <div className="text-[14px] font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                <span className="font-mono mr-2" style={{ color: 'var(--accent)' }}>
                  T{idx + 1}.
                </span>
                <InlineRichText text={ex.promptZh} />
              </div>

              {/* Stimulus Box */}
              {(ex.stimulusScript || ex.stimulusTranslit) && (
                <div
                  className="rounded-xl px-4 py-2.5 space-y-1"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  {ex.stimulusScript && (
                    <div
                      className={
                        isTibetan
                          ? `${tibetanClass} text-[21px] leading-relaxed`
                          : 'devanagari-text text-[20px] leading-relaxed'
                      }
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {ex.stimulusScript}
                    </div>
                  )}
                  {ex.stimulusTranslit && (
                    <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                      {ex.stimulusTranslit}
                    </div>
                  )}
                </div>
              )}

              {/* MCQ Mode */}
              {isMcq ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {ex.options!.map((opt) => {
                      let bg = 'var(--bg-subtle)';
                      let border = 'var(--border-hairline)';
                      if (picked) {
                        if (opt === ex.answer) {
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
                          onClick={() => setMcqPicked((prev) => ({ ...prev, [ex.id]: opt }))}
                          className="text-left rounded-xl px-3.5 py-2.5 text-[13.5px] script-safe cursor-pointer transition-all"
                          style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {picked && (
                    <div
                      className="rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                    >
                      <strong style={{ color: isCorrect ? 'var(--emerald)' : 'var(--vermilion)' }}>
                        {isCorrect ? '✓ 正確！' : `✗ 正解為：${ex.answer}`}
                      </strong>{' '}
                      — <InlineRichText text={ex.explanationZh} />
                    </div>
                  )}
                </>
              ) : (
                /* Active-Recall Open Exercise Mode (Translation / Sandhi / Transform / Parse) */
                <div className="space-y-2.5">
                  <textarea
                    rows={2}
                    value={drafts[ex.id] || ''}
                    onChange={(e) => setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                    placeholder="先在這裡試著寫出你的答案、斷詞或翻譯（選填），再點下方核對參考解答與知識點剖析…"
                    className="w-full rounded-xl px-3.5 py-2 text-[13px] outline-none resize-y"
                    style={{
                      backgroundColor: 'var(--bg-subtle)',
                      color: 'var(--text-primary)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealed((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                      className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>{isRevealed ? '隱藏參考答案' : '顯示參考答案與知識點解析'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMastered((prev) => ({ ...prev, [ex.id]: !prev[ex.id] }))}
                      className="px-3 py-1.5 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: isMastered ? 'var(--success-soft)' : 'var(--bg-subtle)',
                        color: isMastered ? 'var(--emerald)' : 'var(--text-secondary)',
                        border: `1px solid ${isMastered ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isMastered ? '已掌握此題' : '標記已掌握'}</span>
                    </button>
                  </div>

                  {isRevealed && (
                    <div
                      className="rounded-xl p-4 space-y-2"
                      style={{
                        backgroundColor: 'var(--success-soft)',
                        border: '1px solid var(--success-border)',
                      }}
                    >
                      <div className="text-[11.5px] font-semibold" style={{ color: 'var(--emerald)' }}>
                        參考答案
                      </div>
                      {ex.answerScript && (
                        <div
                          className={
                            isTibetan
                              ? `${tibetanClass} text-[19px] leading-relaxed`
                              : 'devanagari-text text-[18px] leading-relaxed'
                          }
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {ex.answerScript}
                        </div>
                      )}
                      {ex.answerTranslit && (
                        <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                          {ex.answerTranslit}
                        </div>
                      )}
                      {!ex.answerScript && (
                        <div className="text-[13.5px] font-semibold script-safe" style={{ color: 'var(--text-primary)' }}>
                          {ex.answer}
                        </div>
                      )}
                      <div
                        className="text-[13px] leading-relaxed pt-2 border-t"
                        style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                      >
                        <strong style={{ color: 'var(--accent)' }}>知識點逐詞解析：</strong>
                        <InlineRichText text={ex.explanationZh} />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
