import { useState } from 'react';
import {
  BookMarked,
  BookOpen,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Headphones,
  HelpCircle,
  Loader2,
  Network,
  Play,
  Plus,
  Sparkles,
  StickyNote,
  Trash2,
  X,
} from 'lucide-react';
import type { NotebookStudioKind, NotebookStudioNote } from '../../types/reader';

interface NotebookStudioPanelProps {
  widthPx?: number;
  selectedCount: number;
  notes: NotebookStudioNote[];
  generatingKind: NotebookStudioKind | null;
  onGenerate: (kind: Exclude<NotebookStudioKind, 'custom_note'>, focusTopic?: string) => Promise<void>;
  onCreateCustomNote: (title: string, content: string) => Promise<void>;
  onOpenNote: (note: NotebookStudioNote) => void;
  onDeleteNote: (id: string) => Promise<void>;
  onClose?: () => void;
}

const STUDIO_TOOLS: Array<{
  kind: Exclude<NotebookStudioKind, 'custom_note' | 'audio_overview'>;
  label: string;
  desc: string;
  icon: typeof BookOpen;
  accent: string;
}> = [
  {
    kind: 'study_guide',
    label: '學習指南',
    desc: '重點整理＋思考題',
    icon: GraduationCap,
    accent: 'var(--accent)',
  },
  {
    kind: 'briefing',
    label: '精要簡報',
    desc: '跨教材核心摘要',
    icon: FileText,
    accent: 'var(--emerald)',
  },
  {
    kind: 'faq',
    label: '常見問題',
    desc: '6–8 題深度 FAQ',
    icon: HelpCircle,
    accent: '#60a5fa',
  },
  {
    kind: 'glossary',
    label: '術語語法表',
    desc: '梵藏英對照矩陣',
    icon: FileSpreadsheet,
    accent: 'var(--tibetan)',
  },
  {
    kind: 'mindmap',
    label: '互動心智圖',
    desc: '點擊節點深入追問',
    icon: Network,
    accent: '#c084fc',
  },
  {
    kind: 'quiz',
    label: '測驗與閃卡',
    desc: '選擇題＋記憶翻卡',
    icon: BookMarked,
    accent: '#f59e0b',
  },
];

function getKindMeta(kind: NotebookStudioKind) {
  switch (kind) {
    case 'audio_overview':
      return { label: '語音總覽', icon: Headphones, color: 'var(--accent)' };
    case 'study_guide':
      return { label: '學習指南', icon: GraduationCap, color: 'var(--accent)' };
    case 'briefing':
      return { label: '精要簡報', icon: FileText, color: 'var(--emerald)' };
    case 'faq':
      return { label: 'FAQ', icon: HelpCircle, color: '#60a5fa' };
    case 'glossary':
      return { label: '術語表', icon: FileSpreadsheet, color: 'var(--tibetan)' };
    case 'mindmap':
      return { label: '心智圖', icon: Network, color: '#c084fc' };
    case 'quiz':
      return { label: '測驗閃卡', icon: BookMarked, color: '#f59e0b' };
    default:
      return { label: '研究筆記', icon: StickyNote, color: 'var(--text-secondary)' };
  }
}

