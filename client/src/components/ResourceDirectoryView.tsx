import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Check,
  Compass,
  Copy,
  ExternalLink,
  Search,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  PHILOLOGY_RESOURCES,
  RESOURCE_CATEGORIES,
  SOURCE_GUIDE_META,
  type BuiltInToolLink,
  type ResourceCategoryId,
  type ResourceLanguageTag,
} from '../data/philology_resources';

const FAVORITES_KEY = 'prakriya_resource_favorites_v1';

const ALL_LANG_TAGS: ResourceLanguageTag[] = [
  '梵語',
  '藏語',
  '古藏語',
  '巴利語',
  '犍陀羅語',
  '漢譯佛典',
  '印歐語',
  '佛學綜合',
];

function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.filter((x): x is string => typeof x === 'string');
    }
  } catch {
    // ignore
  }
  return [];
}

function saveFavorites(ids: string[]) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // ignore
  }
}

function extractHost(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

export function ResourceDirectoryView({
  onBackHome,
  onOpenBuiltInTool,
}: {
  onBackHome?: () => void;
  onOpenBuiltInTool?: (target: BuiltInToolLink) => void;
}) {
  const [category, setCategory] = useState<'all' | ResourceCategoryId>('all');
  const [langFilter, setLangFilter] = useState<'all' | ResourceLanguageTag>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'medium_only' | 'favorites'>('all');
  const [query, setQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>(loadFavorites);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const favSet = useMemo(() => new Set(favorites), [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveFavorites(next);
      return next;
    });
  };

  const handleCopy = (id: string, url: string) => {
    void navigator.clipboard?.writeText(url);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((cur) => (cur === id ? null : cur)), 1500);
  };

  const originalCount = useMemo(
    () => PHILOLOGY_RESOURCES.filter((r) => r.fromMediumGuide).length,
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PHILOLOGY_RESOURCES.filter((r) => {
      if (category !== 'all' && r.category !== category) return false;
      if (langFilter !== 'all' && !r.languages.includes(langFilter)) return false;
      if (sourceFilter === 'medium_only' && !r.fromMediumGuide) return false;
      if (sourceFilter === 'favorites' && !favSet.has(r.id)) return false;
      if (q) {
        const hay = `${r.titleZh} ${r.titleEn || ''} ${r.descriptionZh} ${r.url} ${r.languages.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [category, langFilter, sourceFilter, query, favSet]);

  const groupedByCategory = useMemo(() => {
    return RESOURCE_CATEGORIES.map((cat) => ({
      cat,
      items: filtered.filter((r) => r.category === cat.id),
    })).filter((g) => g.items.length > 0);
  }, [filtered]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 apple-enter">
      {/* Header & Attribution Card */}
      <header className="paper-card rounded-[24px] p-5 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                className="text-[12.5px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 mb-1 hover:underline"
                style={{ color: 'var(--text-muted)' }}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>返回首頁</span>
              </button>
            )}
            <div className="inline-flex items-center gap-2 text-[12px] font-mono" style={{ color: 'var(--accent)' }}>
              <Compass className="w-3.5 h-3.5" />
              <span>
                原導航完整收錄 {originalCount} 站 ＋ Prakriyā 延伸精選 {PHILOLOGY_RESOURCES.length - originalCount} 站（共 {PHILOLOGY_RESOURCES.length} 站）
              </span>
            </div>
            <h1 className="apple-display text-[24px] sm:text-[32px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              梵學、藏學及佛教學在線資源導航
            </h1>
            <p className="text-[13.5px] m-0 leading-relaxed prose-measure" style={{ color: 'var(--text-secondary)' }}>
              完整收錄並結構化編排八大類語文學線上資源（字典、原典語料、寫本圖像、喜馬拉雅藝術、輸入轉寫與詩律、學術史、佛教學與綜合導航），支援關鍵字秒搜、語種篩選、個人常用星標收藏，並直接串聯 Prakriyā 離線工具。
            </p>
          </div>

          <a
            href={SOURCE_GUIDE_META.url}
            target="_blank"
            rel="noreferrer"
            className="soft-cta px-3.5 py-2 text-[12px] font-medium inline-flex items-center gap-1.5 no-underline shrink-0"
          >
            <BookOpen className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
            <span>原導航文章（Medium）</span>
            <ExternalLink className="w-3 h-3 opacity-70" />
          </a>
        </div>

        {/* Search + Scope Controls */}
        <div className="flex flex-col md:flex-row gap-2.5 pt-1">
          <div
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl flex-1"
            style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
          >
            <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋網站名稱、域名或用途（如 科隆、INRIA、BDRC、OTDO、GRETIL、大正藏、巴利、詩律）..."
              className="w-full bg-transparent border-0 outline-none text-[13.5px]"
              style={{ color: 'var(--text-primary)' }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-[11.5px] bg-transparent border-0 cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                清除
              </button>
            )}
          </div>

          <div className="inline-flex items-center gap-1.5 shrink-0 flex-wrap">
            {[
              { id: 'all' as const, label: `全部 (${PHILOLOGY_RESOURCES.length})` },
              { id: 'medium_only' as const, label: `原導航 (${originalCount})` },
              { id: 'favorites' as const, label: `★ 我的收藏 (${favorites.length})` },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSourceFilter(s.id)}
                className="px-3 py-1.5 rounded-xl text-[12px] font-medium cursor-pointer transition-all"
                style={{
                  backgroundColor: sourceFilter === s.id ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                  color: sourceFilter === s.id ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${sourceFilter === s.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
          <button
            type="button"
            onClick={() => setCategory('all')}
            className="px-3 py-1 rounded-full text-[12px] font-medium cursor-pointer"
            style={{
              backgroundColor: category === 'all' ? 'var(--cta-bg)' : 'var(--bg-subtle)',
              color: category === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
              border: `1px solid ${category === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
            }}
          >
            全部分類 ({PHILOLOGY_RESOURCES.length})
          </button>
          {RESOURCE_CATEGORIES.map((c) => {
            const cnt = PHILOLOGY_RESOURCES.filter((r) => r.category === c.id).length;
            const active = category === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className="px-3 py-1 rounded-full text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                <span>
                  {c.numZh}、{c.labelZh}
                </span>
                <span className="text-[11px] opacity-60 tabular-nums">{cnt}</span>
              </button>
            );
          })}
        </div>

        {/* Language Tag Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
          <span style={{ color: 'var(--text-muted)' }}>依語種篩選：</span>
          <button
            type="button"
            onClick={() => setLangFilter('all')}
            className="px-2.5 py-0.5 rounded-md cursor-pointer"
            style={{
              backgroundColor: langFilter === 'all' ? 'var(--bg-selected)' : 'transparent',
              color: langFilter === 'all' ? 'var(--text-primary)' : 'var(--text-muted)',
              border: `1px solid ${langFilter === 'all' ? 'var(--border-strong)' : 'var(--border-hairline)'}`,
            }}
          >
            全部語種
          </button>
          {ALL_LANG_TAGS.map((tag) => {
            const active = langFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setLangFilter(active ? 'all' : tag)}
                className="px-2.5 py-0.5 rounded-md cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-muted)',
                  border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </header>

      {/* Empty State */}
      {groupedByCategory.length === 0 && (
        <div className="paper-card rounded-2xl p-10 text-center space-y-2">
          <div className="text-[15px] font-medium" style={{ color: 'var(--text-primary)' }}>
            沒有符合目前篩選條件的資源網站
          </div>
          <p className="text-[13px] m-0" style={{ color: 'var(--text-muted)' }}>
            請清空搜尋關鍵字，或切換回「全部分類 / 全部語種」。
          </p>
        </div>
      )}

      {/* Categorized Resource Grids */}
      <div className="space-y-8">
        {groupedByCategory.map(({ cat, items }) => (
          <section key={cat.id} className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2 px-1">
              <div className="flex items-center gap-2.5">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: cat.color }}
                />
                <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  {cat.numZh}、{cat.labelZh}
                </h2>
                <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  ({items.length})
                </span>
              </div>
              <span className="text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                {cat.subtitleZh}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {items.map((item) => {
                const isFav = favSet.has(item.id);
                const isCopied = copiedId === item.id;
                return (
                  <article
                    key={item.id}
                    className="paper-card rounded-[20px] p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all"
                    style={isFav ? { borderColor: 'var(--border-accent)' } : undefined}
                  >
                    <div className="space-y-2">
                      {/* Top Row: Tags + Star/Copy Actions */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1">
                          {item.languages.map((lg) => (
                            <span
                              key={lg}
                              className="text-[10.5px] font-medium px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                            >
                              {lg}
                            </span>
                          ))}
                          {!item.fromMediumGuide && (
                            <span
                              className="text-[10.5px] font-medium px-2 py-0.5 rounded-full inline-flex items-center gap-0.5"
                              style={{ backgroundColor: 'var(--success-soft)', color: 'var(--emerald)' }}
                            >
                              <Sparkles className="w-2.5 h-2.5" />
                              <span>延伸精選</span>
                            </span>
                          )}
                        </div>

                        <div className="inline-flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(item.id, item.url)}
                            className="ghost-btn p-1 cursor-pointer"
                            title="複製網址"
                            aria-label="複製網址"
                          >
                            {isCopied ? (
                              <Check className="w-3.5 h-3.5" style={{ color: 'var(--emerald)' }} />
                            ) : (
                              <Copy className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleFavorite(item.id)}
                            className="ghost-btn p-1 cursor-pointer"
                            title={isFav ? '取消收藏' : '加入常用收藏'}
                            aria-label={isFav ? '取消收藏' : '加入常用收藏'}
                          >
                            <Star
                              className="w-3.5 h-3.5"
                              style={{
                                color: isFav ? '#f59e0b' : 'var(--text-muted)',
                                fill: isFav ? '#f59e0b' : 'none',
                              }}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-0.5">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-[15px] font-semibold leading-snug no-underline hover:underline inline-flex items-center gap-1"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          <span>{item.titleZh}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
                        </a>
                        {item.titleEn && (
                          <div className="text-[11.5px] leading-snug" style={{ color: 'var(--text-muted)' }}>
                            {item.titleEn}
                          </div>
                        )}
                      </div>

                      <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {item.descriptionZh}
                      </p>
                    </div>

                    {/* Footer: Host Link + Optional Legacy URL + Optional Prakriyā Offline Shortcut */}
                    <div className="pt-2.5 border-t space-y-2" style={{ borderColor: 'var(--border-hairline)' }}>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono no-underline hover:underline truncate max-w-[190px]"
                          style={{ color: cat.color }}
                          title={item.url}
                        >
                          {extractHost(item.url)}
                        </a>
                        <div className="inline-flex items-center gap-2 shrink-0">
                          {item.legacyUrl && item.legacyUrl !== item.url && (
                            <a
                              href={item.legacyUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-[11px] no-underline hover:underline"
                              style={{ color: 'var(--text-muted)' }}
                              title={`原 2020 連結：${item.legacyUrl}`}
                            >
                              原連結
                            </a>
                          )}
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noreferrer"
                            className="soft-cta px-2.5 py-1 text-[11.5px] font-medium inline-flex items-center gap-1 no-underline"
                          >
                            <span>前往網站</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      {item.builtInTool && onOpenBuiltInTool && (
                        <button
                          type="button"
                          onClick={() => onOpenBuiltInTool(item.builtInTool!.target)}
                          className="w-full px-2.5 py-1.5 rounded-xl text-[11.5px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent)',
                            border: '1px solid var(--border-accent)',
                          }}
                        >
                          <Sparkles className="w-3 h-3 shrink-0" />
                          <span>{item.builtInTool.labelZh}</span>
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Footer Attribution */}
      <footer
        className="rounded-2xl px-5 py-4 text-[12px] flex flex-wrap items-center justify-between gap-2"
        style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
      >
        <span>
          資料基礎：{SOURCE_GUIDE_META.titleZh}（{SOURCE_GUIDE_META.author}, {SOURCE_GUIDE_META.date}），並補充部分原站現代 HTTPS 規範網址與常用語文學延伸工具。
        </span>
        <a
          href={SOURCE_GUIDE_META.url}
          target="_blank"
          rel="noreferrer"
          className="no-underline hover:underline inline-flex items-center gap-1"
          style={{ color: 'var(--accent)' }}
        >
          <span>查看 Medium 原文</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </footer>
    </div>
  );
}
