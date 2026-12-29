import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Copy,
  Cpu,
  Loader2,
  Pin,
  Send,
  Settings2,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react';
import type {
  NotebookChatMessage,
  NotebookCitationMapEntry,
  NotebookEngineMode,
  NotebookEngineStatus,
  ReaderDocumentSummary,
} from '../../types/reader';
import { NotebookCitationText } from './NotebookCitationText';

interface NotebookChatPanelProps {
  selectedDocs: ReaderDocumentSummary[];
  totalDocsCount: number;
  messages: NotebookChatMessage[];
  streamingText: string;
  streaming: boolean;
  suggestedQuestions: string[];
  engineStatus: NotebookEngineStatus | null;
  settings: {
    engineMode: NotebookEngineMode;
    ollamaUrl: string;
    ollamaModel: string;
    geminiModel: string;
    hasGeminiKey: boolean;
  } | null;
  draftPrompt?: string;
  onConsumeDraftPrompt?: () => void;
  onSendQuestion: (question: string) => void;
  onStopStream: () => void;
  onClearChat: () => void;
  onPinMessageToNote: (msg: NotebookChatMessage) => Promise<void>;
  onJumpCitation: (entry: NotebookCitationMapEntry) => void;
  onJumpDoc: (docId: string) => void;
  onSaveSettings: (patch: {
    engineMode?: NotebookEngineMode;
    ollamaUrl?: string;
    ollamaModel?: string;
    geminiModel?: string;
    geminiApiKey?: string;
  }) => Promise<void>;
}

