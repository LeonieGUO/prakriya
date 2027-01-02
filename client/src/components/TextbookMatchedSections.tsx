import { Fragment, useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  BookOpen,
  BookOpenText,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  FileText,
  GraduationCap,
  Layers,
  LayoutList,
  MessageSquareQuote,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Table2,
  Zap,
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

const EXER_MASTERED_KEY = 'prakriya_exer_mastered_v1';
const VOCAB_MASTERED_KEY = 'prakriya_vocab_mastered_v1';

function readBoolMap(key: string): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed as Record<string, boolean>;
    }
  } catch {
    // ignore
  }
  return {};
}

function writeBoolMap(key: string, map: Record<string, boolean>) {
  try {
    localStorage.setItem(key, JSON.stringify(map));
  } catch {
    // ignore
  }
}

function getSourceShortLabel(source: string): string {
  const meta = SOURCE_CATALOG[source];
  if (!meta) return source;
  return meta.shortName.split('《')[0].trim() || meta.shortName;
}

function getDefaultCommentaryLabel(source: string): string {
  if (source === 'Maurer' || source === 'MaurerVol2') return 'Maurer 原著詳解 (Notes & Commentary)';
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
    return `${tibetanClass} ${size === 'lg' ? 'text-[23px]' : size === 'sm' ? 'text-[17.5px]' : 'text-[20px]'} leading-relaxed`;
  }
  if (kind === 'tangut') {
    return `tangut-text ${size === 'lg' ? 'text-[25px]' : size === 'sm' ? 'text-[20px]' : 'text-[22px]'} leading-relaxed`;
  }
  if (kind === 'zh_phon') {
    return `font-semibold ${size === 'lg' ? 'text-[20px]' : size === 'sm' ? 'text-[15.5px]' : 'text-[17.5px]'} leading-relaxed`;
  }
  return `devanagari-text ${size === 'lg' ? 'text-[22px]' : size === 'sm' ? 'text-[17px]' : 'text-[19px]'} leading-relaxed`;
}

type PosCategoryKey = 'verbs' | 'nouns' | 'modifiers' | 'function' | 'other';

const POS_CATEGORIES: Array<{ key: PosCategoryKey; labelZh: string; subtitle: string }> = [
  { key: 'verbs', labelZh: '動詞與詞根', subtitle: 'Verbs & Roots' },
  { key: 'nouns', labelZh: '名詞與專名', subtitle: 'Nouns & Terms' },
  { key: 'modifiers', labelZh: '形容詞與副詞', subtitle: 'Adjectives & Adverbs' },
  { key: 'function', labelZh: '虛詞・代詞・助詞', subtitle: 'Particles, Pronouns & Connectors' },
  { key: 'other', labelZh: '音韻字例與其他', subtitle: 'Characters & Expressions' },
];

function classifyPos(entry: TextbookVocabEntry): PosCategoryKey {
  const p = (entry.pos || '').toLowerCase();
  const n = (entry.notesZh || '').toLowerCase();
  if (
    /\b(v|vt|vi|vb|verb|aux|cl\.\d|p\b|a\b|tr|intr)\b/.test(p) ||
    /動詞|词根|√|v1|v2|Σa|使動|及物|不及物/.test(p + ' ' + n)
  ) {
    return 'verbs';
  }
  if (/\b(part|pron|conj|prep|postp|ind|interj|dem|num|clitic)\b/.test(p) || /助詞|代詞|連詞|介詞|虛詞|前綴|後綴|格標記|數詞/.test(p)) {
    return 'function';
  }
  if (/\b(adj|adv)\b/.test(p) || /形容詞|副詞/.test(p)) {
    return 'modifiers';
  }
  if (/\b(n|m|f|nt|noun|pn|prop)\b/.test(p) || /名詞|專名/.test(p)) {
    return 'nouns';
  }
  return 'other';
}

