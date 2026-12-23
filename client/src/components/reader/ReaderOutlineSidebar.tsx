import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  ChevronRight,
  ChevronsDownUp,
  ChevronsUpDown,
  FileText,
  Library,
  ListTree,
  Search,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import type { ReaderDocumentRecord, ReaderOutlineItem } from '../../types/reader';

interface OutlineTreeNode {
  item: ReaderOutlineItem;
  children: OutlineTreeNode[];
}

interface ReaderOutlineSidebarProps {
  doc: ReaderDocumentRecord;
  currentVisibleParaId: string | null;
  activeParagraphId: string | null;
  hasPdf: boolean;
  onJumpToParagraph: (paragraphId: string, page?: number) => void;
  onRemoveBookmark: (paragraphId: string) => Promise<void>;
  onSwitchToLibrary: () => void;
  onClose: () => void;
  widthPx?: number;
}

function cleanTitle(raw: string): string {
  return raw
    .replace(/^#{1,6}\s+/, '')
    .replace(/^\*\*|\*\*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildLocalHeuristicOutline(doc: ReaderDocumentRecord): ReaderOutlineItem[] {
  const out: ReaderOutlineItem[] = [];
  for (const p of doc.paragraphs) {
    if (p.kind !== 'heading') continue;
    const zh = cleanTitle(p.translation || '');
    const src = cleanTitle(p.source || '');
    const lvl = Math.min(Math.max((p.headingLevel || 2) - 1, 1), 4) as 1 | 2 | 3 | 4;
    out.push({
      id: `local-ol-${p.id}`,
      paragraphId: p.id,
      paragraphIndex: p.index,
      title: zh || src || `段落 §${p.index + 1}`,
      sourceTitle: src && zh && src !== zh ? src : undefined,
      level: lvl,
      page: p.pageNumber,
      webUrl: p.webUrl,
      source: 'heuristic',
    });
  }
  return out;
}

function buildOutlineTree(items: ReaderOutlineItem[]): OutlineTreeNode[] {
  const roots: OutlineTreeNode[] = [];
  const stack: OutlineTreeNode[] = [];
  for (const item of items) {
    const node: OutlineTreeNode = { item, children: [] };
    while (stack.length > 0 && stack[stack.length - 1].item.level >= item.level) {
      stack.pop();
    }
    if (stack.length === 0) roots.push(node);
    else stack[stack.length - 1].children.push(node);
    stack.push(node);
  }
  return roots;
}

export function ReaderOutlineSidebar({
  doc,
  currentVisibleParaId,
  activeParagraphId,
  hasPdf,
  onJumpToParagraph,
  onRemoveBookmark,
  onSwitchToLibrary,
  onClose,
  widthPx,
}: ReaderOutlineSidebarProps) {
  const [tab, setTab] = useState<'toc' | 'bookmarks'>('toc');
  const [tocQuery, setTocQuery] = useState('');
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({});
  const activeTocRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setCollapsedIds({});
    setTocQuery('');
  }, [doc.id]);

  const outlineItems = useMemo(() => {
    if (doc.outline && doc.outline.length > 0) return doc.outline;
    return buildLocalHeuristicOutline(doc);
  }, [doc]);

  const filteredOutline = useMemo(() => {
    const q = tocQuery.trim().toLowerCase();
    if (!q) return outlineItems;
    return outlineItems.filter(
      (i) =>
        i.title.toLowerCase().includes(q) ||
        (i.sourceTitle || '').toLowerCase().includes(q) ||
        (i.page ? String(i.page).includes(q) : false),
    );
  }, [outlineItems, tocQuery]);

  const outlineTree = useMemo(() => buildOutlineTree(filteredOutline), [filteredOutline]);

  const activeOutlineId = useMemo(() => {
    const refParaId = currentVisibleParaId || activeParagraphId;
    if (!refParaId || outlineItems.length === 0) return null;
    const para = doc.paragraphs.find((p) => p.id === refParaId);
    if (!para) return null;
    let best: ReaderOutlineItem | null = null;
    for (const item of outlineItems) {
      if (item.paragraphIndex <= para.index) best = item;
      else break;
    }
    return best?.id || null;
  }, [currentVisibleParaId, activeParagraphId, outlineItems, doc.paragraphs]);

  useEffect(() => {
    if (tab === 'toc' && activeTocRef.current) {
      activeTocRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeOutlineId, tab]);

  const markedParagraphs = useMemo(
    () => doc.paragraphs.filter((p) => p.bookmarked || Boolean(p.userNote?.trim())),
    [doc.paragraphs],
  );

  const toggleAllCollapsed = (collapse: boolean) => {
    if (!collapse) {
      setCollapsedIds({});
      return;
    }
    const next: Record<string, boolean> = {};
    const walk = (nodes: OutlineTreeNode[]) => {
      for (const n of nodes) {
        if (n.children.length > 0) {
          next[n.item.id] = true;
          walk(n.children);
        }
      }
    };
    walk(outlineTree);
    setCollapsedIds(next);
  };

  const renderNodes = (nodes: OutlineTreeNode[], depth = 0) =>
    nodes.map((node) => {
      const hasChildren = node.children.length > 0;
      const isCollapsed = Boolean(collapsedIds[node.item.id]);
      const isActive = activeOutlineId === node.item.id;
      return (
        <div key={node.item.id}>
          <div
            className="flex items-start gap-1 rounded-lg transition-colors"
            style={{
              paddingLeft: `${Math.min(depth, 3) * 12 + 4}px`,
              backgroundColor: isActive ? 'var(--bg-selected)' : undefined,
            }}
          >
            {hasChildren ? (
              <button
                type="button"
                onClick={() =>
                  setCollapsedIds((prev) => ({ ...prev, [node.item.id]: !prev[node.item.id] }))
                }
                className="p-1.5 mt-0.5 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer bg-transparent border-0"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-3 h-3" />
                ) : (
                  <ChevronDown className="w-3 h-3" />
                )}
              </button>
            ) : (
              <span className="w-5 shrink-0" />
            )}

            <button
              ref={isActive ? activeTocRef : undefined}
              type="button"
              onClick={() => onJumpToParagraph(node.item.paragraphId, node.item.page)}
              className="flex-1 text-left py-1.5 pr-2 bg-transparent border-0 cursor-pointer min-w-0"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span
                  className="text-[12.5px] leading-snug line-clamp-2"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--text-primary)',
                    fontWeight: isActive || depth === 0 ? 600 : 400,
                  }}
                >
                  {node.item.title}
                </span>
                {node.item.page && (
                  <span
                    className="text-[10.5px] font-mono shrink-0 tabular-nums"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    p.{node.item.page}
                  </span>
                )}
              </div>
              {node.item.sourceTitle && node.item.sourceTitle !== node.item.title && (
                <div
                  className="text-[11px] truncate mt-0.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {node.item.sourceTitle}
                </div>
              )}
            </button>
          </div>

          {hasChildren && !isCollapsed && (
            <div className="mt-0.5">{renderNodes(node.children, depth + 1)}</div>
          )}
        </div>
      );
    });

  return (
    <aside
      className="glass-panel flex flex-col h-full border-r shrink-0"
      style={{
        width: widthPx ? `${widthPx}px` : '290px',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Top Switcher: Back to Library vs Outline */}
      <div
        className="px-3 py-2.5 border-b flex items-center justify-between gap-2"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <button
          type="button"
          onClick={onSwitchToLibrary}
          className="ghost-btn px-2.5 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Library className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
          <span>書庫總覽</span>
        </button>

        <div className="flex items-center gap-1">
          {tab === 'toc' && outlineItems.length > 8 && (
            <>
              <button
                type="button"
                onClick={() => toggleAllCollapsed(false)}
                className="ghost-btn p-1 cursor-pointer"
                title="展開全部目錄"
              >
                <ChevronsUpDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => toggleAllCollapsed(true)}
                className="ghost-btn p-1 cursor-pointer"
                title="折疊全部目錄"
              >
                <ChevronsDownUp className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          <button type="button" onClick={onClose} className="ghost-btn p-1 cursor-pointer" title="收合側欄">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tabs: TOC vs Bookmarks/Notes */}
      <div className="px-3 pt-2.5 pb-2 space-y-2 border-b" style={{ borderColor: 'var(--border-hairline)' }}>
        <div className="apple-segmented grid grid-cols-2 text-[12px]">
          <button
            type="button"
            data-active={tab === 'toc'}
            onClick={() => setTab('toc')}
            className="apple-segmented-item py-1 inline-flex items-center justify-center gap-1.5 font-medium cursor-pointer"
          >
            <ListTree className="w-3.5 h-3.5" />
            <span>目錄 ({outlineItems.length})</span>
          </button>
          <button
            type="button"
            data-active={tab === 'bookmarks'}
            onClick={() => setTab('bookmarks')}
            className="apple-segmented-item py-1 inline-flex items-center justify-center gap-1.5 font-medium cursor-pointer"
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>標記 ({markedParagraphs.length})</span>
          </button>
        </div>

        {tab === 'toc' && (
          <div
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
          >
            <Search className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={tocQuery}
              onChange={(e) => setTocQuery(e.target.value)}
              placeholder="篩選章節或頁碼…"
              className="bg-transparent border-0 outline-none text-[12px] w-full"
              style={{ color: 'var(--text-primary)' }}
            />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-2.5 space-y-1">
        {tab === 'toc' ? (
          outlineTree.length === 0 ? (
            <div className="text-center py-8 px-3 text-[12px] space-y-1.5" style={{ color: 'var(--text-muted)' }}>
              <div>此教材尚未建立章節目錄</div>
              {hasPdf && (
                <div className="inline-flex items-center gap-1 text-[11px]" style={{ color: 'var(--accent)' }}>
                  <FileText className="w-3 h-3" />
                  <span>可切換「原書 PDF」直接按頁碼翻閱</span>
                </div>
              )}
            </div>
          ) : (
            renderNodes(outlineTree)
          )
        ) : markedParagraphs.length === 0 ? (
          <div className="text-center py-8 px-3 text-[12px]" style={{ color: 'var(--text-muted)' }}>
            尚未在此教材加入任何書籤或學習筆記。
          </div>
        ) : (
          markedParagraphs.map((p) => (
            <div
              key={p.id}
              onClick={() => onJumpToParagraph(p.id, p.pageNumber)}
              className="rounded-xl p-2.5 space-y-1 cursor-pointer transition-colors hover:bg-[var(--bg-hover)]"
              style={{ border: '1px solid var(--border-hairline)' }}
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span className="font-mono" style={{ color: 'var(--accent)' }}>
                  §{p.index + 1} {p.pageRange ? `· ${p.pageRange}` : ''}
                </span>
                <div className="flex items-center gap-1">
                  {p.userNote && <StickyNote className="w-3 h-3" style={{ color: 'var(--emerald)' }} />}
                  {p.bookmarked && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void onRemoveBookmark(p.id);
                      }}
                      className="ghost-btn p-0.5 cursor-pointer"
                      title="移除書籤"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
              <div className="text-[12px] line-clamp-2" style={{ color: 'var(--text-primary)' }}>
                {p.userNote?.trim() || p.translation?.trim() || p.source}
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}
