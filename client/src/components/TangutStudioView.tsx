import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Database,
  Layers,
  Search,
  Sparkles,
  Type,
} from 'lucide-react';
import tangutVerbData from '../data/tangut_verbs_curated.json';
import {
  FOUR_CORNER_CODES,
  SIMULATOR_VERBS,
  TANGUT_14_SLOT_TEMPLATE,
  WENHAI_EIGHT_TERMS,
  simulateTangutAgreement,
  type ArgPerson,
} from '../data/tangut_studio';

interface CuratedTangutVerb {
  a: string;
  gxA: string;
  ghcA: string;
  rhymeA: string;
  b: string;
  gxB: string;
  ghcB: string;
  zh: string;
  en: string;
  vol: string;
  tr: string;
  cls: string;
  frame: string;
  tib: string;
  dirs: string[];
  negs: string[];
  agrAtt: string[];
  dirFlex: string;
  note: string;
}

const ALL_CURATED_VERBS = (tangutVerbData as { entries: CuratedTangutVerb[] }).entries;

type StudioTab = 'template' | 'verbs' | 'script';

const ZONE_STYLE: Record<string, { bg: string; border: string; text: string }> = {
  infl_prefix: { bg: 'rgba(56, 189, 248, 0.12)', border: 'rgba(56, 189, 248, 0.35)', text: 'var(--sky)' },
  stem_zone: { bg: 'var(--tangut-soft)', border: 'var(--tangut)', text: 'var(--tangut)' },
  deriv_suffix: { bg: 'rgba(245, 158, 11, 0.12)', border: 'rgba(245, 158, 11, 0.35)', text: 'var(--amber)' },
  infl_suffix: { bg: 'rgba(52, 211, 153, 0.12)', border: 'rgba(52, 211, 153, 0.35)', text: 'var(--emerald)' },
};

const CLASS_LABEL: Record<string, string> = {
  all: '全部類別',
  alternating: '僅具 A/B 交替',
  class1: 'Class I (-ji→-jo)',
  class2: 'Class II (-ju→-jo)',
  class3: 'Class III (TAM -ji→-jɨ)',
  class4: 'Class IV (-jij→-ji)',
  class5: 'Class V (弱動詞)',
};

const VOL_LABEL: Record<string, string> = {
  autonomous: '自主 VOL',
  heteronomous: '非自主 NVOL',
  mixed: '混合',
  unspecified: '未標',
};

