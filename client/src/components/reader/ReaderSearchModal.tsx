import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, FileText, Loader2, Search, X } from 'lucide-react';
import type { ReaderFolderRecord, ReaderSearchResult } from '../../types/reader';
import { searchReaderLibraryApi } from '../../utils/readerApi';
import { splitHighlightSegments } from '../../utils/searchNormalize';

interface ReaderSearchModalProps {
  open: boolean;
  initialQuery?: string;
  folders: ReaderFolderRecord[];
  onClose: () => void;
  onJumpToDoc: (docId: string, paragraphId?: string) => void;
}

const MATCH_IN_LABELS: Record<string, string> = {
  source: '原文',
  translation: '譯文',
  gloss: '萊比錫標註',
  user_note: '個人筆記',
};

const QUICK_EXAMPLES = [
  'sandhi',
  'passive',
  'samāsa',
  'evidential',
  'ergative',
  'Columbia',
  'Bialek',
  '被動態',
];

function HighlightedText({ text, terms }: { text: string; terms: string[] }) {
  const segs = useMemo(() => splitHighlightSegments(text, terms), [text, terms]);
  return (
    <>
      {segs.map((seg, i) =>
        seg.highlight ? (
          <mark
            key={i}
            className="rounded px-0.5 font-medium"
            style={{ backgroundColor: 'rgba(231, 201, 138, 0.34)', color: 'inherit' }}
          >
            {seg.text}
          </mark>
        ) : (
          <span key={i}>{seg.text}</span>
        ),
      )}
    </>
  );
}

