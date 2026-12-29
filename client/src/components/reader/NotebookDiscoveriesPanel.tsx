import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  Layers,
  Loader2,
  MessageSquare,
  Network,
  Sparkles,
} from 'lucide-react';
import {
  fetchKnowledgeGraphApi,
  synthesizeDiscoveryToKbApi,
  type KnowledgeConceptNode,
  type KnowledgeDiscoveryItem,
  type KnowledgeGraphPayload,
} from '../../utils/notebookApi';

interface NotebookDiscoveriesPanelProps {
  selectedSourceIds: string[];
  onOpenDocAtPage: (docId: string, page?: number) => void;
  onStartFocusedChat: (docIds: string[], prompt: string) => void;
  onDiscoveryAddedToKb: (newDocId: string) => Promise<void>;
}

const DOMAIN_FILTERS = [
  { id: 'all', label: '全部領域' },
  { id: 'tibetan_evidentiality', label: '藏語據素與口語' },
  { id: 'tibetan_diachronic', label: '藏語歷時演化' },
  { id: 'sanskrit_pedagogy', label: '梵語教材對勘' },
  { id: 'sa_bo_bridge', label: '梵藏佛典對譯' },
  { id: 'cross_linguistic', label: '跨語系類型學' },
];

export function NotebookDiscoveriesPanel({
  selectedSourceIds,
  onOpenDocAtPage,
  onStartFocusedChat,
  onDiscoveryAddedToKb,
}: NotebookDiscoveriesPanelProps) {
  const [data, setData] = useState<KnowledgeGraphPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [domain, setDomain] = useState('all');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [synthTopic, setSynthTopic] = useState('');
  const [synthesizing, setSynthesizing] = useState(false);
  const [synthBanner, setSynthBanner] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    void fetchKnowledgeGraphApi()
      .then((res) => setData(res))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, []);

  const filteredDiscoveries = useMemo<KnowledgeDiscoveryItem[]>(() => {
    if (!data) return [];
    if (domain === 'all') return data.discoveries;
    return data.discoveries.filter((d) => d.domain === domain);
  }, [data, domain]);

  const filteredConcepts = useMemo<KnowledgeConceptNode[]>(() => {
    if (!data) return [];
    if (domain === 'all') return data.concepts;
    return data.concepts.filter((c) => c.domain === domain);
  }, [data, domain]);

  const conceptById = useMemo(() => {
    const m = new Map<string, KnowledgeConceptNode>();
    for (const c of data?.concepts || []) m.set(c.id, c);
    return m;
  }, [data]);

  const handleSynthesizeNew = async () => {
    if (synthesizing || selectedSourceIds.length === 0) return;
    setSynthesizing(true);
    setSynthBanner(null);
    try {
      const res = await synthesizeDiscoveryToKbApi({
        selectedDocIds: selectedSourceIds,
        topic: synthTopic.trim() || undefined,
      });
      setSynthTopic('');
      setSynthBanner(`已生成新發現「${res.document.title}」並自動寫入知識庫來源！`);
      await onDiscoveryAddedToKb(res.document.id);
    } catch (err) {
      setSynthBanner(`生成失敗：${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setSynthesizing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center gap-2 text-[13px]" style={{ color: 'var(--text-muted)' }}>
        <Loader2 className="w-4 h-4 animate-spin" style={{ color: 'var(--accent)' }} />
        <span>正在載入跨書結構化發現與知識圖譜…</span>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 text-[13px]" style={{ color: 'var(--text-muted)' }}>
        暫無法載入結構化知識圖譜資料。
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 sm:px-8 py-6">
      <div className="max-w-5xl mx-auto space-y-6 pb-12">
        {/* Hero + Live AI Cross-Book Discovery Synthesizer */}
        <section
          className="paper-card rounded-[24px] p-5 sm:p-6 space-y-4"
          style={{ border: '1px solid var(--border-accent)' }}
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-[11.5px]">
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  <Network className="w-3.5 h-3.5" />
                  <span>結構化知識圖譜 · 跨教材關聯發掘引擎</span>
                </span>
                <span style={{ color: 'var(--text-muted)' }}>
                  {data.stats.totalDiscoveries} 篇雙語專題發現 · {data.stats.totalConcepts} 個核心概念節點 · 跨聯 {data.stats.linkedBooks} 部原典教材
                </span>
              </div>
              <h2 className="text-[19px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                跨書結構化研究發現與原典關聯網絡
              </h2>
              <p className="text-[13px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                系統已將全書庫原典教材進行結構化整理與跨書對勘，所有發現專論皆已回補至左側「知識庫結構化發現與跨書關聯」資料夾作為一級來源。您亦可針對目前左側勾選的 {selectedSourceIds.length} 份教材，即時發掘新關聯並自動寫回知識庫。
              </p>
            </div>
          </div>

          {/* 1-Click AI Discover & Feed Back Into KB Bar */}
          <div
            className="rounded-2xl p-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              border: '1px solid var(--border-hairline)',
            }}
          >
            <input
              type="text"
              value={synthTopic}
              onChange={(e) => setSynthTopic(e.target.value)}
              placeholder="輸入想跨書發掘的研究主題（選填，如：藏語作格演變／梵藏因果動詞對照）…"
              className="flex-1 bg-transparent border-0 outline-none text-[13px] px-2 py-1"
              style={{ color: 'var(--text-primary)' }}
            />
            <button
              type="button"
              disabled={synthesizing || selectedSourceIds.length === 0}
              onClick={() => void handleSynthesizeNew()}
              className="primary-cta px-4 py-2 text-[12.5px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-45"
            >
              {synthesizing ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>正在發掘並寫入知識庫…</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>AI 跨書發掘並寫入知識庫</span>
                </>
              )}
            </button>
          </div>

          {synthBanner && (
            <div
              className="rounded-xl px-3.5 py-2 text-[12.5px]"
              style={{
                backgroundColor: 'rgba(16,185,129,0.14)',
                color: 'var(--emerald)',
                border: '1px solid rgba(16,185,129,0.35)',
              }}
            >
              {synthBanner}
            </div>
          )}

          {/* Domain Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5">
            {DOMAIN_FILTERS.map((f) => {
              const active = domain === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setDomain(f.id)}
                  className="px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Part 1: Structured Cross-Textbook Discovery Reports */}
        <section className="space-y-3.5">
          <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            <Compass className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            <span>跨教材深度研究發現（已回補為知識庫雙語專論，共 {filteredDiscoveries.length} 篇）</span>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredDiscoveries.map((disc) => (
              <article
                key={disc.id}
                className="rounded-[22px] p-5 space-y-3.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-hairline)',
                }}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-[240px]">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <span
                        className="px-2 py-0.5 rounded-full font-semibold"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        {disc.domainLabel}
                      </span>
                      {disc.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {disc.titleZh}
                    </h3>
                    <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                      {disc.taglineZh}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onOpenDocAtPage(disc.monographDocId, 1)}
                      className="soft-cta px-3 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      <span>精讀雙語專論</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onStartFocusedChat(
                          [disc.monographDocId, ...disc.crossBookLinks.map((l) => l.docId)],
                          disc.starterPrompt,
                        )
                      }
                      className="primary-cta px-3 py-1.5 text-[12px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>發起跨書深探</span>
                    </button>
                  </div>
                </div>

                {/* Key Discoveries Bullets */}
                <div className="space-y-2">
                  {disc.keyFindings.map((finding, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                      style={{
                        backgroundColor: 'var(--bg-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <span className="font-mono font-semibold mr-1.5" style={{ color: 'var(--accent)' }}>
                        0{idx + 1}.
                      </span>
                      {finding}
                    </div>
                  ))}
                </div>

                {/* Verified Cross-Book Page Anchor Links */}
                <div className="pt-1 space-y-1.5">
                  <div className="text-[11px] font-semibold flex items-center gap-1" style={{ color: 'var(--text-muted)' }}>
                    <Layers className="w-3 h-3" />
                    <span>關聯原典教材與實證頁碼（點擊直達該書對應頁）：</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {disc.crossBookLinks.map((lk) => (
                      <button
                        key={`${lk.docId}-${lk.page}`}
                        type="button"
                        onClick={() => onOpenDocAtPage(lk.docId, lk.page)}
                        className="text-left px-3 py-1.5 rounded-xl text-[11.5px] cursor-pointer transition-all hover:scale-[1.01]"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          border: '1px solid var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }}
                        title={lk.roleZh}
                      >
                        <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                          {lk.bookShort}
                        </span>{' '}
                        <span className="font-mono text-[10.5px]" style={{ color: 'var(--emerald)' }}>
                          p.{lk.page}
                        </span>{' '}
                        <span className="text-[11px]">· {lk.section}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Part 2: Interactive Structured Concept Relation Matrix */}
        <section className="space-y-3.5 pt-2">
          <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--text-primary)' }}>
            <GitBranch className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
            <span>結構化概念關聯網絡（點擊概念卡片檢視跨教材論述對照與上下游關聯，共 {filteredConcepts.length} 項）</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredConcepts.map((c) => {
              const isSelected = selectedConceptId === c.id;
              return (
                <div
                  key={c.id}
                  onClick={() => setSelectedConceptId(isSelected ? null : c.id)}
                  className="rounded-2xl p-4 space-y-2.5 cursor-pointer transition-all"
                  style={{
                    backgroundColor: isSelected ? 'var(--bg-elevated)' : 'var(--bg-card)',
                    border: `1px solid ${isSelected ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-[14px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                      {c.labelZh}
                    </h4>
                    <span
                      className="text-[10.5px] font-mono px-2 py-0.5 rounded-full shrink-0"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                    >
                      {c.books.length} 書對勘
                    </span>
                  </div>
                  <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {c.summaryZh}
                  </p>

                  {/* Book Treatments */}
                  <div className="space-y-1.5 pt-1">
                    {c.books.map((b) => (
                      <div
                        key={`${c.id}-${b.docId}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenDocAtPage(b.docId, b.page);
                        }}
                        className="rounded-xl px-2.5 py-1.5 text-[11.5px] hover:opacity-90 flex items-start gap-2"
                        style={{
                          backgroundColor: 'var(--bg-subtle)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        <span className="font-semibold shrink-0" style={{ color: 'var(--accent)' }}>
                          {b.bookShort} p.{b.page}
                        </span>
                        <span className="leading-snug">{b.treatmentZh}</span>
                      </div>
                    ))}
                  </div>

                  {/* Directed Concept Relations */}
                  {c.relations.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {c.relations.map((rel, ri) => {
                        const target = conceptById.get(rel.targetId);
                        return (
                          <button
                            key={ri}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDomain('all');
                              setSelectedConceptId(rel.targetId);
                            }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] cursor-pointer"
                            style={{
                              backgroundColor: 'rgba(16,185,129,0.12)',
                              color: 'var(--emerald)',
                              border: '1px solid rgba(16,185,129,0.28)',
                            }}
                          >
                            <ArrowRight className="w-2.5 h-2.5" />
                            <span>{rel.labelZh}</span>
                            {target && (
                              <span className="opacity-75">
                                （{target.labelZh.split(' ')[0].slice(0, 10)}）
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
