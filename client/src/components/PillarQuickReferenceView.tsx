import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Download,
  Eye,
  EyeOff,
  FileSpreadsheet,
  Layers,
  Loader2,
  Printer,
  Search,
  Sparkles,
  Table2,
  X,
} from 'lucide-react';
import {
  PILLAR_ORDER,
  PILLAR_QUICK_REF_SPECS,
  type PillarQuickRefSpec,
} from '../data/pillar_quick_reference';
import type { TextbookVocabEntry } from '../data/textbook_matched_types';
import type { AnkiPillarId } from '../utils/ankiFsrsEngine';
import { normalizeForSearch, tokenizeSearchQuery } from '../utils/searchNormalize';
import { fetchUnitTextbookCorpus } from '../utils/textbookCorpusLoader';

interface PillarQuickReferenceViewProps {
  pillar: AnkiPillarId;
  initialTab?: 'grammar' | 'vocab';
  onSwitchPillar: (pillar: AnkiPillarId) => void;
  onOpenUnit: (pillar: AnkiPillarId, unitId: string) => void;
  onOpenAnkiDeck: (pillar: AnkiPillarId, unitId?: string) => void;
}

interface AggregatedVocabRow extends TextbookVocabEntry {
  unitId: string;
  unitLabel: string;
}

const pillarVocabCache = new Map<AnkiPillarId, AggregatedVocabRow[]>();

async function loadPillarVocab(spec: PillarQuickRefSpec): Promise<AggregatedVocabRow[]> {
  const cached = pillarVocabCache.get(spec.id);
  if (cached) return cached;

  const bundles = await Promise.all(spec.unitIds.map((uid) => fetchUnitTextbookCorpus(uid)));
  const rows: AggregatedVocabRow[] = [];
  const seen = new Set<string>();

  bundles.forEach((b, idx) => {
    const uid = spec.unitIds[idx];
    const unitLabel = spec.unitLabels[uid] || uid;
    for (const v of b?.vocab || []) {
      const key = v.id || `${uid}:${v.script}:${v.translit}`;
      if (seen.has(key)) continue;
      seen.add(key);
      rows.push({
        ...v,
        unitId: uid,
        unitLabel,
      });
    }
  });

  pillarVocabCache.set(spec.id, rows);
  return rows;
}

function getScriptClass(kind: PillarQuickRefSpec['scriptKind']): string {
  if (kind === 'sanskrit') return 'devanagari-text text-[15.5px]';
  if (kind === 'tibetan') return 'tibetan-text text-[17px] leading-relaxed';
  if (kind === 'tangut') return 'tangut-text text-[18px] leading-snug';
  return 'text-[14.5px] font-semibold';
}