export function TangutStudioView({
  onBackToSyllabus,
  onStartLesson,
}: {
  onBackToSyllabus: () => void;
  onStartLesson: (unitId?: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<StudioTab>('template');
  const [selectedSlotIdx, setSelectedSlotIdx] = useState<number>(5); // Default to Slot 0 (Verb Stem)

  // Agreement simulator state
  const [simVerbId, setSimVerbId] = useState<string>('do');
  const [simAgent, setSimAgent] = useState<Exclude<ArgPerson, 'REFL'>>('1SG');
  const [simPatient, setSimPatient] = useState<ArgPerson>('3');
  const [simWithDir, setSimWithDir] = useState<boolean>(true);

  // Verb dictionary filters
  const [query, setQuery] = useState('');
  const [clsFilter, setClsFilter] = useState<string>('alternating');
  const [volFilter, setVolFilter] = useState<string>('all');

  const selectedSlot = TANGUT_14_SLOT_TEMPLATE[selectedSlotIdx] || TANGUT_14_SLOT_TEMPLATE[5];
  const simVerb = SIMULATOR_VERBS.find((v) => v.id === simVerbId) || SIMULATOR_VERBS[0];
  const simResult = useMemo(
    () => simulateTangutAgreement(simVerb, simAgent, simPatient, simWithDir),
    [simVerb, simAgent, simPatient, simWithDir],
  );

  const filteredVerbs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_CURATED_VERBS.filter((v) => {
      if (clsFilter === 'alternating' && !v.b) return false;
      if (clsFilter !== 'all' && clsFilter !== 'alternating' && v.cls !== clsFilter) return false;
      if (volFilter !== 'all' && v.vol !== volFilter) return false;
      if (!q) return true;
      return (
        v.a.includes(q) ||
        v.b.includes(q) ||
        v.zh.toLowerCase().includes(q) ||
        v.en.toLowerCase().includes(q) ||
        v.ghcA.toLowerCase().includes(q) ||
        v.gxA.toLowerCase().includes(q) ||
        v.tib.toLowerCase().includes(q)
      );
    });
  }, [query, clsFilter, volFilter]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToSyllabus}
          className="ghost-btn px-3 py-1.5 text-[12.5px] inline-flex items-center gap-1.5 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>返回西夏語 12 章路線</span>
        </button>

        <button
          type="button"
          onClick={() => onStartLesson('txg-u06')}
          className="soft-cta px-3.5 py-1.5 text-[12.5px] font-medium inline-flex items-center gap-1.5 cursor-pointer"
          style={{ color: 'var(--tangut)' }}
        >
          <span>前往第 6 章：動詞形態學正課</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hero Banner */}
      <section className="paper-card rounded-[24px] p-6 sm:p-7 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="tangut-text text-[28px] leading-none" style={{ color: 'var(--tangut)' }}>
                𗼇𘝞𘃡
              </span>
              <span
                className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                style={{ backgroundColor: 'var(--tangut-soft)', color: 'var(--tangut)' }}
              >
                西夏文與動詞工坊
              </span>
            </div>
            <h1 className="apple-heading text-[22px] sm:text-[26px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
              十四槽位動詞模板、A/B 詞幹交替辭典與文字構形工具
            </h1>
            <p className="text-[13.5px] m-0 max-w-3xl leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              一站交互式演練西夏語動詞槽位拆解（`-6` 至 `+7`）、人稱層級一致模擬器、{ALL_CURATED_VERBS.length} 個精校核心動詞（含全部 {tangutVerbData.alternatingCount} 個詞幹交替動詞），以及《文海》八位構字術語與四角號碼速查。
            </p>
          </div>
        </div>

        {/* 3-Tab Segmented Control */}
        <div className="flex flex-wrap gap-2 pt-2">
          {(
            [
              { id: 'template', label: '① 十四槽位動詞模板 & 人稱模擬器', icon: Layers },
              { id: 'verbs', label: `② 詞幹交替與精校動詞辭典 (${ALL_CURATED_VERBS.length})`, icon: Database },
              { id: 'script', label: '③ 《文海》八位構字・四角號碼・趨向羅盤', icon: Type },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className="pressable px-4 py-2 rounded-full text-[13px] font-medium inline-flex items-center gap-2 cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--tangut)' : 'var(--bg-subtle)',
                  color: active ? '#ffffff' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'var(--tangut)' : 'var(--border-hairline)'}`,
                }}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* ===================== TAB 1: 14-SLOT TEMPLATE + SIMULATOR ===================== */}
      {activeTab === 'template' && (
        <div className="space-y-6">
          {/* Interactive 14-Slot Strip */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                  十四槽位西夏語動詞模板（點選任一槽位檢視語素與規則）
                </h2>
                <p className="text-[12.5px] m-0 mt-1" style={{ color: 'var(--text-muted)' }}>
                  藍：屈折前綴（-6~-2） · 丹紅：詞幹與名詞併入（-1~0） · 琥珀：派生後綴（+1~+4） · 翠綠：屈折後綴（+5~+7）
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
              {TANGUT_14_SLOT_TEMPLATE.map((slot, idx) => {
                const st = ZONE_STYLE[slot.zone];
                const isSelected = idx === selectedSlotIdx;
                return (
                  <button
                    key={slot.slot}
                    type="button"
                    onClick={() => setSelectedSlotIdx(idx)}
                    className="pressable rounded-2xl p-3 text-left cursor-pointer space-y-1 transition-all"
                    style={{
                      backgroundColor: isSelected ? st.bg : 'var(--bg-subtle)',
                      border: `1.5px solid ${isSelected ? st.border : 'var(--border-hairline)'}`,
                    }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-mono text-[11px] font-bold" style={{ color: st.text }}>
                        Slot {slot.slot}
                      </span>
                      <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                        {slot.zoneLabelZh}
                      </span>
                    </div>
                    <div className="text-[12.5px] font-semibold leading-snug" style={{ color: 'var(--text-primary)' }}>
                      {slot.nameZh}
                    </div>
                    <div className="tangut-text text-[14px] truncate" style={{ color: 'var(--text-secondary)' }}>
                      {slot.morphemes.slice(0, 3).map((m) => m.glyph.split(' ')[0]).join(' ')}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Slot Inspector */}
            <div
              className="rounded-2xl p-5 space-y-4"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                border: `1px solid ${ZONE_STYLE[selectedSlot.zone].border}`,
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="font-mono text-[12px] font-bold px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: ZONE_STYLE[selectedSlot.zone].bg,
                      color: ZONE_STYLE[selectedSlot.zone].text,
                    }}
                  >
                    Slot {selectedSlot.slot} · {selectedSlot.zoneLabelZh}
                  </span>
                  <h3 className="text-[16px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                    {selectedSlot.nameZh}（{selectedSlot.nameEn}）
                  </h3>
                </div>
              </div>

              <p className="text-[13.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                {selectedSlot.noteZh}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {selectedSlot.morphemes.map((m, i) => (
                  <div
                    key={i}
                    className="rounded-xl px-3.5 py-2.5 flex items-center gap-3"
                    style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-hairline)' }}
                  >
                    <span className="tangut-text text-[22px] shrink-0" style={{ color: 'var(--tangut)' }}>
                      {m.glyph}
                    </span>
                    <div className="min-w-0">
                      <div className="font-mono text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                        GHC: {m.ghc} · GX: {m.gx}
                      </div>
                      <div className="text-[12.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                        {m.gloss}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Live Hierarchical Person-Agreement & A/B Stem Simulator */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" style={{ color: 'var(--tangut)' }} />
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                互動式人稱層級一致 & A/B 詞幹交替模擬器
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Controls */}
              <div className="space-y-3 lg:col-span-2">
                <div className="space-y-1.5">
                  <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                    1. 選擇強動詞（Class I / II / IV）：
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {SIMULATOR_VERBS.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSimVerbId(v.id)}
                        className="pressable px-2.5 py-1.5 rounded-xl text-[12.5px] cursor-pointer inline-flex items-center gap-1.5"
                        style={{
                          backgroundColor: simVerbId === v.id ? 'var(--tangut-soft)' : 'var(--bg-subtle)',
                          border: `1px solid ${simVerbId === v.id ? 'var(--tangut)' : 'var(--border-hairline)'}`,
                          color: 'var(--text-primary)',
                        }}
                      >
                        <span className="tangut-text text-[16px]" style={{ color: 'var(--tangut)' }}>
                          {v.aGlyph}/{v.bGlyph}
                        </span>
                        <span>{v.zh}</span>
                        <span className="text-[10.5px] opacity-65">({v.cls})</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      2. 施事主語（Agent, A）：
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(['1SG', '2SG', '1PL', '2PL', '3'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setSimAgent(p)}
                          className="pressable px-3 py-1 rounded-lg text-[12px] font-mono font-semibold cursor-pointer"
                          style={{
                            backgroundColor: simAgent === p ? 'var(--tangut)' : 'var(--bg-subtle)',
                            color: simAgent === p ? '#fff' : 'var(--text-secondary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[12px] font-medium" style={{ color: 'var(--text-muted)' }}>
                      3. 受事賓語（Patient, P）：
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(['1SG', '2SG', '1PL', '2PL', '3', 'REFL'] as const).map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setSimPatient(p)}
                          className="pressable px-3 py-1 rounded-lg text-[12px] font-mono font-semibold cursor-pointer"
                          style={{
                            backgroundColor: simPatient === p ? 'var(--emerald)' : 'var(--bg-subtle)',
                            color: simPatient === p ? '#062015' : 'var(--text-secondary)',
                            border: '1px solid var(--border-hairline)',
                          }}
                        >
                          {p === 'REFL' ? '反身 𘝵' : p}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-[12.5px] cursor-pointer" style={{ color: 'var(--text-secondary)' }}>
                  <input
                    type="checkbox"
                    checked={simWithDir}
                    onChange={(e) => setSimWithDir(e.target.checked)}
                  />
                  <span>
                    附加常用完成體趨向前綴（<span className="tangut-text">{simVerb.dirGlyph}</span> {simVerb.dirGhc}）
                  </span>
                </label>
              </div>

              {/* Live Output Stage */}
              <div
                className="rounded-2xl p-5 flex flex-col justify-between gap-3"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1.5px solid var(--tangut)' }}
              >
                <div className="flex items-center justify-between text-[11.5px]">
                  <span className="font-mono font-semibold" style={{ color: 'var(--tangut)' }}>
                    {simAgent} → {simPatient === 'REFL' ? 'REFL' : simPatient}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-full font-mono font-bold"
                    style={{
                      backgroundColor: simResult.stemUsed === 'B' ? 'var(--tangut-soft)' : 'var(--bg-card)',
                      color: simResult.stemUsed === 'B' ? 'var(--tangut)' : 'var(--text-muted)',
                    }}
                  >
                    選用 {simResult.stemUsed} 幹 · {simResult.agrTag}
                  </span>
                </div>

                <div className="text-center py-2 space-y-1">
                  <div className="tangut-text text-[42px] leading-tight" style={{ color: 'var(--text-primary)' }}>
                    {simResult.surfaceGlyph}
                  </div>
                  <div className="font-mono text-[14px]" style={{ color: 'var(--tangut)' }}>
                    {simResult.surfaceGhc}
                  </div>
                </div>

                <p className="text-[12.5px] m-0 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {simResult.ruleZh}
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ===================== TAB 2: 222 CURATED VERB DICTIONARY ===================== */}
      {activeTab === 'verbs' && (
        <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                西夏語核心動詞與詞幹交替辭典（整合附錄 A 與 222 精校詞條）
              </h2>
              <p className="text-[12.5px] m-0 mt-0.5" style={{ color: 'var(--text-muted)' }}>
                同時標注龔煌城（GHC）與龔勳（GX）兩套擬音、A/B 幹、自主／非自主意願性、常用趨向前綴與藏語對應動詞。
              </p>
            </div>
            <span className="text-[12px] font-mono tabular-nums" style={{ color: 'var(--text-muted)' }}>
              顯示 {filteredVerbs.length} / {ALL_CURATED_VERBS.length} 條
            </span>
          </div>

          {/* Search & Filter Row */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="flex-1 min-w-[220px] flex items-center gap-2 px-3.5 py-2 rounded-xl"
              style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--text-muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜尋西夏字、中文詞義、英文、GHC/GX 擬音或藏文對譯…"
                className="w-full bg-transparent border-0 outline-none text-[13px]"
                style={{ color: 'var(--text-primary)' }}
              />
            </div>

            <select
              value={clsFilter}
              onChange={(e) => setClsFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-[12.5px] cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              {Object.entries(CLASS_LABEL).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>

            <select
              value={volFilter}
              onChange={(e) => setVolFilter(e.target.value)}
              className="px-3 py-2 rounded-xl text-[12.5px] cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-subtle)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-hairline)',
              }}
            >
              <option value="all">全部意願性</option>
              <option value="autonomous">自主動詞 (VOL)</option>
              <option value="heteronomous">非自主動詞 (NVOL)</option>
            </select>
          </div>

          {/* Verb Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[680px] overflow-y-auto pr-1">
            {filteredVerbs.slice(0, 120).map((v, idx) => (
              <div
                key={`${v.a}-${idx}`}
                className="rounded-2xl p-4 space-y-2"
                style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-baseline gap-2.5 flex-wrap">
                    <span className="tangut-text text-[26px] leading-none" style={{ color: 'var(--tangut)' }}>
                      {v.a}
                    </span>
                    <span className="font-mono text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                      {v.ghcA}
                      {v.gxA ? ` / ${v.gxA}` : ''}
                    </span>
                    {v.b && (
                      <>
                        <span className="text-[12px]" style={{ color: 'var(--text-muted)' }}>→ B:</span>
                        <span className="tangut-text text-[24px] leading-none" style={{ color: 'var(--emerald)' }}>
                          {v.b}
                        </span>
                        <span className="font-mono text-[12px]" style={{ color: 'var(--emerald)' }}>
                          {v.ghcB}
                          {v.gxB ? ` / ${v.gxB}` : ''}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <span
                      className="text-[10.5px] font-mono px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--tangut)' }}
                    >
                      {v.cls.toUpperCase()}
                    </span>
                    <span
                      className="text-[10.5px] px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--text-muted)' }}
                    >
                      {VOL_LABEL[v.vol] || v.vol}
                    </span>
                  </div>
                </div>

                <div className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
                  {v.zh}
                  {v.en && <span className="text-[12px] ml-2 font-normal opacity-75">({v.en})</span>}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 text-[11.5px]">
                  {v.dirs.slice(0, 4).map((d, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md tangut-text"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--sky)' }}
                    >
                      {d}
                    </span>
                  ))}
                  {v.tib && (
                    <span
                      className="px-2 py-0.5 rounded-md"
                      style={{ backgroundColor: 'var(--bg-card)', color: 'var(--tibetan)' }}
                    >
                      藏：{v.tib}
                    </span>
                  )}
                </div>

                {v.note && (
                  <p className="text-[12px] m-0 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {v.note}
                  </p>
                )}
              </div>
            ))}
          </div>
          {filteredVerbs.length > 120 && (
            <div className="text-center text-[12px]" style={{ color: 'var(--text-muted)' }}>
              目前顯示前 120 筆結果，請輸入關鍵字進一步篩選。
            </div>
          )}
        </section>
      )}

      {/* ===================== TAB 3: SCRIPT, WENHAI 8 TERMS & FOUR-CORNER ===================== */}
      {activeTab === 'script' && (
        <div className="space-y-6">
          {/* Wenhai 8 Positional Terms */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Type className="w-4 h-4" style={{ color: 'var(--tangut)' }} />
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                《文海》本土八大構字部位術語（公式 A = f(B) + g(C)）
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {WENHAI_EIGHT_TERMS.map((t) => (
                <div
                  key={t.glyph}
                  className="rounded-2xl p-4 space-y-1.5"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="tangut-text text-[32px] leading-none" style={{ color: 'var(--tangut)' }}>
                      {t.glyph}
                    </span>
                    <span className="font-mono text-[12px]" style={{ color: 'var(--text-muted)' }}>
                      {t.ghc}
                    </span>
                  </div>
                  <div className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {t.label}
                  </div>
                  <div className="text-[12px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {t.note}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Four-Corner Lookup Guide */}
          <section className="paper-card rounded-[22px] p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4" style={{ color: 'var(--tangut)' }} />
              <h2 className="apple-heading text-[18px] font-semibold m-0" style={{ color: 'var(--text-primary)' }}>
                《夏漢字典》四角號碼檢字法 0–9 速記卡
              </h2>
            </div>
            <p className="text-[13px] m-0" style={{ color: 'var(--text-secondary)' }}>
              取碼順序固定為：**左上角 → 右上角 → 左下角 → 右下角**（四碼定位單字）。
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
              {FOUR_CORNER_CODES.map((c) => (
                <div
                  key={c.code}
                  className="rounded-xl p-3 space-y-1"
                  style={{ backgroundColor: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-[18px] font-bold" style={{ color: 'var(--tangut)' }}>
                      {c.code}
                    </span>
                    <span className="text-[14px] font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {c.name}
                    </span>
                  </div>
                  <div className="text-[12px]" style={{ color: 'var(--text-secondary)' }}>
                    {c.desc}
                  </div>
                  <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    {c.example}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
