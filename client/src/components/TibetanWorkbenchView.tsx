import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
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

type TibetanStepKey = 'grammar' | 'readings' | 'drills';

const TRACK_TABS: Array<{ id: TibetanSubMode; label: string; color: string; isTool?: boolean }> = [
  { id: 'tibetan_classical', label: '① 古典藏語 (8)', color: '#34d399' },
  { id: 'tibetan_old', label: '② 古藏語 (4)', color: '#a78bfa' },
  { id: 'tibetan_lhasa', label: '拉薩口語 (5)', color: '#38bdf8' },
  { id: 'sa_bo_bridge', label: '③ 梵藏對勘 (2)', color: '#f59e0b' },
  { id: 'verbinator', label: `工具：動詞表 (${ALL_VERBS.length})`, color: '#e7c98a', isTool: true },
];

const LITERARY_ORDER: TibetanSubMode[] = ['tibetan_classical', 'tibetan_old', 'sa_bo_bridge'];

export function TibetanWorkbenchView({
  initialTrack = 'tibetan_classical',
  initialUnitId,
  scope = 'all',
  completedUnits = [],
  onToggleComplete,
  onBackToSyllabus,
  onOpenScriptStudio,
}: {
  initialTrack?: TibetanSubMode;
  initialUnitId?: string;
  scope?: 'literary' | 'spoken' | 'all';
  completedUnits?: string[];
  onToggleComplete?: (unitId: string) => void;
  onBackToSyllabus?: () => void;
  onOpenScriptStudio: () => void;
}) {
  const [subMode, setSubMode] = useState<TibetanSubMode>(scope === 'spoken' ? 'tibetan_lhasa' : initialTrack);
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    initialUnitId || (scope === 'spoken' ? 'bo-lh-u01' : 'bo-cl-u01'),
  );
  const [activeStep, setActiveStep] = useState<TibetanStepKey>('grammar');
  const [visitedSteps, setVisitedSteps] = useState<Record<string, boolean>>({});
  const [readingFont, setReadingFont] = useState<TibetanFontKey>(
    initialTrack === 'tibetan_old' ? 'dunhuang' : 'uchen',
  );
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
  const activeUnitIndex = useMemo(() => {
    const idx = trackUnits.findIndex((u) => u.id === selectedUnitId);
    return idx >= 0 ? idx : 0;
  }, [trackUnits, selectedUnitId]);
  const activeUnit = trackUnits[activeUnitIndex] || trackUnits[0];
  const prevUnit = activeUnitIndex > 0 ? trackUnits[activeUnitIndex - 1] : null;

  // Next unit within current track, or seamlessly advance to the next literary track
  const nextTarget = useMemo<{ track: TibetanSubMode; unitId: string; label: string } | null>(() => {
    if (activeUnitIndex < trackUnits.length - 1) {
      const next = trackUnits[activeUnitIndex + 1];
      return {
        track: subMode,
        unitId: next.id,
        label: `第 ${String(next.unitNumber).padStart(2, '0')} 課`,
      };
    }
    if (scope === 'literary') {
      const curIdx = LITERARY_ORDER.indexOf(subMode);
      if (curIdx >= 0 && curIdx < LITERARY_ORDER.length - 1) {
        const nextTrackId = LITERARY_ORDER[curIdx + 1];
        const nextTrack = roadmapData.tracks.find((t) => t.id === nextTrackId);
        const firstUnit = nextTrack?.units[0];
        if (firstUnit) {
          return {
            track: nextTrackId,
            unitId: firstUnit.id,
            label: `${nextTrack.titleZh.split('（')[0]}第 01 課`,
          };
        }
      }
    }
    return null;
  }, [activeUnitIndex, trackUnits, subMode, scope]);

  const unitContent = activeUnit ? TIBETAN_UNITS_CONTENT[activeUnit.id] : undefined;

  const steps = useMemo(() => {
    const hasReadings = Boolean(unitContent?.readings && unitContent.readings.length > 0);
    const hasDrills = Boolean(unitContent?.drills && unitContent.drills.length > 0);
    const arr: Array<{ key: TibetanStepKey; label: string; count?: number }> = [
      { key: 'grammar', label: '語法講解', count: unitContent?.grammarBlocks.length },
    ];
    if (hasReadings) {
      arr.push({ key: 'readings', label: '原典精讀', count: unitContent?.readings?.length });
    }
    if (hasDrills) {
      arr.push({ key: 'drills', label: '隨堂測驗', count: unitContent?.drills?.length });
    }
    return arr;
  }, [unitContent]);

  const activeStepIndex = useMemo(() => {
    const idx = steps.findIndex((s) => s.key === activeStep);
    return idx >= 0 ? idx : 0;
  }, [steps, activeStep]);

  const currentStep = steps[activeStepIndex] || steps[0];
  const prevStep = activeStepIndex > 0 ? steps[activeStepIndex - 1] : null;
  const nextStep = activeStepIndex < steps.length - 1 ? steps[activeStepIndex + 1] : null;

  const isCompleted = activeUnit ? completedSet.has(activeUnit.id) : false;

  const drillsTotal = unitContent?.drills?.length || 0;
  const drillsAnswered = useMemo(
    () => (unitContent?.drills || []).filter((d) => Boolean(drillAnswers[d.id])).length,
    [unitContent?.drills, drillAnswers],
  );

  const accentVar = scope === 'spoken' ? 'var(--emerald)' : 'var(--tibetan)';
  const accentSoftVar = scope === 'spoken' ? 'var(--success-soft)' : 'var(--tibetan-soft)';
  const accentFg = scope === 'spoken' ? '#071a12' : '#0b141a';

  const selectUnit = (uid: string, nextTrack?: TibetanSubMode) => {
    if (nextTrack && nextTrack !== subMode) {
      setSubMode(nextTrack);
      if (nextTrack === 'tibetan_old') setReadingFont('dunhuang');
      else if (readingFont === 'dunhuang') setReadingFont('uchen');
    }
    setSelectedUnitId(uid);
    setActiveStep('grammar');
    setVisitedSteps({});
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const switchStep = (key: TibetanStepKey) => {
    if (currentStep) {
      setVisitedSteps((prev) => ({ ...prev, [currentStep.key]: true }));
    }
    setActiveStep(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinishLesson = () => {
    if (activeUnit && onToggleComplete && !isCompleted) {
      onToggleComplete(activeUnit.id);
    }
    if (nextTarget) {
      selectUnit(nextTarget.unitId, nextTarget.track);
    } else if (onBackToSyllabus) {
      onBackToSyllabus();
    }
  };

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
    setActiveStep('grammar');
    setVisitedSteps({});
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
      {/* Compact Top Control Bar */}
      <div
        className="rounded-2xl p-3.5 sm:p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          {scope !== 'spoken' ? (
            <div className="flex flex-wrap items-center gap-1.5">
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
          ) : (
            <div className="flex items-center gap-2 text-[13px] font-semibold" style={{ color: 'var(--emerald)' }}>
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--emerald)' }} />
              <span>現代拉薩口語課堂（共 5 課 · 依序學習）</span>
            </div>
          )}

          <button
            type="button"
            onClick={onOpenScriptStudio}
            className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Feather className="w-3.5 h-3.5" />
            <span>查看藏文字母與書體</span>
          </button>
        </div>

        {/* Clean Compact Calligraphic Font Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t text-[11.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
          <span style={{ color: 'var(--text-muted)' }}>字體切換（新手用預設「烏金體」即可）：</span>
          {TIBETAN_FONTS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setReadingFont(f.key)}
              className="px-2.5 py-0.5 rounded-md cursor-pointer transition-colors"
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
                  古典藏語動詞查詢表（Verbinator 2000）
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-mono" style={{ color: 'var(--text-muted)' }}>
                  符合條件：{filteredVerbs.length} 個動詞
                </span>
                {onBackToSyllabus && (
                  <button
                    type="button"
                    onClick={onBackToSyllabus}
                    className="ghost-btn px-2.5 py-1 text-[12px] inline-flex items-center gap-1 cursor-pointer"
                    style={{ border: '1px solid var(--border-hairline)' }}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>返回課程目錄</span>
                  </button>
                )}
              </div>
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

      {/* MODE B: GUIDED STEP-BY-STEP LESSON WORKBENCH */}
      {subMode !== 'verbinator' && activeUnit && (
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Unit Sidebar */}
          <aside
            className="w-full lg:w-72 shrink-0 rounded-2xl p-3 space-y-2 self-start lg:sticky lg:top-20"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
          >
            {onBackToSyllabus && (
              <div className="px-2 pt-1 pb-2 border-b flex items-center justify-between" style={{ borderColor: 'var(--border-hairline)' }}>
                <button
                  type="button"
                  onClick={onBackToSyllabus}
                  className="text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer bg-transparent border-0 p-0 hover:underline"
                  style={{ color: accentVar }}
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>返回課程目錄</span>
                </button>
                <span className="font-mono text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {trackUnits.filter((u) => completedSet.has(u.id)).length}/{trackUnits.length}
                </span>
              </div>
            )}

            <div className="px-2.5 py-1 text-[11.5px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              {activeTrackData?.titleZh.split('（')[0]}（共 {trackUnits.length} 課）
            </div>

            <div className="space-y-0.5">
              {trackUnits.map((u) => {
                const active = u.id === activeUnit.id;
                const done = completedSet.has(u.id);
                return (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => selectUnit(u.id)}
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
                            backgroundColor: active ? accentSoftVar : 'var(--bg-subtle)',
                            color: active ? accentVar : 'var(--text-muted)',
                          }}
                        >
                          {String(u.unitNumber).padStart(2, '0')}
                        </span>
                      )}
                    </span>
                    <div className="min-w-0">
                      <div
                        className="text-[12.5px] leading-snug"
                        style={{ color: active ? accentVar : 'var(--text-secondary)', fontWeight: active ? 600 : 400 }}
                      >
                        {u.titleZh}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Guided Lesson Column */}
          <main className="flex-1 min-w-0 space-y-5">
            {/* Unit Header + Numbered Stepper */}
            <div className="paper-card rounded-xl p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="font-mono text-[11.5px] font-semibold px-2 py-0.5 rounded-md"
                  style={{ backgroundColor: accentSoftVar, color: accentVar }}
                >
                  {activeTrackData?.titleZh.split('（')[0]} · 第 {String(activeUnit.unitNumber).padStart(2, '0')} 課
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
                        backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--bg-subtle)',
                        color: isCompleted ? 'var(--emerald)' : 'var(--text-secondary)',
                        border: `1px solid ${isCompleted ? 'var(--success-border)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Circle className="w-3.5 h-3.5" />}
                      <span>{isCompleted ? '已完成本課' : '標記已完成'}</span>
                    </button>
                  )}
                </div>
              </div>

              <h1 className="text-xl sm:text-2xl font-semibold m-0 leading-snug" style={{ fontFamily: 'var(--font-editorial)' }}>
                {activeUnit.titleZh}
              </h1>
              <div className="iast-text text-[13.5px]" style={{ color: accentVar }}>
                {activeUnit.titleEn}
              </div>
              <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                {activeUnit.subtitleZh}
              </p>

              {/* Guided Numbered Stepper */}
              {steps.length > 1 && (
                <div className="pt-3 border-t space-y-2.5" style={{ borderColor: 'var(--border-hairline)' }}>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <span style={{ color: 'var(--text-secondary)' }}>
                      本課步驟：<strong style={{ color: accentVar }}>第 {activeStepIndex + 1} / {steps.length} 步</strong>（{currentStep?.label}）
                    </span>
                    <span className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                      照順序從 1 走到 {steps.length}，看完每頁點底部「下一步」即可
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                    {steps.map((s, idx) => {
                      const active = currentStep?.key === s.key;
                      const stepDone = Boolean(visitedSteps[s.key]) || idx < activeStepIndex;
                      return (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => switchStep(s.key)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-[12.5px] font-medium cursor-pointer whitespace-nowrap transition-all"
                          style={{
                            backgroundColor: active
                              ? accentSoftVar
                              : stepDone
                                ? 'var(--success-soft)'
                                : 'var(--bg-subtle)',
                            color: active
                              ? accentVar
                              : stepDone
                                ? 'var(--emerald)'
                                : 'var(--text-secondary)',
                            border: `1px solid ${
                              active
                                ? accentVar
                                : stepDone
                                  ? 'var(--success-border)'
                                  : 'var(--border-hairline)'
                            }`,
                          }}
                        >
                          <span
                            className="w-5 h-5 rounded-full inline-flex items-center justify-center font-mono text-[11px] font-bold shrink-0"
                            style={{
                              backgroundColor: active
                                ? accentVar
                                : stepDone
                                  ? 'var(--emerald)'
                                  : 'var(--bg-card)',
                              color: active ? accentFg : stepDone ? '#071a12' : 'var(--text-muted)',
                            }}
                          >
                            {stepDone && !active ? '✓' : idx + 1}
                          </span>
                          <span>{s.label}</span>
                          {typeof s.count === 'number' && s.count > 0 && (
                            <span className="font-mono text-[11px] opacity-75">({s.count})</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* STEP 1: Grammar Blocks & Reference Tables */}
            {currentStep?.key === 'grammar' && (
              <div className="space-y-4">
                {unitContent?.grammarBlocks.map((gb, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-5 space-y-3"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                        <Layers className="w-4 h-4" style={{ color: accentVar }} />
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
              </div>
            )}

            {/* STEP 2 (optional): Annotated Readings */}
            {currentStep?.key === 'readings' && unitContent?.readings && (
              <div className="space-y-3">
                <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                  <BookOpen className="w-4 h-4" style={{ color: accentVar }} />
                  <span>原典精讀與逐詞標注（上方可隨時切換 6 種書體）</span>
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

            {/* FINAL STEP: Auto-Graded Drills + Objectives Check */}
            {currentStep?.key === 'drills' && (
              <div className="space-y-4">
                {unitContent?.drills && unitContent.drills.length > 0 && (
                  <div className="space-y-3">
                    <h2 className="text-[15.5px] font-semibold m-0 inline-flex items-center gap-2">
                      <GraduationCap className="w-4 h-4" style={{ color: accentVar }} />
                      <span>本課隨堂測驗</span>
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
                            <span className="font-mono mr-2" style={{ color: accentVar }}>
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

                {/* Objectives Check Card */}
                <div className="rounded-2xl p-4 space-y-2" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  <div className="text-[12px] font-semibold inline-flex items-center gap-1.5" style={{ color: accentVar }}>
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
              </div>
            )}

            {/* Foolproof Guided Step Footer */}
            <footer
              className="paper-card rounded-xl p-4 sm:p-5 space-y-3"
              style={{ borderColor: nextStep ? accentVar : 'var(--success-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  {prevStep ? (
                    <button
                      type="button"
                      onClick={() => switchStep(prevStep.key)}
                      className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ border: '1px solid var(--border-hairline)' }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>上一步：{prevStep.label}</span>
                    </button>
                  ) : onBackToSyllabus ? (
                    <button
                      type="button"
                      onClick={onBackToSyllabus}
                      className="ghost-btn px-3.5 py-2 text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
                      style={{ border: '1px solid var(--border-hairline)' }}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>返回課程目錄</span>
                    </button>
                  ) : null}
                </div>

                <div className="text-[12px] text-center" style={{ color: 'var(--text-muted)' }}>
                  {nextStep ? (
                    <span>
                      第 {activeStepIndex + 1} / {steps.length} 步 · 看完這頁就點右邊「下一步」
                    </span>
                  ) : (
                    <span>
                      {drillsTotal > 0
                        ? `本課最後一步（已作答 ${drillsAnswered} / ${drillsTotal} 題）`
                        : '已是本課最後一步'}
                    </span>
                  )}
                </div>

                <div>
                  {nextStep ? (
                    <button
                      type="button"
                      onClick={() => switchStep(nextStep.key)}
                      className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                      style={{ backgroundColor: accentVar, color: accentFg, border: '1px solid transparent' }}
                    >
                      <span>
                        下一步（{activeStepIndex + 2}/{steps.length}）：{nextStep.label}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinishLesson}
                      className="px-5 py-2.5 rounded-lg text-[13.5px] font-semibold inline-flex items-center gap-2 cursor-pointer transition-opacity hover:opacity-90"
                      style={{ backgroundColor: 'var(--emerald)', color: '#071a12', border: '1px solid transparent' }}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {nextTarget
                          ? `完成本課，前往 ${nextTarget.label}`
                          : '完成本階段課程，返回目錄'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Subtle Secondary Lesson Switcher */}
              <div
                className="pt-2.5 border-t flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
                style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-muted)' }}
              >
                <div>
                  {prevUnit ? (
                    <button
                      type="button"
                      onClick={() => selectUnit(prevUnit.id)}
                      className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>跳轉上一課：第 {String(prevUnit.unitNumber).padStart(2, '0')} 課</span>
                    </button>
                  ) : (
                    <span>目前為本階段第 01 課</span>
                  )}
                </div>
                <div>
                  {nextStep && nextTarget && (
                    <button
                      type="button"
                      onClick={() => selectUnit(nextTarget.unitId, nextTarget.track)}
                      className="bg-transparent border-0 p-0 cursor-pointer hover:underline inline-flex items-center gap-1"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <span>直接跳到 {nextTarget.label}</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </footer>
          </main>
        </div>
      )}
    </div>
  );
}