export function ReaderSearchModal({
  open,
  initialQuery = '',
  folders,
  onClose,
  onJumpToDoc,
}: ReaderSearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const [scope, setScope] = useState<'all' | 'metadata' | 'fulltext'>('all');
  const [folderId, setFolderId] = useState('all');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ReaderSearchResult | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery(initialQuery);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open, initialQuery]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResult(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setLoading(true);
      void searchReaderLibraryApi(trimmed, scope, folderId)
        .then((res) => setResult(res))
        .catch(() => setResult(null))
        .finally(() => setLoading(false));
    }, 180);
    return () => window.clearTimeout(timer);
  }, [open, query, scope, folderId]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[8vh] px-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.62)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="paper-card w-full max-w-3xl rounded-[22px] overflow-hidden flex flex-col max-h-[80vh]"
        style={{ border: '1px solid var(--border-strong)', backgroundColor: 'var(--bg-elevated)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div
          className="px-4 py-3.5 border-b flex items-center gap-3"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin shrink-0" style={{ color: 'var(--accent)' }} />
          ) : (
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          )}
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="跨全書庫搜尋教材書名、章節、梵藏術語或筆記（自動忽略變音符號與繁簡差異）…"
            className="flex-1 bg-transparent border-0 outline-none text-[14.5px]"
            style={{ color: 'var(--text-primary)' }}
          />
          <button type="button" onClick={onClose} className="ghost-btn p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scope & Folder Bar */}
        <div
          className="px-4 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-[12px]"
          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-subtle)' }}
        >
          <div className="apple-segmented inline-flex items-center">
            {(
              [
                { id: 'all', label: '全部' },
                { id: 'metadata', label: '書目與章節' },
                { id: 'fulltext', label: '全文段落' },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                data-active={scope === s.id}
                onClick={() => setScope(s.id)}
                className="apple-segmented-item px-2.5 py-0.5 cursor-pointer"
              >
                {s.label}
              </button>
            ))}
          </div>

          <select
            value={folderId}
            onChange={(e) => setFolderId(e.target.value)}
            className="rounded-lg px-2.5 py-1 text-[12px] outline-none"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <option value="all">所有教材分類</option>
            {folders.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name}
              </option>
            ))}
          </select>
        </div>

        {/* Results Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {!query.trim() ? (
            <div className="space-y-3 py-4">
              <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                試試快速搜尋：
              </div>
              <div className="flex flex-wrap gap-2">
                {QUICK_EXAMPLES.map((ex) => (
                  <button
                    key={ex}
                    type="button"
                    onClick={() => setQuery(ex)}
                    className="soft-cta px-3 py-1 text-[12px] cursor-pointer"
                  >
                    {ex}
                  </button>
                ))}
              </div>
            </div>
          ) : result && result.totalMetadataHits === 0 && result.totalPassageMatches === 0 ? (
            <div className="text-center py-10 text-[13px]" style={{ color: 'var(--text-muted)' }}>
              在 {result.scannedDocs} 部教材與線上資源中找不到「{query}」。
            </div>
          ) : result ? (
            <>
              {result.metadataHits.length > 0 && (
                <section className="space-y-2">
                  <div className="text-[11.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                    教材與章節命中 ({result.totalMetadataHits})
                  </div>
                  <div className="space-y-2">
                    {result.metadataHits.map((hit) => (
                      <div
                        key={hit.docId}
                        onClick={() => {
                          onJumpToDoc(hit.docId);
                          onClose();
                        }}
                        className="rounded-xl p-3 cursor-pointer transition-colors hover:bg-[var(--bg-hover)] space-y-1.5"
                        style={{ border: '1px solid var(--border-hairline)' }}
                      >
                        <div className="flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                          <span className="text-[13.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                            <HighlightedText text={hit.title} terms={result.normalizedTerms} />
                          </span>
                        </div>
                        {hit.authors && (
                          <div className="text-[11.5px] pl-5" style={{ color: 'var(--text-muted)' }}>
                            <HighlightedText text={hit.authors} terms={result.normalizedTerms} />
                          </div>
                        )}
                        {hit.matchedHeadings.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pl-5 pt-0.5">
                            {hit.matchedHeadings.map((h) => (
                              <button
                                key={h.paragraphId}
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  onJumpToDoc(hit.docId, h.paragraphId);
                                  onClose();
                                }}
                                className="px-2 py-0.5 rounded-md text-[11px] cursor-pointer"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                }}
                              >
                                <HighlightedText text={h.title} terms={result.normalizedTerms} />
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {result.passageGroups.length > 0 && (
                <section className="space-y-2">
                  <div className="text-[11.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--emerald)' }}>
                    全文段落命中 ({result.totalPassageMatches} 處)
                  </div>
                  <div className="space-y-3">
                    {result.passageGroups.map((group) => (
                      <div
                        key={group.docId}
                        className="rounded-xl p-3 space-y-2"
                        style={{ border: '1px solid var(--border-hairline)', backgroundColor: 'var(--bg-card)' }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5 min-w-0">
                            <FileText className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                            <span className="text-[12.5px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
                              {group.title}
                            </span>
                          </div>
                          <span className="text-[11px] font-mono shrink-0" style={{ color: 'var(--text-muted)' }}>
                            {group.totalMatches} 處
                          </span>
                        </div>
                        <div className="space-y-1.5">
                          {group.matches.map((m) => (
                            <button
                              key={`${group.docId}-${m.paragraphId}`}
                              type="button"
                              onClick={() => {
                                onJumpToDoc(group.docId, m.paragraphId);
                                onClose();
                              }}
                              className="w-full text-left rounded-lg px-2.5 py-2 cursor-pointer transition-colors hover:bg-[var(--bg-hover)] bg-transparent border-0"
                              style={{ backgroundColor: 'var(--bg-subtle)' }}
                            >
                              <div className="flex items-center gap-2 text-[10.5px] mb-0.5" style={{ color: 'var(--text-muted)' }}>
                                <span className="font-mono" style={{ color: 'var(--accent)' }}>
                                  §{m.paragraphIndex + 1}
                                </span>
                                {m.pageRange && <span>{m.pageRange}</span>}
                                <span>{MATCH_IN_LABELS[m.matchIn] || m.matchIn}</span>
                              </div>
                              <div className="text-[12.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                                <HighlightedText text={m.snippet} terms={result.normalizedTerms} />
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
