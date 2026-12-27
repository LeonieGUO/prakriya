import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlignJustify,
  BookOpen,
  Columns2,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Image as ImageIcon,
  Library,
  ListTree,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  Quote,
  Search,
  SplitSquareHorizontal,
  X,
} from 'lucide-react';
import type {
  ReaderDocumentRecord,
  ReaderDocumentSummary,
  ReaderFolderRecord,
  ReaderFootnoteEntry,
  ReaderLayoutMode,
  ReaderTagRecord,
  ReaderViewMode,
} from '../../types/reader';
import {
  addReaderFolderLinkApi,
  createReaderFolderApi,
  deleteReaderDocumentApi,
  deleteReaderFolderApi,
  deleteReaderFolderLinkApi,
  deleteReaderParagraphApi,
  fetchReaderBootstrap,
  fetchReaderDocument,
  getReaderExportUrl,
  getReaderPdfUrl,
  renameReaderFolderApi,
  updateReaderDocumentApi,
  updateReaderParagraphApi,
} from '../../utils/readerApi';
import {
  findReferencedNoteIdsInText,
  inferFootnoteMeta,
  LAST_READER_DOC_KEY,
  pickFreshestReaderProgress,
  READER_FONT_SIZE_KEY,
  READER_LAYOUT_KEY,
  readLocalReaderProgress,
  writeLocalReaderProgress,
} from '../../utils/readerHelpers';
import { normalizeForSearch, tokenizeSearchQuery } from '../../utils/searchNormalize';
import { ReaderFootnotePanel } from './ReaderFootnotePanel';
import { ReaderImportModal } from './ReaderImportModal';
import { ReaderOutlineSidebar } from './ReaderOutlineSidebar';
import { ReaderParagraphCard } from './ReaderParagraphCard';
import { ReaderSearchModal } from './ReaderSearchModal';
import { ReaderSidebar } from './ReaderSidebar';

interface TextbookReaderViewProps {
  initialDocId?: string;
  initialPage?: number;
}

