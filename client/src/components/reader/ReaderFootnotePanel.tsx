import { useEffect, useMemo, useState } from 'react';
import { CornerUpLeft, Quote, Search, X } from 'lucide-react';
import type { ReaderFootnoteEntry } from '../../types/reader';
import { ReaderMarkdownRenderer } from './ReaderMarkdownRenderer';

interface ReaderFootnotePanelProps {
  footnotes: ReaderFootnoteEntry[];
  activeNoteId: string | null;
  syncedNoteIds: string[];
  onSelectNote: (noteId: string) => void;
  onJumpToBodyParagraph: (paragraphId: string, noteId: string) => void;
  onClose: () => void;
  widthPx?: number;
}

function stripLeadingMarker(text: string): string {
  return text
    .replace(/^\[\^[^\]]+\]:\s*/, '')
    .replace(/^(?:\[\d+\]|\d+[.)：:]|\^\d+)\s+/, '')
    .trim();
}

export function ReaderFootnotePanel({
  footnotes,
  activeNoteId,
  syncedNoteIds,
  onSelectNote,
  onJumpToBodyParagraph,
  onClose,
  widthPx,
}: ReaderFootnotePanelProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const syncedSet = useMemo(() => new Set(syncedNoteIds), [syncedNoteIds]);

  const visibleFootnotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return footnotes;
    return footnotes.filter(
      (f) =>
        f.noteId.toLowerCase().includes(q) ||
        f.source.toLowerCase().includes(q) ||
        f.translation.toLowerCase().includes(q),
    );
  }, [footnotes, searchQuery]);

  useEffect(() => {
    if (!activeNoteId) return;
    const el = document.getElementById(`prakriya-fn-card-${encodeURIComponent(activeNoteId)}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [activeNoteId]);

  return (
    <aside
      className="glass-panel flex flex-col h-full border-l shrink-0"
      style={{
        width: widthPx ? `${widthPx}px` : '320px',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div
        className="px-4 py-3 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex items-center gap-2 min-w-0">
          <Quote className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <span className="text-[13px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
            連動腳註欄 ({footnotes.length})
          </span>
        </div>
        <button type="button" onClick={onClose} className="ghost-btn p-1 cursor-pointer" title="關閉腳註欄">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="px-3 py-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div
          className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5"
          style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
        >
          <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="篩選腳註…"
            className="bg-transparent border-0 outline-none text-[12px] w-full"
            style={{ color: 'var(--text-primary)' }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
        {visibleFootnotes.length === 0 ? (
          <div className="text-center py-8 text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
            目前沒有符合條件的腳註。
          </div>
        ) : (
          visibleFootnotes.map((entry) => {
            const isActive = activeNoteId === entry.noteId;
            const isSynced = syncedSet.has(entry.noteId);
            const srcBody = stripLeadingMarker(entry.source);
            const zhBody = stripLeadingMarker(entry.translation);
            const hasDistinctZh = Boolean(zhBody && zhBody !== srcBody);
            return (
              <div
                key={entry.paragraphId}
                id={`prakriya-fn-card-${encodeURIComponent(entry.noteId)}`}
                onClick={() => onSelectNote(entry.noteId)}
                className="rounded-xl p-3 space-y-2 cursor-pointer transition-all"
                style={{
                  backgroundColor: isActive ? 'var(--bg-elevated)' : 'var(--bg-card)',
                  border: `1px solid ${
                    isActive
                      ? 'var(--accent)'
                      : isSynced
                        ? 'var(--border-accent)'
                        : 'var(--border-hairline)'
                  }`,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    註 {entry.noteId}
                  </span>
                  {entry.referencedByParaIds[0] && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onJumpToBodyParagraph(entry.referencedByParaIds[0], entry.noteId);
                      }}
                      className="ghost-btn px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <CornerUpLeft className="w-3 h-3" />
                      <span>回正文 §{(entry.referencedByParaIndices[0] ?? 0) + 1}</span>
                    </button>
                  )}
                </div>

                <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  <ReaderMarkdownRenderer content={srcBody} />
                </div>

                {hasDistinctZh && (
                  <div
                    className="text-[12.5px] leading-relaxed pt-1.5 border-t"
                    style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}
                  >
                    <ReaderMarkdownRenderer content={zhBody} />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
}
