import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Database,
  ExternalLink,
  GitBranch,
  Image as ImageIcon,
  Map,
  Music2,
  Sparkles,
  Table2,
} from 'lucide-react';
import roadmapData from '../data/curriculum_roadmap.json';
import {
  PARADIGM_TABLES,
  SANDHI_LAB_RULES,
  VOWEL_GRADATION_TABLE,
} from '../data/sanskrit_lessons_content';
import {
  PARADIGM_TABLES_ADVANCED,
  SANDHI_LAB_RULES_ADVANCED,
} from '../data/sanskrit_lessons_advanced';
import { ALL_CHANDA_METERS } from '../utils/chandaAnalyzer';
import { ChandasLab } from './ChandasLab';
import { ALL_TREEBANK_ENTRIES, CorpusTreebankView } from './CorpusTreebankView';
import { ALL_IE_ENTRIES, IEComparativeLab } from './IEComparativeLab';
import type { TibetanSubMode } from './TibetanWorkbenchView';

export type ReferenceTabKey = 'paradigms' | 'sandhi' | 'chandas' | 'corpus' | 'ie_comparative' | 'charts' | 'syllabus';

const ALL_PARADIGMS = [...PARADIGM_TABLES, ...PARADIGM_TABLES_ADVANCED];
const ALL_SANDHI = [...SANDHI_LAB_RULES, ...SANDHI_LAB_RULES_ADVANCED];

