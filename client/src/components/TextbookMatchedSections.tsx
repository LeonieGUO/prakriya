import { useEffect, useMemo, useState } from 'react';
import {
  BookMarked,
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
  MessageSquareQuote,
  Search,
  Sparkles,
} from 'lucide-react';
import { SOURCE_CATALOG } from '../data/textbook_excerpts';
import {
  resolveReaderDocId,
  type ExerciseKind,
  type MatchedKnowledgeExample,
  type MatchedTextbookExercise,
  type MatchedTextbookReading,
  type PillarScriptKind,
  type TextbookVocabEntry,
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
  return meta.shortName.split('《')[0].trim() || meta.shortName;
}

function getDefaultCommentaryLabel(source: string): string {
  if (source === 'Maurer' || source === 'MaurerVol2') return 'Maurer 原著詳解 (Commentary)';
  if (source === 'Bialek2022') return 'Bialek (2022) 原著譯註與解析';
  if (source === 'Bialek2026') return 'Bialek (2026) 原著形態與語篇解析';
  if (source === 'Hahn' || source === 'HahnDe') return 'Hahn 原著註釋與練習解析';
  if (source === 'Samuels') return 'Samuels 原著口語解析';
  if (source === 'Tournadre') return 'Tournadre & Dorje 原著註解';
  if (source === 'Goldman') return 'Goldman 原著註解';
  if (source === 'Bandeng_SKT2025') return '北塔般燈原書講解';
  if (source === 'LuoHong') return '羅鴻原書解析';
  return '原著 Commentary 與詳解';
}

function resolveScriptKind(scriptKind?: PillarScriptKind, isTibetan?: boolean): PillarScriptKind {
  if (scriptKind) return scriptKind;
  return isTibetan ? 'tibetan' : 'sanskrit';
}

function getScriptCssClass(kind: PillarScriptKind, tibetanClass: string, size: 'sm' | 'md' | 'lg' = 'md'): string {
  if (kind === 'tibetan') {
    return `${tibetanClass} ${size === 'lg' ? 'text-[21px]' : size === 'sm' ? 'text-[17px]' : 'text-[19px]'} leading-relaxed`;
  }
  if (kind === 'tangut') {
    return `tangut-text ${size === 'lg' ? 'text-[24px]' : size === 'sm' ? 'text-[19px]' : 'text-[22px]'} leading-relaxed`;
  }
  if (kind === 'zh_phon') {
    return `font-semibold ${size === 'lg' ? 'text-[20px]' : size === 'sm' ? 'text-[15.5px]' : 'text-[17.5px]'} leading-relaxed`;
  }
  return `devanagari-text ${size === 'lg' ? 'text-[20px]' : size === 'sm' ? 'text-[16.5px]' : 'text-[18px]'} leading-relaxed`;
}

/**
 * 1. Inline Knowledge-Point Examples
 * Embedded directly inside each grammarBlock card with full Leipzig GlossBlock + Author Commentary.
 */
