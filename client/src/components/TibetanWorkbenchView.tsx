import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Circle,
  Database,
  Feather,
  GraduationCap,
  Layers,
  Search,
  Sparkles,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import { TIBETAN_UNITS_CONTENT } from '../data/tibetan_lessons_content';
import { TIBETAN_FONTS, type TibetanFontKey } from '../data/tibetan_script_studio';
import verbinatorData from '../data/tibetan_verbinator.json';
import { GlossBlock } from './GlossBlock';
import { InlineRichText } from './InlineRichText';

interface VerbinatorEntry {
  id: string;
  headWylie: string;
  headTib: string;
  presentWylie: string;
  presentTib: string;
  pastWylie: string;
  pastTib: string;
  futureWylie: string;
  futureTib: string;
  impWylie: string;
  impTib: string;
  volitionality: 'voluntary' | 'involuntary' | 'mixed' | 'unspecified';
  transitivity: 'transitive' | 'intransitive' | 'both' | 'unspecified';
  syntax: string;
  meaning: string;
}

const ALL_VERBS = verbinatorData.verbs as VerbinatorEntry[];

export type TibetanSubMode =
  | 'tibetan_classical'
  | 'tibetan_old'
  | 'tibetan_lhasa'
  | 'sa_bo_bridge'
  | 'verbinator';

const TRACK_TABS: Array<{ id: TibetanSubMode; label: string; color: string }> = [
  { id: 'tibetan_classical', label: '古典藏語 (8)', color: '#34d399' },
  { id: 'tibetan_old', label: '古藏語 Bialek 2026 (4)', color: '#a78bfa' },
  { id: 'tibetan_lhasa', label: '拉薩口語與示證 (5)', color: '#38bdf8' },
  { id: 'sa_bo_bridge', label: '梵藏對勘橋樑 (2)', color: '#f59e0b' },
  { id: 'verbinator', label: `Verbinator 動詞庫 (${ALL_VERBS.length})`, color: '#e7c98a' },
];

