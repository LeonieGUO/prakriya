import { useState, type ChangeEvent } from 'react';
import { FileUp, Globe, Loader2, NotebookPen, Upload, X } from 'lucide-react';
import type { ReaderDocumentRecord, ReaderFolderRecord } from '../../types/reader';
import { createReaderDocumentApi, uploadReaderFileApi } from '../../utils/readerApi';

interface ReaderImportModalProps {
  open: boolean;
  folders: ReaderFolderRecord[];
  defaultFolderId?: string;
  onClose: () => void;
  onImported: (doc: ReaderDocumentRecord) => void;
}

export function ReaderImportModal({
  open,
  folders,
  defaultFolderId,
  onClose,
  onImported,
}: ReaderImportModalProps) {
  const [tab, setTab] = useState<'file' | 'markdown' | 'web'>('file');
  const [title, setTitle] = useState('');
  const [authors, setAuthors] = useState('');
  const [folderId, setFolderId] = useState(defaultFolderId || folders[0]?.id || '');
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setSelectedFile(f);
    if (f && !title.trim()) {
      setTitle(f.name.replace(/\.[^.]+$/, ''));
    }
  };

  const handleSubmit = async () => {
    setError('');
    setSubmitting(true);
    try {
      let created: ReaderDocumentRecord;
      if (tab === 'file') {
        if (!selectedFile) {
          setError('請先選擇要上傳的 PDF、Markdown 或 TXT 檔案。');
          setSubmitting(false);
          return;
        }
        const fd = new FormData();
        fd.append('file', selectedFile);
        if (title.trim()) fd.append('title', title.trim());
        if (authors.trim()) fd.append('authors', authors.trim());
        if (folderId) fd.append('folderId', folderId);
        created = await uploadReaderFileApi(fd);
      } else if (tab === 'markdown') {
        if (!content.trim()) {
          setError('請貼上教材正文或雙語 Markdown 內容。');
          setSubmitting(false);
          return;
        }
        created = await createReaderDocumentApi({
          title: title.trim() || '新建雙語講義',
          authors: authors.trim() || undefined,
          folderId: folderId || undefined,
          content,
        });
      } else {
        if (!url.trim()) {
          setError('請輸入線上課程或資源網址。');
          setSubmitting(false);
          return;
        }
        const normalizedUrl = /^https?:\/\//i.test(url.trim())
          ? url.trim()
          : `https://${url.trim()}`;
        created = await createReaderDocumentApi({
          title: title.trim() || normalizedUrl,
          authors: authors.trim() || undefined,
          folderId: folderId || undefined,
          category: 'online_resource',
          sourceUrl: normalizedUrl,
          embeddableUrl: normalizedUrl,
          content: content.trim() || undefined,
        });
      }

      setTitle('');
      setAuthors('');
      setContent('');
      setUrl('');
      setSelectedFile(null);
      onImported(created);
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.62)', backdropFilter: 'blur(6px)' }}
      onClick={onClose}
    >
      <div
        className="paper-card w-full max-w-xl rounded-[22px] overflow-hidden"
        style={{ backgroundColor: 'var(--bg-elevated)', border: '1px solid var(--border-strong)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="px-5 py-4 border-b flex items-center justify-between"
          style={{ borderColor: 'var(--border-hairline)' }}
        >
          <div className="text-[15px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            匯入教材或線上資源至閱讀器
          </div>
          <button type="button" onClick={onClose} className="ghost-btn p-1 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Tab Selector */}
          <div className="apple-segmented grid grid-cols-3 text-[12.5px]">
            <button
              type="button"
              data-active={tab === 'file'}
              onClick={() => setTab('file')}
              className="apple-segmented-item py-1.5 inline-flex items-center justify-center gap-1.5 font-medium cursor-pointer"
            >
              <FileUp className="w-3.5 h-3.5" />
              <span>上傳 PDF / MD</span>
            </button>
            <button
              type="button"
              data-active={tab === 'markdown'}
              onClick={() => setTab('markdown')}
              className="apple-segmented-item py-1.5 inline-flex items-center justify-center gap-1.5 font-medium cursor-pointer"
            >
              <NotebookPen className="w-3.5 h-3.5" />
              <span>貼上雙語文本</span>
            </button>
            <button
              type="button"
              data-active={tab === 'web'}
              onClick={() => setTab('web')}
              className="apple-segmented-item py-1.5 inline-flex items-center justify-center gap-1.5 font-medium cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>新增線上網站</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                教材標題
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="自動從檔名帶入或手動輸入"
                className="w-full rounded-xl px-3 py-2 text-[13px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                目標資料夾
              </label>
              <select
                value={folderId}
                onChange={(e) => setFolderId(e.target.value)}
                className="w-full rounded-xl px-3 py-2 text-[13px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                {folders.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
              作者 / 出處（選填）
            </label>
            <input
              type="text"
              value={authors}
              onChange={(e) => setAuthors(e.target.value)}
              placeholder="如：Walter Maurer / Joanna Bialek / 課堂講義"
              className="w-full rounded-xl px-3 py-2 text-[13px] outline-none"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            />
          </div>

          {tab === 'file' && (
            <label
              className="block rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors hover:border-[var(--accent)]"
              style={{ borderColor: 'var(--border-strong)', backgroundColor: 'var(--bg-subtle)' }}
            >
              <input
                type="file"
                accept=".pdf,.md,.markdown,.txt"
                onChange={handleFileChange}
                className="hidden"
              />
              <Upload className="w-7 h-7 mx-auto mb-2" style={{ color: 'var(--accent)' }} />
              <div className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                {selectedFile ? selectedFile.name : '點擊選擇本機 PDF / Markdown / TXT 教材'}
              </div>
              <div className="text-[11.5px] mt-1" style={{ color: 'var(--text-muted)' }}>
                PDF 將自動提取文字段落並保留原書 PDF 供雙欄對照閱讀（全離線零 Token）
              </div>
            </label>
          )}

          {tab === 'web' && (
            <div className="space-y-1">
              <label className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                線上網站網址 (URL)
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.introductory-sanskrit.com/..."
                className="w-full rounded-xl px-3 py-2 text-[13px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            </div>
          )}

          {(tab === 'markdown' || tab === 'web') && (
            <div className="space-y-1">
              <label className="text-[11.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                {tab === 'web' ? '網站導讀／筆記（選填 Markdown）' : '雙語 Markdown 內容（支援原外文＋中文交替段落、GFM 表格與 ```gloss）'}
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={6}
                placeholder="貼上原文與中文翻譯（相鄰的外文段落與中文段落會自動配對成 Vyutpatti 雙語卡片）…"
                className="w-full rounded-xl p-3 text-[13px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            </div>
          )}

          {error && (
            <div
              className="rounded-xl px-3.5 py-2 text-[12px]"
              style={{ backgroundColor: 'rgba(239,68,68,0.14)', color: '#f87171' }}
            >
              {error}
            </div>
          )}

          <div className="flex justify-end gap-2 pt-1">
            <button type="button" onClick={onClose} className="ghost-btn px-4 py-2 text-[12.5px] cursor-pointer">
              取消
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleSubmit()}
              className="primary-cta px-5 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{submitting ? '匯入處理中…' : '加入教材書庫'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