export function InlineKnowledgeExamples({
  examples,
  scriptMode = 'both',
  isTibetan = false,
  scriptKind,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  examples: MatchedKnowledgeExample[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  scriptKind?: PillarScriptKind;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const kind = resolveScriptKind(scriptKind, isTibetan);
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
          <span>配合本知識點的教材例句與萊比錫標註（{examples.length} 條）</span>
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
                className="rounded-xl p-3.5 space-y-2.5"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className="font-mono font-semibold px-2 py-0.5 rounded-md inline-flex items-center gap-1"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--accent)' }}
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>{ex.sourceRef}</span>
                    </span>
                    {ex.lessonGroup && (
                      <span
                        className="px-2 py-0.5 rounded-md font-medium"
                        style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-secondary)' }}
                      >
                        {ex.lessonGroup}
                      </span>
                    )}
                  </div>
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

                {ex.rawGloss ? (
                  <GlossBlock
                    raw={ex.rawGloss}
                    scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                    tibetanClass={tibetanClass}
                  />
                ) : (
                  <>
                    <div className="space-y-0.5">
                      {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'devanagari') && (
                        <div className={getScriptCssClass(kind, tibetanClass, 'md')} style={{ color: 'var(--text-primary)' }}>
                          {ex.script}
                        </div>
                      )}
                      {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'iast') && ex.translit && (
                        <div className="iast-text text-[12.5px]" style={{ color: 'var(--accent)' }}>
                          {ex.translit}
                        </div>
                      )}
                    </div>
                    <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                      譯文：{ex.translationZh}
                    </div>
                  </>
                )}

                {ex.authorCommentaryZh && (
                  <div
                    className="text-[12.5px] leading-relaxed rounded-lg px-3 py-2"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--text-primary)',
                      borderLeft: '2.5px solid var(--accent)',
                    }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>
                      {ex.authorCommentaryLabel || getDefaultCommentaryLabel(ex.source)}：
                    </strong>
                    <InlineRichText text={ex.authorCommentaryZh} />
                  </div>
                )}

                {ex.analysisZh && (
                  <div
                    className="text-[12.5px] leading-relaxed rounded-lg px-3 py-2"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      color: 'var(--text-secondary)',
                      borderLeft: '2.5px solid var(--border-strong)',
                    }}
                  >
                    <strong style={{ color: 'var(--text-primary)' }}>語法拆解：</strong>
                    <InlineRichText text={ex.analysisZh} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

/**
 * 1B. Full Unit Textbook Examples Gallery
 * Displays ALL textbook examples for a unit (including exhaustive Bialek / Hahn / Maurer / Samuels / Tournadre / Tangut / ZhPhon examples)
 * with textbook filter, original lesson filter, search, and Leipzig GlossBlock for every sentence.
 */