export function RoadmapAndChartsView({
  scriptMode = 'both',
  initialTab = 'paradigms',
  initialChandasVerse,
  initialIeEntryId,
  onJumpLexicon,
  onJumpSanskritUnit,
  onJumpTibetanStudio,
  onJumpTibetanUnit,
}: {
  scriptMode?: 'devanagari' | 'iast' | 'both';
  initialTab?: ReferenceTabKey;
  initialChandasVerse?: string;
  initialIeEntryId?: string;
  onJumpLexicon?: (unitId?: string) => void;
  onJumpSanskritUnit: (unitId: string) => void;
  onJumpTibetanStudio: () => void;
  onJumpTibetanUnit: (track: TibetanSubMode, unitId: string) => void;
}) {
  const [tab, setTab] = useState<ReferenceTabKey>(initialTab);
  const [chandasVerse, setChandasVerse] = useState<string | undefined>(initialChandasVerse);
  const [selectedParadigmId, setSelectedParadigmId] = useState<string>(ALL_PARADIGMS[0]?.id || '');
  const [selectedCell, setSelectedCell] = useState<{ label: string; dev: string; iast: string; stem?: string; ending?: string } | null>(null);
  const [sandhiCat, setSandhiCat] = useState<string>('all');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (initialChandasVerse) setChandasVerse(initialChandasVerse);
  }, [initialChandasVerse]);

  const activeParadigm = useMemo(
    () => ALL_PARADIGMS.find((p) => p.id === selectedParadigmId) || ALL_PARADIGMS[0],
    [selectedParadigmId],
  );

  const filteredSandhi = useMemo(
    () => (sandhiCat === 'all' ? ALL_SANDHI : ALL_SANDHI.filter((r) => r.category === sandhiCat)),
    [sandhiCat],
  );

  const tracks = roadmapData.tracks;
  const visibleTracks = selectedTrack === 'all' ? tracks : tracks.filter((t) => t.id === selectedTrack);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header */}
      <div className="space-y-3 pb-1">
        <div className="space-y-1">
          <div className="text-[11.5px] font-mono uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
            Sanskrit Grammar Reference · Chandas · DCS &amp; UD · IE-CoR
          </div>
          <h1
            className="text-2xl sm:text-3xl font-semibold m-0"
            style={{ fontFamily: 'var(--font-editorial)', color: 'var(--text-primary)' }}
          >
            梵語語法參考
          </h1>
          <p className="text-[13.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
            名詞與動詞變化表、連音規則、詩律分析、語料句法標註、印歐歷史比較（IE-CoR）、語法掛圖與課程索引。
          </p>
        </div>

        {/* Clean Underline Tabs */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto border-b" style={{ borderColor: 'var(--border-hairline)' }}>
          {(
            [
              { key: 'paradigms', label: `變化表 (${ALL_PARADIGMS.length})`, icon: Table2 },
              { key: 'sandhi', label: `連音規則 (${ALL_SANDHI.length})`, icon: Sparkles },
              { key: 'chandas', label: `詩律分析 (${ALL_CHANDA_METERS.length}+)`, icon: Music2 },
              { key: 'corpus', label: `語料與樹庫 (${ALL_TREEBANK_ENTRIES.length})`, icon: Database },
              { key: 'ie_comparative', label: `印歐比較 (${ALL_IE_ENTRIES.length})`, icon: GitBranch },
              { key: 'charts', label: '語法掛圖', icon: ImageIcon },
              { key: 'syllabus', label: '課程總目', icon: Map },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => setTab(item.key)}
                data-active={tab === item.key}
                className="underline-tab inline-flex items-center gap-1.5 px-2.5 py-2.5 text-[13px] font-medium cursor-pointer whitespace-nowrap bg-transparent border-x-0 border-t-0"
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: All Paradigm Tables (Columbia "Tables" Style) */}
      {tab === 'paradigms' && activeParadigm && (
        <div className="flex flex-col lg:flex-row gap-5">
          {/* Left Paradigm Selector */}
          <aside className="paper-card w-full lg:w-72 shrink-0 rounded-xl p-3 space-y-1 self-start lg:sticky lg:top-20">
            <div className="px-2.5 py-1.5 text-[11.5px] font-semibold" style={{ color: 'var(--text-muted)' }}>
              選擇變化表（共 {ALL_PARADIGMS.length} 張）
            </div>
            {ALL_PARADIGMS.map((p) => {
              const active = p.id === activeParadigm.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setSelectedParadigmId(p.id);
                    setSelectedCell(null);
                  }}
                  data-active={active}
                  className="nav-row w-full text-left px-2.5 py-2 cursor-pointer space-y-0.5"
                >
                  <div
                    className="text-[13px] leading-snug script-safe"
                    style={{ color: active ? 'var(--accent)' : 'var(--text-primary)', fontWeight: active ? 600 : 500 }}
                  >
                    {p.titleZh}
                  </div>
                  <div className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    所屬第 {p.unitId.replace('sa-u', '')} 課 · {p.titleEn}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Right Active Paradigm Table */}
          <div className="flex-1 min-w-0 paper-card rounded-xl p-5 sm:p-6 space-y-4 overflow-x-auto">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-semibold m-0 script-safe">{activeParadigm.titleZh}</h2>
                <div className="text-[12px] mt-1" style={{ color: 'var(--text-muted)' }}>
                  {activeParadigm.sourceRef} · 點擊任一詞形檢視詞幹／詞尾拆解
                </div>
              </div>
              <button
                type="button"
                onClick={() => onJumpSanskritUnit(activeParadigm.unitId)}
                className="soft-cta px-3 py-1.5 text-[12px] font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <span>前往對應課文</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {selectedCell && (
              <div
                className="px-3.5 py-2 rounded-lg text-[13px] flex flex-wrap items-center gap-2.5"
                style={{ backgroundColor: 'var(--accent-soft)', border: '1px solid var(--border-accent)' }}
              >
                <span style={{ color: 'var(--text-secondary)' }}>{selectedCell.label}：</span>
                <span className="devanagari-text text-[18px]">{selectedCell.dev}</span>
                <span className="iast-text text-[14px]">
                  <span style={{ color: 'var(--text-primary)' }}>{selectedCell.stem}</span>
                  <span className="font-bold" style={{ color: 'var(--accent)' }}>{selectedCell.ending}</span>
                </span>
              </div>
            )}

            <table className="w-full border-collapse min-w-[520px]">
              <thead>
                <tr className="border-b text-[12.5px]" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                  <th className="text-left p-2.5 font-semibold">格位 / 人稱</th>
                  {activeParadigm.columns.map((c) => (
                    <th key={c} className="text-left p-2.5 font-semibold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeParadigm.rows.map((r) => (
                  <tr key={r.labelZh} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5">
                      <div className="text-[13px] font-medium">{r.labelZh}</div>
                      <div className="iast-text text-[11px]" style={{ color: 'var(--text-muted)' }}>{r.labelEn}</div>
                    </td>
                    {r.cells.map((cell, ci) => (
                      <td key={ci} className="p-1.5">
                        <button
                          type="button"
                          onClick={() => setSelectedCell({ label: `${r.labelZh} · ${activeParadigm.columns[ci]}`, ...cell })}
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
        </div>
      )}

      {/* TAB 2: Sandhi Quick Reference + Vowel Gradation */}
      {tab === 'sandhi' && (
        <div className="space-y-6">
          {/* Vowel Gradation Table */}
          <div className="paper-card rounded-xl p-5 sm:p-6 overflow-x-auto space-y-3">
            <div>
              <h2 className="text-[16px] font-semibold m-0">元音音階變化（Simple → Guṇa → Vṛddhi）</h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                元音連音、動詞變位與構詞派生最常用的基礎音變對應表
              </p>
            </div>
            <table className="w-full border-collapse text-[13.5px] min-w-[600px]">
              <thead>
                <tr className="border-b" style={{ backgroundColor: 'var(--bg-subtle)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}>
                  <th className="text-left p-2.5 font-semibold">系列</th>
                  <th className="text-left p-2.5 font-semibold">基本元音 (Simple)</th>
                  <th className="text-left p-2.5 font-semibold">二合強化 (Guṇa)</th>
                  <th className="text-left p-2.5 font-semibold">增合強化 (Vṛddhi)</th>
                  <th className="text-left p-2.5 font-semibold">對應半元音</th>
                  <th className="text-left p-2.5 font-semibold">範例</th>
                </tr>
              </thead>
              <tbody>
                {VOWEL_GRADATION_TABLE.map((r) => (
                  <tr key={r.series} className="border-b" style={{ borderColor: 'var(--border-hairline)' }}>
                    <td className="p-2.5 font-medium">{r.series}</td>
                    <td className="p-2.5 script-safe">{r.simple}</td>
                    <td className="p-2.5 script-safe font-semibold" style={{ color: 'var(--accent)' }}>{r.guna}</td>
                    <td className="p-2.5 script-safe font-semibold" style={{ color: 'var(--vermilion)' }}>{r.vrddhi}</td>
                    <td className="p-2.5 script-safe">{r.semivowel}</td>
                    <td className="p-2.5 iast-text text-[13px]" style={{ color: 'var(--text-secondary)' }}>{r.example}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Filterable Sandhi Rules */}
          <div className="paper-card rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-semibold m-0">連音規則（Sandhi）</h2>
                <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  依類型篩選元音連音、止聲連音（Visarga）、頂化規則（Retroflexion）與輔音連音
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { key: 'all', label: `全部 (${ALL_SANDHI.length})` },
                  { key: 'vowel', label: '元音連音' },
                  { key: 'visarga', label: '止聲連音' },
                  { key: 'retroflexion', label: '頂化規則' },
                  { key: 'consonant', label: '輔音連音' },
                ].map((c) => (
                  <button
                    key={c.key}
                    type="button"
                    onClick={() => setSandhiCat(c.key)}
                    className="px-2.5 py-1 rounded-lg text-[12px] cursor-pointer"
                    style={{
                      backgroundColor: sandhiCat === c.key ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                      color: sandhiCat === c.key ? 'var(--accent)' : 'var(--text-secondary)',
                      border: `1px solid ${sandhiCat === c.key ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredSandhi.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-xl p-4 space-y-2"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[12px] font-semibold px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}>
                      {rule.formula}
                    </span>
                    <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                      {rule.sourceRef}
                    </span>
                  </div>
                  <div className="text-[13.5px] font-semibold">{rule.titleZh}</div>
                  <div className="flex flex-wrap items-center gap-2 text-[15px]">
                    <span className="script-safe">{rule.leftDev} + {rule.rightDev}</span>
                    <ArrowRight className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                    <span className="script-safe font-semibold" style={{ color: 'var(--accent)' }}>
                      {rule.resultDev} ({rule.resultIast})
                    </span>
                  </div>
                  <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--text-secondary)' }}>
                    {rule.noteZh}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Wall Charts */}
      {tab === 'charts' && (
        <div className="space-y-6">
          {[
            {
              title: '一頁式梵語全語法總表（SKT_GRAMMAR_COMPLETE）',
              desc: '涵蓋有／無主題動詞全變位、全部元音與輔音變格表、人稱與指示代詞、十大類動詞標誌、分詞、20 個前綴、構詞後綴、複合詞與 Guṇa/Vṛddhi。',
              src: './charts/skt_grammar_complete.jpg',
            },
            {
              title: 'Stenzler §45–47 頂化規則原件（Die Cerebralisations-Gesetze）',
              desc: '經典印度學頂化律原件：§45 n→ṇ（ṇatva）、§46 RUKI s→ṣ（ṣatva）與 §47 捲舌音後齒音同化。',
              src: './charts/cerebralisations_gesetz.jpg',
            },
          ].map((ch) => (
            <div key={ch.src} className="paper-card rounded-xl p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[16px] font-semibold m-0">{ch.title}</h2>
                  <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {ch.desc}
                  </p>
                </div>
                <a
                  href={ch.src}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-cta inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium no-underline"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>新分頁開原圖</span>
                </a>
              </div>
              <div className="rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-subtle)', backgroundColor: '#ffffff' }}>
                <img src={ch.src} alt={ch.title} className="w-full h-auto block" loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: Full 39-Unit Master Syllabus Index */}
      {tab === 'syllabus' && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedTrack('all')}
              className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer"
              style={{
                backgroundColor: selectedTrack === 'all' ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                color: selectedTrack === 'all' ? 'var(--accent)' : 'var(--text-secondary)',
                border: `1px solid ${selectedTrack === 'all' ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
              }}
            >
              全部 6 軌道 (39 課)
            </button>
            {tracks.map((tr) => (
              <button
                key={tr.id}
                type="button"
                onClick={() => setSelectedTrack(tr.id)}
                className="px-3 py-1.5 rounded-lg text-[12px] cursor-pointer inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: selectedTrack === tr.id ? 'var(--cta-bg)' : 'var(--bg-subtle)',
                  color: selectedTrack === tr.id ? 'var(--accent)' : 'var(--text-secondary)',
                  border: `1px solid ${selectedTrack === tr.id ? 'var(--border-accent)' : 'var(--border-hairline)'}`,
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: tr.accentColor }} />
                <span>
                  {tr.titleZh.split('（')[0]} ({tr.units.length})
                </span>
              </button>
            ))}
          </div>

          {visibleTracks.map((tr) => (
            <section key={tr.id} className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: tr.accentColor }} />
                  <h2 className="text-[17px] font-semibold m-0">{tr.titleZh}</h2>
                </div>
                <span className="font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                  共 {tr.units.length} 課
                </span>
              </div>
              <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
                {tr.descriptionZh}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {tr.units.map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      if (tr.id === 'sanskrit_core') onJumpSanskritUnit(u.id);
                      else if (tr.id === 'tibetan_scripts') onJumpTibetanStudio();
                      else if (
                        tr.id === 'tibetan_classical' ||
                        tr.id === 'tibetan_old' ||
                        tr.id === 'tibetan_lhasa' ||
                        tr.id === 'sa_bo_bridge'
                      ) {
                        onJumpTibetanUnit(tr.id, u.id);
                      }
                    }}
                    className="syllabus-row text-left rounded-xl p-4 space-y-2 cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--accent)' }}
                        >
                          第 {String(u.unitNumber).padStart(2, '0')} 課
                        </span>
                        <h3 className="text-[14px] font-semibold m-0 leading-snug">{u.titleZh}</h3>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 opacity-60" style={{ color: 'var(--accent)' }} />
                    </div>
                    <p className="text-[12.5px] m-0" style={{ color: 'var(--text-secondary)' }}>
                      {u.subtitleZh}
                    </p>
                    <div className="flex flex-wrap gap-1 pt-1">
                      {u.sourceMappings.slice(0, 4).map((sm, idx) => (
                        <span
                          key={idx}
                          className="font-mono text-[10.5px] px-1.5 py-0.5 rounded"
                          style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-muted)' }}
                        >
                          {sm.source}: {sm.label}
                        </span>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
      {/* TAB: Chandas Meter & Prosody Analyzer (hrishikeshrt/chanda) */}
      {tab === 'chandas' && <ChandasLab initialVerse={chandasVerse} />}

      {/* TAB: DCS Gold Corpus & Universal Dependencies Treebank */}
      {tab === 'corpus' && (
        <CorpusTreebankView
          scriptMode={scriptMode}
          onJumpUnit={onJumpSanskritUnit}
          onSendToChandas={(verse) => {
            setChandasVerse(verse);
            setTab('chandas');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* TAB: Indo-European Historical-Comparative Linguistics (IE-CoR v1.1) */}
      {tab === 'ie_comparative' && (
        <IEComparativeLab
          scriptMode={scriptMode}
          initialEntryId={initialIeEntryId}
          onJumpLexicon={onJumpLexicon}
          onJumpSanskritUnit={onJumpSanskritUnit}
        />
      )}
    </div>
  );
}
