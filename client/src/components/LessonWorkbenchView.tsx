import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Compass,
  FileText,
  GraduationCap,
  Layers,
  Sparkles,
  Volume2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import {
  PARADIGM_TABLES,
  RICH_SANSKRIT_UNITS,
  SANDHI_LAB_RULES,
  YOUTUBE_RECITATIONS,
} from '../data/sanskrit_lessons_content';
import {
  PARADIGM_TABLES_ADVANCED,
  RICH_SANSKRIT_UNITS_ADVANCED,
  SANDHI_LAB_RULES_ADVANCED,
  YOUTUBE_RECITATIONS_ADVANCED,
} from '../data/sanskrit_lessons_advanced';
import { AcademicShadowPlayer, InlineAudioButton, YouTubeRecitationCard } from './AudioShadowPlayer';
import { GlossBlock } from './GlossBlock';
import { InlineRichText } from './InlineRichText';
import { ALL_SANSKRIT_LEXICON } from './MasterLexiconView';

type TabKey = 'overview' | 'phonetics' | 'grammar' | 'vocab' | 'readings' | 'drills';

const SANSKRIT_UNITS = roadmapData.tracks.find((t) => t.id === 'sanskrit_core')?.units || [];
const ALL_RICH_UNITS = { ...RICH_SANSKRIT_UNITS, ...RICH_SANSKRIT_UNITS_ADVANCED };
const ALL_SANDHI_RULES = [...SANDHI_LAB_RULES, ...SANDHI_LAB_RULES_ADVANCED];
const ALL_PARADIGM_TABLES = [...PARADIGM_TABLES, ...PARADIGM_TABLES_ADVANCED];
const ALL_YOUTUBE = [...YOUTUBE_RECITATIONS, ...YOUTUBE_RECITATIONS_ADVANCED];

