import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Download,
  Edit3,
  Headphones,
  Layers,
  MessageSquare,
  Network,
  Pause,
  Play,
  RotateCcw,
  Save,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type {
  NotebookCitationMapEntry,
  NotebookMindMapNode,
  NotebookStudioNote,
} from '../../types/reader';
import { getNotebookAudioTurnUrl } from '../../utils/notebookApi';
import { NotebookCitationText } from './NotebookCitationText';

interface NotebookStudioModalProps {
  note: NotebookStudioNote | null;
  onClose: () => void;
  onUpdateNote: (id: string, patch: { title?: string; content?: string }) => Promise<void>;
  onJumpCitation: (entry: NotebookCitationMapEntry) => void;
  onJumpDoc: (docId: string) => void;
  onAskAboutTopic: (topicPrompt: string) => void;
}

function MindMapBranch({
  node,
  depth,
  citationMap,
  onJumpCitation,
  onAskAboutTopic,
}: {
  node: NotebookMindMapNode;
  depth: number;
  citationMap?: Record<string, NotebookCitationMapEntry>;
  onJumpCitation: (entry: NotebookCitationMapEntry) => void;
  onAskAboutTopic: (topicPrompt: string) => void;
}) {
  const [expanded, setExpanded] = useState(depth < 2);
  const hasChildren = Boolean(node.children && node.children.length > 0);
  const entry = node.citation && citationMap ? citationMap[node.citation] : undefined;

  const borderColors = ['var(--accent)', 'var(--emerald)', 'var(--tibetan)', 'var(--border-subtle)'];
  const accentColor = borderColors[Math.min(depth, borderColors.length - 1)];

  return (
    <div className={depth > 0 ? 'ml-5 pl-3.5 border-l' : ''} style={{ borderColor: 'var(--border-hairline)' }}>
      <div
        className="rounded-xl px-3.5 py-2.5 my-1.5 flex items-start justify-between gap-2 transition-colors"
        style={{
          backgroundColor: depth === 0 ? 'var(--accent-soft)' : 'var(--bg-card)',
          border: `1px solid ${depth === 0 ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
          boxShadow: depth === 1 ? `inset 3px 0 0 ${accentColor}` : undefined,
        }}
      >
        <div className="flex items-start gap-2 min-w-0 flex-1">
          {hasChildren ? (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-0.5 p-0.5 rounded bg-transparent border-0 cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              {expanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
            </button>
          ) : (
            <span
              className="w-2 h-2 rounded-full mt-2 shrink-0"
              style={{ backgroundColor: accentColor }}
            />
          )}
          <div className="min-w-0 flex-1">
            <div
              className={`font-semibold ${depth === 0 ? 'text-[15px]' : 'text-[13.5px]'}`}
              style={{ color: depth === 0 ? 'var(--accent)' : 'var(--text-primary)' }}
            >
              {node.label}
            </div>
            {node.subtitle && (
              <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {node.subtitle}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {entry && (
            <button
              type="button"
              onClick={() => onJumpCitation(entry)}
              className="px-2 py-0.5 rounded-full text-[11px] font-mono cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-soft)',
                color: 'var(--accent)',
                border: '1px solid var(--border-accent)',
              }}
              title={`跳轉原書：${entry.docTitle}`}
            >
              {node.citation}
            </button>
          )}
          {depth > 0 && (
            <button
              type="button"
              onClick={() =>
                onAskAboutTopic(
                  `請結合已勾選的教材來源，深入解說心智圖節點「${node.label}」${
                    node.subtitle ? `（${node.subtitle}）` : ''
                  }的核心規則、例句與跨教材比較。`,
                )
              }
              className="soft-cta px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
              title="向知識庫深入提問此概念"
            >
              <MessageSquare className="w-3 h-3" />
              <span>深入追問</span>
            </button>
          )}
        </div>
      </div>

      {hasChildren && expanded && (
        <div>
          {node.children!.map((child) => (
            <MindMapBranch
              key={child.id}
              node={child}
              depth={depth + 1}
              citationMap={citationMap}
              onJumpCitation={onJumpCitation}
              onAskAboutTopic={onAskAboutTopic}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function NotebookStudioModal({
  note,
  onClose,
  onUpdateNote,
  onJumpCitation,
  onJumpDoc,
  onAskAboutTopic,
}: NotebookStudioModalProps) {
  const [editing, setEditing] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState(false);

  // Quiz & Flashcard interactive state
  const [quizTab, setQuizTab] = useState<'quiz' | 'flashcards'>('quiz');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [cardIdx, setCardIdx] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Audio Overview player state
  const [playingTurn, setPlayingTurn] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!note) return;
    setDraftTitle(note.title);
    setDraftContent(note.content);
    setEditing(false);
    setSelectedAnswers({});
    setCardIdx(0);
    setCardFlipped(false);
    setPlayingTurn(null);
    setIsPlaying(false);
    if (audioRef.current) {
      audioRef.current.pause();
    }
  }, [note?.id]);

  if (!note) return null;

  const playTurn = (idx: number) => {
    if (!note.audioTurns || idx < 0 || idx >= note.audioTurns.length) {
      setIsPlaying(false);
      return;
    }
    setPlayingTurn(idx);
    setIsPlaying(true);
    const url = getNotebookAudioTurnUrl(note.id, idx);
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    const audio = audioRef.current;
    audio.src = url;
    audio.onended = () => {
      if (note.audioTurns && idx + 1 < note.audioTurns.length) {
        playTurn(idx + 1);
      } else {
        setIsPlaying(false);
      }
    };
    audio.onerror = () => {
      setIsPlaying(false);
    };
    void audio.play().catch(() => setIsPlaying(false));
  };

  const togglePlayPause = () => {
    if (isPlaying && audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }
    if (playingTurn !== null && audioRef.current && audioRef.current.src) {
      void audioRef.current.play().then(() => setIsPlaying(true)).catch(() => playTurn(playingTurn));
      return;
    }
    playTurn(0);
  };

  const handleSaveEdit = async () => {
    setSaving(true);
    try {
      await onUpdateNote(note.id, { title: draftTitle.trim() || note.title, content: draftContent });
      setEditing(false);
    } finally {
      setSaving(false);
    }
  };

  const handleCopy = () => {
    void navigator.clipboard.writeText(`# ${note.title}\n\n${note.content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadMd = () => {
    const blob = new Blob([`# ${note.title}\n\n${note.content}\n`], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${note.title.replace(/[^\w\u4e00-\u9fff-]+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const quizItems = note.quizItems || [];
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = quizItems.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      style={{ backgroundColor: 'rgba(0,0,0,0.68)', backdropFilter: 'blur(8px)' }}
      onClick={() => {
        if (audioRef.current) audioRef.current.pause();
        onClose();
      }}
    >
      <div
        className="paper-card w-full max-w-4xl max-h-[88vh] rounded-[24px] flex flex-col overflow-hidden shadow-2xl"
        style={{ border: '1px solid var(--border-accent)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          className="px-5 py-3.5 border-b flex items-center justify-between gap-3 shrink-0"
          style={{ borderColor: 'var(--border-hairline)', backgroundColor: 'var(--bg-surface)' }}
        >
          <div className="min-w-0 flex-1">
            {editing ? (
              <input
                type="text"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                className="w-full rounded-lg px-2.5 py-1 text-[15px] font-semibold outline-none"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-accent)',
                }}
              />
            ) : (
              <h2
                className="text-[16px] font-semibold m-0 truncate"
                style={{ color: 'var(--text-primary)' }}
              >
                {note.title}
              </h2>
            )}
            <div className="flex flex-wrap items-center gap-2 mt-0.5 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
              <span>基於 {note.sourceDocIds.length} 份教材來源</span>
              {note.engineUsed && <span>· {note.engineUsed}</span>}
              <span>· {new Date(note.createdAt).toLocaleString('zh-TW')}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {!note.mindMap && !note.quizItems && !note.audioTurns && (
              editing ? (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => void handleSaveEdit()}
                  className="primary-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>儲存</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>編輯</span>
                </button>
              )
            )}
            <button
              type="button"
              onClick={handleCopy}
              className="ghost-btn px-2.5 py-1.5 text-[12px] inline-flex items-center gap-1 cursor-pointer"
              title="複製 Markdown"
            >
              {copied ? <Check className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? '已複製' : '複製'}</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadMd}
              className="ghost-btn p-1.5 cursor-pointer"
              title="匯出 Markdown"
            >
              <Download className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (audioRef.current) audioRef.current.pause();
                onClose();
              }}
              className="ghost-btn p-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {/* Interactive Mind Map View */}
          {note.mindMap && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                <Network className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                <span>點擊分支展開／收合，或點擊任一節點的「深入追問」向知識庫發起針對性探討：</span>
              </div>
              <MindMapBranch
                node={note.mindMap}
                depth={0}
                citationMap={note.citationMap}
                onJumpCitation={(e) => {
                  onJumpCitation(e);
                  onClose();
                }}
                onAskAboutTopic={(p) => {
                  onAskAboutTopic(p);
                  onClose();
                }}
              />
            </div>
          )}

          {/* Interactive Quiz & Flashcards View */}
          {note.quizItems && note.quizItems.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="apple-segmented inline-flex text-[12.5px]">
                  <button
                    type="button"
                    data-active={quizTab === 'quiz'}
                    onClick={() => setQuizTab('quiz')}
                    className="apple-segmented-item px-3 py-1 font-medium cursor-pointer"
                  >
                    互動測驗 ({quizItems.length} 題)
                  </button>
                  <button
                    type="button"
                    data-active={quizTab === 'flashcards'}
                    onClick={() => setQuizTab('flashcards')}
                    className="apple-segmented-item px-3 py-1 font-medium cursor-pointer"
                  >
                    翻轉記憶閃卡 ({quizItems.length} 張)
                  </button>
                </div>

                {quizTab === 'quiz' && answeredCount > 0 && (
                  <div className="flex items-center gap-2 text-[12.5px]">
                    <span style={{ color: 'var(--emerald)' }}>
                      答對 {correctCount} / {answeredCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedAnswers({})}
                      className="ghost-btn px-2 py-0.5 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>重測</span>
                    </button>
                  </div>
                )}
              </div>

              {quizTab === 'quiz' ? (
                <div className="space-y-3.5">
                  {quizItems.map((q, qi) => {
                    const picked = selectedAnswers[q.id];
                    const answered = picked !== undefined;
                    const citEntry =
                      q.citation && note.citationMap ? note.citationMap[q.citation] : undefined;
                    return (
                      <div
                        key={q.id}
                        className="rounded-2xl p-4 space-y-2.5"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                          {qi + 1}. {q.question}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options.map((opt, oi) => {
                            const isPicked = picked === oi;
                            const isCorrect = oi === q.correctIndex;
                            let borderColor = 'var(--border-hairline)';
                            let bg = 'var(--bg-subtle)';
                            if (answered) {
                              if (isCorrect) {
                                borderColor = 'var(--emerald)';
                                bg = 'rgba(16, 185, 129, 0.14)';
                              } else if (isPicked) {
                                borderColor = '#f87171';
                                bg = 'rgba(248, 113, 113, 0.14)';
                              }
                            }
                            return (
                              <button
                                key={oi}
                                type="button"
                                onClick={() =>
                                  setSelectedAnswers((prev) => ({ ...prev, [q.id]: oi }))
                                }
                                className="text-left px-3 py-2 rounded-xl text-[13px] cursor-pointer transition-all"
                                style={{
                                  backgroundColor: bg,
                                  border: `1px solid ${borderColor}`,
                                  color: 'var(--text-primary)',
                                }}
                              >
                                <span className="font-mono mr-1.5" style={{ color: 'var(--accent)' }}>
                                  {String.fromCharCode(65 + oi)}.
                                </span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div
                            className="rounded-xl px-3.5 py-2.5 text-[12.5px] flex flex-wrap items-center justify-between gap-2"
                            style={{
                              backgroundColor: 'var(--bg-elevated)',
                              color: 'var(--text-secondary)',
                            }}
                          >
                            <span>
                              <strong style={{ color: picked === q.correctIndex ? 'var(--emerald)' : '#f87171' }}>
                                {picked === q.correctIndex ? '✓ 正確！' : '✗ 再看看解析：'}
                              </strong>{' '}
                              {q.explanation}
                            </span>
                            {citEntry && (
                              <button
                                type="button"
                                onClick={() => {
                                  onJumpCitation(citEntry);
                                  onClose();
                                }}
                                className="px-2 py-0.5 rounded-full text-[11px] font-mono cursor-pointer"
                                style={{
                                  backgroundColor: 'var(--accent-soft)',
                                  color: 'var(--accent)',
                                  border: '1px solid var(--border-accent)',
                                }}
                              >
                                {q.citation}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4">
                  {(() => {
                    const card = quizItems[cardIdx] || quizItems[0];
                    return (
                      <div className="max-w-xl mx-auto space-y-4">
                        <button
                          type="button"
                          onClick={() => setCardFlipped((v) => !v)}
                          className="w-full min-h-[220px] rounded-[22px] p-7 text-center flex flex-col items-center justify-center gap-3 cursor-pointer transition-all"
                          style={{
                            backgroundColor: cardFlipped ? 'var(--bg-elevated)' : 'var(--bg-card)',
                            border: `1.5px solid ${cardFlipped ? 'var(--emerald)' : 'var(--border-accent)'}`,
                          }}
                        >
                          <span
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                            style={{
                              backgroundColor: cardFlipped ? 'rgba(16,185,129,0.16)' : 'var(--accent-soft)',
                              color: cardFlipped ? 'var(--emerald)' : 'var(--accent)',
                            }}
                          >
                            {cardFlipped ? '解答與釋義（點擊翻回正面）' : '問題／術語（點擊翻面查看解答）'}
                          </span>
                          <div
                            className="text-[16px] leading-relaxed font-medium"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {cardFlipped
                              ? card.flashcardBack || card.explanation
                              : card.flashcardFront || card.question}
                          </div>
                        </button>
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => {
                              setCardIdx((i) => (i - 1 + quizItems.length) % quizItems.length);
                              setCardFlipped(false);
                            }}
                            className="soft-cta px-3.5 py-1.5 text-[12.5px] cursor-pointer"
                          >
                            ← 上一張
                          </button>
                          <span className="text-[12.5px] font-mono" style={{ color: 'var(--text-muted)' }}>
                            {cardIdx + 1} / {quizItems.length}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setCardIdx((i) => (i + 1) % quizItems.length);
                              setCardFlipped(false);
                            }}
                            className="soft-cta px-3.5 py-1.5 text-[12.5px] cursor-pointer"
                          >
                            下一張 →
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* Interactive Audio Overview Podcast View */}
          {note.audioTurns && note.audioTurns.length > 0 && (
            <div className="space-y-4">
              <div
                className="rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
                style={{
                  background:
                    'linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-elevated) 100%)',
                  border: '1px solid var(--border-accent)',
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--accent)', color: '#111' }}
                  >
                    <Headphones className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[14.5px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      NotebookLM 雙人播客語音總覽（Audio Overview）
                    </div>
                    <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                      主持人 美佳 × 語文學導師 艾迪 · 共 {note.audioTurns.length} 段對話 · 本機神經語音即時合成
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => playTurn(Math.max(0, (playingTurn ?? 0) - 1))}
                    className="ghost-btn p-2 cursor-pointer"
                    title="上一句"
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="primary-cta px-4 py-2 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? '暫停播放' : '播放語音導讀'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playTurn(Math.min(note.audioTurns!.length - 1, (playingTurn ?? -1) + 1))
                    }
                    className="ghost-btn p-2 cursor-pointer"
                    title="下一句"
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {note.audioTurns.map((turn, idx) => {
                  const active = playingTurn === idx;
                  const citEntry =
                    turn.citation && note.citationMap ? note.citationMap[turn.citation] : undefined;
                  return (
                    <div
                      key={idx}
                      onClick={() => playTurn(idx)}
                      className="rounded-2xl p-3.5 cursor-pointer transition-all flex items-start gap-3"
                      style={{
                        backgroundColor: active ? 'var(--bg-elevated)' : 'var(--bg-card)',
                        border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 mt-0.5"
                        style={{
                          backgroundColor:
                            turn.speaker === 'A' ? 'var(--accent-soft)' : 'rgba(16,185,129,0.16)',
                          color: turn.speaker === 'A' ? 'var(--accent)' : 'var(--emerald)',
                        }}
                      >
                        {turn.speakerName}
                      </span>
                      <div className="flex-1 min-w-0 text-[13.5px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                        {turn.text}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {citEntry && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onJumpCitation(citEntry);
                              onClose();
                            }}
                            className="px-1.5 py-0.5 rounded-full text-[10.5px] font-mono cursor-pointer"
                            style={{
                              backgroundColor: 'var(--accent-soft)',
                              color: 'var(--accent)',
                              border: '1px solid var(--border-accent)',
                            }}
                          >
                            {turn.citation}
                          </button>
                        )}
                        <Volume2
                          className="w-3.5 h-3.5"
                          style={{ color: active && isPlaying ? 'var(--accent)' : 'var(--text-muted)' }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Markdown Note / Study Guide / Briefing / FAQ / Glossary View */}
          {!note.mindMap && !note.quizItems && !note.audioTurns && (
            editing ? (
              <textarea
                value={draftContent}
                onChange={(e) => setDraftContent(e.target.value)}
                rows={18}
                className="w-full rounded-xl p-4 text-[13.5px] font-mono leading-relaxed outline-none resize-y"
                style={{
                  backgroundColor: 'var(--bg-subtle)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            ) : (
              <NotebookCitationText
                content={note.content}
                citationMap={note.citationMap}
                sourceRefs={note.sourceRefs}
                onJumpCitation={(e) => {
                  onJumpCitation(e);
                  onClose();
                }}
                onJumpDoc={(docId) => {
                  onJumpDoc(docId);
                  onClose();
                }}
              />
            )
          )}

          {/* Source References Footer */}
          {note.sourceRefs && note.sourceRefs.length > 0 && (
            <div
              className="pt-4 border-t space-y-2"
              style={{ borderColor: 'var(--border-hairline)' }}
            >
              <div className="text-[11.5px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <Layers className="w-3.5 h-3.5" />
                <span>引據來源書目 ({note.sourceRefs.length})</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {note.sourceRefs.map((s) => (
                  <button
                    key={s.docId}
                    type="button"
                    onClick={() => {
                      onJumpDoc(s.docId);
                      onClose();
                    }}
                    className="soft-cta px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <BookOpen className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                    <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                      S{s.sourceIndex}
                    </span>
                    <span className="truncate max-w-[200px]">{s.docTitle}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