export function NotebookChatPanel({
  selectedDocs,
  totalDocsCount,
  messages,
  streamingText,
  streaming,
  suggestedQuestions,
  engineStatus,
  settings,
  draftPrompt,
  onConsumeDraftPrompt,
  onSendQuestion,
  onStopStream,
  onClearChat,
  onPinMessageToNote,
  onJumpCitation,
  onJumpDoc,
  onSaveSettings,
}: NotebookChatPanelProps) {
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Settings form drafts
  const [engineMode, setEngineMode] = useState<NotebookEngineMode>('auto');
  const [ollamaModel, setOllamaModel] = useState('gemma4:e2b-it-q4_K_M');
  const [geminiModel, setGeminiModel] = useState('gemini-2.5-flash');
  const [geminiKeyDraft, setGeminiKeyDraft] = useState('');
  const [savingSettings, setSavingSettings] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (settings) {
      setEngineMode(settings.engineMode);
      setOllamaModel(settings.ollamaModel);
      setGeminiModel(settings.geminiModel);
    }
  }, [settings]);

  useEffect(() => {
    if (draftPrompt && draftPrompt.trim()) {
      setInput(draftPrompt);
      onConsumeDraftPrompt?.();
    }
  }, [draftPrompt, onConsumeDraftPrompt]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages.length, streamingText]);

  const totalSelectedParas = selectedDocs.reduce((sum, d) => sum + d.paragraphCount, 0);
  const totalSelectedBilingual = selectedDocs.reduce((sum, d) => sum + (d.translatedCount || 0), 0);

  const handleSubmit = () => {
    const q = input.trim();
    if (!q || streaming || selectedDocs.length === 0) return;
    setInput('');
    onSendQuestion(q);
  };

  const handleSaveEngineSettings = async () => {
    setSavingSettings(true);
    try {
      await onSaveSettings({
        engineMode,
        ollamaModel: ollamaModel.trim() || undefined,
        geminiModel: geminiModel.trim() || undefined,
        ...(geminiKeyDraft.trim() ? { geminiApiKey: geminiKeyDraft.trim() } : {}),
      });
      setGeminiKeyDraft('');
      setSettingsOpen(false);
    } finally {
      setSavingSettings(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Grounded Source Status & AI Engine Bar */}
      <div
        className="px-4 sm:px-6 py-2 border-b flex flex-wrap items-center justify-between gap-2 text-[12px] shrink-0"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-subtle)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-semibold"
            style={{
              backgroundColor:
                selectedDocs.length > 0 ? 'var(--accent-soft)' : 'rgba(248, 113, 113, 0.14)',
              color: selectedDocs.length > 0 ? 'var(--accent)' : '#f87171',
            }}
          >
            <BookOpen className="w-3 h-3" />
            <span>
              已勾選 {selectedDocs.length} / {totalDocsCount} 份來源
            </span>
          </span>
          <span className="hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
            共 {totalSelectedParas.toLocaleString()} 段（雙語 {totalSelectedBilingual.toLocaleString()} 段）
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {engineStatus && (
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              className="ghost-btn px-2.5 py-1 text-[11.5px] inline-flex items-center gap-1.5 cursor-pointer"
              title="調整知識庫 AI 推理引擎（本機 Ollama / Gemini API / 語料檢索）"
            >
              <Cpu className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
              <span className="max-w-[190px] truncate">{engineStatus.activeLabel}</span>
              <Settings2 className="w-3 h-3" />
            </button>
          )}
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm('確定清空目前的知識庫對話紀錄？（已儲存至右側 Studio 的筆記不受影響）')) {
                  onClearChat();
                }
              }}
              className="ghost-btn px-2 py-1 text-[11.5px] inline-flex items-center gap-1 cursor-pointer"
              title="清空對話"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span className="hidden md:inline">清空對話</span>
            </button>
          )}
        </div>
      </div>

      {/* Engine Settings Drawer */}
      {settingsOpen && (
        <div
          className="px-4 sm:px-6 py-3.5 border-b space-y-3 shrink-0"
          style={{
            borderColor: 'var(--border-accent)',
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          <div className="flex items-center justify-between">
            <div className="text-[13px] font-semibold flex items-center gap-1.5" style={{ color: 'var(--text-primary)' }}>
              <Cpu className="w-4 h-4" style={{ color: 'var(--accent)' }} />
              <span>知識庫推理引擎設定（零費用本機 Ollama 優先，可選配 Gemini API）</span>
            </div>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="ghost-btn p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-[12px]">
            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>引擎模式</span>
              <select
                value={engineMode}
                onChange={(e) => setEngineMode(e.target.value as NotebookEngineMode)}
                className="w-full rounded-lg px-2.5 py-1.5 outline-none"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <option value="auto">自動（Gemini → 本機 Ollama → 語料檢索）</option>
                <option value="ollama">僅使用本機 Ollama（零 Token 費用）</option>
                <option value="gemini">僅使用 Gemini API</option>
                <option value="retrieval">純本機語料檢索整合（極速離線）</option>
              </select>
            </label>

            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>
                本機 Ollama 模型 {engineStatus?.ollamaAvailable ? '（已連線）' : '（未啟動）'}
              </span>
              {engineStatus?.ollamaModels && engineStatus.ollamaModels.length > 0 ? (
                <select
                  value={ollamaModel}
                  onChange={(e) => setOllamaModel(e.target.value)}
                  className="w-full rounded-lg px-2.5 py-1.5 outline-none"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-hairline)',
                  }}
                >
                  {engineStatus.ollamaModels.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={ollamaModel}
                  onChange={(e) => setOllamaModel(e.target.value)}
                  className="w-full rounded-lg px-2.5 py-1.5 outline-none"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-hairline)',
                  }}
                />
              )}
            </label>

            <label className="space-y-1">
              <span style={{ color: 'var(--text-muted)' }}>
                選配 Gemini API Key {settings?.hasGeminiKey ? '（已設定於本機）' : '（選填）'}
              </span>
              <input
                type="password"
                value={geminiKeyDraft}
                onChange={(e) => setGeminiKeyDraft(e.target.value)}
                placeholder={settings?.hasGeminiKey ? '已設定（留空維持不變）' : '貼上 Gemini API Key（僅存於本機 data/）'}
                className="w-full rounded-lg px-2.5 py-1.5 outline-none"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-hairline)',
                }}
              />
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="ghost-btn px-3 py-1 text-[12px] cursor-pointer"
            >
              取消
            </button>
            <button
              type="button"
              disabled={savingSettings}
              onClick={() => void handleSaveEngineSettings()}
              className="primary-cta px-3.5 py-1 text-[12px] font-semibold cursor-pointer"
            >
              {savingSettings ? '儲存中…' : '套用設定'}
            </button>
          </div>
        </div>
      )}

      {/* Main Conversation Stream */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
        <div className="max-w-3xl mx-auto space-y-5 pb-4">
          {messages.length === 0 && !streaming ? (
            /* NotebookLM Welcome Hero */
            <div className="py-4 sm:py-8 space-y-6">
              <div
                className="paper-card rounded-[24px] p-6 space-y-3"
                style={{ border: '1px solid var(--border-accent)' }}
              >
                <div className="flex items-center gap-2">
                  <div
                    className="w-9 h-9 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      雲端教材知識庫 · NotebookLM 跨書目研究工作台
                    </h2>
                    <div className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      嚴格依據左側勾選的 {selectedDocs.length} 份雙語教材回答 · 每句附可點擊跳轉原書頁碼引文
                    </div>
                  </div>
                </div>

                <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                  在左側勾選任意組合的梵語、古典藏語、古藏語、拉薩口語或線上課程教材後，可直接於此跨書提問、比較語法規則與例句，或在右側 <strong>Studio 工作室</strong> 一鍵生成<strong>雙人播客語音總覽</strong>、<strong>互動心智圖</strong>、<strong>學習指南</strong>與<strong>測驗閃卡</strong>。點擊任一 <code className="px-1.5 py-0.5 rounded text-[11.5px]" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>[S1 §12]</code> 引文徽章即可直達原書雙語段落與掃描 PDF 頁面對照。
                </p>

                {selectedDocs.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selectedDocs.slice(0, 6).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => onJumpDoc(d.id)}
                        className="px-2.5 py-1 rounded-full text-[11.5px] cursor-pointer transition-opacity hover:opacity-85"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                          border: '1px solid var(--border-hairline)',
                        }}
                      >
                        {d.title.split(/[:：(（]/)[0].slice(0, 26)}
                      </button>
                    ))}
                    {selectedDocs.length > 6 && (
                      <span
                        className="px-2.5 py-1 rounded-full text-[11.5px]"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        +{selectedDocs.length - 6} 本教材
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Starter Questions */}
              <div className="space-y-2.5">
                <div className="text-[12px] font-semibold px-1" style={{ color: 'var(--text-muted)' }}>
                  推薦跨教材提問（點擊立即開始）：
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {suggestedQuestions.map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      disabled={selectedDocs.length === 0}
                      onClick={() => onSendQuestion(q)}
                      className="text-left rounded-2xl p-3.5 text-[13px] leading-snug cursor-pointer transition-all hover:scale-[1.01]"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        border: '1px solid var(--border-hairline)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span className="inline-block mr-1.5" style={{ color: 'var(--accent)' }}>
                        ✦
                      </span>
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Chat Messages */
            <>
              {messages.map((msg) => {
                if (msg.role === 'user') {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div
                        className="max-w-[85%] rounded-[20px] rounded-tr-md px-4 py-3 text-[13.5px] leading-relaxed"
                        style={{
                          backgroundColor: 'var(--accent-soft)',
                          border: '1px solid var(--border-accent)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                const citationsList = msg.citationMap ? Object.values(msg.citationMap) : [];
                return (
                  <div
                    key={msg.id}
                    className="rounded-[22px] p-5 space-y-3.5"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11.5px]">
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold"
                          style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>雲端教材知識庫</span>
                        </span>
                        {msg.engineUsed && (
                          <span style={{ color: 'var(--text-muted)' }}>{msg.engineUsed}</span>
                        )}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            void navigator.clipboard.writeText(msg.content);
                            setCopiedId(msg.id);
                            setTimeout(() => setCopiedId(null), 1600);
                          }}
                          className="ghost-btn px-2 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3 h-3" style={{ color: 'var(--emerald)' }} />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedId === msg.id ? '已複製' : '複製'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await onPinMessageToNote(msg);
                            setPinnedId(msg.id);
                            setTimeout(() => setPinnedId(null), 2000);
                          }}
                          className="soft-cta px-2.5 py-0.5 text-[11px] inline-flex items-center gap-1 cursor-pointer"
                          title="將此回覆釘選保存至右側 Studio 筆記區"
                        >
                          <Pin className="w-3 h-3" style={{ color: 'var(--accent)' }} />
                          <span>{pinnedId === msg.id ? '已釘選至 Studio' : '釘選至筆記'}</span>
                        </button>
                      </div>
                    </div>

                    <NotebookCitationText
                      content={msg.content}
                      citationMap={msg.citationMap}
                      sourceRefs={msg.sourceRefs}
                      onJumpCitation={onJumpCitation}
                      onJumpDoc={onJumpDoc}
                    />

                    {/* Grounded Source Pills Tray */}
                    {citationsList.length > 0 && (
                      <div
                        className="pt-3 border-t space-y-1.5"
                        style={{ borderColor: 'var(--border-hairline)' }}
                      >
                        <div className="text-[11px] font-medium" style={{ color: 'var(--text-muted)' }}>
                          本則回答引據段落（點擊直達原書雙語頁）：
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {citationsList.slice(0, 8).map((c) => (
                            <button
                              key={c.key}
                              type="button"
                              onClick={() => onJumpCitation(c)}
                              className="px-2.5 py-1 rounded-xl text-[11px] inline-flex items-center gap-1.5 cursor-pointer transition-all hover:opacity-90"
                              style={{
                                backgroundColor: 'var(--bg-subtle)',
                                border: '1px solid var(--border-hairline)',
                                color: 'var(--text-secondary)',
                              }}
                              title={c.snippet}
                            >
                              <span className="font-mono font-semibold" style={{ color: 'var(--accent)' }}>
                                {c.key}
                              </span>
                              <span className="truncate max-w-[160px]">{c.docTitle}</span>
                              {c.pageRange && (
                                <span className="font-mono text-[10px]" style={{ color: 'var(--text-muted)' }}>
                                  {c.pageRange}
                                </span>
                              )}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Streaming Assistant Bubble */}
              {streaming && (
                <div
                  className="rounded-[22px] p-5 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-accent)',
                  }}
                >
                  <div className="flex items-center gap-2 text-[12px]" style={{ color: 'var(--accent)' }}>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>正在檢索 {selectedDocs.length} 份教材雙語段落並整合回答…</span>
                  </div>
                  {streamingText && (
                    <NotebookCitationText
                      content={streamingText}
                      onJumpCitation={onJumpCitation}
                      onJumpDoc={onJumpDoc}
                    />
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* NotebookLM Bottom Floating Composer */}
      <div
        className="px-4 sm:px-8 py-3 border-t shrink-0"
        style={{
          borderColor: 'var(--border-hairline)',
          backgroundColor: 'var(--bg-surface)',
        }}
      >
        <div
          className="max-w-3xl mx-auto rounded-[20px] p-2.5 flex items-end gap-2"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <textarea
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            placeholder={
              selectedDocs.length === 0
                ? '請先於左側勾選至少一份教材來源…'
                : `向已選 ${selectedDocs.length} 份教材提問（例如：比較 Goldman 與 Maurer 的連音規則）…`
            }
            disabled={selectedDocs.length === 0}
            className="flex-1 bg-transparent border-0 outline-none resize-none text-[13.5px] px-2 py-1.5 max-h-36 leading-relaxed"
            style={{ color: 'var(--text-primary)' }}
          />
          {streaming ? (
            <button
              type="button"
              onClick={onStopStream}
              className="soft-cta px-3.5 py-2 text-[12px] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              style={{ color: '#f87171', borderColor: 'rgba(248,113,113,0.4)' }}
            >
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>停止</span>
            </button>
          ) : (
            <button
              type="button"
              disabled={!input.trim() || selectedDocs.length === 0}
              onClick={handleSubmit}
              className="primary-cta px-4 py-2 text-[12.5px] font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-45"
            >
              <Send className="w-3.5 h-3.5" />
              <span>提問</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