export function TibetanWorkbenchView({
  initialTrack = 'tibetan_classical',
  initialUnitId,
  scope = 'all',
  completedUnits = [],
  onToggleComplete,
  onOpenScriptStudio,
}: {
  initialTrack?: TibetanSubMode;
  initialUnitId?: string;
  scope?: 'literary' | 'spoken' | 'all';
  completedUnits?: string[];
  onToggleComplete?: (unitId: string) => void;
  onOpenScriptStudio: () => void;
}) {
  const [subMode, setSubMode] = useState<TibetanSubMode>(scope === 'spoken' ? 'tibetan_lhasa' : initialTrack);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId || (scope === 'spoken' ? 'bo-lh-u01' : 'bo-cl-u01'),
  );
  const [readingFont, setReadingFont] = useState<TibetanFontKey>('uchen');
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const visibleTrackTabs = useMemo(() => {
    if (scope === 'spoken') return TRACK_TABS.filter((t) => t.id === 'tibetan_lhasa');
    if (scope === 'literary') return TRACK_TABS.filter((t) => t.id !== 'tibetan_lhasa');
    return TRACK_TABS;
  }, [scope]);

  // Verbinator 2000 search & filter state
  const [verbQuery, setVerbQuery] = useState('');
  const [volFilter, setVolFilter] = useState('all');
  const [transFilter, setTransFilter] = useState('all');
  const [verbLimit, setVerbLimit] = useState(40);

  const fontSpec = TIBETAN_FONTS.find((f) => f.key === readingFont) || TIBETAN_FONTS[0];

  const activeTrackData = useMemo(
    () => roadmapData.tracks.find((t) => t.id === subMode),
    [subMode],
  );

  const trackUnits = activeTrackData?.units || [];
  const activeUnit = useMemo(
    () => trackUnits.find((u) => u.id === selectedUnitId) || trackUnits[0],
    [trackUnits, selectedUnitId],
  );

  const unitContent = activeUnit ? TIBETAN_UNITS_CONTENT[activeUnit.id] : undefined;

  const filteredVerbs = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    return ALL_VERBS.filter((v) => {
      if (volFilter !== 'all' && v.volitionality !== volFilter) return false;
      if (transFilter !== 'all' && v.transitivity !== transFilter) return false;
      if (q) {
        const hay = `${v.headWylie} ${v.presentWylie} ${v.pastWylie} ${v.futureWylie} ${v.impWylie} ${v.headTib} ${v.presentTib} ${v.pastTib} ${v.meaning} ${v.syntax}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [verbQuery, volFilter, transFilter]);

  const handleTrackSwitch = (next: TibetanSubMode) => {
    setSubMode(next);
    if (next !== 'verbinator') {
      const tr = roadmapData.tracks.find((t) => t.id === next);
      if (tr && tr.units[0]) {
        setSelectedUnitId(tr.units[0].id);
      }
      if (next === 'tibetan_old') setReadingFont('dunhuang');
      else if (readingFont === 'dunhuang') setReadingFont('uchen');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 space-y-5">
      {/* Top Track Selector + Live Tibetan Script Font Bar */}
      <div
        className="rounded-2xl p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {visibleTrackTabs.map((tab) => {
              const active = subMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTrackSwitch(tab.id)}
                  className="px-3 py-1.5 rounded-lg text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tab.color }} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenScriptStudio}
            className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>烏梅／丘伊手寫盲測工坊</span>
          </button>
        </div>

        {/* Live Tibetan Calligraphic Font Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-[11.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span style={{ color: 'var(--text-muted)' }}>全站藏文即時書體：</span>
          {TIBETAN_FONTS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setReadingFont(f.key)}
              className="px-2.5 py-1 rounded-md cursor-pointer transition-colors"
              style={{
                backgroundColor: readingFont === f.key ? 'var(--accent-soft)' : 'transparent',
                color: readingFont === f.key ? 'var(--accent)' : 'var(--text-muted)',
                border: `1px solid ${readingFont === f.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              {f.nameZh.split('（')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* MODE A: VERBINATOR 2000 (1,383 Classical Tibetan Verbs) */}
      {subMode === 'verbinator' && (
        <main className="space-y-4">
          <div
            className="rounded-2xl p-5 space-y-3"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Nathan W. Hill · Verbinator 2000 · {ALL_VERBS.length} Classical Tibetan Verbs
                </div>
                <h1 className="text-xl sm:text-2xl font-semibold m-0 mt-0.5" style={{ fontFamily: 'var(--font-editorial)' }}>
                  古典藏語四時動詞詞幹與格框架查詢引擎
                </h1>
              </div>
              <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                符合條件：{filteredVerbs.length} 個動詞
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl flex-1 min-w-[220px]"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={verbQuery}
                  onChange={(e) => setVerbQuery(e.target.value)}
                  placeholder="輸入 Wylie（如 byed, bsgrubs, 'gro, gtong）、藏文或英文釋義（如 kill, go, speak）..."
                  className="w-full bg-transparent border-0 outline-none text-[13px]"
                  style={{ color: 'var(--text-primary)' }}
                />
              </div>

              <select
                value={volFilter}
                onChange={(e) => setVolFilter(e.target.value)}
                className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
              >
                <option value="all">全部自主性 (tha dad / mi dad)</option>
                <option value="voluntary">自主 Voluntary (tha dad pa)</option>
                <option value="involuntary">非自主 Involuntary (tha mi dad pa)</option>
                <option value="mixed">雙重 Mixed</option>
              </select>

              <select
                value={transFilter}
                onChange={(e) => setTransFilter(e.target.value)}
                className="rounded-lg px-2.5 py-1.5 text-[12px] outline-none"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--text-primary)', border: '1px solid var(--border-subtle)' }}
              >
                <option value="all">全部及物性</option>
                <option value="transitive">及物 Transitive</option>
                <option value="intransitive">不及物 Intransitive</option>
              </select>
            </div>
          </div>

          <div
            className="rounded-2xl overflow-x-auto"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <table className="w-full border-collapse min-w-[780px] text-[13px]">
              <thead>
                <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                  <th className="text-left p-3">現在 PRS</th>
                  <th className="text-left p-3">過去 PST</th>
                  <th className="text-left p-3">未來 FUT</th>
                  <th className="text-left p-3">祈使 IMP</th>
                  <th className="text-left p-3">屬性與格框架</th>
                  <th className="text-left p-3">釋義（Hill Verbinator 2000）</th>
                </tr>
              </thead>
              <tbody>
                {filteredVerbs.slice(0, verbLimit).map((v) => (
                  <tr key={v.id} className="border-b align-top" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="px-3 py-3.5">
                      <div className={`${fontSpec.cssClass} text-[20px] py-1 leading-[2.3]`} style={{ color: 'var(--accent)' }}>
                        {v.presentTib || '—'}
                      </div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                        {v.presentWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontSpec.cssClass} text-[20px] py-1 leading-[2.3]`}>{v.pastTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.pastWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontSpec.cssClass} text-[20px] py-1 leading-[2.3]`}>{v.futureTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.futureWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className={`${fontSpec.cssClass} text-[20px] py-1 leading-[2.3]`}>{v.impTib || '—'}</div>
                      <div className="iast-text text-[12px]" style={{ color: 'var(--text-muted)' }}>
                        {v.impWylie || '—'}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 space-y-1">
                      {v.syntax && (
                        <div className="font-mono text-[11px] px-2 py-0.5 rounded inline-block" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                          {v.syntax}
                        </div>
                      )}
                      <div className="flex flex-wrap gap-1 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                        {v.volitionality !== 'unspecified' && (
                          <span className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                            {v.volitionality}
                          </span>
                        )}
                        {v.transitivity !== 'unspecified' && (
                          <span className="px-1.5 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                            {v.transitivity}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-[12.5px] leading-relaxed max-w-md" style={{ color: 'var(--text-secondary)' }}>
                      {v.meaning}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredVerbs.length > verbLimit && (
            <div className="text-center">
              <button
                type="button"
                onClick={() => setVerbLimit((n) => n + 60)}
                className="soft-cta px-5 py-2 text-[12.5px] font-medium cursor-pointer"
              >
                載入更多動詞（已顯示 {verbLimit} / {filteredVerbs.length}）
              </button>
            </div>
          )}
        </main>
      )}

      {/* MODE B: LESSON WORKBENCH FOR CLASSICAL / OLD / LHASA / BRIDGE */}
      {subMode !== 'verbinator' && activeUnit && (
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Unit Sidebar */}
          <aside
            className="w-full lg:w-72 shrink-0 rounded-2xl p-3 space-y-1.5 self-start lg:sticky lg:top-20"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            <div className="px-2.5 py-1.5 text-[11.5px] font-mono uppercase tracking-wider" style={{ color: activeTrackData?.accentColor || 'var(--accent)' }}>
              {activeTrackData?.titleZh.split('（')[0]} ({trackUnits.length} 單元)
            </div>
            {trackUnits.map((u) => {
              const active = u.id === activeUnit.id;
              const done = completedSet.has(u.id);
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedUnitId(u.id)}
                  data-active={active}
                  className="nav-row w-full text-left px-2.5 py-2.5 flex items-start gap-2.5 cursor-pointer"
                >
                  <span className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--emerald)' }} />
                    ) : (
                      <span
                        className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded inline-block"
                        style={{
                          backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                          color: active ? 'var(--accent)' : 'var(--text-muted)',
                        }}
                      >
                        {String(u.unitNumber).padStart(2, '0')}
                      </span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <div
                      className="text-[12.5px] leading-snug"
                      style={{ color: active ? 'var(--accent)' : 'var(--text-secondary)', fontWeight: active ? 600 : 400 }}
                    >
                      {u.titleZh}
                    </div>
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Unit Studio */}
          <main className="flex-1 min-w-0 space-y-5">
            {/* Unit Header */}
            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11.5px] px-2 py-0.5 rounded-md" style={{ backgroundColor: 'var(--tibetan-soft)', color: 'var(--tibetan)' }}>
                  {activeTrackData?.titleEn.split('(')[0].trim()} · 第 {String(activeUnit.unitNumber).padStart(2, '0')} 課
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {activeUnit.id === 'bo-cl-u03' && (
                    <button
                      type="button"
                      onClick={() => setSubMode('verbinator')}
                      className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Database className="w-3.5 h-3.5" />
                      <span>開啟 Verbinator 動詞庫</span>
                    </button>
                  )}
                  {onToggleComplete && (
                    <button
                      type="button"
                      onClick={() => onToggleComplete(activeUnit.id)}
                      className="px-3 py-1 rounded-lg text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{
                        backgroundColor: completedSet.has(activeUnit.id) ? 'var(--success-soft)' : 'var(--bg-subtle)',
                        color: completedSet.has(activeUnit.id) ? 'var(--emerald)' : 'var(--text-secondary)',
                        border: `1px solid ${completedSet.has(activeUnit.id) ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      {completedSet.has(activeUnit.id) ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      <span>{completedSet.has(activeUnit.id) ? '已完成本課' : '標記本課已完成'}</span>
                    </button>
                  )}
                </div>
              </div>

              <h1 className="text-xl sm:text-2xl font-semibold m-0 leading-snug" style={{ fontFamily: 'var(--font-editorial)' }}>
                {activeUnit.titleZh}
              </h1>
              <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
                {activeUnit.titleEn}
              </div>
              <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                {activeUnit.subtitleZh}
              </p>

              {/* Source Mapping Badges */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                {activeUnit.sourceMappings.map((sm, i) => (
                  <span
                    key={i}
                    className="font-mono text-[11px] px-2 py-0.5 rounded"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>{sm.source}</strong> · {sm.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Core Grammar Blocks */}
            {unitContent?.grammarBlocks.map((gb, i) => (
              <div
                key={i}
                className="rounded-2xl p-5 space-y-3"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                    <Layers className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                    <span>{gb.titleZh}</span>
                  </h2>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                    {gb.badge}
                  </span>
                </div>
                <p className="text-[13.5px] leading-relaxed whitespace-pre-line m-0" style={{ color: 'var(--text-secondary)' }}>
                  <InlineRichText text={gb.bodyZh} />
                </p>
                {gb.pills && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {gb.pills.map((p, pi) => (
                      <span
                        key={pi}
                        className="text-[12px] px-2.5 py-1 rounded-lg script-safe"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Reference Tables */}
            {unitContent?.tables?.map((tbl, ti) => (
              <div
                key={ti}
                className="rounded-2xl p-5 space-y-3 overflow-x-auto"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold m-0">{tbl.titleZh}</h3>
                  <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {tbl.sourceRef}
                  </span>
                </div>
                <table className="w-full border-collapse min-w-[580px] text-[13px]">
                  <thead>
                    <tr className="border-b text-[11.5px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                      {tbl.headers.map((h) => (
                        <th key={h} className="text-left p-2.5">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((row, ri) => (
                      <tr key={ri} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`p-2.5 ${/[\u0F00-\u0FFF]/.test(cell) ? fontSpec.cssClass : 'script-safe'}`}
                            style={{
                              fontSize: /[\u0F00-\u0FFF]/.test(cell) ? '15.5px' : '13px',
                              color: ci === 0 ? 'var(--text-primary)' : 'var(--text-secondary)',
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}

            {/* Annotated Readings with Live Tibetan Multi-Script Switch */}
            {unitContent?.readings && unitContent.readings.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                  <BookOpen className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>原典精讀與萊比錫標注（即時支援上方 6 種藏文書體切換）</span>
                </h2>
                {unitContent.readings.map((r) => (
                  <div key={r.id} className="space-y-2.5">
                    <div className="text-[13.5px] font-semibold">{r.title}</div>
                    <GlossBlock raw={r.rawGloss} scriptMode="both" tibetanClass={fontSpec.cssClass} />
                    {r.noteZh && (
                      <div className="rounded-xl px-4 py-2.5 text-[12.5px]" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                        <strong style={{ color: 'var(--accent)' }}>語法解讀：</strong>
                        <InlineRichText text={r.noteZh} />
                      </div>
                    )}
                    {r.sanskritParallel && (
                      <div className="rounded-xl px-4 py-3 space-y-1" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}>
                        <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
                          梵語平行原典（Sanskrit Parallel）
                        </div>
                        <div className="devanagari-text text-[18px]">{r.sanskritParallel.dev}</div>
                        <div className="iast-text text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                          {r.sanskritParallel.iast}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Auto-Graded Drills */}
            {unitContent?.drills && unitContent.drills.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                  <GraduationCap className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                  <span>本單元即時測驗</span>
                </h2>
                {unitContent.drills.map((d, di) => {
                  const picked = drillAnswers[d.id];
                  const isCorrect = picked === d.answer;
                  return (
                    <div
                      key={d.id}
                      className="rounded-2xl p-5 space-y-3"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                    >
                      <div className="text-[14px] font-medium">
                        <span className="font-mono mr-2" style={{ color: 'var(--accent)' }}>
                          Q{di + 1}.
                        </span>
                        <InlineRichText text={d.promptZh} />
                      </div>
                      {d.stimulusTib && (
                        <div className={`${fontSpec.cssClass} text-[28px] px-3.5 py-2 rounded-lg inline-block`} style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          {d.stimulusTib}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {d.options.map((opt) => {
                          let bg = 'var(--bg-subtle)';
                          let border = 'var(--border-hairline)';
                          if (picked) {
                            if (opt === d.answer) {
                              bg = 'var(--success-soft)';
                              border = 'var(--success-border)';
                            } else if (opt === picked) {
                              bg = 'var(--vermilion-soft)';
                              border = 'var(--vermilion)';
                            }
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setDrillAnswers((prev) => ({ ...prev, [d.id]: opt }))}
                              className="text-left rounded-xl px-3.5 py-2.5 text-[13.5px] script-safe cursor-pointer transition-all"
                              style={{ backgroundColor: bg, border: `1px solid ${border}`, color: 'var(--text-primary)' }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {picked && (
                        <div className="rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}>
                          <strong style={{ color: isCorrect ? 'var(--emerald)' : 'var(--vermilion)' }}>
                            {isCorrect ? '✓ 正確！' : `✗ 正解為：${d.answer}`}
                          </strong>{' '}
                          — <InlineRichText text={d.explanationZh} />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Objectives Footer */}
            <div className="rounded-2xl p-4 space-y-2" style={{ backgroundColor: 'var(--bg-subtle)' }}>
              <div className="text-[12px] font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--accent)' }}>
                <Sparkles className="w-3.5 h-3.5" />
                <span>本課達成檢核</span>
              </div>
              {activeUnit.objectivesZh.map((o, idx) => (
                <div key={idx} className="flex items-start gap-2 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
                  <span>{o}</span>
                </div>
              ))}
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