export function TextbookExamplesSection({
  unitId,
  examples,
  scriptMode = 'both',
  isTibetan = false,
  scriptKind,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  examples: MatchedKnowledgeExample[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  scriptKind?: PillarScriptKind;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const kind = resolveScriptKind(scriptKind, isTibetan);
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [showGloss, setShowGloss] = useState(true);
  const [visibleLimit, setVisibleLimit] = useState(40);

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setQuery('');
    setVisibleLimit(40);
  }, [unitId]);

  const sources = useMemo(() => Array.from(new Set(examples.map((e) => e.source))), [examples]);

  const lessonGroups = useMemo(() => {
    const pool = sourceFilter === 'all' ? examples : examples.filter((e) => e.source === sourceFilter);
    return Array.from(new Set(pool.map((e) => e.lessonGroup).filter((g): g is string => Boolean(g))));
  }, [examples, sourceFilter]);

  if (examples.length === 0) return null;

  const q = query.trim().toLowerCase();
  const filtered = examples.filter((e) => {
    if (sourceFilter !== 'all' && e.source !== sourceFilter) return false;
    if (lessonFilter !== 'all' && e.lessonGroup !== lessonFilter) return false;
    if (q) {
      const hay = `${e.sourceRef} ${e.lessonGroup || ''} ${e.script} ${e.translit} ${e.translationZh} ${e.analysisZh} ${e.authorCommentaryZh || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const shown = filtered.slice(0, visibleLimit);

  return (
    <div className="space-y-4 pt-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>全本教材對應例句總庫（共 {examples.length} 條 · 篩選後 {filtered.length} 條）</span>
          </h3>
          <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            完整收錄本單元對應教材之全部語法例句，逐句附萊比錫逐詞標註（Leipzig Gloss）、原著註解與現代漢語譯文。
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowGloss((v) => !v)}
          className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          {showGloss ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{showGloss ? '精簡顯示（暫隱標註）' : '展開全部萊比錫標註'}</span>
        </button>
      </div>

      {/* Filters + Search */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {sources.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  setLessonFilter('all');
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                全部教材 ({examples.length})
              </button>
              {sources.map((src) => {
                const cnt = examples.filter((e) => e.source === src).length;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({cnt})
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative flex-1 min-w-[200px] max-w-xs ml-auto">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋例句、轉寫或語法點…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {lessonGroups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setLessonFilter('all')}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              全部原書課次
            </button>
            {lessonGroups.map((lg) => (
              <button
                key={lg}
                type="button"
                onClick={() => setLessonFilter(lg)}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                style={{
                  backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                  color: lessonFilter === lg ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {lg}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="space-y-3">
        {shown.map((ex, idx) => {
          const docId = resolveReaderDocId(ex.source, ex.readerDocId);
          return (
            <div key={ex.id} className="paper-card rounded-2xl p-4 sm:p-5 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="font-mono font-semibold" style={{ color: 'var(--text-muted)' }}>
                    #{ex.itemNumber || idx + 1}
                  </span>
                  <span
                    className="font-mono font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {ex.sourceRef}
                  </span>
                  {ex.lessonGroup && (
                    <span
                      className="px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                    >
                      {ex.lessonGroup}
                    </span>
                  )}
                </div>
                {onOpenReader && docId && (
                  <button
                    type="button"
                    onClick={() => onOpenReader(docId, ex.readerPage)}
                    className="inline-flex items-center gap-1 text-[11.5px] font-medium bg-transparent border-0 p-0 cursor-pointer hover:underline"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <BookOpenText className="w-3 h-3" />
                    <span>{ex.readerPage ? `原書 p.${ex.readerPage}` : '開啟原教材'}</span>
                  </button>
                )}
              </div>

              {showGloss && ex.rawGloss ? (
                <GlossBlock
                  raw={ex.rawGloss}
                  scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                  tibetanClass={tibetanClass}
                />
              ) : (
                <div className="space-y-1">
                  <div className={getScriptCssClass(kind, tibetanClass, 'md')} style={{ color: 'var(--text-primary)' }}>
                    {ex.script}
                  </div>
                  {ex.translit && (
                    <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                      {ex.translit}
                    </div>
                  )}
                  <div className="text-[13.5px] font-medium pt-0.5" style={{ color: 'var(--text-primary)' }}>
                    譯文：{ex.translationZh}
                  </div>
                </div>
              )}

              {ex.authorCommentaryZh && (
                <div
                  className="rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--text-primary)',
                    borderLeft: '3px solid var(--accent)',
                  }}
                >
                  <strong className="inline-flex items-center gap-1 mr-1" style={{ color: 'var(--accent)' }}>
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>{ex.authorCommentaryLabel || getDefaultCommentaryLabel(ex.source)}：</span>
                  </strong>
                  <InlineRichText text={ex.authorCommentaryZh} />
                </div>
              )}

              {ex.analysisZh && (
                <div
                  className="rounded-xl px-3.5 py-2 text-[12.5px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>語法要點：</strong>
                  <InlineRichText text={ex.analysisZh} />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length > visibleLimit && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setVisibleLimit((n) => n + 50)}
            className="soft-cta px-4 py-2 text-[12.5px] font-medium cursor-pointer"
          >
            載入更多例句（尚餘 {filtered.length - visibleLimit} 條）
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(filtered.length)}
            className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            一次顯示全部 {filtered.length} 條
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * 2. Textbook-Matched Readings Section
 */
export function TextbookReadingsSection({
  unitId,
  readings,
  scriptMode = 'both',
  isTibetan = false,
  scriptKind,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  readings: MatchedTextbookReading[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  scriptKind?: PillarScriptKind;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const kind = resolveScriptKind(scriptKind, isTibetan);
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
            依本課知識點從各經典教材匹配之課文段落，附萊比錫逐詞標註、原著詳解與原書跳轉。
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

              <GlossBlock
                raw={r.rawGloss}
                scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                tibetanClass={tibetanClass}
              />

              {r.authorCommentaryZh && (
                <div
                  className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--text-primary)',
                    borderLeft: '3px solid var(--accent)',
                  }}
                >
                  <strong className="inline-flex items-center gap-1 mr-1" style={{ color: 'var(--accent)' }}>
                    <MessageSquareQuote className="w-3.5 h-3.5" />
                    <span>{r.authorCommentaryLabel || getDefaultCommentaryLabel(r.source)}：</span>
                  </strong>
                  <InlineRichText text={r.authorCommentaryZh} />
                </div>
              )}

              {r.walkthroughZh && (
                <div
                  className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-secondary)',
                    borderLeft: '3px solid var(--border-strong)',
                  }}
                >
                  <strong style={{ color: 'var(--accent)' }}>配合本課知識點講解：</strong>
                  <InlineRichText text={r.walkthroughZh} />
                </div>
              )}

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
 * 3. Exhaustive Textbook Exercises Section
 * Features textbook + original-lesson filters, search, "Reveal All Leipzig Glosses & Author Commentary" mode,
 * full GlossBlock rendering on EVERY exercise, and dedicated Author's Commentary (Maurer / Bialek / Hahn / etc.).
 */
export function TextbookExercisesSection({
  unitId,
  exercises,
  scriptMode = 'both',
  isTibetan = false,
  scriptKind,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  exercises: MatchedTextbookExercise[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  scriptKind?: PillarScriptKind;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const kind = resolveScriptKind(scriptKind, isTibetan);
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [kindFilter, setKindFilter] = useState<'all' | 'mcq' | 'open'>('all');
  const [query, setQuery] = useState('');
  const [revealAll, setRevealAll] = useState(false);
  const [visibleLimit, setVisibleLimit] = useState(40);
  const [mcqPicked, setMcqPicked] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<Record<string, boolean>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setKindFilter('all');
    setQuery('');
    setRevealAll(false);
    setVisibleLimit(40);
  }, [unitId]);

  const sources = useMemo(
    () => Array.from(new Set(exercises.map((e) => e.source))),
    [exercises],
  );

  const lessonGroups = useMemo(() => {
    const pool = sourceFilter === 'all' ? exercises : exercises.filter((e) => e.source === sourceFilter);
    return Array.from(new Set(pool.map((e) => e.lessonGroup).filter((g): g is string => Boolean(g))));
  }, [exercises, sourceFilter]);

  if (exercises.length === 0) return null;

  const q = query.trim().toLowerCase();
  const visible = exercises.filter((e) => {
    if (sourceFilter !== 'all' && e.source !== sourceFilter) return false;
    if (lessonFilter !== 'all' && e.lessonGroup !== lessonFilter) return false;
    if (kindFilter === 'mcq' && e.kind !== 'mcq') return false;
    if (kindFilter === 'open' && e.kind === 'mcq') return false;
    if (q) {
      const hay = `${e.sourceRef} ${e.lessonGroup || ''} ${e.itemNumber || ''} ${e.promptZh} ${e.stimulusScript || ''} ${e.stimulusTranslit || ''} ${e.answer} ${e.explanationZh} ${e.authorCommentaryZh || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const shown = visible.slice(0, visibleLimit);

  const doneCount = exercises.filter((e) =>
    e.kind === 'mcq' ? Boolean(mcqPicked[e.id]) : Boolean(mastered[e.id]),
  ).length;

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
            <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>
              各教材完整課後練習題庫（共 {exercises.length} 題 · 已完成 {doneCount}/{exercises.length}）
            </span>
          </h3>
          <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            按原書課次完整收錄全部練習題，每題皆附萊比錫逐詞標註（Leipzig Gloss）與原著 Commentary 詳解。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRevealAll((v) => !v)}
            className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            {revealAll ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{revealAll ? '切換回自測遮蔽模式' : '全部展開標註與原著詳解'}</span>
          </button>

          {(
            [
              { id: 'all', label: '全部題型' },
              { id: 'open', label: '原書翻譯／剖析' },
              { id: 'mcq', label: '選擇測驗' },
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

      {/* Textbook Source + Search Bar */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {sources.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  setLessonFilter('all');
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                全部教材 ({exercises.length})
              </button>
              {sources.map((src) => {
                const cnt = exercises.filter((e) => e.source === src).length;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({cnt})
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative flex-1 min-w-[200px] max-w-xs ml-auto">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋題號、原句、轉寫或詳解…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {/* Original Textbook Lesson Sub-Filter Pills (e.g., Maurer L1 / Maurer L2 / Bialek L1 / Hahn L6) */}
        {lessonGroups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLessonFilter('all')}
              className="px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              全部原書課次
            </button>
            {lessonGroups.map((lg) => {
              const cnt = exercises.filter(
                (e) => (sourceFilter === 'all' || e.source === sourceFilter) && e.lessonGroup === lg,
              ).length;
              return (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setLessonFilter(lg)}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                    color: lessonFilter === lg ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {lg} ({cnt})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Exercise Cards */}
      <div className="space-y-3">
        {shown.map((ex, idx) => {
          const docId = resolveReaderDocId(ex.source, ex.readerDocId);
          const isMcq = ex.kind === 'mcq' && Array.isArray(ex.options) && ex.options.length > 0;
          const picked = mcqPicked[ex.id];
          const isCorrect = picked === ex.answer;
          const isRevealed = revealAll || Boolean(revealed[ex.id]);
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
                  {ex.lessonGroup && (
                    <span
                      className="px-2 py-0.5 rounded-full font-medium"
                      style={{ backgroundColor: 'var(--bg-selected)', color: 'var(--text-primary)' }}
                    >
                      {ex.lessonGroup}
                      {ex.itemNumber ? ` · #${ex.itemNumber}` : ''}
                    </span>
                  )}
                  <span
                    className="px-2 py-0.5 rounded-full font-medium"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    {EXERCISE_KIND_LABELS[ex.kind]}
                  </span>
                  {ex.linkedTopicZh && (
                    <span
                      className="px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                    >
                      <Layers className="w-2.5 h-2.5" />
                      <span>{ex.linkedTopicZh}</span>
                    </span>
                  )}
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
                  {ex.itemNumber ? `(${ex.itemNumber})` : `T${idx + 1}.`}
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
                    <div className={getScriptCssClass(kind, tibetanClass, 'lg')} style={{ color: 'var(--text-primary)' }}>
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
                      if (picked || revealAll) {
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
                  {(picked || revealAll) && (
                    <div className="space-y-2.5">
                      {ex.rawGloss && (
                        <GlossBlock
                          raw={ex.rawGloss}
                          scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                          tibetanClass={tibetanClass}
                        />
                      )}
                      {ex.authorCommentaryZh && (
                        <div
                          className="rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--text-primary)',
                            borderLeft: '3px solid var(--accent)',
                          }}
                        >
                          <strong className="inline-flex items-center gap-1 mr-1" style={{ color: 'var(--accent)' }}>
                            <MessageSquareQuote className="w-3.5 h-3.5" />
                            <span>{ex.authorCommentaryLabel || getDefaultCommentaryLabel(ex.source)}：</span>
                          </strong>
                          <InlineRichText text={ex.authorCommentaryZh} />
                        </div>
                      )}
                      <div
                        className="rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                      >
                        <strong style={{ color: picked ? (isCorrect ? 'var(--emerald)' : 'var(--vermilion)') : 'var(--emerald)' }}>
                          {picked ? (isCorrect ? '✓ 正確！' : `✗ 正解為：${ex.answer}`) : `✓ 參考解答：${ex.answer}`}
                        </strong>{' '}
                        — <InlineRichText text={ex.explanationZh} />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                /* Active-Recall Open Exercise Mode (Translation / Sandhi / Transform / Parse) */
                <div className="space-y-2.5">
                  {!revealAll && (
                    <textarea
                      rows={2}
                      value={drafts[ex.id] || ''}
                      onChange={(e) => setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))}
                      placeholder="先在此試譯、斷詞或作答（選填），再展開核對萊比錫標註與原著詳解…"
                      className="w-full rounded-xl px-3.5 py-2 text-[13px] outline-none resize-y"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    />
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setRevealed((prev) => ({ ...prev, [ex.id]: !isRevealed }))}
                      className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      <span>
                        {isRevealed
                          ? '隱藏解答與萊比錫標註'
                          : ex.authorCommentaryZh
                            ? '顯示解答、萊比錫標註與原著詳解'
                            : '顯示參考解答與萊比錫標註'}
                      </span>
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
                      className="rounded-xl p-4 space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: '1px solid var(--success-border)',
                      }}
                    >
                      {/* Model Answer */}
                      <div className="space-y-1">
                        <div className="text-[11.5px] font-semibold" style={{ color: 'var(--emerald)' }}>
                          參考解答與譯文
                        </div>
                        {ex.answerScript && (
                          <div className={getScriptCssClass(kind, tibetanClass, 'md')} style={{ color: 'var(--text-primary)' }}>
                            {ex.answerScript}
                          </div>
                        )}
                        {ex.answerTranslit && (
                          <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                            {ex.answerTranslit}
                          </div>
                        )}
                        <div className="text-[13.5px] font-semibold script-safe" style={{ color: 'var(--text-primary)' }}>
                          {ex.answer}
                        </div>
                      </div>

                      {/* Full Leipzig Interlinear Gloss */}
                      {ex.rawGloss && (
                        <GlossBlock
                          raw={ex.rawGloss}
                          scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                          tibetanClass={tibetanClass}
                        />
                      )}

                      {/* Dedicated Author's Commentary (Maurer / Bialek / Hahn / etc.) */}
                      {ex.authorCommentaryZh && (
                        <div
                          className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--text-primary)',
                            borderLeft: '3px solid var(--accent)',
                          }}
                        >
                          <div className="text-[12px] font-semibold mb-1 inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                            <MessageSquareQuote className="w-3.5 h-3.5" />
                            <span>{ex.authorCommentaryLabel || getDefaultCommentaryLabel(ex.source)}</span>
                          </div>
                          <div>
                            <InlineRichText text={ex.authorCommentaryZh} />
                          </div>
                        </div>
                      )}

                      {/* Grammatical Explanation */}
                      {ex.explanationZh && (
                        <div
                          className="text-[13px] leading-relaxed pt-2 border-t"
                          style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                        >
                          <strong style={{ color: 'var(--text-primary)' }}>語法與知識點解析：</strong>
                          <InlineRichText text={ex.explanationZh} />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {visible.length > visibleLimit && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setVisibleLimit((n) => n + 50)}
            className="soft-cta px-4 py-2 text-[12.5px] font-medium cursor-pointer"
          >
            載入更多題目（尚餘 {visible.length - visibleLimit} 題）
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(visible.length)}
            className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            一次顯示全部 {visible.length} 題
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * 4. Complete Per-Unit Textbook Vocabulary Section
 * Displays ALL unit word lists from every matched textbook (Maurer, Bialek 2022, Hahn, Bialek 2026,
 * Samuels, Tournadre, Tangut, Chinese Historical Phonology) with textbook + original lesson filters,
 * search, POS tags, and Hide-Gloss Active-Recall Self-Test mode.
 */
export function TextbookVocabularySection({
  unitId,
  vocab,
  scriptMode = 'both',
  isTibetan = false,
  scriptKind,
  tibetanClass = 'tib-uchen',
  onOpenReader,
}: {
  unitId: string;
  vocab: TextbookVocabEntry[];
  scriptMode?: 'devanagari' | 'iast' | 'both';
  isTibetan?: boolean;
  scriptKind?: PillarScriptKind;
  tibetanClass?: string;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const kind = resolveScriptKind(scriptKind, isTibetan);
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [selfTest, setSelfTest] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(80);

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setQuery('');
    setSelfTest(false);
    setRevealedIds({});
    setVisibleLimit(80);
  }, [unitId]);

  const sources = useMemo(() => Array.from(new Set(vocab.map((v) => v.source))), [vocab]);

  const lessonGroups = useMemo(() => {
    const pool = sourceFilter === 'all' ? vocab : vocab.filter((v) => v.source === sourceFilter);
    return Array.from(new Set(pool.map((v) => v.lessonGroup).filter(Boolean)));
  }, [vocab, sourceFilter]);

  if (vocab.length === 0) return null;

  const q = query.trim().toLowerCase();
  const filtered = vocab.filter((v) => {
    if (sourceFilter !== 'all' && v.source !== sourceFilter) return false;
    if (lessonFilter !== 'all' && v.lessonGroup !== lessonFilter) return false;
    if (q) {
      const hay = `${v.script} ${v.translit} ${v.glossZh} ${v.glossEn || ''} ${v.pos || ''} ${v.notesZh || ''} ${v.lessonGroup}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const shown = filtered.slice(0, visibleLimit);

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
            <BookMarked className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>各教材本單元完整單詞表（共 {vocab.length} 條 · 篩選後 {filtered.length} 條）</span>
          </h3>
          <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            依原教材分課完整匯整每課單詞、詞性、動詞詞幹／構擬音與中英釋義；可開啟「遮蔽釋義自測」逐詞背誦。
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelfTest((v) => !v);
            setRevealedIds({});
          }}
          className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          {selfTest ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{selfTest ? '顯示全部釋義' : '遮蔽釋義自測模式'}</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          {sources.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  setLessonFilter('all');
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                全部教材 ({vocab.length})
              </button>
              {sources.map((src) => {
                const cnt = vocab.filter((v) => v.source === src).length;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({cnt})
                  </button>
                );
              })}
            </div>
          )}

          <div className="relative flex-1 min-w-[200px] max-w-xs ml-auto">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋詞目、轉寫、詞性或釋義…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {lessonGroups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLessonFilter('all')}
              className="px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              全部課次
            </button>
            {lessonGroups.map((lg) => {
              const cnt = vocab.filter(
                (v) => (sourceFilter === 'all' || v.source === sourceFilter) && v.lessonGroup === lg,
              ).length;
              return (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setLessonFilter(lg)}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'var(--bg-subtle)',
                    color: lessonFilter === lg ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {lg} ({cnt})
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Vocabulary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        {shown.map((v) => {
          const hideGloss = selfTest && !revealedIds[v.id];
          const docId = resolveReaderDocId(v.source);
          return (
            <div
              key={v.id}
              onClick={() => {
                if (selfTest) setRevealedIds((prev) => ({ ...prev, [v.id]: !prev[v.id] }));
              }}
              className={`paper-card rounded-xl p-3.5 space-y-1.5 ${selfTest ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-baseline gap-2 min-w-0">
                  {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'devanagari') && v.script && (
                    <span className={getScriptCssClass(kind, tibetanClass, 'sm')} style={{ color: 'var(--text-primary)' }}>
                      {v.script}
                    </span>
                  )}
                  {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'iast') && v.translit && (
                    <span className="iast-text text-[13px] font-medium" style={{ color: 'var(--accent)' }}>
                      {v.translit}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {v.pos && (
                    <span
                      className="font-mono text-[10.5px] px-1.5 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                    >
                      {v.pos}
                    </span>
                  )}
                  <span
                    className="font-mono text-[10.5px] px-1.5 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    {v.lessonGroup}
                  </span>
                </div>
              </div>

              {hideGloss ? (
                <div
                  className="text-[12px] italic py-1 px-2 rounded-md"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                >
                  點擊卡片顯示釋義與詞法註記…
                </div>
              ) : (
                <div className="space-y-0.5">
                  <div className="text-[13px] font-medium" style={{ color: 'var(--text-primary)' }}>
                    {v.glossZh}
                  </div>
                  {v.glossEn && (
                    <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                      {v.glossEn}
                    </div>
                  )}
                  {v.notesZh && (
                    <div className="text-[11.5px] leading-relaxed pt-0.5" style={{ color: 'var(--text-muted)' }}>
                      <InlineRichText text={v.notesZh} />
                    </div>
                  )}
                  {onOpenReader && docId && v.readerPage && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenReader(docId, v.readerPage);
                      }}
                      className="inline-flex items-center gap-1 text-[11px] bg-transparent border-0 p-0 pt-0.5 cursor-pointer hover:underline"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <BookOpenText className="w-3 h-3" />
                      <span>原書 p.{v.readerPage}</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {filtered.length > visibleLimit && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setVisibleLimit((n) => n + 80)}
            className="soft-cta px-4 py-2 text-[12.5px] font-medium cursor-pointer"
          >
            載入更多詞條（尚餘 {filtered.length - visibleLimit} 條）
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(filtered.length)}
            className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            一次顯示全部 {filtered.length} 條
          </button>
        </div>
      )}
    </div>
  );
}