export function LessonWorkbenchView({
  scriptMode,
  initialUnitId = 'sa-u03',
  onOpenDevanagariLab,
  onOpenMasterLexicon,
}: {
  scriptMode: 'devanagari' | 'iast' | 'both';
  initialUnitId?: string;
  onOpenDevanagariLab: () => void;
  onOpenMasterLexicon: (unitId: string) => void;
}) {
  const [selectedUnitId, setSelectedUnitId] = useState(initialUnitId);
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [revealedSandhi, setRevealedSandhi] = useState<Record<string, boolean>>({});
  const [drillAnswers, setDrillAnswers] = useState<Record<string, string>>({});
  const [openSpeijer, setOpenSpeijer] = useState<Record<number, boolean>>({ 0: true });
  const [selectedCell, setSelectedCell] = useState<{ label: string; dev: string; iast: string; stem?: string; ending?: string } | null>(null);

  const unit = useMemo(
    () => SANSKRIT_UNITS.find((u) => u.id === selectedUnitId) || SANSKRIT_UNITS[0],
    [selectedUnitId],
  );

  const richContent = ALL_RICH_UNITS[unit.id];
  const unitSandhi = useMemo(() => {
    const exact = ALL_SANDHI_RULES.filter((r) => r.unitId === unit.id);
    return exact.length > 0 ? exact : ALL_SANDHI_RULES.slice(0, 6);
  }, [unit.id]);

  const unitParadigms = useMemo(
    () => ALL_PARADIGM_TABLES.filter((p) => p.unitId === unit.id),
    [unit.id],
  );

  const unitVocab = useMemo(
    () => ALL_SANSKRIT_LEXICON.filter((v) => v.unitIds.includes(unit.id)),
    [unit.id],
  );

  const featuredAudioEntry = useMemo(
    () => unitVocab.find((v) => v.audio.length > 0) || ALL_SANSKRIT_LEXICON.find((v) => v.audio.length > 0),
    [unitVocab],
  );

  const unitYouTube = useMemo(() => {
    const exact = ALL_YOUTUBE.filter((y) => y.unitId === unit.id);
    return exact.length > 0 ? exact : ALL_YOUTUBE;
  }, [unit.id]);

  const tabs: Array<{ key: TabKey; label: string; icon: typeof Compass; count?: number }> = [
    { key: 'overview', label: '1. 導覽與教材映射', icon: Compass },
    { key: 'phonetics', label: '2. 發音與連音實驗室', icon: Volume2, count: unitSandhi.length },
    { key: 'grammar', label: '3. 核心語法與變化表', icon: Layers, count: unitParadigms.length || undefined },
    { key: 'vocab', label: '4. 本課詞彙表', icon: BookOpen, count: unitVocab.length },
    { key: 'readings', label: '5. 精讀與萊比錫標注', icon: FileText, count: richContent?.readings.length },
    { key: 'drills', label: '6. 練習與 Speijer 句法', icon: GraduationCap, count: richContent?.drills.length },
  ];

  const stageLabel: Record<string, string> = {
    foundation: '基礎',
    elementary: '初級',
    intermediate: '中級',
    advanced: '進階',
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-5 flex flex-col lg:flex-row gap-5">
      {/* Left Syllabus Sidebar (Vyutpatti style) */}
      <aside
        className="w-full lg:w-72 shrink-0 rounded-2xl p-3 space-y-1.5 self-start lg:sticky lg:top-20 max-h-[calc(100vh-6rem)] overflow-y-auto"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
      >
        <div className="px-2.5 py-1.5 flex items-center justify-between">
          <span className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            梵語核心 16 單元
          </span>
          <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
            螺旋讀寫主線
          </span>
        </div>

        {SANSKRIT_UNITS.map((u) => {
          const isSelected = u.id === unit.id;
          const isRich = Boolean(ALL_RICH_UNITS[u.id]);
          return (
            <button
              key={u.id}
              type="button"
              onClick={() => {
                setSelectedUnitId(u.id);
                setSelectedCell(null);
              }}
              data-active={isSelected}
              className="nav-row w-full text-left px-2.5 py-2 flex items-start gap-2.5 cursor-pointer"
            >
              <span
                className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded shrink-0 mt-0.5"
                style={{
                  backgroundColor: isSelected ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: isSelected ? 'var(--accent)' : 'var(--text-muted)',
                }}
              >
                U{String(u.unitNumber).padStart(2, '0')}
              </span>
              <div className="min-w-0 flex-1">
                <div
                  className="text-[12.5px] font-medium leading-snug line-clamp-2"
                  style={{ color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                >
                  {u.titleZh}
                </div>
                <div className="flex items-center gap-1.5 mt-1 text-[10.5px]" style={{ color: 'var(--text-muted)' }}>
                  <span>{stageLabel[u.stage] || u.stage}</span>
                  <span>·</span>
                  {isRich ? (
                    <span style={{ color: 'var(--emerald)' }}>● 精做完整課</span>
                  ) : (
                    <span>大綱＋詞庫聯動</span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </aside>

      {/* Main 6-Tab Lesson Studio */}
      <main className="flex-1 min-w-0 space-y-5">
        {/* Unit Title Banner */}
        <div
          className="rounded-2xl p-5 sm:p-6 space-y-3"
          style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 text-[11.5px] font-mono">
              <span className="px-2 py-0.5 rounded-md" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                Unit {String(unit.unitNumber).padStart(2, '0')} · {stageLabel[unit.stage]}
              </span>
              <span style={{ color: 'var(--text-muted)' }}>建議修習 {unit.estimatedHours} 小時</span>
            </div>
            {(unit.id === 'sa-u01' || unit.id === 'sa-u02') && (
              <button
                type="button"
                onClick={onOpenDevanagariLab}
                className="soft-cta px-3 py-1 text-[12px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>開啟 471 張天城體實驗室</span>
              </button>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-semibold m-0 leading-snug" style={{ fontFamily: 'var(--font-editorial)' }}>
            {unit.titleZh}
          </h1>
          <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
            {unit.titleEn}
          </div>
          <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
            {unit.subtitleZh}
          </p>

          {/* 6-Tab Bar */}
          <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
            {tabs.map((t) => {
              const Icon = t.icon;
              const active = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer transition-all"
                  style={{
                    backgroundColor: active ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                    border: `1px solid ${active ? 'var(--border-accent)' : 'transparent'}`,
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.label}</span>
                  {typeof t.count === 'number' && t.count > 0 && (
                    <span className="font-mono text-[10.5px] opacity-75">({t.count})</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: Overview & Multi-Textbook Mapping */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div
              className="rounded-2xl p-5 space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
            >
              <h2 className="text-[15px] font-semibold m-0">本單元核心學習目標</h2>
              <ul className="space-y-2 m-0 pl-0 list-none">
                {unit.objectivesZh.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-[13.5px] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
                    <div>
                      <div style={{ color: 'var(--text-primary)' }}>{obj}</div>
                      {unit.objectivesEn[idx] && (
                        <div className="text-[12px] mt-0.5" style={{ color: 'var(--text-muted)' }}>
                          {unit.objectivesEn[idx]}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="rounded-2xl p-5 space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
            >
              <h2 className="text-[15px] font-semibold m-0">多教材交叉章節映射（Cross-Reference Badges）</h2>
              <p className="text-[12px] m-0" style={{ color: 'var(--text-muted)' }}>
                對應你書架上的各本原典教材與線上大學課程頁碼，方便隨時回查原書例句：
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {unit.sourceMappings.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2"
                    style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="font-mono text-[12px] font-semibold" style={{ color: 'var(--accent)' }}>
                      {m.source}
                    </span>
                    <span className="text-[12.5px] text-right" style={{ color: 'var(--text-primary)' }}>
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Phonetics & Sandhi Lab */}
        {activeTab === 'phonetics' && (
          <div className="space-y-4">
            {featuredAudioEntry && featuredAudioEntry.audio[0] && (
              <AcademicShadowPlayer
                title={`本課示範發音跟讀：${featuredAudioEntry.devanagari} · ${featuredAudioEntry.iast}`}
                subtitle={`${featuredAudioEntry.glossZh || featuredAudioEntry.glossEn}（支援 0.5x–1.25x 調速與單詞循環）`}
                src={featuredAudioEntry.audio[0].src}
              />
            )}

            <div
              className="rounded-2xl p-5 space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[15px] font-semibold m-0">互動連音實驗室（Sandhi Joiner / Splitter）</h2>
                  <p className="text-[12px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                    點擊任一卡片切換「分詞原形 ↔ 連音結果」，內建元音連音、止聲連音與 Stenzler 頂化律
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {unitSandhi.map((rule) => {
                  const isOpen = Boolean(revealedSandhi[rule.id]);
                  return (
                    <div
                      key={rule.id}
                      onClick={() => setRevealedSandhi((prev) => ({ ...prev, [rule.id]: !prev[rule.id] }))}
                      className="rounded-xl p-4 cursor-pointer transition-all space-y-2"
                      style={{
                        backgroundColor: isOpen ? 'var(--bg-hover)' : 'var(--bg-subtle)',
                        border: `1px solid ${isOpen ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                      }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[12px] font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                            {rule.formula}
                          </span>
                          <span className="text-[13.5px] font-medium">{rule.titleZh}</span>
                        </div>
                        <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                          {rule.sourceRef}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-1 text-[16px]">
                        <span className="script-safe">
                          {rule.leftDev} <span className="opacity-45">+</span> {rule.rightDev}
                        </span>
                        <span className="iast-text text-[13.5px]" style={{ color: 'var(--text-secondary)' }}>
                          ({rule.leftIast} + {rule.rightIast})
                        </span>
                        <ArrowRight className="w-4 h-4" style={{ color: 'var(--accent)' }} />
                        <span
                          className="script-safe font-semibold px-2.5 py-0.5 rounded-lg"
                          style={{ backgroundColor: 'var(--cta-bg)', color: 'var(--accent)' }}
                        >
                          {rule.resultDev} · {rule.resultIast}
                        </span>
                      </div>

                      {isOpen && (
                        <div className="text-[12.5px] leading-relaxed pt-2 border-t" style={{ borderColor: 'var(--border-hairline)', color: 'var(--text-secondary)' }}>
                          {rule.noteZh}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Core Grammar, AVG Visual Diagrams & Clickable Paradigms */}
        {activeTab === 'grammar' && (
          <div className="space-y-4">
            {richContent ? (
              <>
                {richContent.grammarBlocks.map((gb, i) => (
                  <div
                    key={i}
                    className="rounded-2xl p-5 space-y-2.5"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-[15.5px] font-semibold m-0">{gb.titleZh}</h3>
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}>
                        {gb.badge}
                      </span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed whitespace-pre-line m-0" style={{ color: 'var(--text-secondary)' }}>
                      <InlineRichText text={gb.bodyZh} />
                    </p>
                    {gb.formula && (
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        {gb.formula.map((f, fi) => (
                          <span
                            key={fi}
                            className="script-safe text-[12.5px] px-3 py-1 rounded-lg"
                            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)', border: '1px solid var(--border-accent)' }}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* AVG-Style Pāṇinian Flow Diagrams */}
                {richContent.paninianFlows?.map((flow, fi) => (
                  <div
                    key={fi}
                    className="rounded-2xl p-5 space-y-4"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
                  >
                    <div className="text-[11px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      AVG 波你尼視覺推導流程（Prakriyā Flow）
                    </div>
                    <h3 className="text-[15px] font-semibold m-0">{flow.titleZh}</h3>
                    <div className="flex flex-wrap items-center gap-2">
                      {flow.steps.map((st, si) => (
                        <div key={si} className="flex items-center gap-2">
                          <div
                            className="rounded-xl px-3.5 py-2 text-center"
                            style={{
                              backgroundColor: st.accent ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                              border: `1px solid ${st.accent ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                            }}
                          >
                            <div className="script-safe text-[14.5px] font-semibold" style={{ color: st.accent ? 'var(--accent)' : 'var(--text-primary)' }}>
                              {st.label}
                            </div>
                            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                              {st.sub}
                            </div>
                          </div>
                          {si < flow.steps.length - 1 && <ArrowRight className="w-4 h-4 opacity-50" />}
                        </div>
                      ))}
                    </div>
                    <div className="rounded-xl px-4 py-2.5 text-[14px] font-semibold script-safe" style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--emerald)' }}>
                      ⇒ {flow.result}
                    </div>
                    <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                      <InlineRichText text={flow.captionZh} />
                    </p>
                  </div>
                ))}
              </>
            ) : (
              <div
                className="rounded-2xl p-6 text-center space-y-2"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="text-[14px] font-medium">本單元語法正文將於 Phase 4 批次由教材管線填入</div>
                <p className="text-[12.5px] m-0" style={{ color: 'var(--text-muted)' }}>
                  目前可先切換至「1. 導覽與教材映射」查看原書章節，或至「4. 本課詞彙表」開始背誦本單元真實詞彙與北塔 MP3 發音！
                </p>
              </div>
            )}

            {/* Clickable Paradigm Tables */}
            {unitParadigms.map((tbl) => (
              <div
                key={tbl.id}
                className="rounded-2xl p-5 space-y-3 overflow-x-auto"
                style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-[15.5px] font-semibold m-0 script-safe">{tbl.titleZh}</h3>
                    <div className="text-[11.5px] font-mono mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {tbl.sourceRef} · 點擊任一詞形檢視詞幹／詞尾高亮拆解
                    </div>
                  </div>
                  {selectedCell && (
                    <div className="px-3 py-1 rounded-lg text-[12.5px] flex items-center gap-2" style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}>
                      <span style={{ color: 'var(--text-muted)' }}>{selectedCell.label}:</span>
                      <span className="devanagari-text text-[16px]">{selectedCell.dev}</span>
                      <span className="iast-text">
                        <span style={{ color: 'var(--text-primary)' }}>{selectedCell.stem}</span>
                        <span className="font-bold" style={{ color: 'var(--accent)' }}>{selectedCell.ending}</span>
                      </span>
                    </div>
                  )}
                </div>

                <table className="w-full border-collapse min-w-[540px]">
                  <thead>
                    <tr className="border-b text-[12px]" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
                      <th className="text-left p-2.5">格位 / 人稱</th>
                      {tbl.columns.map((c) => (
                        <th key={c} className="text-left p-2.5">{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {tbl.rows.map((r) => (
                      <tr key={r.labelZh} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                        <td className="p-2.5">
                          <div className="text-[12.5px] font-medium">{r.labelZh}</div>
                          <div className="iast-text text-[11px]" style={{ color: 'var(--text-muted)' }}>{r.labelEn}</div>
                        </td>
                        {r.cells.map((cell, ci) => (
                          <td key={ci} className="p-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedCell({ label: `${r.labelZh} · ${tbl.columns[ci]}`, ...cell })}
                              className="w-full text-left rounded-lg px-2.5 py-2 cursor-pointer transition-colors"
                              style={{
                                backgroundColor: selectedCell?.iast === cell.iast ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                                border: `1px solid ${selectedCell?.iast === cell.iast ? 'var(--border-accent)' : 'transparent'}`,
                              }}
                            >
                              {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                                <div className="devanagari-text text-[16px]" style={{ color: 'var(--text-primary)' }}>
                                  {cell.dev}
                                </div>
                              )}
                              {(scriptMode === 'both' || scriptMode === 'iast') && (
                                <div className="iast-text text-[13px]">
                                  <span style={{ color: 'var(--text-secondary)' }}>{cell.stem || cell.iast}</span>
                                  {cell.ending && (
                                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                                      {cell.ending}
                                    </span>
                                  )}
                                </div>
                              )}
                            </button>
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

        {/* TAB 4: Unit Vocabulary synced with Master Lexicon */}
        {activeTab === 'vocab' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                本單元自動同步自全局詞庫：共 <strong style={{ color: 'var(--accent)' }}>{unitVocab.length}</strong> 條詞彙（含北塔真人 MP3 與 Maurer 詞條）
              </div>
              <button
                type="button"
                onClick={() => onOpenMasterLexicon(unit.id)}
                className="soft-cta px-3.5 py-1.5 text-[12px] font-medium cursor-pointer"
              >
                在全局詞庫與 SRS 閃卡中開啟本課詞彙 →
              </button>
            </div>

            {unitVocab.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {unitVocab.slice(0, 60).map((v) => (
                  <div
                    key={v.id}
                    className="rounded-xl p-3.5 flex items-start justify-between gap-3"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2">
                        {(scriptMode === 'both' || scriptMode === 'devanagari') && (
                          <span className="devanagari-text text-[18px]">{v.devanagari}</span>
                        )}
                        {(scriptMode === 'both' || scriptMode === 'iast') && (
                          <span className="iast-text text-[14px]" style={{ color: 'var(--accent)' }}>
                            {v.iast}
                          </span>
                        )}
                      </div>
                      <div className="text-[12.5px]" style={{ color: 'var(--text-primary)' }}>
                        {v.glossZh || v.glossEn}
                      </div>
                      {v.glossZh && v.glossEn && (
                        <div className="text-[11.5px]" style={{ color: 'var(--text-secondary)' }}>
                          {v.glossEn}
                        </div>
                      )}
                      {v.tibetanBridge && (
                        <div className="text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                          藏譯：<span className="tib-uchen text-[14px]">{v.tibetanBridge.tibetan}</span> ({v.tibetanBridge.wylie})
                        </div>
                      )}
                    </div>
                    {v.audio[0] && <InlineAudioButton src={v.audio[0].src} />}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl p-6 text-center text-[13px]" style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}>
                本進階單元詞彙將於 Phase 4 從北塔 L25–45 與羅鴻《雅言拾級》批次匯入。
              </div>
            )}
          </div>
        )}

        {/* TAB 5: Annotated Readings & Vyutpatti Leipzig Gloss Studio + YouTube */}
        {activeTab === 'readings' && (
          <div className="space-y-4">
            {richContent?.readings.map((r) => (
              <div key={r.id} className="space-y-2.5">
                <div className="text-[13.5px] font-semibold">{r.title}</div>
                <GlossBlock raw={r.rawGloss} scriptMode={scriptMode} />
                {r.sandhiNoteZh && (
                  <div
                    className="rounded-xl px-4 py-2.5 text-[12.5px]"
                    style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                  >
                    <strong style={{ color: 'var(--accent)' }}>連音與詞法註記：</strong>
                    <InlineRichText text={r.sandhiNoteZh} />
                  </div>
                )}
                {r.tibetanParallel && (
                  <div
                    className="rounded-xl px-4 py-3 space-y-1"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <div className="text-[11px] font-mono" style={{ color: 'var(--accent)' }}>
                      梵藏平行對照（Classical Tibetan Parallel）
                    </div>
                    <div className="tib-uchen text-[18px]">{r.tibetanParallel.tibetan}</div>
                    <div className="iast-text text-[12.5px]" style={{ color: 'var(--text-muted)' }}>
                      {r.tibetanParallel.wylie}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div className="pt-2 space-y-3">
              <h3 className="text-[14.5px] font-semibold m-0">精選 YouTube 梵語朗讀與格律跟讀</h3>
              {unitYouTube.map((yt) => (
                <YouTubeRecitationCard key={yt.id} item={yt} />
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: Interactive Drills & Collapsible Speijer Syntax Deep-Dive */}
        {activeTab === 'drills' && (
          <div className="space-y-5">
            {richContent?.drills && richContent.drills.length > 0 && (
              <div className="space-y-3">
                <h2 className="text-[15.5px] font-semibold m-0">本課互動測驗（即時批改與語法解析）</h2>
                {richContent.drills.map((d, di) => {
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
                      {d.stimulus && (
                        <div className="devanagari-text text-[26px] px-3 py-1.5 rounded-lg inline-block" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                          {d.stimulus}
                        </div>
                      )}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {d.options.map((opt) => {
                          let bg = 'var(--bg-subtle)';
                          let border = 'var(--border-hairline)';
                          if (picked) {
                            if (opt === d.answer) {
                              bg = 'rgba(52, 211, 153, 0.14)';
                              border = 'rgba(52, 211, 153, 0.45)';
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
                        <div
                          className="rounded-xl px-3.5 py-2.5 text-[12.5px] leading-relaxed"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-secondary)' }}
                        >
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

            {/* Collapsible Speijer Syntax Corner */}
            {richContent?.speijerCards && richContent.speijerCards.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded font-mono text-[11px]" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                    Speijer Syntax Corner
                  </span>
                  <h2 className="text-[15.5px] font-semibold m-0">進階句法深潛（J. S. Speijer 1886）</h2>
                </div>
                {richContent.speijerCards.map((card, idx) => {
                  const expanded = Boolean(openSpeijer[idx]);
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl overflow-hidden"
                      style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-accent)' }}
                    >
                      <button
                        type="button"
                        onClick={() => setOpenSpeijer((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                        className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                      >
                        <div>
                          <div className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                            {card.sections}
                          </div>
                          <div className="text-[14.5px] font-semibold mt-0.5">{card.titleZh}</div>
                        </div>
                        {expanded ? <ChevronDown className="w-4 h-4 shrink-0" /> : <ChevronRight className="w-4 h-4 shrink-0" />}
                      </button>

                      {expanded && (
                        <div className="px-5 pb-5 pt-1 space-y-3 border-t" style={{ borderColor: 'var(--border-hairline)' }}>
                          <p className="text-[13px] leading-relaxed m-0 pt-2" style={{ color: 'var(--text-secondary)' }}>
                            <InlineRichText text={card.summaryZh} />
                          </p>
                          {card.examples.map((ex, ei) => (
                            <div
                              key={ei}
                              className="rounded-xl p-3.5 space-y-1"
                              style={{ backgroundColor: 'var(--bg-subtle)' }}
                            >
                              <div className="devanagari-text text-[17px]">{ex.dev}</div>
                              <div className="iast-text text-[13.5px]" style={{ color: 'var(--accent)' }}>
                                {ex.iast}
                              </div>
                              <div className="text-[12.5px]" style={{ color: 'var(--text-primary)' }}>
                                {ex.zh}
                              </div>
                              <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                                出處：{ex.source}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