export function PillarQuickReferenceView({
  pillar,
  initialTab = 'grammar',
  onSwitchPillar,
  onOpenUnit,
  onOpenAnkiDeck,
}: PillarQuickReferenceViewProps) {
  const spec = PILLAR_QUICK_REF_SPECS[pillar];
  const [activeTab, setActiveTab] = useState<'grammar' | 'vocab'>(initialTab);
  const [grammarQuery, setGrammarQuery] = useState('');

  // Aggregated Vocabulary State
  const [vocabRows, setVocabRows] = useState<AggregatedVocabRow[]>(() => pillarVocabCache.get(pillar) || []);
  const [loadingVocab, setLoadingVocab] = useState<boolean>(() => !pillarVocabCache.has(pillar));
  const [vocabQuery, setVocabQuery] = useState('');
  const [selectedUnit, setSelectedUnit] = useState<string>('all');
  const [selectedSource, setSelectedSource] = useState<string>('all');
  const [maskMeanings, setMaskMeanings] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState(120);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    setSelectedUnit('all');
    setSelectedSource('all');
    setVocabQuery('');
    setGrammarQuery('');
    setRevealedIds({});
    setVisibleLimit(120);

    let cancelled = false;
    if (pillarVocabCache.has(pillar)) {
      setVocabRows(pillarVocabCache.get(pillar) || []);
      setLoadingVocab(false);
      return;
    }
    setLoadingVocab(true);
    void loadPillarVocab(PILLAR_QUICK_REF_SPECS[pillar])
      .then((rows) => {
        if (!cancelled) setVocabRows(rows);
      })
      .finally(() => {
        if (!cancelled) setLoadingVocab(false);
      });
    return () => {
      cancelled = true;
    };
  }, [pillar]);

  const filteredGrammarSections = useMemo(() => {
    const terms = tokenizeSearchQuery(grammarQuery);
    if (terms.length === 0) return spec.grammarSections;
    return spec.grammarSections.filter((sec) => {
      const textParts: string[] = [sec.badge, sec.titleZh, sec.summaryZh, sec.tipZh || ''];
      for (const t of sec.tables || []) {
        textParts.push(...t.headers);
        for (const r of t.rows) textParts.push(...r);
      }
      for (const b of sec.bullets || []) {
        textParts.push(b.label, b.detail);
      }
      const hay = normalizeForSearch(textParts.join(' '));
      return terms.every((tm) => hay.includes(tm));
    });
  }, [spec, grammarQuery]);

  const availableSources = useMemo(() => {
    const s = new Set<string>();
    for (const r of vocabRows) {
      if (r.source) s.add(r.source);
    }
    return Array.from(s).sort();
  }, [vocabRows]);

  const filteredVocab = useMemo(() => {
    const terms = tokenizeSearchQuery(vocabQuery);
    return vocabRows.filter((r) => {
      if (selectedUnit !== 'all' && r.unitId !== selectedUnit) return false;
      if (selectedSource !== 'all' && r.source !== selectedSource) return false;
      if (terms.length === 0) return true;
      const hay = normalizeForSearch(
        `${r.script} ${r.translit} ${r.glossZh} ${r.glossEn || ''} ${r.pos || ''} ${r.notesZh || ''} ${r.lessonGroup || ''} ${r.unitLabel}`,
      );
      return terms.every((tm) => hay.includes(tm));
    });
  }, [vocabRows, selectedUnit, selectedSource, vocabQuery]);

  const displayedVocab = useMemo(
    () => filteredVocab.slice(0, visibleLimit),
    [filteredVocab, visibleLimit],
  );

  const handleDownloadGrammarMd = () => {
    const lines: string[] = [
      `# ${spec.titleZh} (${spec.scriptTitle})`,
      '',
      `> ${spec.subtitleZh}`,
      '',
    ];
    for (const sec of spec.grammarSections) {
      lines.push(`## ${sec.badge} · ${sec.titleZh}`, '', sec.summaryZh, '');
      for (const tbl of sec.tables || []) {
        lines.push(`| ${tbl.headers.join(' | ')} |`);
        lines.push(`| ${tbl.headers.map(() => '---').join(' | ')} |`);
        for (const r of tbl.rows) {
          lines.push(`| ${r.map((c) => c.replace(/\|/g, '\\|')).join(' | ')} |`);
        }
        lines.push('');
      }
      for (const b of sec.bullets || []) {
        lines.push(`- **${b.label}**：${b.detail}`);
      }
      if (sec.tipZh) lines.push('', `> 提示：${sec.tipZh}`, '');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prakriya_${spec.id}_grammar_cheatsheet.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadVocabTsv = () => {
    const header = ['Unit', 'LessonGroup', 'Source', 'Script', 'Translit', 'POS', 'MeaningZh', 'MeaningEn', 'Notes'].join('\t');
    const body = filteredVocab.map((r) =>
      [
        r.unitId,
        r.lessonGroup || '',
        r.source || '',
        r.script.replace(/\t|\n/g, ' '),
        r.translit.replace(/\t|\n/g, ' '),
        (r.pos || '').replace(/\t|\n/g, ' '),
        r.glossZh.replace(/\t|\n/g, ' '),
        (r.glossEn || '').replace(/\t|\n/g, ' '),
        (r.notesZh || '').replace(/\t|\n/g, ' '),
      ].join('\t'),
    );
    const blob = new Blob([[header, ...body].join('\n')], { type: 'text/tab-separated-values;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prakriya_${spec.id}_vocab_${filteredVocab.length}.tsv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 pb-20">
      {/* Cross-Pillar Quick Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {PILLAR_ORDER.map((pid) => {
            const pSpec = PILLAR_QUICK_REF_SPECS[pid];
            const active = pid === pillar;
            return (
              <button
                key={pid}
                type="button"
                onClick={() => onSwitchPillar(pid)}
                className="px-3 py-1.5 rounded-full text-[12px] font-medium cursor-pointer transition-all inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-card)',
                  color: active ? pSpec.accentVar : 'var(--text-secondary)',
                  border: `1px solid ${active ? pSpec.accentVar : 'var(--border-hairline)'}`,
                }}
              >
                <span className="font-semibold">{pSpec.titleZh.replace('整體語法・詞彙速查表', '')}</span>
                <span className="text-[11px] opacity-80">{pSpec.scriptTitle}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenAnkiDeck(pillar)}
            className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5" style={{ color: spec.accentVar }} />
            <span>本板塊 Anki 刷詞</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
            title="列印或另存為 PDF 速查表"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">列印 / PDF</span>
          </button>
        </div>
      </div>

      {/* Hero Header Card */}
      <section
        className="paper-card rounded-[24px] p-5 sm:p-7 space-y-4"
        style={{ border: `1px solid ${spec.accentVar}` }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-[12px]">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold"
                style={{ backgroundColor: 'var(--bg-elevated)', color: spec.accentVar }}
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>整體語法與詞彙速查手冊</span>
              </span>
              <span style={{ color: 'var(--text-muted)' }}>
                {spec.grammarSections.length} 大核心語法總表 · {spec.unitIds.length} 個完整單元 · {loadingVocab ? '載入詞庫中…' : `${vocabRows.length.toLocaleString()} 條教材詞彙`}
              </span>
            </div>
            <h1 className="apple-heading text-[22px] sm:text-[26px] font-semibold m-0 flex flex-wrap items-baseline gap-2.5" style={{ color: 'var(--text-primary)' }}>
              <span>{spec.titleZh}</span>
              <span className="text-[19px] font-normal" style={{ color: spec.accentVar }}>
                {spec.scriptTitle}
              </span>
            </h1>
            <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {spec.subtitleZh}
            </p>
          </div>

          {/* Grammar vs Vocabulary Master Switcher */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shrink-0">
            <div className="apple-segmented inline-flex text-[13px]">
              <button
                type="button"
                data-active={activeTab === 'grammar'}
                onClick={() => setActiveTab('grammar')}
                className="apple-segmented-item px-4 py-1.5 inline-flex items-center gap-1.5 font-semibold cursor-pointer"
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>整體語法速查 ({spec.grammarSections.length})</span>
              </button>
              <button
                type="button"
                data-active={activeTab === 'vocab'}
                onClick={() => setActiveTab('vocab')}
                className="apple-segmented-item px-4 py-1.5 inline-flex items-center gap-1.5 font-semibold cursor-pointer"
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>全板塊詞彙總表 ({loadingVocab ? '…' : vocabRows.length.toLocaleString()})</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TAB 1: MASTER GRAMMAR CHEAT SHEET */}
      {activeTab === 'grammar' && (
        <div className="space-y-5">
          {/* Quick Jump + Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {spec.grammarSections.map((sec) => (
                <a
                  key={sec.id}
                  href={`#qref-${sec.id}`}
                  className="soft-cta px-2.5 py-1 text-[11.5px] no-underline"
                >
                  {sec.badge}
                </a>
              ))}
              <a
                href="#qref-unit-map"
                className="soft-cta px-2.5 py-1 text-[11.5px] no-underline"
                style={{ color: spec.accentVar }}
              >
                單元索引 ({spec.unitIds.length})
              </a>
            </div>

            <div className="flex items-center gap-2">
              <div
                className="flex items-center gap-1.5 rounded-xl px-3 py-1.5 w-64"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={grammarQuery}
                  onChange={(e) => setGrammarQuery(e.target.value)}
                  placeholder="速查語法規則（如：連音、據素、四時…）"
                  className="bg-transparent border-0 outline-none text-[12.5px] w-full"
                  style={{ color: 'var(--text-primary)' }}
                />
                {grammarQuery && (
                  <button
                    type="button"
                    onClick={() => setGrammarQuery('')}
                    className="p-0 bg-transparent border-0 cursor-pointer text-[var(--text-muted)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={handleDownloadGrammarMd}
                className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                title="匯出語法速查表 Markdown"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden md:inline">匯出 .md</span>
              </button>
            </div>
          </div>

          {filteredGrammarSections.length === 0 ? (
            <div className="paper-card rounded-2xl p-10 text-center text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
              目前板塊語法速查表中找不到符合「{grammarQuery}」的項目。
            </div>
          ) : (
            <div className="space-y-5">
              {filteredGrammarSections.map((sec) => (
                <section
                  key={sec.id}
                  id={`qref-${sec.id}`}
                  className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4 scroll-mt-20"
                  style={{ border: '1px solid var(--border-hairline)' }}
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--bg-elevated)', color: spec.accentVar }}
                      >
                        {sec.badge}
                      </span>
                    </div>
                    <h2 className="text-[17px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {sec.titleZh}
                    </h2>
                    <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {sec.summaryZh}
                    </p>
                  </div>

                  {sec.tables &&
                    sec.tables.map((tbl, ti) => (
                      <div
                        key={ti}
                        className="overflow-x-auto rounded-2xl border"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <table className="w-full border-collapse text-[13px]">
                          <thead>
                            <tr style={{ backgroundColor: 'var(--bg-subtle)' }}>
                              {tbl.headers.map((h, hi) => (
                                <th
                                  key={hi}
                                  className="text-left px-3.5 py-2.5 font-semibold border-b whitespace-nowrap"
                                  style={{
                                    borderColor: 'var(--border-hairline)',
                                    color: 'var(--text-primary)',
                                  }}
                                >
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
                                  backgroundColor: ri % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                                }}
                              >
                                {row.map((cell, ci) => (
                                  <td
                                    key={ci}
                                    className={`px-3.5 py-2.5 border-b align-top leading-relaxed ${
                                      ci === 0 ? 'font-semibold whitespace-nowrap' : ''
                                    }`}
                                    style={{
                                      borderColor: 'var(--border-hairline)',
                                      color: ci === 0 ? spec.accentVar : 'var(--text-primary)',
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
                    ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {sec.bullets.map((b, bi) => (
                        <div
                          key={bi}
                          className="rounded-xl p-3.5 text-[13px] leading-relaxed"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            border: '1px solid var(--border-hairline)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <strong style={{ color: 'var(--text-primary)' }}>{b.label}：</strong>
                          {b.detail}
                        </div>
                      ))}
                    </div>
                  )}

                  {sec.tipZh && (
                    <div
                      className="rounded-xl px-4 py-2.5 text-[12.5px] flex items-start gap-2 leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        border: `1px solid ${spec.accentVar}`,
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Sparkles className="w-4 h-4 mt-0.5 shrink-0" style={{ color: spec.accentVar }} />
                      <span>{sec.tipZh}</span>
                    </div>
                  )}
                </section>
              ))}
            </div>
          )}

          {/* Complete Unit Map Quick Jump */}
          <section
            id="qref-unit-map"
            className="paper-card rounded-[22px] p-5 sm:p-6 space-y-3.5 scroll-mt-20"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" style={{ color: spec.accentVar }} />
                <h2 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  本板塊全單元語法進階直達索引（點擊進入該課正課）
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('vocab')}
                className="soft-cta px-3 py-1 text-[12px] cursor-pointer"
              >
                切換至全板塊詞彙總表 →
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {spec.unitIds.map((uid) => (
                <button
                  key={uid}
                  type="button"
                  onClick={() => onOpenUnit(pillar, uid)}
                  className="text-left rounded-xl px-3 py-2 text-[12.5px] flex items-center justify-between gap-2 cursor-pointer transition-all hover:scale-[1.01]"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    border: '1px solid var(--border-hairline)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <span className="truncate">{spec.unitLabels[uid] || uid}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" style={{ color: spec.accentVar }} />
                </button>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: MASTER VOCABULARY CHEAT SHEET */}
      {activeTab === 'vocab' && (
        <div className="space-y-4">
          {/* Filter & Search Toolbar */}
          <div
            className="paper-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
            style={{ border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-center gap-2 flex-1 min-w-[260px]">
              <div
                className="flex items-center gap-2 rounded-xl px-3 py-1.5 flex-1 min-w-[220px]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={vocabQuery}
                  onChange={(e) => {
                    setVocabQuery(e.target.value);
                    setVisibleLimit(120);
                  }}
                  placeholder="搜尋原文字體、轉寫 / IPA / Wylie / IAST、中文或英文釋義…"
                  className="bg-transparent border-0 outline-none text-[13px] w-full"
                  style={{ color: 'var(--text-primary)' }}
                />
                {vocabQuery && (
                  <button
                    type="button"
                    onClick={() => setVocabQuery('')}
                    className="p-0 bg-transparent border-0 cursor-pointer text-[var(--text-muted)]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <select
                value={selectedUnit}
                onChange={(e) => {
                  setSelectedUnit(e.target.value);
                  setVisibleLimit(120);
                }}
                className="rounded-xl px-3 py-1.5 text-[12.5px] outline-none cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <option value="all">全部單元 ({spec.unitIds.length} 單元)</option>
                {spec.unitIds.map((uid) => (
                  <option key={uid} value={uid}>
                    {spec.unitLabels[uid] || uid}
                  </option>
                ))}
              </select>

              {availableSources.length > 1 && (
                <select
                  value={selectedSource}
                  onChange={(e) => {
                    setSelectedSource(e.target.value);
                    setVisibleLimit(120);
                  }}
                  className="rounded-xl px-3 py-1.5 text-[12.5px] outline-none cursor-pointer"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  <option value="all">全部教材來源 ({availableSources.length})</option>
                  {availableSources.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMaskMeanings((v) => !v);
                  setRevealedIds({});
                }}
                className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                style={
                  maskMeanings
                    ? { borderColor: spec.accentVar, color: spec.accentVar }
                    : undefined
                }
              >
                {maskMeanings ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{maskMeanings ? '顯示全部釋義' : '遮蔽釋義自測'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadVocabTsv}
                className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                title="匯出目前篩選詞彙為 TSV（可直接匯入 Anki）"
              >
                <Download className="w-3.5 h-3.5" />
                <span>匯出 TSV ({filteredVocab.length})</span>
              </button>
            </div>
          </div>

          {/* Vocab Table */}
          {loadingVocab ? (
            <div className="paper-card rounded-2xl p-12 flex items-center justify-center gap-2 text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: spec.accentVar }} />
              <span>正在彙整本板塊全部 {spec.unitIds.length} 個單元的教材詞彙…</span>
            </div>
          ) : filteredVocab.length === 0 ? (
            <div className="paper-card rounded-2xl p-10 text-center text-[13.5px]" style={{ color: 'var(--text-muted)' }}>
              沒有符合目前篩選條件的詞彙條目。
            </div>
          ) : (
            <div
              className="paper-card rounded-[22px] overflow-hidden border"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div
                className="px-4 py-2.5 border-b flex items-center justify-between text-[12px]"
                style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
              >
                <span>
                  共匹配 <strong style={{ color: 'var(--text-primary)' }}>{filteredVocab.length.toLocaleString()}</strong> 條詞彙（目前顯示前 {Math.min(visibleLimit, filteredVocab.length)} 條）
                </span>
                {maskMeanings && (
                  <span style={{ color: spec.accentVar }}>點擊任一詞條列可單獨翻開釋義</span>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-[13px]">
                  <thead>
                    <tr style={{ backgroundColor: 'var(--bg-surface)' }}>
                      <th className="text-left px-3.5 py-2.5 font-semibold border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                        原典詞形
                      </th>
                      <th className="text-left px-3.5 py-2.5 font-semibold border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                        轉寫 / 讀音
                      </th>
                      <th className="text-left px-3.5 py-2.5 font-semibold border-b whitespace-nowrap" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                        詞性 / 類別
                      </th>
                      <th className="text-left px-3.5 py-2.5 font-semibold border-b" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                        中文釋義（含原書英釋與註記）
                      </th>
                      <th className="text-left px-3.5 py-2.5 font-semibold border-b whitespace-nowrap" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                        所屬單元 / 來源
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedVocab.map((row, idx) => {
                      const isMasked = maskMeanings && !revealedIds[row.id];
                      return (
                        <tr
                          key={row.id}
                          onClick={() => {
                            if (maskMeanings) {
                              setRevealedIds((prev) => ({ ...prev, [row.id]: !prev[row.id] }));
                            }
                          }}
                          className={maskMeanings ? 'cursor-pointer hover:bg-[var(--bg-hover)]' : ''}
                          style={{
                            backgroundColor: idx % 2 === 1 ? 'var(--bg-subtle)' : 'transparent',
                          }}
                        >
                          <td
                            className={`px-3.5 py-2.5 border-b align-top ${getScriptClass(spec.scriptKind)}`}
                            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                          >
                            {row.script}
                          </td>
                          <td
                            className="px-3.5 py-2.5 border-b align-top font-mono text-[12px]"
                            style={{ borderColor: 'var(--border-hairline)', color: spec.accentVar }}
                          >
                            {row.translit}
                          </td>
                          <td
                            className="px-3.5 py-2.5 border-b align-top text-[11.5px] whitespace-nowrap"
                            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
                          >
                            {row.pos || '—'}
                          </td>
                          <td
                            className="px-3.5 py-2.5 border-b align-top leading-relaxed"
                            style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-primary)' }}
                          >
                            {isMasked ? (
                              <span
                                className="inline-block px-2.5 py-0.5 rounded-md text-[11.5px]"
                                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-muted)' }}
                              >
                                點擊顯示釋義
                              </span>
                            ) : (
                              <div className="space-y-0.5">
                                <div>
                                  <span className="font-medium">{row.glossZh}</span>
                                  {row.glossEn && (
                                    <span className="ml-2 text-[12px]" style={{ color: 'var(--text-muted)' }}>
                                      ({row.glossEn})
                                    </span>
                                  )}
                                </div>
                                {row.notesZh && (
                                  <div className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
                                    {row.notesZh}
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                          <td className="px-3.5 py-2.5 border-b align-top whitespace-nowrap" style={{ borderColor: 'var(--border-hairline)' }}>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onOpenUnit(pillar, row.unitId);
                              }}
                              className="soft-cta px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                              title={`跳轉至 ${row.unitLabel}`}
                            >
                              <span>{row.unitId.toUpperCase()}</span>
                              {row.lessonGroup && <span className="opacity-75">· {row.lessonGroup}</span>}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {filteredVocab.length > visibleLimit && (
                <div className="p-4 text-center border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((v) => v + 180)}
                    className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
                  >
                    載入更多詞彙（目前顯示 {visibleLimit} / {filteredVocab.length.toLocaleString()} 條）
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
