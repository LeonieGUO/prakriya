import { useEffect, useState } from 'react';
import { BookOpen, BookOpenText, ChevronDown, ExternalLink, Globe, Languages, X } from 'lucide-react';
import { resolveSourceExcerpt, SOURCE_CATALOG } from '../data/textbook_excerpts';
import { SOURCE_TO_READER_DOC } from '../data/textbook_matched_types';

export interface SourceMappingItem {
  source: string;
  label: string;
}

export function SourceMappingPanel({
  unitId,
  unitTitleZh,
  unitTitleEn,
  objectivesZh,
  objectivesEn,
  sourceMappings,
  rightAction,
  onOpenReader,
}: {
  unitId: string;
  unitTitleZh: string;
  unitTitleEn: string;
  objectivesZh: string[];
  objectivesEn: string[];
  sourceMappings: SourceMappingItem[];
  rightAction?: React.ReactNode;
  onOpenReader?: (docId: string, page?: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    setActiveIndex(null);
  }, [unitId]);

  const activeMapping = activeIndex !== null ? sourceMappings[activeIndex] : null;
  const activeMeta = activeMapping ? SOURCE_CATALOG[activeMapping.source] : null;
  const activeExcerpt = activeMapping
    ? resolveSourceExcerpt(
        unitId,
        activeMapping.source,
        activeMapping.label,
        unitTitleZh,
        unitTitleEn,
        objectivesZh,
        objectivesEn,
      )
    : null;

  return (
    <div className="paper-card rounded-[20px] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="apple-heading text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
            對應經典教材與參考網頁（點擊直接看原文＋中文翻譯）
          </h2>
          <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
            點任一張卡片即可在頁內展開該章節原文段落；英／德文教材皆自動附上繁體中文翻譯。
          </p>
        </div>
        {rightAction}
      </div>

      {/* Clickable Mapping Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {sourceMappings.map((m, i) => {
          const meta = SOURCE_CATALOG[m.source];
          const isOpen = activeIndex === i;
          const isForeign = meta && meta.language !== 'zh';
          const isWeb = meta?.kind === 'web';
          return (
            <button
              key={`${m.source}-${i}`}
              type="button"
              onClick={() => setActiveIndex(isOpen ? null : i)}
              className="pressable rounded-2xl px-3.5 py-3 flex items-center justify-between gap-3 text-left cursor-pointer"
              style={{
                backgroundColor: isOpen ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                border: `1px solid ${isOpen ? 'var(--accent)' : 'var(--border-hairline)'}`,
              }}
            >
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                    {m.source}
                  </span>
                  {isWeb && (
                    <span
                      className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded-full"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                    >
                      <Globe className="w-2.5 h-2.5" />
                      <span>網頁</span>
                    </span>
                  )}
                  {isForeign && (
                    <span
                      className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.2 rounded-full"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                    >
                      <Languages className="w-2.5 h-2.5" />
                      <span>{meta.language === 'de' ? '德→中' : meta.language === 'fr' ? '法→中' : '英→中'}</span>
                    </span>
                  )}
                </div>
                <div className="text-[12.5px] truncate" style={{ color: 'var(--text-primary)' }}>
                  {m.label}
                </div>
              </div>

              <ChevronDown
                className="w-4 h-4 shrink-0"
                style={{
                  color: isOpen ? 'var(--accent)' : 'var(--text-muted)',
                  transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 200ms var(--ease-out)',
                }}
              />
            </button>
          );
        })}
      </div>

      {/* Expanded Bilingual Passage Reader */}
      {activeMapping && activeExcerpt && (
        <div
          key={`${unitId}-${activeMapping.source}-${activeIndex}`}
          className="step-reveal rounded-[18px] p-5 space-y-4"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-accent)',
          }}
        >
          {/* Reader Header */}
          <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
            <div className="space-y-0.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                <span
                  className="font-semibold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <BookOpen className="w-3 h-3" />
                  <span>{activeMeta?.shortName || activeMapping.source}</span>
                </span>
                <span style={{ color: 'var(--text-muted)' }}>{activeMapping.label}</span>
                {activeMeta && (
                  <span style={{ color: 'var(--text-muted)' }}>· {activeMeta.langLabel}</span>
                )}
              </div>
              {activeMeta && (
                <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                  {activeMeta.fullTitle} — {activeMeta.author}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {onOpenReader && SOURCE_TO_READER_DOC[activeMapping.source] && (
                <button
                  type="button"
                  onClick={() => {
                    const m = activeMapping.label.match(/p\.?\s*(\d+)/i);
                    onOpenReader(SOURCE_TO_READER_DOC[activeMapping.source], m ? Number(m[1]) : undefined);
                  }}
                  className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <BookOpenText className="w-3.5 h-3.5" />
                  <span>在閱讀器開啟原書</span>
                </button>
              )}
              {activeExcerpt.url && (
                <a
                  href={activeExcerpt.url}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1 no-underline"
                >
                  <span>開啟原網頁</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="ghost-btn p-1.5 inline-flex items-center justify-center cursor-pointer"
                title="收合段落"
                aria-label="收合段落"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Original Text + Chinese Translation */}
          {activeExcerpt.originalLang !== 'zh' ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Original English / German */}
              <div
                className="rounded-2xl p-4 space-y-1.5"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                  {activeExcerpt.originalLang === 'de' ? 'Original（Deutsch 原文要點）' : 'Original（English 原文要點）'}
                </div>
                <p className="iast-text text-[14px] leading-relaxed m-0" style={{ color: 'var(--text-primary)' }}>
                  {activeExcerpt.originalText}
                </p>
              </div>

              {/* Traditional Chinese Translation */}
              <div
                className="rounded-2xl p-4 space-y-1.5"
                style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
              >
                <div className="text-[11px] font-semibold tracking-wider" style={{ color: 'var(--accent)' }}>
                  繁體中文翻譯與導讀
                </div>
                <p className="text-[14px] leading-relaxed m-0" style={{ color: 'var(--text-primary)' }}>
                  {activeExcerpt.translationZh}
                </p>
              </div>
            </div>
          ) : (
            <div
              className="rounded-2xl p-4 space-y-1.5"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="text-[11px] font-semibold tracking-wider" style={{ color: 'var(--accent)' }}>
                中文教材對應段落要點
              </div>
              <p className="text-[14px] leading-relaxed m-0" style={{ color: 'var(--text-primary)' }}>
                {activeExcerpt.originalText}
              </p>
            </div>
          )}

          {/* Key Formulas / Takeaway Pills */}
          {activeExcerpt.keyFormula && activeExcerpt.keyFormula.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {activeExcerpt.keyFormula.map((kf, idx) => (
                <span
                  key={idx}
                  className="script-safe text-[12.5px] px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: 'var(--bg-subtle)',
                    color: 'var(--accent)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  {kf}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