/**
 * 1. Inline Knowledge-Point Examples (Serene Editorial Margin Style)
 * Clean progressive disclosure: shows crisp script + translit + translation by default,
 * with a quiet 1-click toggle to unfold the full Leipzig GlossBlock & Author Commentary.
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
  const [showAll, setShowAll] = useState(false);
  const [openGloss, setOpenGloss] = useState<Record<string, boolean>>({});

  const sources = useMemo(
    () => Array.from(new Set(examples.map((e) => e.source))),
    [examples],
  );

  useEffect(() => {
    setSourceFilter('all');
    setShowAll(false);
    setOpenGloss({});
  }, [examples]);

  if (examples.length === 0) return null;

  const filtered =
    sourceFilter === 'all' ? examples : examples.filter((e) => e.source === sourceFilter);
  const INLINE_CAP = 6;
  const visible = showAll ? filtered : filtered.slice(0, INLINE_CAP);

  return (
    <div
      className="mt-4 pt-3.5 border-t space-y-3"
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
          <span>語法舉隅（{examples.length} 例）</span>
          {collapsed ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>

        {!collapsed && sources.length > 1 && (
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setSourceFilter('all')}
              className="px-2 py-0.5 rounded-full text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'transparent',
                color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              全部
            </button>
            {sources.map((src) => (
              <button
                key={src}
                type="button"
                onClick={() => setSourceFilter(src)}
                className="px-2 py-0.5 rounded-full text-[11px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'transparent',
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
        <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
          {visible.map((ex, idx) => {
            const docId = resolveReaderDocId(ex.source, ex.readerDocId);
            const hasDetail = Boolean(ex.rawGloss || ex.authorCommentaryZh || ex.analysisZh);
            const expanded = Boolean(openGloss[ex.id]);
            return (
              <div
                key={ex.id}
                className="py-3 first:pt-1 last:pb-0 space-y-2"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1 flex-1">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] tabular-nums shrink-0" style={{ color: 'var(--text-muted)' }}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 space-y-0.5">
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
                        <div className="text-[13.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {ex.translationZh}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-1 shrink-0">
                    <span className="text-[10.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {ex.sourceRef}
                    </span>
                    <div className="flex items-center gap-2">
                      {hasDetail && (
                        <button
                          type="button"
                          onClick={() => setOpenGloss((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                          className="text-[11.5px] font-medium inline-flex items-center gap-0.5 bg-transparent border-0 p-0 cursor-pointer"
                          style={{ color: 'var(--accent)' }}
                        >
                          <span>{expanded ? '收合剖析' : ex.rawGloss ? '萊比錫剖析' : '拆解'}</span>
                          {expanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      )}
                      {onOpenReader && docId && (
                        <button
                          type="button"
                          onClick={() => onOpenReader(docId, ex.readerPage)}
                          className="text-[11px] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {ex.readerPage ? `p.${ex.readerPage}` : '原書'}
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {expanded && (
                  <div className="pl-6 space-y-2.5 pt-1">
                    {ex.rawGloss && (
                      <GlossBlock
                        raw={ex.rawGloss}
                        scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                        tibetanClass={tibetanClass}
                      />
                    )}
                    {ex.authorCommentaryZh && (
                      <div
                        className="text-[12.5px] leading-relaxed rounded-xl px-3.5 py-2.5"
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
                      <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        <InlineRichText text={ex.analysisZh} />
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
          {!showAll && filtered.length > INLINE_CAP && (
            <div className="pt-2.5">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="text-[12px] font-medium px-3 py-1 rounded-full cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                展開本節其餘 {filtered.length - INLINE_CAP} 條配套例句（共 {filtered.length} 例）
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/**
 * 1B. Full Unit Textbook Examples — Pedagogical Reading Ledger & Focus Study
 * Grouped by original textbook lesson with zero badge clutter, Active-Recall translation masking,
 * and on-demand Leipzig Gloss & Author Commentary drawers.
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
  const [viewMode, setViewMode] = useState<'editorial' | 'table'>('editorial');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [hideTranslation, setHideTranslation] = useState(false);
  const [expandAllDetails, setExpandAllDetails] = useState(false);
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});
  const [revealedTrans, setRevealedTrans] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(36);

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setQuery('');
    setHideTranslation(false);
    setExpandAllDetails(false);
    setOpenDetails({});
    setRevealedTrans({});
    setVisibleLimit(36);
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

  // Group displayed items cleanly by original textbook lesson so we don't repeat badges on every single sentence
  const grouped = useMemo(() => {
    const groups: Array<{ groupLabel: string; source: string; items: MatchedKnowledgeExample[] }> = [];
    const map = new Map<string, { groupLabel: string; source: string; items: MatchedKnowledgeExample[] }>();
    for (const ex of shown) {
      const lbl = ex.lessonGroup || getSourceShortLabel(ex.source);
      const key = `${ex.source}::${lbl}`;
      let g = map.get(key);
      if (!g) {
        g = { groupLabel: lbl, source: ex.source, items: [] };
        map.set(key, g);
        groups.push(g);
      }
      g.items.push(ex);
    }
    return groups;
  }, [shown]);

  return (
    <section className="space-y-4 pt-4">
      {/* Calm Editorial Header + Segmented View Mode */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Corpus Examples · 教材例句精讀
          </div>
          <h3 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            原典例句講義（{filtered.length} / {examples.length} 句）
          </h3>
          <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
            按原書課次分組呈現；點擊任一句即可展開萊比錫逐詞標註與原著註解，亦可開啟「遮譯文直讀」訓練語感。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="apple-segmented inline-flex items-center gap-0.5">
            <button
              type="button"
              onClick={() => setViewMode('editorial')}
              data-active={viewMode === 'editorial'}
              className="apple-segmented-item px-2.5 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <LayoutList className="w-3.5 h-3.5" />
              <span>講義精讀</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              data-active={viewMode === 'table'}
              className="apple-segmented-item px-2.5 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>雙語速覽表</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiet Control Strip: Filters + Active Recall + Expand All + Search */}
      <div
        className="rounded-2xl px-4 py-3 space-y-2.5"
        style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {sources.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    setLessonFilter('all');
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-card)',
                    color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  全部教材
                </button>
                {sources.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-card)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({examples.filter((e) => e.source === src).length})
                  </button>
                ))}
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setHideTranslation((v) => !v);
                setRevealedTrans({});
              }}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: hideTranslation ? 'var(--success-soft)' : 'var(--bg-card)',
                color: hideTranslation ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${hideTranslation ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              {hideTranslation ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
              <span>{hideTranslation ? '顯示全部譯文' : '遮譯文練直讀'}</span>
            </button>

            <button
              type="button"
              onClick={() => setExpandAllDetails((v) => !v)}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
              style={{
                backgroundColor: expandAllDetails ? 'var(--accent-soft)' : 'var(--bg-card)',
                color: expandAllDetails ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${expandAllDetails ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              <Sparkles className="w-3 h-3" />
              <span>{expandAllDetails ? '收合全部萊比錫' : '展開全部萊比錫'}</span>
            </button>
          </div>

          <div className="relative min-w-[180px] flex-1 max-w-[240px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="檢索例句、轉寫或語法…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {lessonGroups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <span className="text-[11px] mr-1" style={{ color: 'var(--text-muted)' }}>
              原書課次：
            </span>
            <button
              type="button"
              onClick={() => setLessonFilter('all')}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'transparent',
                color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              全部
            </button>
            {lessonGroups.map((lg) => (
              <button
                key={lg}
                type="button"
                onClick={() => setLessonFilter(lg)}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                style={{
                  backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'transparent',
                  color: lessonFilter === lg ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                {lg}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Grouped Editorial Presentation */}
      <div className="space-y-5">
        {grouped.map((grp) => (
          <div
            key={`${grp.source}-${grp.groupLabel}`}
            className="paper-card rounded-[20px] overflow-hidden"
          >
            {/* Quiet Chapter Ribbon */}
            <div
              className="px-5 py-3 flex items-center justify-between gap-2 border-b"
              style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex items-center gap-2">
                <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {grp.groupLabel}
                </span>
                <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  · {getSourceShortLabel(grp.source)}
                </span>
              </div>
              <span className="text-[11px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {grp.items.length} 例
              </span>
            </div>

            {viewMode === 'editorial' ? (
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {grp.items.map((ex, idx) => {
                  const docId = resolveReaderDocId(ex.source, ex.readerDocId);
                  const isDetailOpen = expandAllDetails || Boolean(openDetails[ex.id]);
                  const showTrans = !hideTranslation || Boolean(revealedTrans[ex.id]);
                  return (
                    <div
                      key={ex.id}
                      className="px-5 py-4 space-y-2.5 transition-colors"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-baseline gap-3.5 min-w-0 flex-1">
                          <span
                            className="font-mono text-[11.5px] tabular-nums shrink-0 pt-1"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {ex.itemNumber ? String(ex.itemNumber).padStart(2, '0') : String(idx + 1).padStart(2, '0')}
                          </span>
                          <div className="min-w-0 flex-1 space-y-1">
                            {/* Hero Script */}
                            {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'devanagari') && (
                              <div className={getScriptCssClass(kind, tibetanClass, 'lg')} style={{ color: 'var(--text-primary)' }}>
                                {ex.script}
                              </div>
                            )}
                            {/* Transliteration */}
                            {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'iast') && ex.translit && (
                              <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                                {ex.translit}
                              </div>
                            )}
                            {/* Translation (Active Recall aware) */}
                            {showTrans ? (
                              <div className="text-[14px] leading-relaxed pt-0.5" style={{ color: 'var(--text-secondary)' }}>
                                {ex.translationZh}
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setRevealedTrans((p) => ({ ...p, [ex.id]: true }))}
                                className="mt-1 text-[12px] italic px-2.5 py-0.5 rounded-md cursor-pointer bg-transparent"
                                style={{
                                  color: 'var(--text-muted)',
                                  border: '1px dashed var(--border-subtle)',
                                }}
                              >
                                點擊核對中文譯文…
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Minimal Right Actions */}
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => setOpenDetails((p) => ({ ...p, [ex.id]: !isDetailOpen }))}
                            className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
                            style={{
                              backgroundColor: isDetailOpen ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                              color: isDetailOpen ? 'var(--accent)' : 'var(--text-secondary)',
                              border: `1px solid ${isDetailOpen ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                            }}
                          >
                            <span>{isDetailOpen ? '收合解析' : ex.rawGloss ? '萊比錫＆原註' : '語法解析'}</span>
                            {isDetailOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>
                          {onOpenReader && docId && ex.readerPage && (
                            <button
                              type="button"
                              onClick={() => onOpenReader(docId, ex.readerPage)}
                              className="text-[11px] font-mono bg-transparent border-0 p-0 cursor-pointer hover:underline"
                              style={{ color: 'var(--text-muted)' }}
                            >
                              p.{ex.readerPage} ↗
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Progressive Disclosure Analytical Drawer */}
                      {isDetailOpen && (
                        <div className="pl-7 pt-1 space-y-2.5">
                          {ex.rawGloss && (
                            <GlossBlock
                              raw={ex.rawGloss}
                              scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                              tibetanClass={tibetanClass}
                            />
                          )}
                          {ex.authorCommentaryZh && (
                            <div
                              className="rounded-xl px-4 py-2.5 text-[13px] leading-relaxed"
                              style={{
                                backgroundColor: 'var(--accent-soft)',
                                color: 'var(--text-primary)',
                                borderLeft: '2.5px solid var(--accent)',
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
                              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                            >
                              <InlineRichText text={ex.analysisZh} />
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* Clean Bilingual Reading Table */
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b text-[11px] uppercase tracking-wide" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}>
                      <th className="py-2.5 pl-5 pr-2 w-10">#</th>
                      <th className="py-2.5 px-3">原文與轉寫</th>
                      <th className="py-2.5 px-3">現代中文譯文</th>
                      <th className="py-2.5 pl-3 pr-5 text-right w-28">深度剖析</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                    {grp.items.map((ex, idx) => {
                      const isDetailOpen = expandAllDetails || Boolean(openDetails[ex.id]);
                      const showTrans = !hideTranslation || Boolean(revealedTrans[ex.id]);
                      return (
                        <tr
                          key={ex.id}
                          className="align-top transition-colors hover:bg-white/[0.02]"
                          style={{ borderColor: 'var(--border-hairline)' }}
                        >
                          <td className="py-3 pl-5 pr-2 font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                            {ex.itemNumber || idx + 1}
                          </td>
                          <td className="py-3 px-3 space-y-0.5">
                            <div className={getScriptCssClass(kind, tibetanClass, 'sm')} style={{ color: 'var(--text-primary)' }}>
                              {ex.script}
                            </div>
                            {ex.translit && (
                              <div className="iast-text text-[12px]" style={{ color: 'var(--accent)' }}>
                                {ex.translit}
                              </div>
                            )}
                            {isDetailOpen && (
                              <div className="pt-2.5 space-y-2 max-w-2xl">
                                {ex.rawGloss && (
                                  <GlossBlock
                                    raw={ex.rawGloss}
                                    scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                                    tibetanClass={tibetanClass}
                                  />
                                )}
                                {ex.authorCommentaryZh && (
                                  <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                    <strong style={{ color: 'var(--accent)' }}>原著註：</strong>
                                    <InlineRichText text={ex.authorCommentaryZh} />
                                  </div>
                                )}
                                {ex.analysisZh && (
                                  <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    <InlineRichText text={ex.analysisZh} />
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="py-3 px-3 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {showTrans ? (
                              ex.translationZh
                            ) : (
                              <button
                                type="button"
                                onClick={() => setRevealedTrans((p) => ({ ...p, [ex.id]: true }))}
                                className="text-[11.5px] italic bg-transparent border-0 p-0 cursor-pointer underline"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                顯示譯文
                              </button>
                            )}
                          </td>
                          <td className="py-3 pl-3 pr-5 text-right">
                            <button
                              type="button"
                              onClick={() => setOpenDetails((p) => ({ ...p, [ex.id]: !isDetailOpen }))}
                              className="text-[11.5px] font-medium bg-transparent border-0 p-0 cursor-pointer"
                              style={{ color: 'var(--accent)' }}
                            >
                              {isDetailOpen ? '收合 ▴' : '萊比錫 ▾'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {filtered.length > visibleLimit && (
        <div className="flex items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => setVisibleLimit((n) => n + 40)}
            className="soft-cta px-4 py-2 text-[12.5px] font-medium cursor-pointer"
          >
            載入更多例句（尚餘 {filtered.length - visibleLimit} 句）
          </button>
          <button
            type="button"
            onClick={() => setVisibleLimit(filtered.length)}
            className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            全部顯示 ({filtered.length})
          </button>
        </div>
      )}
    </section>
  );
}

/**
 * 2. Textbook-Matched Readings Section (Editorial Anthology Layout)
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
  const [activeIdx, setActiveIdx] = useState(0);
  const [browseAll, setBrowseAll] = useState(false);

  useEffect(() => {
    setSourceFilter('all');
    setActiveIdx(0);
    setBrowseAll(readings.length <= 5);
  }, [unitId, readings.length]);

  const sources = useMemo(
    () => Array.from(new Set(readings.map((r) => r.source))),
    [readings],
  );

  if (readings.length === 0) return null;

  const visible =
    sourceFilter === 'all' ? readings : readings.filter((r) => r.source === sourceFilter);
  const safeIdx = Math.min(activeIdx, Math.max(0, visible.length - 1));
  const displayed = browseAll ? visible : visible[safeIdx] ? [visible[safeIdx]] : [];

  return (
    <div className="space-y-4 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Annotated Anthology · 原典精讀選輯
          </div>
          <h3 className="apple-heading text-[18px] font-semibold m-0 inline-flex items-center gap-2">
            <FileText className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>教材對應課文精讀（{visible.length} 篇）</span>
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {visible.length > 5 && (
            <div className="apple-segmented inline-flex items-center gap-0.5">
              <button
                type="button"
                onClick={() => setBrowseAll(false)}
                data-active={!browseAll}
                className="apple-segmented-item px-2.5 py-1 text-[12px] font-medium cursor-pointer"
              >
                逐篇精讀
              </button>
              <button
                type="button"
                onClick={() => setBrowseAll(true)}
                data-active={browseAll}
                className="apple-segmented-item px-2.5 py-1 text-[12px] font-medium cursor-pointer"
              >
                全文展開
              </button>
            </div>
          )}

          {sources.length > 1 && (
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  setSourceFilter('all');
                  setActiveIdx(0);
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                style={{
                  backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                全部 ({readings.length})
              </button>
              {sources.map((src) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => {
                    setSourceFilter(src);
                    setActiveIdx(0);
                  }}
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
      </div>

      {/* Chapter Pill Navigator when in Focused Single-Passage Mode */}
      {!browseAll && visible.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          {visible.map((r, i) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setActiveIdx(i)}
              className="px-2.5 py-1 rounded-lg text-[11.5px] font-mono shrink-0 cursor-pointer"
              style={{
                backgroundColor: i === safeIdx ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: i === safeIdx ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${i === safeIdx ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
              title={r.titleZh}
            >
              {String(i + 1).padStart(2, '0')}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-4">
        {displayed.map((r) => {
          const docId = resolveReaderDocId(r.source, r.readerDocId);
          return (
            <article
              key={r.id}
              className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                <div className="space-y-1 min-w-0">
                  <div className="text-[11.5px] font-mono" style={{ color: 'var(--accent)' }}>
                    {r.sourceRef}
                  </div>
                  <h4 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                    {r.titleZh}
                  </h4>
                  {r.linkedTopics.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {r.linkedTopics.map((topic, ti) => (
                        <span
                          key={ti}
                          className="text-[11px] px-2 py-0.5 rounded-md"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {onOpenReader && docId && (
                  <button
                    type="button"
                    onClick={() => onOpenReader(docId, r.readerPage)}
                    className="soft-cta px-3 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    <BookOpenText className="w-3.5 h-3.5" />
                    <span>{r.readerPage ? `原書 p.${r.readerPage}` : '開啟原書'}</span>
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
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                >
                  <strong style={{ color: 'var(--text-primary)' }}>語法精講：</strong>
                  <InlineRichText text={r.walkthroughZh} />
                </div>
              )}

              {r.parallelText && (
                <div
                  className="rounded-xl px-4 py-3 space-y-1"
                  style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="text-[11px] font-mono" style={{ color: 'var(--tibetan)' }}>
                    {r.parallelText.label}
                  </div>
                  <div className={r.parallelText.isTibetan ? `${tibetanClass} text-[18px]` : 'devanagari-text text-[17px]'}>
                    {r.parallelText.script}
                  </div>
                  <div className="iast-text text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                    {r.parallelText.translit}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {!browseAll && visible.length > 1 && (
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            className="soft-cta px-3.5 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-35"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>上一篇</span>
          </button>
          <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
            第 {safeIdx + 1} / {visible.length} 篇
          </span>
          <button
            type="button"
            disabled={safeIdx >= visible.length - 1}
            onClick={() => setActiveIdx((i) => Math.min(visible.length - 1, i + 1))}
            className="soft-cta px-3.5 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-35"
          >
            <span>下一篇</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * 3. Exhaustive Textbook Exercises — Guided Focus Studio + Annotated Sheet Mode
 * Replaces the fatiguing wall of 50 open textareas with a focused, keyboard-navigable practice studio
 * (Space = reveal Leipzig Gloss + Author Commentary, ←/→ = step, persistent mastery tracking)
 * AND a compact collapsible Annotated Study Sheet for rapid review.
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
  const [studyMode, setStudyMode] = useState<'focus' | 'sheet'>('sheet');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [revealAllSheet, setRevealAllSheet] = useState(true);
  const [sheetGlossOpen, setSheetGlossOpen] = useState<Record<string, boolean>>({});
  const [sheetLimit, setSheetLimit] = useState(30);
  const [showScratchpad, setShowScratchpad] = useState(false);
  const [mcqPicked, setMcqPicked] = useState<Record<string, string>>({});
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<Record<string, boolean>>(() => readBoolMap(EXER_MASTERED_KEY));
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setOnlyUnmastered(false);
    setQuery('');
    setActiveIndex(0);
    setRevealAllSheet(true);
    setSheetGlossOpen({});
    setSheetLimit(30);
  }, [unitId]);

  const toggleMastered = useCallback((id: string) => {
    setMastered((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeBoolMap(EXER_MASTERED_KEY, next);
      return next;
    });
  }, []);

  const sources = useMemo(
    () => Array.from(new Set(exercises.map((e) => e.source))),
    [exercises],
  );

  const lessonGroups = useMemo(() => {
    const pool = sourceFilter === 'all' ? exercises : exercises.filter((e) => e.source === sourceFilter);
    return Array.from(new Set(pool.map((e) => e.lessonGroup).filter((g): g is string => Boolean(g))));
  }, [exercises, sourceFilter]);

  const q = query.trim().toLowerCase();
  const visible = useMemo(
    () =>
      exercises.filter((e) => {
        if (sourceFilter !== 'all' && e.source !== sourceFilter) return false;
        if (lessonFilter !== 'all' && e.lessonGroup !== lessonFilter) return false;
        if (onlyUnmastered && mastered[e.id]) return false;
        if (q) {
          const hay = `${e.sourceRef} ${e.lessonGroup || ''} ${e.itemNumber || ''} ${e.promptZh} ${e.stimulusScript || ''} ${e.stimulusTranslit || ''} ${e.answer} ${e.explanationZh} ${e.authorCommentaryZh || ''}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    [exercises, sourceFilter, lessonFilter, onlyUnmastered, mastered, q],
  );

  const safeIdx = Math.min(activeIndex, Math.max(0, visible.length - 1));
  const activeEx = visible[safeIdx];

  // Keyboard shortcuts in Guided Focus Studio
  useEffect(() => {
    if (studyMode !== 'focus' || !activeEx) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((i) => Math.min(visible.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((i) => Math.max(0, i - 1));
      } else if (e.key === ' ' && activeEx.kind !== 'mcq') {
        e.preventDefault();
        setRevealed((p) => ({ ...p, [activeEx.id]: !p[activeEx.id] }));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [studyMode, activeEx, visible.length]);

  if (exercises.length === 0) return null;

  const doneCount = exercises.filter((e) => Boolean(mastered[e.id]) || Boolean(mcqPicked[e.id])).length;
  const pct = Math.round((doneCount / Math.max(1, exercises.length)) * 100);

  const renderSolutionBody = (ex: MatchedTextbookExercise, isMcq: boolean) => {
    const picked = mcqPicked[ex.id];
    const isCorrect = picked === ex.answer;
    return (
      <div className="space-y-3 pt-2">
        {/* Clean Model Answer Header */}
        <div
          className="rounded-xl px-4 py-3 space-y-1"
          style={{
            backgroundColor: isMcq && picked && !isCorrect ? 'var(--vermilion-soft)' : 'var(--success-soft)',
            border: `1px solid ${isMcq && picked && !isCorrect ? 'var(--vermilion)' : 'var(--success-border)'}`,
          }}
        >
          <div
            className="text-[11px] font-semibold uppercase tracking-wide"
            style={{ color: isMcq && picked && !isCorrect ? 'var(--vermilion)' : 'var(--emerald)' }}
          >
            {isMcq && picked ? (isCorrect ? '✓ 回答正確' : '✗ 參考正解') : '參考解答與譯文'}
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
          <div className="text-[14px] font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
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

        {/* Dedicated Author's Commentary Card (Maurer / Bialek / Hahn / Samuels / Tournadre) */}
        {ex.authorCommentaryZh && (
          <div
            className="rounded-xl px-4 py-3 text-[13px] leading-relaxed"
            style={{
              backgroundColor: 'var(--accent-soft)',
              color: 'var(--text-primary)',
              borderLeft: '3px solid var(--accent)',
            }}
          >
            <div className="text-[11.5px] font-semibold mb-1 inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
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
            className="rounded-xl px-4 py-2.5 text-[13px] leading-relaxed"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
          >
            <strong style={{ color: 'var(--text-primary)' }}>語法與結構要點：</strong>
            <InlineRichText text={ex.explanationZh} />
          </div>
        )}
      </div>
    );
  };

  return (
    <section className="space-y-4 pt-3">
      {/* Header + Segmented Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Guided Practice Studio · 教材原題演練
          </div>
          <h3 className="apple-heading text-[18px] font-semibold m-0 inline-flex items-center gap-2">
            <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>
              原書課後練習（{exercises.length} 題 · 已掌握 {doneCount}）
            </span>
          </h3>
        </div>

        <div className="apple-segmented inline-flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setStudyMode('sheet')}
            data-active={studyMode === 'sheet'}
            className="apple-segmented-item px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LayoutList className="w-3.5 h-3.5" />
            <span>分課原題與詳解（推薦）</span>
          </button>
          <button
            type="button"
            onClick={() => setStudyMode('focus')}
            data-active={studyMode === 'focus'}
            className="apple-segmented-item px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>逐題遮答演練</span>
          </button>
        </div>
      </div>

      {/* Mastery Progress Bar */}
      <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            backgroundColor: 'var(--emerald)',
            transition: 'width 280ms var(--ease-out)',
          }}
        />
      </div>

      {/* Quiet Filter Ribbon */}
      <div
        className="rounded-2xl px-4 py-3 space-y-2.5"
        style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {sources.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    setLessonFilter('all');
                    setActiveIndex(0);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-card)',
                    color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  全部教材
                </button>
                {sources.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                      setActiveIndex(0);
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-card)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({exercises.filter((e) => e.source === src).length})
                  </button>
                ))}
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setOnlyUnmastered((v) => !v);
                setActiveIndex(0);
              }}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: onlyUnmastered ? 'var(--success-soft)' : 'var(--bg-card)',
                color: onlyUnmastered ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${onlyUnmastered ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              {onlyUnmastered ? '僅顯示未掌握 ✓' : '只練未掌握'}
            </button>

            {studyMode === 'sheet' && (
              <button
                type="button"
                onClick={() => {
                  setRevealAllSheet((v) => !v);
                  setRevealed({});
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: revealAllSheet ? 'var(--accent-soft)' : 'var(--bg-card)',
                  color: revealAllSheet ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${revealAllSheet ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {revealAllSheet ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                <span>{revealAllSheet ? '遮住解答自測' : '展開全部解答與詳解'}</span>
              </button>
            )}
          </div>

          <div className="relative min-w-[170px] flex-1 max-w-[230px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              placeholder="搜尋題號、原句或詳解…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {lessonGroups.length > 1 && (
          <div className="flex flex-wrap items-center gap-1 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            <span className="text-[11px] mr-1" style={{ color: 'var(--text-muted)' }}>
              原書課次：
            </span>
            <button
              type="button"
              onClick={() => {
                setLessonFilter('all');
                setActiveIndex(0);
              }}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
              style={{
                backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'transparent',
                color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              全部
            </button>
            {lessonGroups.map((lg) => {
              const cnt = exercises.filter(
                (e) => (sourceFilter === 'all' || e.source === sourceFilter) && e.lessonGroup === lg,
              ).length;
              return (
                <button
                  key={lg}
                  type="button"
                  onClick={() => {
                    setLessonFilter(lg);
                    setActiveIndex(0);
                  }}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'transparent',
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

      {visible.length === 0 ? (
        <div className="paper-card rounded-2xl p-8 text-center space-y-2">
          <div className="text-[15px] font-semibold" style={{ color: 'var(--emerald)' }}>
            🎉 篩選範圍內的練習題已全部掌握！
          </div>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered(false);
              setQuery('');
              setLessonFilter('all');
            }}
            className="soft-cta px-3.5 py-1.5 text-[12.5px] cursor-pointer"
          >
            重設篩選檢視全部題目
          </button>
        </div>
      ) : studyMode === 'focus' && activeEx ? (
        /* ==================== MODE 1: GUIDED FOCUS STUDIO (ONE QUESTION AT A TIME) ==================== */
        <div className="space-y-3">
          {/* Compact Numbered Jump Strip with Quiet Lesson Dividers */}
          <div className="flex flex-wrap items-center gap-1.5 pb-1">
            {visible.map((e, i) => {
              const cur = i === safeIdx;
              const isDone = Boolean(mastered[e.id]);
              const grpLabel = e.lessonGroup || getSourceShortLabel(e.source);
              const prevGrpLabel = i > 0 ? (visible[i - 1].lessonGroup || getSourceShortLabel(visible[i - 1].source)) : null;
              const showGroupDivider = lessonGroups.length > 1 && lessonFilter === 'all' && grpLabel !== prevGrpLabel;
              return (
                <Fragment key={e.id}>
                  {showGroupDivider && (
                    <span
                      className={`text-[10.5px] font-medium px-2 py-0.5 rounded-md select-none ${i > 0 ? 'ml-1.5' : ''}`}
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-muted)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      {grpLabel}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className="w-7 h-7 rounded-lg text-[11px] font-mono tabular-nums shrink-0 inline-flex items-center justify-center cursor-pointer transition-all"
                    style={{
                      backgroundColor: cur
                        ? 'var(--primary-bg)'
                        : isDone
                          ? 'var(--success-soft)'
                          : 'var(--bg-subtle)',
                      color: cur
                        ? 'var(--primary-fg)'
                        : isDone
                          ? 'var(--emerald)'
                          : 'var(--text-muted)',
                      border: `1px solid ${cur ? 'var(--primary-bg)' : isDone ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                      fontWeight: cur ? 600 : 400,
                    }}
                    title={`${e.lessonGroup || e.sourceRef} #${e.itemNumber || i + 1}`}
                  >
                    {e.itemNumber && e.itemNumber.length <= 3 ? e.itemNumber : i + 1}
                  </button>
                </Fragment>
              );
            })}
          </div>

          {/* Focused Single Exercise Studio Card */}
          {(() => {
            const ex = activeEx;
            const docId = resolveReaderDocId(ex.source, ex.readerDocId);
            const isMcq = ex.kind === 'mcq' && Array.isArray(ex.options) && ex.options.length > 0;
            const picked = mcqPicked[ex.id];
            const isRevealed = Boolean(revealed[ex.id]);
            const isMastered = Boolean(mastered[ex.id]);

            return (
              <div className="paper-card rounded-[24px] p-6 sm:p-7 space-y-5">
                {/* Quiet Top Citation Line */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                      {ex.lessonGroup || getSourceShortLabel(ex.source)}
                      {ex.itemNumber ? ` · 第 ${ex.itemNumber} 題` : ` · 第 ${safeIdx + 1} 題`}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>·</span>
                    <span style={{ color: 'var(--text-muted)' }}>{EXERCISE_KIND_LABELS[ex.kind]}</span>
                    {ex.linkedTopicZh && (
                      <>
                        <span style={{ color: 'var(--text-muted)' }}>·</span>
                        <span style={{ color: 'var(--text-secondary)' }}>{ex.linkedTopicZh}</span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-2.5 text-[11.5px]">
                    <span className="font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {safeIdx + 1} / {visible.length}
                    </span>
                    {onOpenReader && docId && (
                      <button
                        type="button"
                        onClick={() => onOpenReader(docId, ex.readerPage)}
                        className="inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer hover:underline"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        <BookOpenText className="w-3 h-3" />
                        <span>{ex.readerPage ? `p.${ex.readerPage}` : '原書'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Prompt & Prominent Stimulus */}
                <div className="space-y-3">
                  <div className="text-[14.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    <InlineRichText text={ex.promptZh} />
                  </div>

                  {(ex.stimulusScript || ex.stimulusTranslit) && (
                    <div
                      className="rounded-2xl px-5 py-4 space-y-1.5"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-hairline)',
                      }}
                    >
                      {ex.stimulusScript && (
                        <div className={getScriptCssClass(kind, tibetanClass, 'lg')} style={{ color: 'var(--text-primary)' }}>
                          {ex.stimulusScript}
                        </div>
                      )}
                      {ex.stimulusTranslit && (
                        <div className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                          {ex.stimulusTranslit}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Interaction Area */}
                {isMcq ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                            onClick={() => setMcqPicked((p) => ({ ...p, [ex.id]: opt }))}
                            className="pressable text-left rounded-xl px-4 py-3 text-[14px] script-safe cursor-pointer"
                            style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {picked && renderSolutionBody(ex, true)}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {showScratchpad && (
                      <textarea
                        rows={2}
                        value={drafts[ex.id] || ''}
                        onChange={(e) => setDrafts((p) => ({ ...p, [ex.id]: e.target.value }))}
                        placeholder="在此打草稿、試譯或拆解格位／連音…"
                        className="w-full rounded-xl px-4 py-2.5 text-[13.5px] outline-none resize-y"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setRevealed((p) => ({ ...p, [ex.id]: !isRevealed }))}
                          className="primary-cta px-4 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {isRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                          <span>
                            {isRevealed
                              ? '收合解答'
                              : ex.authorCommentaryZh
                                ? '核對解答・萊比錫標註與原著詳解'
                                : '核對解答與萊比錫標註'}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setShowScratchpad((v) => !v)}
                          className="ghost-btn px-3 py-2 text-[12px] cursor-pointer"
                          style={{ border: '1px solid var(--border-hairline)' }}
                        >
                          {showScratchpad ? '隱藏草稿欄' : '開啟草稿欄'}
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleMastered(ex.id)}
                        className="px-3.5 py-2 rounded-full text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: isMastered ? 'var(--success-soft)' : 'var(--bg-subtle)',
                          color: isMastered ? 'var(--emerald)' : 'var(--text-secondary)',
                          border: `1px solid ${isMastered ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                        }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isMastered ? '已掌握' : '標記已掌握'}</span>
                      </button>
                    </div>

                    {isRevealed && renderSolutionBody(ex, false)}
                  </div>
                )}

                {/* Bottom Prev / Next Bar */}
                <div
                  className="pt-4 border-t flex items-center justify-between gap-3"
                  style={{ borderColor: 'var(--border-hairline)' }}
                >
                  <button
                    type="button"
                    disabled={safeIdx === 0}
                    onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
                    className="soft-cta px-3.5 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-30"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>上一題</span>
                  </button>

                  <span className="hidden sm:inline text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    快捷鍵：← / → 換題 · Space 核對答案
                  </span>

                  <button
                    type="button"
                    disabled={safeIdx >= visible.length - 1}
                    onClick={() => setActiveIndex((i) => Math.min(visible.length - 1, i + 1))}
                    className="soft-cta px-3.5 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-30"
                  >
                    <span>下一題</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      ) : (
        /* ==================== MODE 2: TEXTBOOK-GROUPED ANNOTATED EXERCISE SHEET ==================== */
        (() => {
          const effectiveLimit = lessonFilter !== 'all' ? visible.length : sheetLimit;
          const sliced = visible.slice(0, effectiveLimit);
          const groups: Array<{ groupLabel: string; source: string; items: MatchedTextbookExercise[] }> = [];
          const gMap = new Map<string, { groupLabel: string; source: string; items: MatchedTextbookExercise[] }>();
          for (const ex of sliced) {
            const lbl = ex.lessonGroup || getSourceShortLabel(ex.source);
            const key = `${ex.source}::${lbl}`;
            let g = gMap.get(key);
            if (!g) {
              g = { groupLabel: lbl, source: ex.source, items: [] };
              gMap.set(key, g);
              groups.push(g);
            }
            g.items.push(ex);
          }

          return (
            <div className="space-y-4">
              {groups.map((grp) => (
                <div key={`${grp.source}-${grp.groupLabel}`} className="paper-card rounded-[20px] overflow-hidden">
                  {/* Textbook Chapter Header Banner */}
                  <div
                    className="px-5 py-3 flex flex-wrap items-center justify-between gap-2 border-b"
                    style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                  >
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                      <span className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                        {grp.groupLabel}
                      </span>
                      <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        · {getSourceShortLabel(grp.source)} 原書課後練習與詳解
                      </span>
                    </div>
                    <span className="text-[11.5px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                      {grp.items.length} 題
                    </span>
                  </div>

                  <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                    {grp.items.map((ex, idx) => {
                      const docId = resolveReaderDocId(ex.source, ex.readerDocId);
                      const isOpen = revealAllSheet ? !revealed[ex.id] : Boolean(revealed[ex.id]);
                      const isMastered = Boolean(mastered[ex.id]);
                      const isGlossOpen = Boolean(sheetGlossOpen[ex.id]);
                      return (
                        <div key={ex.id} className="px-5 py-4 space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-baseline gap-3 flex-1 min-w-0">
                              <span
                                className="font-mono text-[11.5px] font-semibold tabular-nums shrink-0 px-1.5 py-0.5 rounded"
                                style={{
                                  backgroundColor: isMastered ? 'var(--success-soft)' : 'var(--bg-subtle)',
                                  color: isMastered ? 'var(--emerald)' : 'var(--accent)',
                                }}
                              >
                                {ex.itemNumber ? `#${ex.itemNumber}` : `#${String(idx + 1).padStart(2, '0')}`}
                              </span>
                              <div className="min-w-0 space-y-1 flex-1">
                                {ex.stimulusScript ? (
                                  <div className={getScriptCssClass(kind, tibetanClass, 'md')} style={{ color: 'var(--text-primary)' }}>
                                    {ex.stimulusScript}
                                  </div>
                                ) : (
                                  <div className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
                                    <InlineRichText text={ex.promptZh} />
                                  </div>
                                )}
                                {ex.stimulusTranslit && (
                                  <div className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                                    {ex.stimulusTranslit}
                                  </div>
                                )}
                                {ex.stimulusScript && (
                                  <div className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                                    <InlineRichText text={ex.promptZh} />
                                    {ex.linkedTopicZh && (
                                      <span className="ml-2 font-mono text-[11px] opacity-80">· {ex.linkedTopicZh}</span>
                                    )}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              {onOpenReader && docId && ex.readerPage && (
                                <button
                                  type="button"
                                  onClick={() => onOpenReader(docId, ex.readerPage)}
                                  className="text-[11px] font-mono bg-transparent border-0 p-0 cursor-pointer hover:underline"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  p.{ex.readerPage} ↗
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => toggleMastered(ex.id)}
                                className="p-1 rounded-md cursor-pointer bg-transparent border-0"
                                style={{ color: isMastered ? 'var(--emerald)' : 'var(--text-muted)' }}
                                title={isMastered ? '已掌握' : '標記已掌握'}
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setRevealed((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
                                style={{
                                  backgroundColor: isOpen ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                                  color: isOpen ? 'var(--accent)' : 'var(--text-secondary)',
                                  border: `1px solid ${isOpen ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                                }}
                              >
                                <span>{isOpen ? '收合解答' : '看解答與講解'}</span>
                                {isOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                              </button>
                            </div>
                          </div>

                          {isOpen && (
                            <div className="pl-7 space-y-2">
                              {/* Direct Model Answer */}
                              <div
                                className="rounded-xl px-3.5 py-2.5 space-y-1"
                                style={{ backgroundColor: 'var(--success-soft)', border: '1px solid var(--success-border)' }}
                              >
                                <div className="flex flex-wrap items-baseline gap-2">
                                  <span className="text-[11px] font-semibold uppercase tracking-wide shrink-0" style={{ color: 'var(--emerald)' }}>
                                    參考解答
                                  </span>
                                  {ex.answerScript && (
                                    <span className={getScriptCssClass(kind, tibetanClass, 'sm')} style={{ color: 'var(--text-primary)' }}>
                                      {ex.answerScript}
                                    </span>
                                  )}
                                  {ex.answerTranslit && (
                                    <span className="iast-text text-[12.5px]" style={{ color: 'var(--accent)' }}>
                                      {ex.answerTranslit}
                                    </span>
                                  )}
                                </div>
                                <div className="text-[13.5px] font-medium leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                  {ex.answer}
                                </div>
                              </div>

                              {/* Author Commentary + Explanation directly visible */}
                              {ex.authorCommentaryZh && (
                                <div
                                  className="rounded-xl px-3.5 py-2 text-[12.5px] leading-relaxed"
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
                              {ex.explanationZh && (
                                <div
                                  className="rounded-xl px-3.5 py-2 text-[12.5px] leading-relaxed"
                                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                                >
                                  <strong style={{ color: 'var(--text-primary)' }}>語法講解：</strong>
                                  <InlineRichText text={ex.explanationZh} />
                                </div>
                              )}

                              {/* Optional 1-click Leipzig Gloss drawer so sheet stays clean and scannable */}
                              {ex.rawGloss && (
                                <div>
                                  <button
                                    type="button"
                                    onClick={() => setSheetGlossOpen((p) => ({ ...p, [ex.id]: !p[ex.id] }))}
                                    className="text-[11.5px] font-medium inline-flex items-center gap-1 bg-transparent border-0 p-0 cursor-pointer"
                                    style={{ color: 'var(--accent)' }}
                                  >
                                    <Sparkles className="w-3 h-3" />
                                    <span>{isGlossOpen ? '收合萊比錫逐詞標注' : '展開萊比錫逐詞標注 (Leipzig Gloss)'}</span>
                                    {isGlossOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                                  </button>
                                  {isGlossOpen && (
                                    <div className="pt-2">
                                      <GlossBlock
                                        raw={ex.rawGloss}
                                        scriptMode={kind === 'sanskrit' ? scriptMode : 'both'}
                                        tibetanClass={tibetanClass}
                                      />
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
                </div>
              ))}

              {visible.length > effectiveLimit && (
                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setSheetLimit((n) => n + 40)}
                    className="soft-cta px-4 py-2 text-[12.5px] font-medium cursor-pointer"
                  >
                    載入更多原書習題（尚餘 {visible.length - effectiveLimit} 題）
                  </button>
                  <button
                    type="button"
                    onClick={() => setSheetLimit(visible.length)}
                    className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    全部顯示 ({visible.length} 題)
                  </button>
                </div>
              )}
            </div>
          );
        })()
      )}
    </section>
  );
}

/**
 * 4. Complete Per-Unit Textbook Vocabulary — Pedagogical Word-Acquisition Studio
 * Three modes:
 *  ① 詞類精讀表 (POS-Grouped Editorial Glossary with inline mastery & blur self-test)
 *  ② 翻轉閃卡 (Interactive Flip Flashcard Deck with keyboard Space/←/→ & "未掌握" filter)
 *  ③ 詞義速測 (Instant 4-Choice Active-Recall Quiz auto-generated from this unit's words)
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
  const [mode, setMode] = useState<'glossary' | 'flashcards' | 'quiz'>('glossary');
  const [sourceFilter, setSourceFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [posFilter, setPosFilter] = useState<PosCategoryKey | 'all'>('all');
  const [query, setQuery] = useState('');
  const [blurGloss, setBlurGloss] = useState(false);
  const [unblurred, setUnblurred] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<Record<string, boolean>>(() => readBoolMap(VOCAB_MASTERED_KEY));
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Flashcard state
  const [deckOrder, setDeckOrder] = useState<number[]>([]);
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  // Quick Quiz state
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizScore, setQuizScore] = useState({ right: 0, total: 0 });

  useEffect(() => {
    setSourceFilter('all');
    setLessonFilter('all');
    setPosFilter('all');
    setQuery('');
    setBlurGloss(false);
    setUnblurred({});
    setOnlyUnmastered(false);
    setCardIdx(0);
    setFlipped(false);
    setQuizIdx(0);
    setQuizPicked(null);
    setQuizScore({ right: 0, total: 0 });
  }, [unitId]);

  const toggleMastered = useCallback((id: string) => {
    setMastered((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      writeBoolMap(VOCAB_MASTERED_KEY, next);
      return next;
    });
  }, []);

  const sources = useMemo(() => Array.from(new Set(vocab.map((v) => v.source))), [vocab]);

  const lessonGroups = useMemo(() => {
    const pool = sourceFilter === 'all' ? vocab : vocab.filter((v) => v.source === sourceFilter);
    return Array.from(new Set(pool.map((v) => v.lessonGroup).filter(Boolean)));
  }, [vocab, sourceFilter]);

  const q = query.trim().toLowerCase();
  const filtered = useMemo(
    () =>
      vocab.filter((v) => {
        if (sourceFilter !== 'all' && v.source !== sourceFilter) return false;
        if (lessonFilter !== 'all' && v.lessonGroup !== lessonFilter) return false;
        if (posFilter !== 'all' && classifyPos(v) !== posFilter) return false;
        if (onlyUnmastered && mastered[v.id]) return false;
        if (q) {
          const hay = `${v.script} ${v.translit} ${v.glossZh} ${v.glossEn || ''} ${v.pos || ''} ${v.notesZh || ''} ${v.lessonGroup}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      }),
    [vocab, sourceFilter, lessonFilter, posFilter, onlyUnmastered, mastered, q],
  );

  // Reset flashcard order whenever filtered pool changes
  useEffect(() => {
    setDeckOrder(filtered.map((_, i) => i));
    setCardIdx(0);
    setFlipped(false);
  }, [filtered]);

  // POS-grouped sections for Editorial Glossary mode
  const posGroups = useMemo(() => {
    const buckets: Record<PosCategoryKey, TextbookVocabEntry[]> = {
      verbs: [],
      nouns: [],
      modifiers: [],
      function: [],
      other: [],
    };
    for (const v of filtered) {
      buckets[classifyPos(v)].push(v);
    }
    return POS_CATEGORIES.map((cat) => ({ ...cat, items: buckets[cat.key] })).filter((g) => g.items.length > 0);
  }, [filtered]);

  // Flashcard keyboard support
  useEffect(() => {
    if (mode !== 'flashcards' || deckOrder.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCardIdx((i) => Math.min(deckOrder.length - 1, i + 1));
        setFlipped(false);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCardIdx((i) => Math.max(0, i - 1));
        setFlipped(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, deckOrder.length]);

  // Deterministic 4-choice quiz options for current quiz item
  const currentQuizItem = filtered.length >= 4 ? filtered[quizIdx % filtered.length] : null;
  const quizOptions = useMemo(() => {
    if (!currentQuizItem || filtered.length < 4) return [];
    const distractors: string[] = [];
    const step = Math.max(1, Math.floor(filtered.length / 5));
    for (let k = 1; k < filtered.length && distractors.length < 3; k++) {
      const cand = filtered[(quizIdx + k * step) % filtered.length];
      if (cand.id !== currentQuizItem.id && cand.glossZh !== currentQuizItem.glossZh && !distractors.includes(cand.glossZh)) {
        distractors.push(cand.glossZh);
      }
    }
    const opts = [currentQuizItem.glossZh, ...distractors];
    // Deterministic shuffle per quizIdx
    const rot = (quizIdx * 3 + currentQuizItem.id.length) % opts.length;
    return [...opts.slice(rot), ...opts.slice(0, rot)];
  }, [currentQuizItem, filtered, quizIdx]);

  if (vocab.length === 0) return null;

  const masteredCount = vocab.filter((v) => Boolean(mastered[v.id])).length;
  const masteredPct = Math.round((masteredCount / Math.max(1, vocab.length)) * 100);
  const currentCard = deckOrder.length > 0 ? filtered[deckOrder[Math.min(cardIdx, deckOrder.length - 1)]] : undefined;

  return (
    <section className="space-y-4 pt-2">
      {/* Header + 3-Mode Pedagogical Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Lexicon Acquisition Studio · 本課詞彙工坊
          </div>
          <h3 className="apple-heading text-[18px] font-semibold m-0 inline-flex items-center gap-2">
            <BookMarked className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>
              教材單詞表（共 {vocab.length} 詞 · 已記熟 {masteredCount}）
            </span>
          </h3>
        </div>

        <div className="apple-segmented inline-flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => setMode('glossary')}
            data-active={mode === 'glossary'}
            className="apple-segmented-item px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <Table2 className="w-3.5 h-3.5" />
            <span>詞類精讀表</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('flashcards')}
            data-active={mode === 'flashcards'}
            className="apple-segmented-item px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>翻轉閃卡</span>
          </button>
          {filtered.length >= 4 && (
            <button
              type="button"
              onClick={() => {
                setMode('quiz');
                setQuizPicked(null);
              }}
              data-active={mode === 'quiz'}
              className="apple-segmented-item px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>詞義速測</span>
            </button>
          )}
        </div>
      </div>

      {/* Mastery Bar */}
      <div className="h-[3px] rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-subtle)' }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${masteredPct}%`,
            backgroundColor: 'var(--emerald)',
            transition: 'width 280ms var(--ease-out)',
          }}
        />
      </div>

      {/* Filter & Active-Recall Ribbon */}
      <div
        className="rounded-2xl px-4 py-3 space-y-2.5"
        style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {sources.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setSourceFilter('all');
                    setLessonFilter('all');
                  }}
                  className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: sourceFilter === 'all' ? 'var(--accent-soft)' : 'var(--bg-card)',
                    color: sourceFilter === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${sourceFilter === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  全部教材
                </button>
                {sources.map((src) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => {
                      setSourceFilter(src);
                      setLessonFilter('all');
                    }}
                    className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
                    style={{
                      backgroundColor: sourceFilter === src ? 'var(--accent-soft)' : 'var(--bg-card)',
                      color: sourceFilter === src ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sourceFilter === src ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {getSourceShortLabel(src)} ({vocab.filter((v) => v.source === src).length})
                  </button>
                ))}
              </>
            )}

            <button
              type="button"
              onClick={() => setOnlyUnmastered((v) => !v)}
              className="px-2.5 py-1 rounded-full text-[11.5px] font-medium cursor-pointer"
              style={{
                backgroundColor: onlyUnmastered ? 'var(--success-soft)' : 'var(--bg-card)',
                color: onlyUnmastered ? 'var(--emerald)' : 'var(--text-secondary)',
                border: `1px solid ${onlyUnmastered ? 'var(--success-border)' : 'var(--border-hairline)'}`,
              }}
            >
              {onlyUnmastered ? '僅看未記熟 ✓' : '只看未記熟'}
            </button>

            {mode === 'glossary' && (
              <button
                type="button"
                onClick={() => {
                  setBlurGloss((v) => !v);
                  setUnblurred({});
                }}
                className="px-2.5 py-1 rounded-full text-[11.5px] font-medium inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: blurGloss ? 'var(--accent-soft)' : 'var(--bg-card)',
                  color: blurGloss ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${blurGloss ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {blurGloss ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                <span>{blurGloss ? '顯示釋義' : '遮釋義自測'}</span>
              </button>
            )}
          </div>

          <div className="relative min-w-[170px] flex-1 max-w-[230px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋詞目、轉寫或釋義…"
              className="w-full rounded-full pl-8 pr-3 py-1 text-[12px] outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>
        </div>

        {/* Original Lesson + POS Quick Filter */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          {lessonGroups.length > 1 && (
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[11px] mr-0.5" style={{ color: 'var(--text-muted)' }}>
                課次：
              </span>
              <button
                type="button"
                onClick={() => setLessonFilter('all')}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                style={{
                  backgroundColor: lessonFilter === 'all' ? 'var(--bg-selected)' : 'transparent',
                  color: lessonFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                全部
              </button>
              {lessonGroups.map((lg) => (
                <button
                  key={lg}
                  type="button"
                  onClick={() => setLessonFilter(lg)}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: lessonFilter === lg ? 'var(--bg-selected)' : 'transparent',
                    color: lessonFilter === lg ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {lg}
                </button>
              ))}
            </div>
          )}

          {mode === 'glossary' && (
            <div className="flex flex-wrap items-center gap-1">
              <span className="text-[11px] mr-0.5" style={{ color: 'var(--text-muted)' }}>
                詞類：
              </span>
              <button
                type="button"
                onClick={() => setPosFilter('all')}
                className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                style={{
                  backgroundColor: posFilter === 'all' ? 'var(--bg-selected)' : 'transparent',
                  color: posFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
                }}
              >
                全部
              </button>
              {POS_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setPosFilter(cat.key)}
                  className="px-2 py-0.5 rounded-md text-[11px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: posFilter === cat.key ? 'var(--bg-selected)' : 'transparent',
                    color: posFilter === cat.key ? 'var(--accent)' : 'var(--text-muted)',
                  }}
                >
                  {cat.labelZh.split('與')[0]}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==================== MODE 1: POS-GROUPED EDITORIAL GLOSSARY ==================== */}
      {mode === 'glossary' && (
        <div className="space-y-5">
          {posGroups.length === 0 ? (
            <div className="paper-card rounded-2xl p-6 text-center text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
              目前篩選條件下沒有符合的詞條。
            </div>
          ) : (
            posGroups.map((grp) => (
              <div key={grp.key} className="paper-card rounded-[20px] overflow-hidden">
                <div
                  className="px-5 py-3 flex items-baseline justify-between gap-2 border-b"
                  style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-hairline)' }}
                >
                  <div className="flex items-baseline gap-2">
                    <h4 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {grp.labelZh}
                    </h4>
                    <span className="text-[11.5px] iast-text" style={{ color: 'var(--text-muted)' }}>
                      {grp.subtitle}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                    {grp.items.length} 詞
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-left">
                    <tbody className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                      {grp.items.map((v) => {
                        const isDone = Boolean(mastered[v.id]);
                        const isMasked = blurGloss && !unblurred[v.id];
                        const docId = resolveReaderDocId(v.source);
                        return (
                          <tr
                            key={v.id}
                            className="align-top transition-colors hover:bg-white/[0.02]"
                            style={{ borderColor: 'var(--border-hairline)' }}
                          >
                            {/* Mastery Check */}
                            <td className="py-3 pl-4 pr-1 w-9">
                              <button
                                type="button"
                                onClick={() => toggleMastered(v.id)}
                                className="w-5 h-5 rounded-full inline-flex items-center justify-center cursor-pointer transition-colors"
                                style={{
                                  backgroundColor: isDone ? 'var(--success-soft)' : 'transparent',
                                  color: isDone ? 'var(--emerald)' : 'var(--text-muted)',
                                  border: `1px solid ${isDone ? 'var(--success-border)' : 'var(--border-subtle)'}`,
                                }}
                                title={isDone ? '已記熟' : '標記已記熟'}
                              >
                                {isDone && <Check className="w-3 h-3 stroke-[2.5]" />}
                              </button>
                            </td>

                            {/* Headword + Transliteration */}
                            <td className="py-3 px-3 min-w-[170px] sm:w-[32%]">
                              <div className="space-y-0.5">
                                {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'devanagari') && v.script && (
                                  <div className={getScriptCssClass(kind, tibetanClass, 'sm')} style={{ color: 'var(--text-primary)' }}>
                                    {v.script}
                                  </div>
                                )}
                                <div className="flex flex-wrap items-baseline gap-2">
                                  {(kind !== 'sanskrit' || scriptMode === 'both' || scriptMode === 'iast') && v.translit && (
                                    <span className="iast-text text-[13px]" style={{ color: 'var(--accent)' }}>
                                      {v.translit}
                                    </span>
                                  )}
                                  {v.pos && (
                                    <span className="font-mono text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                                      {v.pos}
                                    </span>
                                  )}
                                </div>
                              </div>
                            </td>

                            {/* Meaning & Philological Notes (with click-to-unblur self-test) */}
                            <td
                              className={`py-3 px-3 ${isMasked ? 'cursor-pointer select-none' : ''}`}
                              onClick={() => isMasked && setUnblurred((p) => ({ ...p, [v.id]: true }))}
                            >
                              {isMasked ? (
                                <span
                                  className="inline-block text-[12px] italic px-2.5 py-0.5 rounded-md"
                                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                                >
                                  點擊核對釋義…
                                </span>
                              ) : (
                                <div className="space-y-0.5">
                                  <div className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                                    {v.glossZh}
                                    {v.glossEn && (
                                      <span className="ml-2 text-[12px] font-normal" style={{ color: 'var(--text-muted)' }}>
                                        {v.glossEn}
                                      </span>
                                    )}
                                  </div>
                                  {v.notesZh && (
                                    <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                      <InlineRichText text={v.notesZh} />
                                    </div>
                                  )}
                                </div>
                              )}
                            </td>

                            {/* Quiet Source Lesson Ref */}
                            <td className="py-3 pl-2 pr-4 text-right whitespace-nowrap w-24">
                              <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                                {v.lessonGroup}
                              </div>
                              {onOpenReader && docId && v.readerPage && (
                                <button
                                  type="button"
                                  onClick={() => onOpenReader(docId, v.readerPage)}
                                  className="text-[10.5px] font-mono bg-transparent border-0 p-0 cursor-pointer hover:underline"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  p.{v.readerPage} ↗
                                </button>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* ==================== MODE 2: INTERACTIVE FLIP FLASHCARD DECK ==================== */}
      {mode === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-4 py-2">
          {!currentCard ? (
            <div className="paper-card rounded-2xl p-8 text-center text-[14px]" style={{ color: 'var(--emerald)' }}>
              🎉 本組詞卡已全部掌握！
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--text-muted)' }}>
                <span className="font-mono tabular-nums">
                  第 {Math.min(cardIdx + 1, deckOrder.length)} / {deckOrder.length} 張 · {currentCard.lessonGroup}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const arr = [...deckOrder];
                    for (let i = arr.length - 1; i > 0; i--) {
                      const j = Math.floor(Math.random() * (i + 1));
                      [arr[i], arr[j]] = [arr[j], arr[i]];
                    }
                    setDeckOrder(arr);
                    setCardIdx(0);
                    setFlipped(false);
                  }}
                  className="ghost-btn px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>隨機洗牌</span>
                </button>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="paper-card rounded-[26px] p-8 sm:p-10 min-h-[260px] flex flex-col items-center justify-center text-center space-y-4 cursor-pointer select-none transition-all"
                style={{
                  borderColor: flipped ? 'var(--border-accent)' : 'var(--border-hairline)',
                }}
              >
                {!flipped ? (
                  <>
                    <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      {currentCard.pos || '詞彙記憶卡'} · 點擊或按 Space 翻面
                    </div>
                    <div className={getScriptCssClass(kind, tibetanClass, 'lg')} style={{ fontSize: kind === 'tibetan' ? '34px' : '30px', color: 'var(--text-primary)' }}>
                      {currentCard.script}
                    </div>
                    {currentCard.translit && (
                      <div className="iast-text text-[16px]" style={{ color: 'var(--accent)' }}>
                        {currentCard.translit}
                      </div>
                    )}
                  </>
                ) : (
                  <>
                    <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
                      {currentCard.script} · {currentCard.translit}
                    </div>
                    <div className="text-[22px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {currentCard.glossZh}
                    </div>
                    {currentCard.glossEn && (
                      <div className="text-[14.5px]" style={{ color: 'var(--text-secondary)' }}>
                        {currentCard.glossEn}
                      </div>
                    )}
                    {currentCard.notesZh && (
                      <div
                        className="rounded-xl px-4 py-2.5 text-[12.5px] leading-relaxed max-w-lg"
                        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                      >
                        <InlineRichText text={currentCard.notesZh} />
                      </div>
                    )}
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  disabled={cardIdx === 0}
                  onClick={() => {
                    setCardIdx((i) => Math.max(0, i - 1));
                    setFlipped(false);
                  }}
                  className="soft-cta px-3.5 py-2 text-[12.5px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-30"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>上一張</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (mastered[currentCard.id]) toggleMastered(currentCard.id);
                      setCardIdx((i) => (i + 1 < deckOrder.length ? i + 1 : 0));
                      setFlipped(false);
                    }}
                    className="ghost-btn px-3.5 py-2 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>再練一次</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!mastered[currentCard.id]) toggleMastered(currentCard.id);
                      setCardIdx((i) => (i + 1 < deckOrder.length ? i + 1 : i));
                      setFlipped(false);
                    }}
                    className="primary-cta px-4 py-2 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>記住了 → 下一張</span>
                  </button>
                </div>

                <button
                  type="button"
                  disabled={cardIdx >= deckOrder.length - 1}
                  onClick={() => {
                    setCardIdx((i) => Math.min(deckOrder.length - 1, i + 1));
                    setFlipped(false);
                  }}
                  className="soft-cta px-3.5 py-2 text-[12.5px] inline-flex items-center gap-1 cursor-pointer disabled:opacity-30"
                >
                  <span>下一張</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* ==================== MODE 3: INSTANT 4-CHOICE VOCAB QUIZ ==================== */}
      {mode === 'quiz' && currentQuizItem && (
        <div className="max-w-2xl mx-auto paper-card rounded-[24px] p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--text-muted)' }}>
            <span>即時詞義配對測驗 · {currentQuizItem.lessonGroup}</span>
            <span className="font-mono tabular-nums" style={{ color: 'var(--emerald)' }}>
              答對 {quizScore.right} / {quizScore.total}
            </span>
          </div>

          <div className="text-center py-3 space-y-1.5">
            <div className={getScriptCssClass(kind, tibetanClass, 'lg')} style={{ fontSize: kind === 'tibetan' ? '30px' : '26px', color: 'var(--text-primary)' }}>
              {currentQuizItem.script}
            </div>
            {currentQuizItem.translit && (
              <div className="iast-text text-[14.5px]" style={{ color: 'var(--accent)' }}>
                {currentQuizItem.translit}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {quizOptions.map((opt) => {
              let bg = 'var(--bg-subtle)';
              let border = 'var(--border-hairline)';
              if (quizPicked) {
                if (opt === currentQuizItem.glossZh) {
                  bg = 'var(--success-soft)';
                  border = 'var(--success-border)';
                } else if (opt === quizPicked) {
                  bg = 'var(--vermilion-soft)';
                  border = 'var(--vermilion)';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={Boolean(quizPicked)}
                  onClick={() => {
                    setQuizPicked(opt);
                    const ok = opt === currentQuizItem.glossZh;
                    setQuizScore((s) => ({ right: s.right + (ok ? 1 : 0), total: s.total + 1 }));
                    if (ok && !mastered[currentQuizItem.id]) toggleMastered(currentQuizItem.id);
                  }}
                  className="pressable text-left rounded-xl px-4 py-3 text-[13.5px] cursor-pointer disabled:cursor-default"
                  style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {quizPicked && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
              <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                {currentQuizItem.notesZh ? (
                  <InlineRichText text={currentQuizItem.notesZh} />
                ) : (
                  currentQuizItem.glossEn || '繼續下一題鞏固記憶！'
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizIdx((i) => i + 1);
                  setQuizPicked(null);
                }}
                className="primary-cta px-4 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1 cursor-pointer shrink-0"
              >
                <span>下一題</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