export function NotebookStudioPanel({
  widthPx,
  selectedCount,
  notes,
  generatingKind,
  onGenerate,
  onCreateCustomNote,
  onOpenNote,
  onDeleteNote,
  onClose,
}: NotebookStudioPanelProps) {
  const [focusTopic, setFocusTopic] = useState('');
  const [addingNote, setAddingNote] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [savingNote, setSavingNote] = useState(false);

  const latestAudio = notes.find((n) => n.kind === 'audio_overview' && n.audioTurns?.length);

  const handleCreateNote = async () => {
    if (!newTitle.trim() && !newContent.trim()) return;
    setSavingNote(true);
    try {
      await onCreateCustomNote(newTitle.trim() || '研究筆記', newContent.trim());
      setNewTitle('');
      setNewContent('');
      setAddingNote(false);
    } finally {
      setSavingNote(false);
    }
  };

  return (
    <aside
      className="glass-panel flex flex-col h-full border-l shrink-0 overflow-hidden"
      style={{
        width: widthPx ? `${widthPx}px` : '336px',
        borderColor: 'var(--border-hairline)',
      }}
    >
      {/* Header */}
      <div
        className="px-4 py-3 border-b flex items-center justify-between gap-2 shrink-0"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div className="flex items-center gap-1.5 min-w-0">
          <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent)' }} />
          <span className="text-[13.5px] font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
            Studio 工作室
          </span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="ghost-btn p-1 cursor-pointer"
            title="收合 Studio 工作室"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
        {/* Optional Focus Topic Input */}
        <div className="space-y-1">
          <input
            type="text"
            value={focusTopic}
            onChange={(e) => setFocusTopic(e.target.value)}
            placeholder="聚焦主題（選填，如：藏語據素／梵語連音）…"
            className="w-full rounded-xl px-3 py-1.5 text-[12px] outline-none"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-hairline)',
            }}
          />
        </div>

        {/* NotebookLM Signature: Audio Overview Card */}
        <div
          className="rounded-2xl p-3.5 space-y-2.5"
          style={{
            background:
              'linear-gradient(145deg, var(--accent-soft) 0%, var(--bg-card) 100%)',
            border: '1px solid var(--border-accent)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span className="text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                語音總覽 · Audio Overview
              </span>
            </div>
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded-full"
              style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--accent)' }}
            >
              雙人播客
            </span>
          </div>
          <p className="text-[11.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            由兩位 AI 主持人針對已選 {selectedCount} 份教材進行深度對談導讀，支援本機語音即時播放。
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={selectedCount === 0 || generatingKind !== null}
              onClick={() => void onGenerate('audio_overview', focusTopic.trim() || undefined)}
              className="primary-cta flex-1 px-3 py-1.5 text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-45"
            >
              {generatingKind === 'audio_overview' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>正在創作播客…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>生成語音總覽</span>
                </>
              )}
            </button>
            {latestAudio && (
              <button
                type="button"
                onClick={() => onOpenNote(latestAudio)}
                className="soft-cta px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                title="播放最新語音總覽"
              >
                <Play className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                <span>收聽</span>
              </button>
            )}
          </div>
        </div>

        {/* 6 Studio Artifact Cards Grid */}
        <div className="space-y-2">
          <div className="text-[11.5px] font-semibold px-0.5" style={{ color: 'var(--text-muted)' }}>
            一鍵生成知識成品（基於已選 {selectedCount} 份來源）
          </div>
          <div className="grid grid-cols-2 gap-2">
            {STUDIO_TOOLS.map((tool) => {
              const Icon = tool.icon;
              const busy = generatingKind === tool.kind;
              return (
                <button
                  key={tool.kind}
                  type="button"
                  disabled={selectedCount === 0 || generatingKind !== null}
                  onClick={() => void onGenerate(tool.kind, focusTopic.trim() || undefined)}
                  className="text-left rounded-xl p-2.5 space-y-1 cursor-pointer transition-all hover:scale-[1.01] disabled:opacity-45"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: `1px solid ${busy ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <div className="flex items-center justify-between">
                    {busy ? (
                      <Loader2 className="w-4 h-4 animate-spin" style={{ color: 'var(--accent)' }} />
                    ) : (
                      <Icon className="w-4 h-4" style={{ color: tool.accent }} />
                    )}
                    <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                      {busy ? '生成中…' : '生成'}
                    </span>
                  </div>
                  <div className="text-[12.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {tool.label}
                  </div>
                  <div className="text-[10.5px] leading-tight" style={{ color: 'var(--text-muted)' }}>
                    {tool.desc}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Notes & Generated Artifacts Section */}
        <div className="space-y-2 pt-1 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <div className="flex items-center justify-between pt-2">
            <span className="text-[12px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
              筆記與 Studio 成品 ({notes.length})
            </span>
            <button
              type="button"
              onClick={() => setAddingNote((v) => !v)}
              className="soft-cta px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>新增筆記</span>
            </button>
          </div>

          {addingNote && (
            <div
              className="rounded-xl p-3 space-y-2"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                border: '1px solid var(--border-accent)',
              }}
            >
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="筆記標題…"
                className="w-full rounded-lg px-2.5 py-1 text-[12px] outline-none"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
              <textarea
                rows={4}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="記錄您的語法對照、研究心得或摘錄（支援 Markdown）…"
                className="w-full rounded-lg px-2.5 py-1.5 text-[12px] outline-none resize-y"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
              <div className="flex justify-end gap-1.5">
                <button
                  type="button"
                  onClick={() => setAddingNote(false)}
                  className="ghost-btn px-2.5 py-1 text-[11px] cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="button"
                  disabled={savingNote}
                  onClick={() => void handleCreateNote()}
                  className="primary-cta px-3 py-1 text-[11px] font-semibold cursor-pointer"
                >
                  {savingNote ? '儲存中…' : '儲存筆記'}
                </button>
              </div>
            </div>
          )}

          {notes.length === 0 ? (
            <div
              className="rounded-xl p-4 text-center text-[12px] leading-relaxed"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-muted)',
              }}
            >
              尚未生成任何 Studio 成品或筆記。點擊上方卡片即可生成學習指南、心智圖、播客或閃卡，也可從對話區「釘選至筆記」。
            </div>
          ) : (
            <div className="space-y-1.5">
              {notes.map((note) => {
                const meta = getKindMeta(note.kind);
                const Icon = meta.icon;
                return (
                  <div
                    key={note.id}
                    onClick={() => onOpenNote(note)}
                    className="group rounded-xl p-2.5 cursor-pointer transition-all hover:scale-[1.01] flex items-start gap-2.5"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <Icon className="w-4 h-4 mt-0.5 shrink-0" style={{ color: meta.color }} />
                    <div className="min-w-0 flex-1">
                      <div
                        className="text-[12.5px] font-medium leading-snug line-clamp-2"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {note.title}
                      </div>
                      <div className="flex items-center gap-1.5 mt-1 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                        <span style={{ color: meta.color }}>{meta.label}</span>
                        <span>· {note.sourceDocIds.length} 來源</span>
                        <span>· {new Date(note.createdAt).toLocaleDateString('zh-TW')}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (window.confirm(`確定刪除「${note.title}」？`)) {
                          void onDeleteNote(note.id);
                        }
                      }}
                      className="opacity-0 group-hover:opacity-100 ghost-btn p-1 cursor-pointer shrink-0"
                      title="刪除"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
