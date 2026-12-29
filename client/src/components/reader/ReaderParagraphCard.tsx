import { useState, type MouseEvent } from 'react';
import {
  Bookmark,
  Check,
  Edit3,
  ExternalLink,
  FileText,
  Globe,
  Sparkles,
  StickyNote,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import type { ReaderLayoutMode, ReaderParagraphItem } from '../../types/reader';
import { ReaderMarkdownRenderer } from './ReaderMarkdownRenderer';

interface ReaderParagraphCardProps {
  paragraph: ReaderParagraphItem;
  layout: ReaderLayoutMode;
  isActive: boolean;
  hasPdf: boolean;
  knownNoteIds?: Set<string>;
  activeNoteId?: string | null;
  referencedNoteIds?: string[];
  onFootnoteClick?: (noteId: string) => void;
  onSelectParagraph: (id: string) => void;
  onToggleBookmark: (id: string, nextValue: boolean) => void;
  onSaveUserNote: (id: string, userNote: string, tags: string[], bookmarked?: boolean) => Promise<void>;
  onSaveEdit: (id: string, source: string, translation: string, pageRange?: string) => Promise<void>;
  onDeleteParagraph?: (id: string) => Promise<void>;
  onJumpPdfPage?: (page: number) => void;
  onOpenWebUrl?: (url: string) => void;
  onAskNotebook?: (paragraph: ReaderParagraphItem) => void;
}

export function ReaderParagraphCard({
  paragraph,
  layout,
  isActive,
  hasPdf,
  knownNoteIds,
  activeNoteId,
  referencedNoteIds = [],
  onFootnoteClick,
  onSelectParagraph,
  onToggleBookmark,
  onSaveUserNote,
  onSaveEdit,
  onDeleteParagraph,
  onJumpPdfPage,
  onOpenWebUrl,
  onAskNotebook,
}: ReaderParagraphCardProps) {
  const [editing, setEditing] = useState(false);
  const [draftSource, setDraftSource] = useState(paragraph.source);
  const [draftTranslation, setDraftTranslation] = useState(paragraph.translation);
  const [draftPageRange, setDraftPageRange] = useState(paragraph.pageRange || '');
  const [saving, setSaving] = useState(false);

  const [editingNote, setEditingNote] = useState(false);
  const [draftNote, setDraftNote] = useState(paragraph.userNote || '');
  const [draftTags, setDraftTags] = useState((paragraph.tags || []).join(', '));
  const [alsoBookmark, setAlsoBookmark] = useState(Boolean(paragraph.bookmarked));
  const [savingNote, setSavingNote] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const hasDistinctTranslation = Boolean(
    paragraph.translation?.trim() &&
      paragraph.translation.trim() !== paragraph.source?.trim(),
  );

  const isHeading = paragraph.kind === 'heading';
  const showSource = layout !== 'translation' || !hasDistinctTranslation;
  const showTranslation =
    hasDistinctTranslation && (layout === 'vertical' || layout === 'split' || layout === 'translation');

  const handleOpenEdit = (e: MouseEvent) => {
    e.stopPropagation();
    setDraftSource(paragraph.source);
    setDraftTranslation(paragraph.translation);
    setDraftPageRange(paragraph.pageRange || '');
    setEditing(true);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSaveEdit(paragraph.id, draftSource, draftTranslation, draftPageRange.trim());
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleOpenNote = (e: MouseEvent) => {
    e.stopPropagation();
    setDraftNote(paragraph.userNote || '');
    setDraftTags((paragraph.tags || []).join(', '));
    setAlsoBookmark(Boolean(paragraph.bookmarked));
    setEditingNote(true);
  };

  const handleSaveNote = async () => {
    setSavingNote(true);
    try {
      const parsedTags = draftTags
        .split(/[,，\s]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      await onSaveUserNote(paragraph.id, draftNote.trim(), parsedTags, alsoBookmark);
      setEditingNote(false);
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <article
      id={`reader-para-${paragraph.id}`}
      data-paragraph-id={paragraph.id}
      onClick={() => onSelectParagraph(paragraph.id)}
      className="group relative rounded-[18px] transition-all duration-150"
      style={{
        backgroundColor: isHeading
          ? 'transparent'
          : isActive
            ? 'var(--bg-elevated)'
            : 'var(--bg-card)',
        border: isHeading
          ? '1px solid transparent'
          : `1px solid ${isActive ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
        padding: isHeading ? '12px 6px 4px 6px' : '16px 20px',
        boxShadow: isActive && !isHeading ? 'inset 3px 0 0 var(--accent)' : undefined,
      }}
    >
      {/* Top Meta & Hover Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span
            className="font-mono px-1.5 py-0.5 rounded-md tabular-nums"
            style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
          >
            §{paragraph.index + 1}
          </span>

          {paragraph.pageRange && (
            hasPdf && paragraph.pageNumber && onJumpPdfPage ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onJumpPdfPage(paragraph.pageNumber!);
                }}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-medium cursor-pointer transition-opacity hover:opacity-85"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border-accent)',
                }}
                title={`跳至原書 PDF 第 ${paragraph.pageNumber} 頁對照`}
              >
                <FileText className="w-2.5 h-2.5" />
                <span>{paragraph.pageRange}</span>
              </button>
            ) : (
              <span
                className="px-2 py-0.5 rounded-md"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
              >
                {paragraph.pageRange}
              </span>
            )
          )}

          {paragraph.webUrl && (
            <div className="inline-flex items-center gap-1">
              {onOpenWebUrl &&
                (paragraph.webUrl.includes('introductory-sanskrit.com') ||
                  paragraph.webUrl.includes('ubcsanskrit.ca') ||
                  paragraph.webUrl.includes('learnsanskrit.org')) && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenWebUrl(paragraph.webUrl!);
                    }}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md cursor-pointer transition-opacity hover:opacity-85"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent)',
                      border: '1px solid var(--border-accent)',
                    }}
                    title="在閱讀器內直接預覽此課原網頁"
                  >
                    <Globe className="w-2.5 h-2.5" />
                    <span>內嵌原網頁</span>
                  </button>
                )}
              <a
                href={paragraph.webUrl}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md no-underline hover:opacity-80"
                style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                title="在新分頁開啟原網頁"
              >
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            </div>
          )}

          {referencedNoteIds.length > 0 && onFootnoteClick && (
            <div className="inline-flex items-center gap-1">
              {referencedNoteIds.map((nid) => (
                <button
                  key={nid}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onFootnoteClick(nid);
                  }}
                  className="px-1.5 py-0.2 rounded-full text-[10.5px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: activeNoteId === nid ? 'var(--accent)' : 'var(--bg-subtle)',
                    color: activeNoteId === nid ? '#0b0b0d' : 'var(--accent)',
                  }}
                >
                  註 {nid}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Action Buttons (visible on hover or when active/bookmarked) */}
        <div
          className={`flex items-center gap-1 transition-opacity ${
            isActive || paragraph.bookmarked || paragraph.userNote || editing || editingNote
              ? 'opacity-100'
              : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          {onAskNotebook && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onAskNotebook(paragraph);
              }}
              className="ghost-btn px-2 py-1 text-[11px] inline-flex items-center gap-1 cursor-pointer"
              style={{ color: 'var(--accent)' }}
              title="針對本段落向雲端教材知識庫提問與跨書比較"
            >
              <Sparkles className="w-3 h-3" />
              <span className="hidden sm:inline">問知識庫</span>
            </button>
          )}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(paragraph.id, !paragraph.bookmarked);
            }}
            className="ghost-btn p-1.5 cursor-pointer"
            style={{ color: paragraph.bookmarked ? 'var(--accent)' : 'var(--text-muted)' }}
            title={paragraph.bookmarked ? '取消書籤' : '加入書籤'}
          >
            <Bookmark className={`w-3.5 h-3.5 ${paragraph.bookmarked ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={handleOpenNote}
            className="ghost-btn p-1.5 cursor-pointer"
            style={{ color: paragraph.userNote ? 'var(--emerald)' : 'var(--text-muted)' }}
            title="個人學習筆記與標籤"
          >
            <StickyNote className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={handleOpenEdit}
            className="ghost-btn p-1.5 cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
            title="編輯雙語段落（可手動補充中文翻譯或校訂原文）"
          >
            <Edit3 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Paragraph Content OR Inline Editor */}
      {editing ? (
        <div className="space-y-3 pt-1" onClick={(e) => e.stopPropagation()}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold" style={{ color: 'var(--text-muted)' }}>
                原文 (Source Markdown)
              </label>
              <textarea
                value={draftSource}
                onChange={(e) => setDraftSource(e.target.value)}
                rows={5}
                className="w-full rounded-xl p-3 text-[13.5px] leading-relaxed outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-semibold" style={{ color: 'var(--accent)' }}>
                中文翻譯／導讀 (Translation Markdown)
              </label>
              <textarea
                value={draftTranslation}
                onChange={(e) => setDraftTranslation(e.target.value)}
                rows={5}
                placeholder="可於此輸入繁體中文對照翻譯或讀書摘要…"
                className="w-full rounded-xl p-3 text-[13.5px] leading-relaxed outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                頁碼標記：
              </span>
              <input
                type="text"
                value={draftPageRange}
                onChange={(e) => setDraftPageRange(e.target.value)}
                placeholder="如：第 12 頁"
                className="rounded-lg px-2.5 py-1 text-[12px] w-32 outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
              {onDeleteParagraph && (
                confirmDelete ? (
                  <button
                    type="button"
                    onClick={() => void onDeleteParagraph(paragraph.id)}
                    className="px-2.5 py-1 rounded-lg text-[11.5px] font-medium cursor-pointer"
                    style={{ backgroundColor: 'rgba(239,68,68,0.18)', color: '#f87171' }}
                  >
                    確認刪除此段
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="ghost-btn px-2 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Trash2 className="w-3 h-3" />
                    <span>刪除</span>
                  </button>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  setConfirmDelete(false);
                }}
                className="ghost-btn px-3 py-1.5 text-[12px] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave()}
                className="primary-cta px-3.5 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{saving ? '儲存中…' : '儲存段落'}</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          className={
            layout === 'split' && showSource && showTranslation
              ? 'grid grid-cols-1 lg:grid-cols-2 gap-5 items-start'
              : 'space-y-3'
          }
        >
          {showSource && paragraph.source?.trim() && (
            <div className={isHeading ? 'text-[19px] font-semibold' : 'reader-source-text'}>
              <ReaderMarkdownRenderer
                content={paragraph.source}
                knownNoteIds={knownNoteIds}
                activeNoteId={activeNoteId}
                onFootnoteClick={onFootnoteClick}
                onOpenWebUrl={onOpenWebUrl}
              />
            </div>
          )}

          {showTranslation && paragraph.translation?.trim() && (
            <div
              className={
                isHeading
                  ? 'text-[16px] font-medium'
                  : layout === 'split'
                    ? 'reader-zh-text lg:pl-4 lg:border-l'
                    : 'reader-zh-text pt-2.5 border-t'
              }
              style={{
                borderColor: 'var(--border-hairline)',
                color: isHeading ? 'var(--accent)' : undefined,
              }}
            >
              <ReaderMarkdownRenderer
                content={paragraph.translation}
                knownNoteIds={knownNoteIds}
                activeNoteId={activeNoteId}
                onFootnoteClick={onFootnoteClick}
                onOpenWebUrl={onOpenWebUrl}
              />
            </div>
          )}

          {paragraph.glossMarkdown && paragraph.kind !== 'gloss' && (
            <div className="pt-2">
              <ReaderMarkdownRenderer content={paragraph.glossMarkdown} />
            </div>
          )}
        </div>
      )}

      {/* Personal Study Note Display */}
      {!editingNote && (paragraph.userNote?.trim() || (paragraph.tags && paragraph.tags.length > 0)) && (
        <div
          className="mt-3 rounded-xl px-3.5 py-2.5 space-y-1.5"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-hairline)',
          }}
          onClick={handleOpenNote}
        >
          {paragraph.userNote?.trim() && (
            <div className="flex items-start gap-2 text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              <StickyNote className="w-3.5 h-3.5 mt-1 shrink-0" style={{ color: 'var(--emerald)' }} />
              <div className="whitespace-pre-wrap">{paragraph.userNote}</div>
            </div>
          )}
          {paragraph.tags && paragraph.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {paragraph.tags.map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Tag className="w-2.5 h-2.5" />
                  <span>{t}</span>
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Personal Study Note Editor */}
      {editingNote && (
        <div
          className="mt-3 rounded-xl p-3.5 space-y-2.5"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            border: '1px solid var(--border-accent)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11.5px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--emerald)' }}>
              <StickyNote className="w-3.5 h-3.5" />
              <span>段落學習筆記</span>
            </span>
            <button
              type="button"
              onClick={() => setEditingNote(false)}
              className="ghost-btn p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <textarea
            value={draftNote}
            onChange={(e) => setDraftNote(e.target.value)}
            rows={3}
            placeholder="寫下語法備註、例句心得或梵藏對照要點…"
            className="w-full rounded-lg p-2.5 text-[13px] outline-none"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 flex-1 min-w-[180px]">
              <input
                type="text"
                value={draftTags}
                onChange={(e) => setDraftTags(e.target.value)}
                placeholder="標籤（以逗號分隔，如：被動態, 連音）"
                className="flex-1 rounded-lg px-2.5 py-1 text-[12px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-subtle)',
                }}
              />
              <label className="inline-flex items-center gap-1 text-[11.5px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
                <input
                  type="checkbox"
                  checked={alsoBookmark}
                  onChange={(e) => setAlsoBookmark(e.target.checked)}
                />
                <span>書籤</span>
              </label>
            </div>
            <button
              type="button"
              disabled={savingNote}
              onClick={() => void handleSaveNote()}
              className="primary-cta px-3 py-1 text-[12px] font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{savingNote ? '儲存中…' : '儲存筆記'}</span>
            </button>
          </div>
        </div>
      )}
    </article>
  );
}