export function TextbookReaderView({ initialDocId, initialPage }: TextbookReaderViewProps) {
  const [loading, setLoading] = useState(true);
  const [loadingDoc, setLoadingDoc] = useState(false);
  const [error, setError] = useState('');

  const [folders, setFolders] = useState<ReaderFolderRecord[]>([]);
  const [tags, setTags] = useState<ReaderTagRecord[]>([]);
  const [documents, setDocuments] = useState<ReaderDocumentSummary[]>([]);
  const [activeDoc, setActiveDoc] = useState<ReaderDocumentRecord | null>(null);

  // Vyutpatti 3-pane layout state
  const [leftMode, setLeftMode] = useState<'library' | 'outline' | 'hidden'>('library');
  const [leftPaneWidth, setLeftPaneWidth] = useState(300);
  const [rightPaneWidth, setRightPaneWidth] = useState(320);
  const [resizingPane, setResizingPane] = useState<'left' | 'right' | null>(null);
  const [focusMode, setFocusMode] = useState(false);

  // Reading preferences
  const [layout, setLayout] = useState<ReaderLayoutMode>(() => {
    try {
      const saved = localStorage.getItem(READER_LAYOUT_KEY);
      if (saved === 'vertical' || saved === 'split' || saved === 'source' || saved === 'translation') {
        return saved;
      }
    } catch {
      // ignore
    }
    return 'vertical';
  });
  const [fontSize, setFontSize] = useState<number>(() => {
    try {
      const n = Number(localStorage.getItem(READER_FONT_SIZE_KEY));
      if (n >= 13 && n <= 24) return n;
    } catch {
      // ignore
    }
    return 16.5;
  });

  // View mode: bilingual text, original PDF, side-by-side Text+PDF, or live embedded web page
  const [viewMode, setViewMode] = useState<ReaderViewMode>('text');
  const [pdfPage, setPdfPage] = useState<number>(1);
  const [pdfPageInput, setPdfPageInput] = useState<string>('1');
  const [activeWebUrl, setActiveWebUrl] = useState<string>('');
  const [webPreviewTitle, setWebPreviewTitle] = useState<string>('');

  // In-doc filter & search
  const [paraFilter, setParaFilter] = useState<'all' | 'notes' | 'bookmarks'>('all');
  const [inDocQuery, setInDocQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(140);

  // Active paragraph, footnotes & scroll-spy
  const [activeParagraphId, setActiveParagraphId] = useState<string | null>(null);
  const [currentVisibleParaId, setCurrentVisibleParaId] = useState<string | null>(null);
  const [footnotePanelOpen, setFootnotePanelOpen] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [restoredToast, setRestoredToast] = useState<string | null>(null);

  // Modals
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [importOpen, setImportOpen] = useState(false);
  const [importDefaultFolderId, setImportDefaultFolderId] = useState<string | undefined>(undefined);

  const readerMainRef = useRef<HTMLDivElement | null>(null);
  const progressTimerRef = useRef<number | null>(null);

  // Apply reader font size CSS variable
  useEffect(() => {
    document.documentElement.style.setProperty('--reader-font-size', `${fontSize}px`);
    try {
      localStorage.setItem(READER_FONT_SIZE_KEY, String(fontSize));
    } catch {
      // ignore
    }
  }, [fontSize]);

  useEffect(() => {
    try {
      localStorage.setItem(READER_LAYOUT_KEY, layout);
    } catch {
      // ignore
    }
  }, [layout]);

  // Global Cmd+K / Ctrl+K shortcut for Vyutpatti Search Modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchInitialQuery('');
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const refreshBootstrap = useCallback(async () => {
    const data = await fetchReaderBootstrap();
    setFolders(data.folders);
    setTags(data.tags);
    setDocuments(data.documents);
    return data;
  }, []);

  const openDocument = useCallback(
    async (docId: string, jumpParagraphId?: string, jumpPage?: number) => {
      setLoadingDoc(true);
      setError('');
      setInDocQuery('');
      setParaFilter('all');
      setVisibleLimit(140);
      setWebPreviewTitle('');
      try {
        const doc = await fetchReaderDocument(docId);
        setActiveDoc(doc);
        try {
          localStorage.setItem(LAST_READER_DOC_KEY, doc.id);
        } catch {
          // ignore
        }

        // Choose default best viewMode based on document type
        if (jumpPage && doc.hasPdf) {
          setViewMode(doc.pdfMeta?.needsOcr ? 'pdf' : 'split_pdf');
        } else if (doc.hasPdf && doc.pdfMeta?.needsOcr) {
          setViewMode('pdf');
        } else {
          setViewMode('text');
        }
        setActiveWebUrl(doc.embeddableUrl || doc.sourceUrl || '');

        const freshest = pickFreshestReaderProgress(
          doc.readingProgress,
          readLocalReaderProgress(doc.id),
        );
        const startPage = jumpPage || freshest?.pdfPage || 1;
        setPdfPage(startPage);
        setPdfPageInput(String(startPage));

        let resolvedParaId = jumpParagraphId || null;
        if (!resolvedParaId && jumpPage) {
          const pageMatch = doc.paragraphs.find((p) => {
            const m = (p.pageRange || '').match(/\d+/);
            return m && Number(m[0]) === jumpPage;
          });
          if (pageMatch) resolvedParaId = pageMatch.id;
        }
        const targetParaId = resolvedParaId || freshest?.paragraphId || null;
        if (targetParaId) {
          const targetIdx = doc.paragraphs.findIndex((p) => p.id === targetParaId);
          if (targetIdx >= 120) {
            setVisibleLimit(targetIdx + 60);
          }
          setActiveParagraphId(targetParaId);
          setTimeout(() => {
            const el = document.getElementById(`reader-para-${targetParaId}`);
            el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 90);
          if (jumpPage) {
            setRestoredToast(`已跳轉至教材第 ${jumpPage} 頁`);
            setTimeout(() => setRestoredToast(null), 3200);
          } else if (!jumpParagraphId && freshest && freshest.paragraphIndex > 1) {
            setRestoredToast(`已續讀至上次位置 §${freshest.paragraphIndex + 1}`);
            setTimeout(() => setRestoredToast(null), 3200);
          }
        } else {
          setActiveParagraphId(null);
          readerMainRef.current?.scrollTo({ top: 0 });
          if (jumpPage) {
            setRestoredToast(`已跳轉至原書 PDF 第 ${jumpPage} 頁`);
            setTimeout(() => setRestoredToast(null), 3200);
          }
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
      } finally {
        setLoadingDoc(false);
      }
    },
    [],
  );

  // Initial load
  useEffect(() => {
    setLoading(true);
    void refreshBootstrap()
      .then((data) => {
        const savedId = (() => {
          try {
            return localStorage.getItem(LAST_READER_DOC_KEY);
          } catch {
            return null;
          }
        })();
        const preferred =
          (initialDocId && data.documents.find((d) => d.id === initialDocId)?.id) ||
          (savedId && data.documents.find((d) => d.id === savedId)?.id) ||
          data.documents.find((d) => d.id === 'online-columbia-sanskrit')?.id ||
          data.documents[0]?.id;
        if (preferred) {
          return openDocument(preferred, undefined, initialDocId && preferred === initialDocId ? initialPage : undefined);
        }
      })
      .catch((err) => setError(err instanceof Error ? err.message : String(err)))
      .finally(() => setLoading(false));
  }, [initialDocId, initialPage, refreshBootstrap, openDocument]);

  // Resizable Pane Splitter
  useEffect(() => {
    if (!resizingPane) return;
    const onMove = (e: MouseEvent) => {
      if (resizingPane === 'left') {
        setLeftPaneWidth(Math.min(440, Math.max(220, e.clientX)));
      } else {
        setRightPaneWidth(Math.min(460, Math.max(240, window.innerWidth - e.clientX)));
      }
    };
    const onUp = () => setResizingPane(null);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
  }, [resizingPane]);

  // Footnotes extraction & cross-reference mapping (Vyutpatti Footnote Engine)
  const { bodyParagraphs, footnoteEntries, knownNoteIds, paraToNoteIds } = useMemo(() => {
    if (!activeDoc) {
      return {
        bodyParagraphs: [],
        footnoteEntries: [] as ReaderFootnoteEntry[],
        knownNoteIds: new Set<string>(),
        paraToNoteIds: new Map<string, string[]>(),
      };
    }

    const body = [];
    const fns: ReaderFootnoteEntry[] = [];
    const idSet = new Set<string>();
    let seq = 1;

    for (const p of activeDoc.paragraphs) {
      const meta = inferFootnoteMeta(p, seq, false);
      if (meta.isNote) {
        seq += 1;
        idSet.add(meta.noteId);
        fns.push({
          paragraphId: p.id,
          paragraphIndex: p.index,
          noteId: meta.noteId,
          noteType: meta.noteType,
          source: p.source,
          translation: p.translation,
          pageRange: p.pageRange,
          referencedByParaIds: [],
          referencedByParaIndices: [],
        });
      } else {
        body.push(p);
      }
    }

    const fnById = new Map(fns.map((f) => [f.noteId, f]));
    const refMap = new Map<string, string[]>();
    for (const p of body) {
      const refs = Array.from(
        new Set([
          ...findReferencedNoteIdsInText(p.source, idSet),
          ...findReferencedNoteIdsInText(p.translation, idSet),
        ]),
      );
      if (refs.length > 0) {
        refMap.set(p.id, refs);
        for (const nid of refs) {
          const entry = fnById.get(nid);
          if (entry && !entry.referencedByParaIds.includes(p.id)) {
            entry.referencedByParaIds.push(p.id);
            entry.referencedByParaIndices.push(p.index);
          }
        }
      }
    }

    return {
      bodyParagraphs: body,
      footnoteEntries: fns,
      knownNoteIds: idSet,
      paraToNoteIds: refMap,
    };
  }, [activeDoc]);

  // Auto-open footnote panel if the current document has footnotes
  useEffect(() => {
    setFootnotePanelOpen(footnoteEntries.length > 0);
    setActiveNoteId(null);
  }, [activeDoc?.id, footnoteEntries.length]);

  // Filtered paragraphs for current view
  const filteredParagraphs = useMemo(() => {
    const terms = tokenizeSearchQuery(inDocQuery);
    return bodyParagraphs.filter((p) => {
      if (paraFilter === 'notes' && !p.userNote?.trim()) return false;
      if (paraFilter === 'bookmarks' && !p.bookmarked) return false;
      if (terms.length === 0) return true;
      const hay = normalizeForSearch(
        `${p.source} ${p.translation} ${p.userNote || ''} ${p.pageRange || ''}`,
      );
      return terms.every((t) => hay.includes(t));
    });
  }, [bodyParagraphs, paraFilter, inDocQuery]);

  const displayedParagraphs = useMemo(
    () => filteredParagraphs.slice(0, visibleLimit),
    [filteredParagraphs, visibleLimit],
  );

  // Scroll-spy & reading progress persistence
  const handleReaderScroll = useCallback(() => {
    const container = readerMainRef.current;
    if (!container || !activeDoc) return;
    const cards = container.querySelectorAll<HTMLElement>('[data-paragraph-id]');
    const topBound = container.getBoundingClientRect().top + 96;
    let currentId: string | null = null;
    for (const el of cards) {
      const r = el.getBoundingClientRect();
      if (r.top <= topBound) {
        currentId = el.dataset.paragraphId || null;
      } else {
        break;
      }
    }
    if (currentId && currentId !== currentVisibleParaId) {
      setCurrentVisibleParaId(currentId);
      const para = activeDoc.paragraphs.find((p) => p.id === currentId);
      if (para) {
        const progress = {
          paragraphId: para.id,
          paragraphIndex: para.index,
          pdfPage: para.pageNumber || pdfPage,
          updatedAt: new Date().toISOString(),
        };
        writeLocalReaderProgress(activeDoc.id, progress);
        if (progressTimerRef.current) window.clearTimeout(progressTimerRef.current);
        progressTimerRef.current = window.setTimeout(() => {
          void updateReaderDocumentApi(activeDoc.id, { readingProgress: progress }).catch(() => {});
        }, 1200);
      }
    }
  }, [activeDoc, currentVisibleParaId, pdfPage]);

  const syncedNoteIds = useMemo(() => {
    const refId = currentVisibleParaId || activeParagraphId;
    if (!refId) return [];
    return paraToNoteIds.get(refId) || [];
  }, [currentVisibleParaId, activeParagraphId, paraToNoteIds]);

  const handleJumpToParagraph = (paragraphId: string, page?: number) => {
    if (page && activeDoc?.hasPdf) {
      setPdfPage(page);
      setPdfPageInput(String(page));
    }
    if (!activeDoc) return;
    const idx = filteredParagraphs.findIndex((p) => p.id === paragraphId);
    if (idx >= visibleLimit) {
      setVisibleLimit(idx + 50);
    }
    setActiveParagraphId(paragraphId);
    if (viewMode === 'web') setViewMode('text');
    setTimeout(() => {
      document
        .getElementById(`reader-para-${paragraphId}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const handleJumpPdfPage = (page: number) => {
    const clamped = Math.max(1, Math.min(page, activeDoc?.pdfMeta?.totalPages || 9999));
    setPdfPage(clamped);
    setPdfPageInput(String(clamped));
    if (viewMode === 'text') {
      setViewMode('split_pdf');
    }
  };

  const handleOpenWebUrl = (url: string, title?: string) => {
    setActiveWebUrl(url);
    if (title) setWebPreviewTitle(title);
    setViewMode('web');
  };

  // Mutations
  const syncDocUpdate = (updated: ReaderDocumentRecord) => {
    setActiveDoc((prev) => (prev ? { ...updated, hasPdf: prev.hasPdf } : updated));
    void refreshBootstrap();
  };

  const handleToggleBookmark = async (paraId: string, nextVal: boolean) => {
    if (!activeDoc) return;
    const updated = await updateReaderParagraphApi(activeDoc.id, paraId, { bookmarked: nextVal });
    syncDocUpdate(updated);
  };

  const handleSaveUserNote = async (
    paraId: string,
    userNote: string,
    nextTags: string[],
    bookmarked?: boolean,
  ) => {
    if (!activeDoc) return;
    const updated = await updateReaderParagraphApi(activeDoc.id, paraId, {
      userNote,
      tags: nextTags,
      ...(bookmarked !== undefined ? { bookmarked } : {}),
    });
    syncDocUpdate(updated);
  };

  const handleSaveParagraphEdit = async (
    paraId: string,
    source: string,
    translation: string,
    pageRange?: string,
  ) => {
    if (!activeDoc) return;
    const updated = await updateReaderParagraphApi(activeDoc.id, paraId, {
      source,
      translation,
      pageRange,
    });
    syncDocUpdate(updated);
  };

  const handleDeleteParagraph = async (paraId: string) => {
    if (!activeDoc) return;
    const updated = await deleteReaderParagraphApi(activeDoc.id, paraId);
    syncDocUpdate(updated);
  };

  const hasPdf = Boolean(activeDoc?.hasPdf);
  const hasWeb = Boolean(activeWebUrl || activeDoc?.embeddableUrl || activeDoc?.sourceUrl);
  const hasImage = Boolean(activeDoc?.imageUrl);

  return (
    <div className="h-[calc(100vh-3.5rem)] flex flex-col overflow-hidden">
      {/* Main 3-Pane Vyutpatti Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Pane: Library Sidebar OR Outline Sidebar */}
        {!focusMode && leftMode === 'library' && (
          <>
            <ReaderSidebar
              widthPx={leftPaneWidth}
              documents={documents}
              folders={folders}
              tags={tags}
              activeDocId={activeDoc?.id || null}
              onSelectDocument={(id) => void openDocument(id)}
              onOpenOutline={() => setLeftMode('outline')}
              onOpenImport={(fid) => {
                setImportDefaultFolderId(fid);
                setImportOpen(true);
              }}
              onOpenGlobalSearch={(q) => {
                setSearchInitialQuery(q || '');
                setSearchOpen(true);
              }}
              onOpenWebPreview={(title, url) => handleOpenWebUrl(url, title)}
              onCreateFolder={async (name) => {
                await createReaderFolderApi(name);
                await refreshBootstrap();
              }}
              onRenameFolder={async (id, name) => {
                await renameReaderFolderApi(id, name);
                await refreshBootstrap();
              }}
              onDeleteFolder={async (id) => {
                await deleteReaderFolderApi(id);
                await refreshBootstrap();
              }}
              onAddFolderLink={async (fid, title, url) => {
                await addReaderFolderLinkApi(fid, title, url);
                await refreshBootstrap();
              }}
              onDeleteFolderLink={async (fid, lid) => {
                await deleteReaderFolderLinkApi(fid, lid);
                await refreshBootstrap();
              }}
              onDeleteDocument={async (id) => {
                await deleteReaderDocumentApi(id);
                const next = await refreshBootstrap();
                if (activeDoc?.id === id) {
                  setActiveDoc(null);
                  if (next.documents[0]) void openDocument(next.documents[0].id);
                }
              }}
            />
            <div
              className="pane-resizer hidden lg:block"
              data-dragging={resizingPane === 'left'}
              onMouseDown={() => setResizingPane('left')}
              title="拖曳調整左側欄寬度"
            />
          </>
        )}

        {!focusMode && leftMode === 'outline' && activeDoc && (
          <>
            <ReaderOutlineSidebar
              widthPx={leftPaneWidth}
              doc={activeDoc}
              currentVisibleParaId={currentVisibleParaId}
              activeParagraphId={activeParagraphId}
              hasPdf={hasPdf}
              onJumpToParagraph={handleJumpToParagraph}
              onRemoveBookmark={async (pid) => handleToggleBookmark(pid, false)}
              onSwitchToLibrary={() => setLeftMode('library')}
              onClose={() => setLeftMode('hidden')}
            />
            <div
              className="pane-resizer hidden lg:block"
              data-dragging={resizingPane === 'left'}
              onMouseDown={() => setResizingPane('left')}
              title="拖曳調整目錄欄寬度"
            />
          </>
        )}

        {/* Center Pane: Document Header + Text / PDF / Split / Web Reader */}
        <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {loading || loadingDoc ? (
            <div className="flex-1 flex items-center justify-center gap-2 text-[13px]" style={{ color: 'var(--text-muted)' }}>
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: 'var(--accent)' }} />
              <span>正在載入教材與書庫索引…</span>
            </div>
          ) : error ? (
            <div className="flex-1 flex items-center justify-center p-8 text-center">
              <div className="paper-card rounded-2xl p-6 max-w-md space-y-2">
                <div className="text-[14px] font-semibold" style={{ color: '#f87171' }}>
                  教材閱讀器載入失敗
                </div>
                <div className="text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                  {error}
                </div>
              </div>
            </div>
          ) : !activeDoc ? (
            <div className="flex-1 flex items-center justify-center p-8 text-center">
              <div className="space-y-3 max-w-md">
                <BookOpen className="w-10 h-10 mx-auto" style={{ color: 'var(--accent)' }} />
                <div className="text-[16px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                  選擇左側教材或線上課程開始閱讀
                </div>
                <p className="text-[13px] m-0" style={{ color: 'var(--text-muted)' }}>
                  支援雙語精讀、原書 PDF 雙欄對照、互動目錄跳轉、個人筆記書籤與跨教材全文搜尋。
                </p>
              </div>
            </div>
          ) : (
            <>
              {/* Document Top Toolbar */}
              <div
                className="px-4 sm:px-6 py-2.5 border-b flex flex-wrap items-center justify-between gap-2.5 shrink-0"
                style={{
                  borderColor: 'var(--border-hairline)',
                  backgroundColor: 'var(--bg-surface)',
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <h1
                      className="text-[15px] font-semibold m-0 truncate"
                      style={{ color: 'var(--text-primary)' }}
                      title={activeDoc.title}
                    >
                      {webPreviewTitle && viewMode === 'web' ? webPreviewTitle : activeDoc.title}
                    </h1>
                    {hasPdf && activeDoc.pdfMeta && (
                      <span
                        className="text-[11px] font-mono px-2 py-0.5 rounded-full shrink-0"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {activeDoc.pdfMeta.totalPages} 頁 PDF
                      </span>
                    )}
                  </div>
                  {(activeDoc.authors || activeDoc.citation) && (
                    <div className="text-[11.5px] truncate mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {activeDoc.authors}
                      {activeDoc.authors && activeDoc.citation ? ' · ' : ''}
                      {activeDoc.citation}
                    </div>
                  )}
                </div>

                {/* View Mode Switcher (Text / PDF / Split PDF / Live Web) */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <div className="apple-segmented inline-flex items-center text-[12px]">
                    <button
                      type="button"
                      data-active={viewMode === 'text'}
                      onClick={() => setViewMode('text')}
                      className="apple-segmented-item px-2.5 py-1 inline-flex items-center gap-1 font-medium cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>雙語文本</span>
                    </button>

                    {hasPdf && (
                      <>
                        <button
                          type="button"
                          data-active={viewMode === 'split_pdf'}
                          onClick={() => setViewMode('split_pdf')}
                          className="apple-segmented-item px-2.5 py-1 inline-flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <SplitSquareHorizontal className="w-3.5 h-3.5" />
                          <span>文本＋PDF</span>
                        </button>
                        <button
                          type="button"
                          data-active={viewMode === 'pdf'}
                          onClick={() => setViewMode('pdf')}
                          className="apple-segmented-item px-2.5 py-1 inline-flex items-center gap-1 font-medium cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>原書 PDF</span>
                        </button>
                      </>
                    )}

                    {hasWeb && (
                      <button
                        type="button"
                        data-active={viewMode === 'web'}
                        onClick={() => {
                          if (!activeWebUrl && (activeDoc.embeddableUrl || activeDoc.sourceUrl)) {
                            setActiveWebUrl(activeDoc.embeddableUrl || activeDoc.sourceUrl || '');
                          }
                          setViewMode('web');
                        }}
                        className="apple-segmented-item px-2.5 py-1 inline-flex items-center gap-1 font-medium cursor-pointer"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>線上原網頁</span>
                      </button>
                    )}
                  </div>

                  <a
                    href={getReaderExportUrl(activeDoc.id)}
                    download
                    className="ghost-btn p-1.5 inline-flex items-center justify-center no-underline"
                    title="匯出雙語 Markdown 與筆記"
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Sub-bar for Text Search & Paragraph Filter (when text pane is visible) */}
              {(viewMode === 'text' || viewMode === 'split_pdf') && (
                <div
                  className="px-4 sm:px-6 py-1.5 border-b flex flex-wrap items-center justify-between gap-2 text-[12px] shrink-0"
                  style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-subtle)' }}
                >
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: 'all', label: `全部 (${bodyParagraphs.length})` },
                        {
                          id: 'bookmarks',
                          label: `書籤 (${bodyParagraphs.filter((p) => p.bookmarked).length})`,
                        },
                        {
                          id: 'notes',
                          label: `筆記 (${bodyParagraphs.filter((p) => p.userNote?.trim()).length})`,
                        },
                      ] as const
                    ).map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setParaFilter(f.id)}
                        className="px-2.5 py-0.5 rounded-full cursor-pointer transition-colors"
                        style={{
                          backgroundColor: paraFilter === f.id ? 'var(--accent-soft)' : 'transparent',
                          color: paraFilter === f.id ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>

                  <div
                    className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 w-56"
                    style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-hairline)' }}
                  >
                    <Search className="w-3 h-3 shrink-0" style={{ color: 'var(--text-muted)' }} />
                    <input
                      type="text"
                      value={inDocQuery}
                      onChange={(e) => setInDocQuery(e.target.value)}
                      placeholder="在本書內篩選關鍵詞…"
                      className="bg-transparent border-0 outline-none text-[12px] w-full"
                      style={{ color: 'var(--text-primary)' }}
                    />
                    {inDocQuery && (
                      <button
                        type="button"
                        onClick={() => setInDocQuery('')}
                        className="p-0 bg-transparent border-0 cursor-pointer text-[var(--text-muted)]"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Active View Content */}
              <div className="flex-1 flex min-h-0 overflow-hidden">
                {/* Text Reading Stream */}
                {(viewMode === 'text' || viewMode === 'split_pdf') && (
                  <div
                    ref={readerMainRef}
                    onScroll={handleReaderScroll}
                    className={`flex-1 overflow-y-auto px-4 sm:px-8 py-6 ${
                      viewMode === 'split_pdf' ? 'border-r' : ''
                    }`}
                    style={{ borderColor: 'var(--border-hairline)' }}
                  >
                    <div
                      className={`mx-auto space-y-3.5 pb-16 ${
                        layout === 'split' && viewMode === 'text' ? 'max-w-6xl' : 'max-w-3xl'
                      }`}
                    >
                      {/* High-res Wall Chart viewer if this is a chart document */}
                      {hasImage && activeDoc.imageUrl && (
                        <div
                          className="rounded-2xl overflow-hidden border p-3 space-y-2"
                          style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-card)' }}
                        >
                          <div className="flex items-center justify-between text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <ImageIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                              <span>原圖高清檢視（可點擊開啟完整大圖）</span>
                            </span>
                            <a
                              href={activeDoc.imageUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="soft-cta px-2.5 py-0.5 text-[11.5px] inline-flex items-center gap-1 no-underline"
                            >
                              <span>全螢幕原圖</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <img
                            src={activeDoc.imageUrl}
                            alt={activeDoc.title}
                            className="w-full rounded-xl object-contain"
                          />
                        </div>
                      )}

                      {/* OCR Notice Banner for Scanned PDFs */}
                      {hasPdf && activeDoc.pdfMeta?.needsOcr && (
                        <div
                          className="rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            border: '1px solid var(--border-accent)',
                          }}
                        >
                          <div className="text-[12.5px] space-y-0.5" style={{ color: 'var(--text-primary)' }}>
                            <div className="font-semibold" style={{ color: 'var(--accent)' }}>
                              原書為高清掃描圖像 PDF（共 {activeDoc.pdfMeta.totalPages} 頁）
                            </div>
                            <div style={{ color: 'var(--text-secondary)' }}>
                              建議切換「原書 PDF」或「文本＋PDF」模式直接翻閱掃描原頁，並於此處記錄重點書籤與筆記。
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setViewMode('pdf')}
                            className="primary-cta px-3.5 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>開啟原書 PDF</span>
                          </button>
                        </div>
                      )}

                      {displayedParagraphs.length === 0 ? (
                        <div className="text-center py-12 text-[13px]" style={{ color: 'var(--text-muted)' }}>
                          沒有符合目前篩選或搜尋條件的段落。
                        </div>
                      ) : (
                        displayedParagraphs.map((para) => (
                          <ReaderParagraphCard
                            key={para.id}
                            paragraph={para}
                            layout={layout}
                            isActive={activeParagraphId === para.id}
                            hasPdf={hasPdf}
                            knownNoteIds={knownNoteIds}
                            activeNoteId={activeNoteId}
                            referencedNoteIds={paraToNoteIds.get(para.id) || []}
                            onFootnoteClick={(nid) => {
                              setActiveNoteId(nid);
                              setFootnotePanelOpen(true);
                            }}
                            onSelectParagraph={(id) => setActiveParagraphId(id)}
                            onToggleBookmark={(pid, val) => void handleToggleBookmark(pid, val)}
                            onSaveUserNote={handleSaveUserNote}
                            onSaveEdit={handleSaveParagraphEdit}
                            onDeleteParagraph={handleDeleteParagraph}
                            onJumpPdfPage={handleJumpPdfPage}
                            onOpenWebUrl={(u) => handleOpenWebUrl(u)}
                          />
                        ))
                      )}

                      {filteredParagraphs.length > visibleLimit && (
                        <div className="text-center pt-4">
                          <button
                            type="button"
                            onClick={() => setVisibleLimit((v) => v + 140)}
                            className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
                          >
                            載入更多段落（目前顯示 {visibleLimit} / {filteredParagraphs.length} 段）
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Original PDF Viewer Pane (Fullscreen OR Side-by-Side) */}
                {hasPdf && (viewMode === 'pdf' || viewMode === 'split_pdf') && (
                  <div className="flex-1 flex flex-col min-w-0 bg-[#18181b]">
                    <div
                      className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-[12px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface)',
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                        <span className="font-medium" style={{ color: 'var(--text-primary)' }}>
                          原書 PDF 頁碼：
                        </span>
                        <input
                          type="number"
                          min={1}
                          max={activeDoc.pdfMeta?.totalPages || 9999}
                          value={pdfPageInput}
                          onChange={(e) => setPdfPageInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              const n = Number.parseInt(pdfPageInput, 10);
                              if (n >= 1) handleJumpPdfPage(n);
                            }
                          }}
                          className="w-16 rounded-lg px-2 py-0.5 text-[12px] font-mono outline-none"
                          style={{
                            backgroundColor: 'var(--bg-subtle)',
                            color: 'var(--text-primary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        />
                        <span className="font-mono" style={{ color: 'var(--text-muted)' }}>
                          / {activeDoc.pdfMeta?.totalPages || '?'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const n = Number.parseInt(pdfPageInput, 10);
                            if (n >= 1) handleJumpPdfPage(n);
                          }}
                          className="soft-cta px-2.5 py-0.5 text-[11.5px] cursor-pointer"
                        >
                          跳頁
                        </button>
                      </div>
                      <a
                        href={getReaderPdfUrl(activeDoc.id, pdfPage)}
                        target="_blank"
                        rel="noreferrer"
                        className="ghost-btn px-2.5 py-0.5 text-[11.5px] inline-flex items-center gap-1 no-underline"
                      >
                        <span>獨立視窗開啟 PDF</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                    <iframe
                      key={`${activeDoc.id}-pdf-${pdfPage}`}
                      src={getReaderPdfUrl(activeDoc.id, pdfPage)}
                      title={activeDoc.title}
                      className="flex-1 w-full border-0"
                    />
                  </div>
                )}

                {/* Live Online Web Preview Pane (Columbia / UBC / LearnSanskrit etc.) */}
                {viewMode === 'web' && activeWebUrl && (
                  <div className="flex-1 flex flex-col min-w-0">
                    <div
                      className="px-3.5 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-[12px]"
                      style={{
                        borderColor: 'var(--border-hairline)',
                        backgroundColor: 'var(--bg-surface)',
                      }}
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--emerald)' }} />
                        <span
                          className="font-mono text-[11.5px] truncate"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {activeWebUrl}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setViewMode('text')}
                          className="soft-cta px-2.5 py-1 text-[11.5px] cursor-pointer"
                        >
                          返回雙語講義
                        </button>
                        <a
                          href={activeWebUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="primary-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 no-underline"
                        >
                          <span>新分頁開啟</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                    <iframe
                      key={activeWebUrl}
                      src={activeWebUrl}
                      title={webPreviewTitle || activeDoc.title}
                      className="flex-1 w-full border-0 bg-white"
                      sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
                    />
                  </div>
                )}
              </div>
            </>
          )}
        </main>

        {/* Right Pane: Synchronized Footnotes Panel */}
        {!focusMode && footnotePanelOpen && footnoteEntries.length > 0 && (
          <>
            <div
              className="pane-resizer hidden lg:block"
              data-dragging={resizingPane === 'right'}
              onMouseDown={() => setResizingPane('right')}
              title="拖曳調整腳註欄寬度"
            />
            <ReaderFootnotePanel
              widthPx={rightPaneWidth}
              footnotes={footnoteEntries}
              activeNoteId={activeNoteId}
              syncedNoteIds={syncedNoteIds}
              onSelectNote={(nid) => setActiveNoteId(nid)}
              onJumpToBodyParagraph={(pid, nid) => {
                setActiveNoteId(nid);
                handleJumpToParagraph(pid);
              }}
              onClose={() => setFootnotePanelOpen(false)}
            />
          </>
        )}
      </div>

      {/* Vyutpatti Minimalist Bottom Utility Bar (44px) */}
      <footer
        className="chrome-surface h-11 px-3.5 border-t flex items-center justify-between gap-3 text-[12px] shrink-0"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLeftMode((m) => (m === 'library' ? 'hidden' : 'library'))}
            data-active={leftMode === 'library'}
            className="ghost-btn px-2.5 py-1 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Library className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">書庫</span>
          </button>

          {activeDoc && (
            <button
              type="button"
              onClick={() => setLeftMode((m) => (m === 'outline' ? 'hidden' : 'outline'))}
              data-active={leftMode === 'outline'}
              className="ghost-btn px-2.5 py-1 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <ListTree className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">目錄</span>
            </button>
          )}

          {footnoteEntries.length > 0 && (
            <button
              type="button"
              onClick={() => setFootnotePanelOpen((v) => !v)}
              data-active={footnotePanelOpen}
              className="ghost-btn px-2.5 py-1 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Quote className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">腳註 ({footnoteEntries.length})</span>
            </button>
          )}
        </div>

        {/* Center: 4-Mode Bilingual Layout Switcher */}
        <div className="apple-segmented inline-flex items-center text-[11.5px]">
          {(
            [
              { id: 'vertical', label: '上下雙語', icon: AlignJustify },
              { id: 'split', label: '左右對照', icon: Columns2 },
              { id: 'source', label: '僅原文', icon: FileText },
              { id: 'translation', label: '僅譯文', icon: BookOpen },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                data-active={layout === item.id}
                onClick={() => setLayout(item.id)}
                className="apple-segmented-item px-2.5 py-0.5 inline-flex items-center gap-1 font-medium cursor-pointer"
              >
                <Icon className="w-3 h-3 hidden md:inline" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Font Size + Search + Focus Mode */}
        <div className="flex items-center gap-1.5">
          <div className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'var(--seg-track)' }}>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.max(13, s - 1))}
              className="ghost-btn p-1 cursor-pointer"
              title="縮小字體"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-[11px] font-mono px-1 tabular-nums" style={{ color: 'var(--text-secondary)' }}>
              {Math.round(fontSize)}
            </span>
            <button
              type="button"
              onClick={() => setFontSize((s) => Math.min(24, s + 1))}
              className="ghost-btn p-1 cursor-pointer"
              title="放大字體"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSearchInitialQuery('');
              setSearchOpen(true);
            }}
            className="ghost-btn px-2.5 py-1 inline-flex items-center gap-1 cursor-pointer"
            title="全書庫搜尋 (⌘K)"
          >
            <Search className="w-3.5 h-3.5" />
            <span className="hidden md:inline font-mono text-[11px]">⌘K</span>
          </button>

          <button
            type="button"
            onClick={() => setFocusMode((v) => !v)}
            data-active={focusMode}
            className="ghost-btn p-1.5 cursor-pointer"
            title={focusMode ? '退出專注模式' : '專注閱讀模式'}
          >
            {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </footer>

      {/* Restored Reading Position Toast */}
      {restoredToast && (
        <div
          className="fixed bottom-14 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full text-[12px] font-medium shadow-lg"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            color: 'var(--accent)',
            border: '1px solid var(--border-accent)',
          }}
        >
          {restoredToast}
        </div>
      )}

      {/* Modals */}
      <ReaderSearchModal
        open={searchOpen}
        initialQuery={searchInitialQuery}
        folders={folders}
        onClose={() => setSearchOpen(false)}
        onJumpToDoc={(docId, paraId) => void openDocument(docId, paraId)}
      />

      <ReaderImportModal
        open={importOpen}
        folders={folders}
        defaultFolderId={importDefaultFolderId}
        onClose={() => setImportOpen(false)}
        onImported={(doc) => {
          void refreshBootstrap();
          void openDocument(doc.id);
        }}
      />
    </div>
  );
}
